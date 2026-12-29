"""Fixtures enteramente sintéticos; no contienen datos de personas reales."""

import json
import unittest
from urllib.error import URLError
from urllib.parse import parse_qs, urlsplit

from scripts.import_unap import LICENSE, SCOPE, normalize, run_import
from scripts.unap_links import item_url, resolve_link, verify_page


def item(handle="20.500.14082/123", title="  Título   de prueba "):
    return {"type": "item", "handle": handle, "metadata": {
        "dc.title": [{"value": title}],
        "dc.contributor.author": [{"value": "Autor Sintético"}],
        "dc.contributor.advisor": [{"value": "Asesor Sintético"}],
        "dc.description.abstract": [{"value": "Texto con contacto ejemplo@example.invalid y DNI 12345678."}],
        "dc.subject": [{"value": "Algoritmos"}, {"value": "Algoritmos"}],
        "dc.date.issued": [{"value": "2024-05-01"}],
        "dc.language.iso": [{"value": "SPA"}],
        "dc.type": [{"value": "Tesis"}],
        "dc.rights.uri": [{"value": "https://creativecommons.org/licenses/by/4.0/"}],
        "renati.author.dni": [{"value": "99999999"}],
        "renati.advisor.pasaporte": [{"value": "FAKE1234"}],
        "dc.contributor.email": [{"value": "otro@example.invalid"}],
    }}


NAME = "Escuela Profesional de Ingeniería de Sistemas"


def wrapped(record):
    return {"_embedded": {"indexableObject": record}}


def source(pages, name=NAME):
    def fetch(url):
        if "/core/communities/" in url:
            return {"uuid": SCOPE, "type": "community", "name": name}
        if "/discover/search/objects?" not in url:
            raise AssertionError("unexpected request")
        params = parse_qs(urlsplit(url).query)
        assert params["scope"] == [SCOPE]
        page = int(params["page"][0])
        return {"_embedded": {"searchResult": {"_embedded": {"objects": pages[page]},
                "page": {"number": page, "totalPages": len(pages),
                         "totalElements": sum(map(len, pages))}}}}
    return fetch


class NormalizationTests(unittest.TestCase):
    def test_institutional_uuid_retained_and_link_resolved(self):
        record = item()
        uuid = "755600af-da4f-4b0c-ad9d-ad4ed50af468"
        record["uuid"] = uuid
        record["metadata"]["dc.identifier.uri"] = [
            {"value": "https://repositorio.unap.edu.pe/handle/20.500.14082/123"}]
        result = normalize(record, NAME, "fixture")
        self.assertEqual(result["repository_uuid"], uuid)
        self.assertEqual(result["institutional_uri"], record["metadata"]["dc.identifier.uri"][0]["value"])
        self.assertEqual(resolve_link("20.500.14082/123", result, None),
                         (item_url(uuid), uuid, "unverifiable"))
        self.assertEqual(resolve_link("20.500.14082/123", result,
                         {"repository_uuid": uuid, "url": "https://example.invalid/", "status": "valid"})[0],
                         item_url(uuid))

    def test_http_200_without_matching_citation_is_not_valid(self):
        uuid = "755600af-da4f-4b0c-ad9d-ad4ed50af468"
        url = item_url(uuid)
        self.assertEqual(verify_page(url, url, 200, "<title>Error</title>", "Título", uuid)[0], "invalid")
        self.assertEqual(verify_page(url, url, 200, "<title>DSpace</title>", "Título", uuid)[0], "unverifiable")
        self.assertEqual(verify_page(url, url, 200, '<meta name="citation_title" content="Otro">', "Título", uuid)[0], "invalid")
        self.assertEqual(verify_page(url, url, 200, '<meta name="citation_title" content="Título">' + uuid, "Título", uuid)[0], "valid")
        self.assertEqual(verify_page(url, url, 404, "", "Título", uuid)[0], "invalid")
    def test_normalization_and_privacy(self):
        result = normalize(item(), NAME, "fixture")
        self.assertEqual(result["title"], "Título de prueba")
        self.assertEqual(result["year"], 2024)
        self.assertEqual(result["language"], "spa")
        self.assertEqual(result["keywords"], ["Algoritmos"])
        self.assertEqual(result["authors"], ["Autor Sintético"])
        self.assertEqual(result["advisors"], ["Asesor Sintético"])
        self.assertEqual(result["persistent_id"], "hdl:20.500.14082/123")
        self.assertEqual(result["original_url"], "https://hdl.handle.net/20.500.14082/123")
        self.assertEqual(result["metadata_license"], LICENSE)
        self.assertEqual(result["document_license"], "https://creativecommons.org/licenses/by/4.0/")
        serialized = json.dumps(result)
        for private in ("example.invalid", "12345678", "99999999", "FAKE1234", "renati.author"):
            self.assertNotIn(private, serialized)

    def test_missing_fields_remain_missing(self):
        result = normalize({"type": "item", "handle": "20.500.14082/456",
                            "metadata": {"dc.title": [{"value": "Ejemplo"}]}}, NAME, "fixture")
        self.assertIsNone(result["year"])
        self.assertIsNone(result["abstract"])
        self.assertIsNone(result["document_license"])
        self.assertEqual(result["advisors"], [])

    def test_reject_foreign_handle_or_missing_title(self):
        for record in (item("20.500.99999/123"), item(title=" ")):
            with self.assertRaises(ValueError):
                normalize(record, NAME, "fixture")

    def test_uri_fallback(self):
        record = item(None)
        record["metadata"]["dc.identifier.uri"] = [
            {"value": "https://repositorio.unap.edu.pe/handle/20.500.14082/123"}]
        self.assertEqual(normalize(record, NAME, "fixture")["persistent_id"],
                         "hdl:20.500.14082/123")


class ImportTests(unittest.TestCase):
    def test_counts_duplicates_missing_and_invalid(self):
        record = item()
        record["metadata"].pop("dc.description.abstract")
        records, quality = run_import(4, source([[
            wrapped(record), wrapped(record), wrapped(item("invalid")), wrapped(item("20.500.14082/456"))
        ]]))
        self.assertEqual(len(records), 2)
        self.assertEqual((quality["received"], quality["valid"], quality["duplicates"], quality["invalid"]),
                         (4, 2, 1, 1))
        self.assertEqual(quality["missing"]["abstract"], 1)
        self.assertTrue(quality["completed"])

    def test_scope_rejected(self):
        records, result = run_import(1, source([], "Otra facultad"))
        self.assertEqual(records, [])
        self.assertFalse(result["completed"])

    def test_network_error_not_success(self):
        def fail(_):
            raise URLError(OSError(11001, "synthetic DNS failure"))
        records, result = run_import(100, fail)
        self.assertEqual(records, [])
        self.assertFalse(result["completed"])
        self.assertEqual(result["received"], 0)
        self.assertTrue(result["errors"])

    def test_limit_and_multiple_pages(self):
        for invalid in (0, 251):
            with self.assertRaises(ValueError):
                run_import(invalid)
        pages = [[wrapped(item(f"20.500.14082/{i}")) for i in range(1, 51)],
                 [wrapped(item(f"20.500.14082/{i}")) for i in range(51, 101)]]
        records, result = run_import(100, source(pages))
        self.assertEqual(len(records), 100)
        self.assertEqual(result["pages"], 2)
        self.assertTrue(result["completed"])


if __name__ == "__main__":
    unittest.main()
