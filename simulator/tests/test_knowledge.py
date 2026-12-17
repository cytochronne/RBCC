"""Validate the airport publications without a product backend or model."""

import json
import re
import shutil
import tempfile
import unittest
from itertools import combinations
from pathlib import Path

from knowledge import ROOT, load_documents

DATA = ROOT.parent / "data"
AIRPORT = json.loads((DATA / "airport.json").read_text(encoding="utf8"))
PROCESSES = json.loads((DATA / "catalog.json").read_text(encoding="utf8"))["processes"]


def validate(root):
    docs = load_documents(root)
    for m, text in docs:
        name = m["document_id"]
        for key in ("terminal", "airport_id"):
            if m[key] != AIRPORT[key]:
                raise ValueError(f"{name}: {key}")
        for fid in m["facility_ids"]:
            if fid not in AIRPORT["facilities"] or fid not in text:
                raise ValueError(f"{name}: facility_ids {fid}")
        sections = re.split(r"(?m)^##+ ", text)[1:]
        if not sections or any(not x.partition("\n")[2].strip() for x in sections):
            raise ValueError(f"{name}: empty section")
    for (a, _), (b, _) in combinations(docs, 2):
        if a["document_id"] != b["document_id"]:
            continue
        if max(a["effective_from"], b["effective_from"]) < min(
            item["effective_until"] or "9999-12-31" for item in (a, b)
        ):
            raise ValueError(f"{a['document_id']}: overlapping effective_from")
    return docs


class Knowledge(unittest.TestCase):
    def test_publications(self):
        docs = validate(ROOT)
        self.assertTrue({f"YG-00{i}" for i in range(2, 7)} <= {m["document_id"] for m, _ in docs})
        for m, text in docs:
            if m["document_id"] not in ("YG-002", "YG-003"):
                continue
            (kind,) = m["flight_types"]
            self.assertEqual("immigration" in PROCESSES[kind], "IM01" in m["facility_ids"])
            terms = {
                "checkin": "值机",
                "bag_drop": "托运",
                "security": "安检",
                "immigration": "出境检查",
                "gate": "登机口",
                "boarding": "检票",
            }
            first_section = text.split("## ")[1]
            positions = [first_section.index(terms[k]) for k in PROCESSES[kind] if k in terms]
            self.assertEqual(positions, sorted(positions))

    def test_invalid_copies(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "guides"
            shutil.copytree(ROOT, root)
            manifest = root / "metadata.json"
            items = json.loads(manifest.read_text(encoding="utf8"))
            item = items[1]
            other = dict(item, path="another.md", version="2.0")
            shutil.copy(root / item["path"], root / other["path"])
            for changes, field in [
                ({"path": "missing.md"}, "path"),
                ({"facility_ids": ["BAD"]}, "facility_ids"),
                ({}, "effective_from"),
            ]:
                manifest.write_text(json.dumps(items + [other | changes]), encoding="utf8")
                with self.subTest(field=field), self.assertRaisesRegex(
                    ValueError, f"{item['document_id']}: .*{field}"
                ):
                    validate(root)
