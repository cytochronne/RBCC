"""Offline retrieval quality and publication lifecycle, with private temporary corpora."""

import json
import shutil
import tempfile
import unittest
from pathlib import Path

from backend.knowledge import ROOT, scope_for, search_airport_policy


class Retrieval(unittest.TestCase):
    def setUp(self):
        self.scope = scope_for("FL001")
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name) / "knowledge"
        shutil.copytree(ROOT, self.root)
        self.path = self.root / "metadata.json"
        self.data = json.loads(self.path.read_text(encoding="utf8"))
        self.intl = next(m for m in self.data if m["document_id"] == "YG-003")

    def search(self, query="要检查护照吗", **changes):
        return search_airport_policy(query, self.scope | changes, self.root)

    def save(self):
        self.path.write_text(json.dumps(self.data), encoding="utf8")

    def test_first_three_chapters(self):
        cases = [
            ("FL006", "YG-002", "国内出发流程", ["国内出发流程", "有哪些乘机手续"]),
            (
                "FL006",
                "YG-002",
                "出境检查",
                ["Is there passport control?", "需要护照吗", "过边检吗"],
            ),
            (
                "FL001",
                "YG-003",
                "出境检查",
                ["Do I need a passport?", "是否会有护照检查", "国际出发要过边检吗"],
            ),
            ("FL001", "YG-003", "国际出发流程", ["国际航班出发流程", "有哪些登机流程"]),
            ("FL001", "YG-004", "行李托运", ["托运要准备什么", "在哪里托行李"]),
            (
                "FL001",
                "YG-004",
                "托运截止",
                ["When does bag drop close?", "托运最晚时间", "托运截止是什么意思"],
            ),
            (
                "FL001",
                "YG-005",
                "安检准备",
                ["What should I show at security?", "安检需要什么证件", "过安全检查带什么"],
            ),
            (
                "FL001",
                "YG-006",
                "轮椅协助",
                ["Where can I get wheelchair assistance?", "轮椅协助怎么申请", "行动不便去哪咨询"],
            ),
            ("FL001", "YG-006", "无台阶通行", ["Step-free route", "无台阶通行", "如何避开楼梯"]),
        ]
        for flight, doc, title, questions in cases:
            for text in questions:
                with self.subTest(query=text):
                    result = self.search(text, **scope_for(flight))
                    self.assertEqual(result["status"], "ok")
                    self.assertIn(
                        (doc, title), [(h["document_id"], h["chapter"]) for h in result["hits"][:3]]
                    )

    def test_no_evidence_and_context(self):
        for text in [
            "办签证费用",
            "托运行李限重",
            "预约轮椅要提前几小时",
            "轮椅免费吗",
            "充电宝能过安检吗",
            "贵宾厅",
            "Is wheelchair assistance free?",
            "What is the checked baggage allowance?",
            "Can I bring liquids through security?",
        ]:
            self.assertEqual(self.search(text)["status"], "no_evidence", text)
        self.assertEqual(self.search(flight_type=None)["status"], "needs_context")
        for changes in [dict(terminal="T2"), dict(airport_id="ABC"), dict(authority="airline")]:
            self.assertEqual(self.search(**changes)["hits"], [])

    def test_time_airline_and_cache(self):
        self.intl.update(
            published_on="2026-12-16",
            effective_from="2026-12-15",
            effective_until="2026-12-18",
            authority="airline",
            airline="云翼航空",
        )
        self.save()
        self.assertEqual(self.search(date="2026-12-15")["hits"], [])
        self.assertEqual(self.search(date="2026-12-16")["status"], "ok")
        self.assertEqual(self.search(date="2026-12-18")["hits"], [])
        self.assertEqual(self.search(airline="其他航司")["hits"], [])
        self.assertEqual(self.search(airline=None)["status"], "needs_context")
        self.intl.update(effective_from="2026-12-17")
        self.save()
        self.assertEqual(self.search(date="2026-12-16")["hits"], [])
        source = self.root / self.intl["path"]
        source.write_text(source.read_text(encoding="utf8") + "\n更新了章节。", encoding="utf8")
        self.assertIn("更新了章节", self.search()["hits"][0]["text"])
        self.data.remove(self.intl)
        self.save()
        self.assertEqual(self.search()["hits"], [])

    def test_conflict_and_broken_index(self):
        other = self.intl | {"version": "2.0", "path": "another.md"}
        self.data.append(other)
        original = (self.root / self.intl["path"]).read_text(encoding="utf8")
        (self.root / other["path"]).write_text(
            original.replace("出示护照", "无需护照"), encoding="utf8"
        )
        self.save()
        self.assertEqual(self.search()["status"], "conflict")
        self.path.write_text("{invalid", encoding="utf8")
        with self.assertLogs("backend.knowledge", level="WARNING"):
            self.assertEqual(self.search()["status"], "unavailable")
