"""Piloto independiente de importación de metadatos UNA Puno."""

import argparse
from collections import Counter
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
import unicodedata
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

if __package__:
    from .unap_links import source_link
else:
    from unap_links import source_link


BASE = "https://repositorio.unap.edu.pe/server/api/"
SCOPE = "850fa4d3-86b2-413d-b481-490fd483cc0f"
POLICY = "https://repositorio.unap.edu.pe/bitstreams/4b5f752d-2bb0-4a71-9357-fab85611268d/download"
LICENSE = "CC BY-NC-SA 4.0"
FIELDS = ("title", "authors", "advisors", "abstract", "keywords", "year",
          "language", "career", "document_type", "persistent_id", "original_url",
          "document_license")
EMAIL = re.compile(r"[\w.+%-]+@[\w.-]+\.[A-Za-z]{2,}", re.I)
PERSONAL_ID = re.compile(r"\b(?:DNI|pasaporte|passport|documento\s+de\s+identidad)\s*[:#-]?\s*(?:n[°ºo.]\s*)?[A-Z0-9-]{5,20}\b", re.I)
EIGHT_DIGITS = re.compile(r"(?<!\d)\d{8}(?!\d)")


def clean(value):
    if not isinstance(value, str):
        return None
    value = unicodedata.normalize("NFC", value)
    value = EMAIL.sub("[correo omitido]", value)
    value = PERSONAL_ID.sub("[identificador omitido]", value)
    value = EIGHT_DIGITS.sub("[número omitido]", value)
    value = " ".join(value.split())
    return value or None


def values(metadata, key):
    entries = metadata.get(key, [])
    if not isinstance(entries, list):
        return []
    return list(dict.fromkeys(v for entry in entries if isinstance(entry, dict)
                              and (v := clean(entry.get("value")))))


def first(metadata, key):
    return next(iter(values(metadata, key)), None)


def handle_id(item, metadata):
    candidates = [item.get("handle")]
    for entry in metadata.get("dc.identifier.uri", []):
        if isinstance(entry, dict) and isinstance(entry.get("value"), str):
            url = urlsplit(entry["value"])
            if url.scheme in ("https", "http") and url.hostname in (
                "repositorio.unap.edu.pe", "hdl.handle.net"
            ):
                candidates.append(url.path.removeprefix("/handle/").lstrip("/"))
    for value in candidates:
        if isinstance(value, str) and re.fullmatch(r"20\.500\.14082/\d+", value):
            return value
    return None


def normalize(item, collection_name, harvested_at, scope=SCOPE):
    if not isinstance(item, dict) or item.get("type") != "item":
        raise ValueError("invalid_item")
    metadata = item.get("metadata")
    if not isinstance(metadata, dict):
        raise ValueError("invalid_metadata")
    handle = handle_id(item, metadata)
    title = first(metadata, "dc.title")
    if not handle or not title:
        raise ValueError("missing_title_or_unap_handle")
    issued = first(metadata, "dc.date.issued")
    match = re.fullmatch(r"(\d{4})(?:-\d{2}(?:-\d{2})?)?", issued or "")
    language = first(metadata, "dc.language.iso")
    return {
        "title": title,
        "authors": values(metadata, "dc.contributor.author"),
        "advisors": values(metadata, "dc.contributor.advisor"),
        "abstract": first(metadata, "dc.description.abstract"),
        "keywords": values(metadata, "dc.subject"),
        "year": int(match[1]) if match else None,
        "language": language.lower() if language else None,
        "career": collection_name,
        "document_type": first(metadata, "dc.type"),
        "persistent_id": "hdl:" + handle,
        "original_url": "https://hdl.handle.net/" + handle,
        **source_link(item, handle),
        "document_license": first(metadata, "dc.rights.uri"),
        "metadata_license": LICENSE,
        "provenance": {
            "institution": "Universidad Nacional del Altiplano de Puno",
            "collection_uuid": scope,
            "collection_name": collection_name,
            "source": BASE + "discover/search/objects",
            "policy": POLICY,
            "harvested_at": harvested_at,
        },
    }


def fetch_json(url):
    request = Request(url, headers={"Accept": "application/json",
                                    "User-Agent": "NEXO-CIENCIA academic audit/0.1"})
    with urlopen(request, timeout=30) as response:
        return json.load(response)


def run_import(limit, fetch=fetch_json):
    if not 1 <= limit <= 250:
        raise ValueError("limit must be 1..250")
    at = datetime.now(timezone.utc).isoformat()
    quality = {"started_at": at, "limit": limit, "scope": SCOPE, "received": 0,
               "valid": 0, "duplicates": 0, "invalid": 0, "pages": 0,
               "source_total": None, "missing": dict.fromkeys(FIELDS, 0),
               "errors": {}, "completed": False, "collection_name": None}
    errors = Counter()
    records = {}
    try:
        collection = fetch(BASE + "core/communities/" + SCOPE)
        collection_name = collection.get("name")
        if (collection.get("uuid") != SCOPE or collection.get("type") != "community"
                or not isinstance(collection_name, str)
                or "ingeniería de sistemas" not in collection_name.lower()):
            raise ValueError("scope_not_verified")
        quality["collection_name"] = collection_name
        # Fixed page size prevents changing offset on the final page.
        # Choose a divisor of limit so the API never returns more than requested.
        size = next(i for i in range(min(50, limit), 0, -1) if limit % i == 0)
        for page in range(limit // size):
            query = urlencode({"scope": SCOPE, "size": size, "page": page})
            response = fetch(BASE + "discover/search/objects?" + query)
            result = response["_embedded"]["searchResult"]
            paging = result["page"]
            if paging.get("number") != page:
                raise ValueError("unexpected_page")
            if quality["source_total"] is None:
                quality["source_total"] = paging.get("totalElements")
            objects = result.get("_embedded", {}).get("objects", [])
            if not isinstance(objects, list) or len(objects) > size:
                raise ValueError("unexpected_page_size")
            if not objects and page < paging.get("totalPages", 0):
                raise ValueError("unexpected_empty_page")
            quality["pages"] += 1
            for obj in objects:
                quality["received"] += 1
                try:
                    record = normalize(obj["_embedded"]["indexableObject"],
                                       collection_name, at)
                except (ValueError, KeyError, TypeError, AttributeError):
                    errors["invalid_record"] += 1
                    quality["invalid"] += 1
                    continue
                key = record["persistent_id"]
                if key in records:
                    quality["duplicates"] += 1
                    continue
                records[key] = record
            if len(objects) < size or page + 1 >= paging["totalPages"]:
                break
        quality["completed"] = True
    except HTTPError as exc:
        errors[f"http_{exc.code}"] += 1
    except URLError as exc:
        reason = exc.reason
        errors[f"network_{type(reason).__name__}_{getattr(reason, 'errno', None)}"] += 1
    except (TimeoutError, OSError) as exc:
        errors[f"network_{type(exc).__name__}"] += 1
    except (ValueError, KeyError, TypeError, AttributeError) as exc:
        errors[f"source_contract_{type(exc).__name__}"] += 1
    quality["valid"] = len(records)
    for record in records.values():
        for field in FIELDS:
            if not record[field]:
                quality["missing"][field] += 1
    quality["errors"] = dict(errors)
    return list(records.values()), quality


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--limit", type=int, default=150, choices=range(1, 251),
                        metavar="1..250")
    args = parser.parse_args()
    records, quality = run_import(args.limit)
    root = Path(__file__).resolve().parents[1] / "data" / "local"
    output = root / datetime.now(timezone.utc).strftime("audit-%Y%m%dT%H%M%S%fZ")
    output.mkdir(parents=True, exist_ok=False)
    if records:
        with (output / "records.jsonl").open("w", encoding="utf-8") as stream:
            for record in records:
                stream.write(json.dumps(record, ensure_ascii=False) + "\n")
    (output / "quality.json").write_text(
        json.dumps(quality, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(quality, ensure_ascii=True, indent=2))
    print("Output:", output)
    return 0 if quality["completed"] and records else 1


if __name__ == "__main__":
    sys.exit(main())
