import unittest

from backend.navigation import knowledge


class T2Knowledge(unittest.TestCase):
    def test_check_both_models_without_overwriting_a_gate(self):
        web, study = knowledge._gates()
        self.assertEqual((len(web), len(study)), (70, 89))
        self.assertEqual(len(web.keys() & study.keys()), 49)
        self.assertEqual({k for k in web.keys() & study.keys() if web[k] != study[k]},
                         {f"A{i}" for i in range(145, 155)})
        hit = knowledge.search("A145 这个登机口在几楼？")[0]
        self.assertIn("3F", hit["excerpt"])
        self.assertIn("4F", hit["excerpt"])
        self.assertIn("实测", hit["excerpt"])
        self.assertIn("B253", knowledge.search("What floor is my gate on?", "B253")[0]["excerpt"])
        self.assertIn("均未收录", knowledge.search("B998 在几楼")[0]["excerpt"])

    def test_all_exported_amenities_have_stop_types_and_labels(self):
        from typing import get_args

        from backend.navigation import agent_tools, proposals, t2
        kinds = {p["kind"] for p in t2.graph()["amenities"]}
        self.assertEqual(kinds, set(get_args(agent_tools.FacilityKind)))
        self.assertEqual(kinds, set(proposals.STOPS))

    def test_specific_evidence_and_scope(self):
        self.assertIn("国际", knowledge.search("登机流程", "A152")[0]["title"])
        self.assertIn("国内", knowledge.search("登机流程", "B268")[0]["title"])
        self.assertIn("轮椅", knowledge.search("step-free route")[0]["title"])
        self.assertEqual(knowledge.search("托运行李限重多少公斤？"), [])
        self.assertIsNone(knowledge.LIMITS.search("How much time do I have for coffee?"))
        same = knowledge.search("A 和 B 这两层长得那么像吗？")[0]
        self.assertIn("同一外轮廓", same["excerpt"])
        self.assertIn("3F", knowledge.search("A145 在 4F 吗")[0]["excerpt"])
        self.assertEqual(knowledge.search("没什么"), [])
        self.assertEqual(knowledge.search("Can I get a visa?"), [])
