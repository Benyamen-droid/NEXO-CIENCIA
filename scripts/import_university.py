"""Build a bounded, school-balanced UNA Puno research sample from public DSpace metadata."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import json
from pathlib import Path
from urllib.parse import urlencode

from scripts.import_unap import BASE, SCOPE, fetch_json, normalize

PILOT = Path("data/local/audit-20261222T041938409156Z/records.jsonl")
OUTPUT = Path("data/local/university/records.jsonl")
ROOTS = {"916aba0a-a658-4dde-acd5-a9d172c81390": "Pregrado",
         "0430204c-d326-4251-8f13-3ce4a24efa8f": "Posgrado",
         "7f2d683d-4ac9-40e7-ae25-870915903819": "Investigación FEDU",
         "52bcc88c-2f3d-4ca6-87ed-4328419ab3cc": "Docentes investigadores"}


def children(uuid):
    response = fetch_json(BASE + f"core/communities/{uuid}/subcommunities?size=100")
    if response["page"]["totalPages"] > 1:
        raise ValueError("Community inventory exceeds page size")
    return response.get("_embedded", {}).get("subcommunities", [])


def academic_scopes():
    scopes = []
    for uuid, label in ROOTS.items():
        branches = children(uuid)
        if not branches:
            scopes.append({"uuid": uuid, "name": label, "area": label})
        for branch in branches:
            schools = children(branch["uuid"])
            for school in schools or [branch]:
                scopes.append({"uuid": school["uuid"], "name": " ".join(school["name"].split()),
                               "area": branch["name"] if schools else label})
    return scopes


def collect(scope, limit, at):
    query = urlencode({"scope": scope["uuid"], "size": limit, "page": 0})
    result = fetch_json(BASE + "discover/search/objects?" + query)["_embedded"]["searchResult"]
    rows = []
    invalid = 0
    for obj in result.get("_embedded", {}).get("objects", []):
        try:
            item = obj["_embedded"]["indexableObject"]
            row = normalize(item, scope["name"], at, scope["uuid"])
            if not row["repository_uuid"]:
                raise ValueError("missing UUID")
            rows.append(row)
        except (KeyError, ValueError, TypeError):
            invalid += 1
    return rows, {"available": result["page"]["totalElements"], "received": len(rows), "invalid": invalid}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--per-school", type=int, default=12, choices=range(1, 51))
    args = parser.parse_args()
    scopes = academic_scopes()
    at = datetime.now(timezone.utc).isoformat()
    records = {}
    for line in PILOT.read_text(encoding="utf-8").splitlines():
        row = json.loads(line)
        records[row["persistent_id"]] = row
    old_links = json.loads(PILOT.with_name("repository-links.json").read_text(encoding="utf-8"))["items"]
    print(f"Academic scopes: {len(scopes)}; retained pilot: {len(records)}", flush=True)

    def fetch(scope):
        if scope["uuid"] == SCOPE:
            return [], {"retained": len(records)}
        return collect(scope, args.per_school, at)

    with ThreadPoolExecutor(max_workers=4) as pool:
        for scope, (rows, stats) in zip(scopes, pool.map(fetch, scopes)):
            added = 0
            for row in rows:
                if row["persistent_id"] not in records:
                    records[row["persistent_id"]] = row
                    added += 1
            scope.update(stats, added=added)
            print(f"{scope['name']}: {added} added", flush=True)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    files = {
        "scope.json": json.dumps({"checked_at": at, "scopes": scopes, "sample_size": len(records),
                                  "per_school": args.per_school}, ensure_ascii=False, indent=2),
        "repository-links.json": json.dumps({"items": old_links}, ensure_ascii=False, indent=2),
        "records.jsonl": "\n".join(json.dumps(row, ensure_ascii=False) for row in records.values()),
    }
    for name, content in files.items():
        path = OUTPUT.with_name(name)
        temporary = path.with_suffix(".tmp")
        temporary.write_text(content + "\n", encoding="utf-8")
        temporary.replace(path)
    print(f"Total: {len(records)}", flush=True)


if __name__ == "__main__":
    main()
