"""Portable reader for the simulator's versioned Markdown publications."""

import json
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def load_documents(root=ROOT):
    manifest = json.loads((root / "metadata.json").read_text(encoding="utf8"))
    if not isinstance(manifest, list) or not manifest:
        raise ValueError("metadata.json: empty or invalid catalog")
    seen = set()
    documents = []
    for entry in manifest:
        doc_id = entry["document_id"]
        try:
            key = (doc_id, entry["version"])
            path = (root / entry["path"]).resolve()
            if (
                not path.is_relative_to(root.resolve())
                or path.suffix != ".md"
                or not path.is_file()
            ):
                raise ValueError("path")
            if key in seen or path in seen:
                raise ValueError("duplicate version or path")
            seen.update([key, path])
            if entry["is_mock"] is not True:
                raise ValueError("is_mock")
            for field in ("title", "version", "document_id", "airport_id", "terminal", "authority"):
                if not isinstance(entry[field], str) or not entry[field].strip():
                    raise ValueError(field)
            if not entry["flight_types"] or not set(entry["flight_types"]) <= {
                "domestic",
                "international",
            }:
                raise ValueError("flight_types")
            if entry["authority"] == "airline" and not entry["airline"]:
                raise ValueError("airline")
            if not isinstance(entry["facility_ids"], list):
                raise ValueError("facility_ids")
            date.fromisoformat(entry["published_on"])
            start = date.fromisoformat(entry["effective_from"])
            if entry["effective_until"] is not None and start >= date.fromisoformat(
                entry["effective_until"]
            ):
                raise ValueError("effective_until")
            text = path.read_text(encoding="utf8")
            if (
                not text.startswith("# " + entry["title"] + "\n")
                or "云港国际机场模拟资料，仅供演示" not in text
            ):
                raise ValueError("title or mock label")
            documents.append((entry, text))
        except (KeyError, ValueError, TypeError) as exc:
            raise ValueError(f"{doc_id}: {exc}") from exc
    return documents
