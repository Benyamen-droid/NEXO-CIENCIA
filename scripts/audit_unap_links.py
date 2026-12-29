"""Resolve existing handles against DSpace and audit their HTML item pages."""
import argparse
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import json
from pathlib import Path
from urllib.parse import urlencode

from scripts.import_unap import BASE, SCOPE, fetch_json
from scripts.unap_links import check_page, institutional_handle, item_url, search_url, source_link


def audit(source):
    records = {row["persistent_id"]: row for line in source.read_text(encoding="utf-8").splitlines()
               if (row := json.loads(line))}
    output = source.with_name("repository-links.json")
    previous = json.loads(output.read_text(encoding="utf-8")).get("items", {}) if output.is_file() else {}
    matches = {identity: {"repository_uuid": row["repository_uuid"],
                          "institutional_uri": row.get("institutional_uri")}
               for identity, row in records.items() if row.get("repository_uuid")}
    for identity, entry in previous.items():
        if identity in records and entry.get("repository_uuid"):
            matches.setdefault(identity, {key: entry.get(key) for key in ("repository_uuid", "institutional_uri")})
    for page in range(5):
        if len(matches) == len(records):
            break
        query = urlencode({"scope": SCOPE, "size": 50, "page": page})
        result = fetch_json(BASE + "discover/search/objects?" + query)["_embedded"]["searchResult"]
        for obj in result.get("_embedded", {}).get("objects", []):
            item = obj["_embedded"]["indexableObject"]
            identity = "hdl:" + str(item.get("handle"))
            if identity in records and item.get("type") == "item":
                link = source_link(item, item["handle"])
                if identity in matches and matches[identity] != link:
                    raise ValueError("Conflicting UUID for persistent identifier")
                matches[identity] = link
        if len(matches) == len(records) or page + 1 >= result["page"]["totalPages"]:
            break
    print(f"DSpace identity matches: {len(matches)}/{len(records)}", flush=True)

    def check(identity):
        handle = identity.removeprefix("hdl:")
        match = matches.get(identity)
        if identity in previous and previous[identity].get("status") == "valid" and match and previous[identity].get("repository_uuid") == match["repository_uuid"]:
            return identity, previous[identity]
        if not match:
            try:
                item = fetch_json(BASE + "pid/find?" + urlencode({"id": handle}))
                if item.get("type") == "item" and item.get("handle") == handle:
                    match = source_link(item, handle)
            except (OSError, ValueError):
                pass
        match = match or {"repository_uuid": None, "institutional_uri": None}
        uuid = match["repository_uuid"]
        candidate = item_url(uuid) if uuid else institutional_handle(handle)
        result = check_page(candidate, records[identity]["title"], uuid)
        attempts = [{"url": candidate, **result}]
        if result["status"] != "valid" and uuid:
            fallback = institutional_handle(handle)
            alternative = check_page(fallback, records[identity]["title"], uuid)
            attempts.append({"url": fallback, **alternative})
            if alternative["status"] == "valid":
                candidate, result = fallback, alternative
        if result["status"] == "invalid":
            candidate = search_url(handle)
        return identity, {**match, "url": candidate, **result, "attempts": attempts}

    entries = {}
    with ThreadPoolExecutor(max_workers=4) as executor:
        for identity, result in executor.map(check, records):
            entries[identity] = result
            if len(entries) % 25 == 0:
                print(f"Checked {len(entries)}/{len(records)}", flush=True)
    counts = dict(Counter(row["status"] for row in entries.values()))
    temporary = output.with_suffix(".tmp")
    temporary.write_text(json.dumps({"checked_at": datetime.now(timezone.utc).isoformat(),
                                     "counts": counts, "items": entries}, indent=2) + "\n", encoding="utf-8")
    temporary.replace(output)
    print(counts, flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    audit(parser.parse_args().source)
