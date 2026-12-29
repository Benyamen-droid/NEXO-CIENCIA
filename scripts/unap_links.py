"""Institutional item links and strict identity checks for UNA Puno."""
import re
import unicodedata
from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from uuid import UUID

ORIGIN = "https://repositorio.unap.edu.pe"


def item_uuid(value):
    try:
        return str(UUID(value)) if isinstance(value, str) else None
    except ValueError:
        return None


def institutional_handle(handle):
    if not re.fullmatch(r"20\.500\.14082/\d+", handle):
        raise ValueError("Invalid UNAP handle")
    return f"{ORIGIN}/handle/{handle}"


def item_url(uuid):
    return f"{ORIGIN}/items/{uuid}"


def search_url(handle):
    institutional_handle(handle)
    return f"{ORIGIN}/search?{urlencode({'query': handle})}"


def source_link(item, handle):
    uuid = item_uuid(item.get("uuid"))
    uri = institutional_handle(handle)
    entries = item.get("metadata", {}).get("dc.identifier.uri", [])
    declared = next((uri for entry in entries if isinstance(entry, dict)
                     and entry.get("value") == uri), None)
    return {"repository_uuid": uuid, "institutional_uri": declared}


def resolve_link(handle, source, audit):
    fallback = institutional_handle(handle)
    uuid = item_uuid(source.get("repository_uuid"))
    if audit:
        uuid = item_uuid(audit.get("repository_uuid")) or uuid
        allowed = {fallback, search_url(handle)}
        if uuid:
            allowed.add(item_url(uuid))
        url = audit.get("url")
        status = audit.get("status")
        if url in allowed and status in {"valid", "invalid", "unverifiable"}:
            return url, uuid, status
    return item_url(uuid) if uuid else fallback, uuid, "unverifiable"


class CitationPage(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.titles = []
        self.page_title = ""
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "meta" and attrs.get("name", "").lower() == "citation_title":
            self.titles.append(attrs.get("content", ""))

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.page_title += data


def title_key(title):
    return " ".join(unicodedata.normalize("NFC", title).casefold().split())


def verify_page(url, final_url, status, html, title, uuid):
    if status != 200:
        return "invalid", f"http_{status}"
    if final_url != url and (not uuid or final_url != item_url(uuid)):
        return "invalid", "unexpected_redirect"
    parser = CitationPage()
    parser.feed(html)
    if not parser.titles:
        if re.search(r"\b(?:404|410|error|not found|no encontrado|no encontrada)\b",
                     parser.page_title, re.I):
            return "invalid", "error_page"
        return "unverifiable", "missing_citation_metadata"
    if title_key(title) not in {title_key(value) for value in parser.titles}:
        return "invalid", "citation_title_mismatch"
    if uuid and uuid not in html:
        return "unverifiable", "missing_uuid"
    return "valid", "matching_item_citation"


def check_page(url, title, uuid):
    try:
        request = Request(url, headers={"Accept": "text/html", "User-Agent": "NEXO-CIENCIA academic link audit/0.1"})
        with urlopen(request, timeout=25) as response:
            html = response.read(4_000_000).decode("utf-8", errors="replace")
            status, reason = verify_page(url, response.url, response.status, html, title, uuid)
            return {"status": status, "reason": reason, "http_status": response.status}
    except HTTPError as exc:
        status = "invalid" if exc.code in (404, 410) else "unverifiable"
        return {"status": status, "reason": f"http_{exc.code}", "http_status": exc.code}
    except (URLError, TimeoutError, OSError) as exc:
        return {"status": "unverifiable", "reason": type(exc).__name__, "http_status": None}
