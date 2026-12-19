"""Repeatable offline gate-change and coffee comparisons, via signed HTTP progress."""

import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend import main


class LiveOptionsTest(unittest.TestCase):
    def setUp(self):
        root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(patch.object(main, "DB", root / "live.sqlite"))
        self.enterContext(patch.dict(os.environ, {"RBCC_OFFLINE": "1"}, clear=True))
        self.client = self.enterContext(TestClient(main.app))
        self.client.post("/api/auth/guest").raise_for_status()
        self.trip = {
            "gate": "B268", "origin": "3F", "bag": False, "island": "G",
            "start_at": "2026-12-20T13:35:00+08:00", "cutoff_at": "2026-12-20T14:45:00+08:00",
        }
        self.plan = self.post("plan", self.trip)
        self.pos = self.frame(self.trip, self.plan)

    def post(self, endpoint, body, status=200):
        response = self.client.post("/api/v2/t2/" + endpoint, json=body)
        self.assertEqual(response.status_code, status, response.text[:350])
        return response.json()

    @staticmethod
    def frame(trip, result, spent=1692, delay=0):
        return {"trip": trip, "progress": {
            "route_sig": result["route_sig"], "stages": result["stages"],
            "spent_s": spent, "delay_s": delay,
        }}

    def test_gate_and_delayed_break(self):
        new = self.post("recalculate", {**self.pos, "gate_event": "B155"})
        self.assertEqual(new["trip"]["island"], "G")
        stages = new["result"]["stages"]
        self.assertEqual([s["next_floor"] for s in stages if s["next_floor"]], ["2F", "3F", "4F"])
        self.assertEqual(sum(s["kind"] == "security" for s in stages), 1)
        at_new = self.frame(**new)
        initial = self.post("coffee-options", at_new)["options"]
        self.assertEqual([p["minutes"] for p in initial], [20, 5, 0])
        self.assertEqual(initial[0]["margin_s"], 608)
        saved = self.post("recalculate", {**at_new, "proposal": initial[0]["token"]})
        waiting = self.frame(**saved, delay=900)
        options = self.post("coffee-options", waiting)["options"]
        self.assertEqual([p["margin_s"] for p in options], [-292, 608, 920])
        self.post("recalculate", {**waiting, "proposal": options[0]["token"]}, 409)
        # A few seconds reading the comparison must not invalidate a stationary
        # traveler. The ETA is refreshed when the decision is applied.
        for index, margin in [(1, 604), (2, 916)]:
            updated = self.post("recalculate", {
                **self.frame(**saved, delay=904), "proposal": options[index]["token"],
            })
            self.assertEqual(updated["trip"]["gate"], "B155")
            self.assertEqual(updated["result"]["schedule"]["margin_s"], margin)
            self.assertEqual([s["minutes"] for s in updated["trip"]["stops"]], [5] if index == 1 else [])

    def test_reject_invalid_and_outdated_actions(self):
        self.post("recalculate", {**self.pos, "gate_event": "A145"}, 422)
        self.post("recalculate", {**self.pos, "gate_event": "B268"}, 409)
        self.post("recalculate", {**self.pos, "gate_event": "B155", "finish_stop": True}, 422)
        token = self.post("coffee-options", self.pos)["options"][1]["token"]
        new = self.post("recalculate", {**self.pos, "gate_event": "B155"})
        self.post("recalculate", {**self.frame(**new), "proposal": token}, 409)
        moved = self.frame(self.trip, self.plan, spent=1693)
        self.post("recalculate", {**moved, "proposal": token}, 409)
        closed = self.frame(self.trip, self.plan, delay=4200-1692)
        self.post("recalculate", {**closed, "proposal": token}, 409)
        self.post("recalculate", {**closed, "gate_event": "B155"}, 409)
        self.post("coffee-options", closed, 409)
        tampered = self.frame(self.trip, self.plan)
        tampered["progress"]["stages"][0]["walk_s"] += 1
        self.post("coffee-options", tampered, 409)

    def test_outdoor_events_rebuild_indoor_plan_and_cross_midnight(self):
        trip = {**self.trip, "start_at": "2026-12-20T22:35:00+08:00",
                "cutoff_at": "2026-12-20T23:45:00+08:00"}
        changed = self.post("recalculate", {"trip": trip, "gate_event": "B155"})
        self.assertEqual(changed["trip"]["gate"], "B155")
        self.assertEqual(changed["trip"]["cutoff_at"], trip["cutoff_at"])
        self.assertEqual(changed["result"]["stages"][-1]["floor"], "4F")
        later = self.post("recalculate", {"trip": changed["trip"], "flight_delay_min": 30})
        self.assertEqual(later["trip"]["cutoff_at"], "2026-12-21T00:15:00+08:00")
        self.assertEqual(later["trip"]["start_at"], trip["start_at"])
        self.assertEqual(later["result"]["schedule"], self.post("plan", later["trip"])["schedule"])
        self.assertIsNotNone(later["result"]["schedule"]["evidence"]["latest_full_at"])

    def test_explicit_cutoff_extension_keeps_signed_walk_and_wait(self):
        waiting = self.frame(self.trip, self.plan, delay=67)
        later = self.post("recalculate", {**waiting, "flight_delay_min": 30})
        self.assertEqual(later["trip"]["cutoff_at"], "2026-12-20T15:15:00+08:00")
        result = later["result"]
        self.assertNotEqual(result["route_sig"], self.plan["route_sig"])
        self.assertEqual(result["stages"], self.plan["stages"])
        schedule = result["schedule"]
        self.assertEqual(schedule["margin_s"], self.plan["schedule"]["margin_s"] + 1800 - 67)
        self.assertEqual(schedule["evidence"]["delay_s"], 67)
        self.assertEqual(schedule["evidence"]["remaining_s"], schedule["elapsed_s"] - 1692)
        self.assertIsNone(schedule["evidence"]["latest_full_at"])
        self.post("recalculate", {**waiting, "trip": later["trip"], "gate_event": "B155"}, 409)
        changed = self.post("recalculate", {**self.frame(**later, delay=67), "gate_event": "B155"})
        self.assertEqual(changed["trip"]["cutoff_at"], later["trip"]["cutoff_at"])

    def test_arrived_gate_change_restarts_at_old_gate_after_extension(self):
        elapsed = self.plan["schedule"]["elapsed_s"]
        delay = 4200 - elapsed
        at_gate = self.frame(self.trip, self.plan, spent=elapsed, delay=delay)
        self.post("recalculate", {**at_gate, "gate_event": "B155"}, 409)
        later = self.post("recalculate", {**at_gate, "flight_delay_min": 60})
        self.assertEqual(later["result"]["schedule"]["margin_s"], 3600)
        current = self.frame(**later, spent=elapsed, delay=delay)
        self.post("coffee-options", current, 422)
        changed = self.post("recalculate", {**current, "gate_event": "B155"})
        prefix = len(self.plan["stages"])
        stages = changed["result"]["stages"]
        self.assertEqual(stages[prefix]["path_xz"][0], self.plan["stages"][-1]["path_xz"][-1])
        self.assertEqual(sum(s["kind"] == "security" for s in stages), 1)
        self.assertEqual(sum(s["kind"] == "gate" for s in stages), 1)
        self.assertEqual(stages[-1]["floor"], "4F")
        self.assertGreater(changed["result"]["schedule"]["evidence"]["remaining_s"], 0)

    def test_delay_must_be_an_explicit_single_event(self):
        for invalid in (0, -1, 181, True, 1.5, "10"):
            self.post("recalculate", {**self.pos, "flight_delay_min": invalid}, 422)
        for other in ({"gate_event": "B155"}, {"traffic_event": "default"}, {"finish_stop": True}):
            self.post("recalculate", {**self.pos, "flight_delay_min": 10, **other}, 422)

    def test_gate_event_keeps_preference_and_completed_controls(self):
        before = self.post("coffee-options", self.pos)["options"][1]
        cafe = self.post("recalculate", {**self.pos, "proposal": before["token"]})
        new = self.post("recalculate", {**self.frame(**cafe), "gate_event": "B155"})
        self.assertEqual(new["trip"]["stops"], cafe["trip"]["stops"])
        self.assertEqual(sum(s["kind"] == "cafe" for s in new["result"]["stages"]), 1)
        self.assertEqual(new["result"]["stages"][:6], self.plan["stages"][:6])
        self.post("recalculate", {**self.frame(**new), "gate_event": "B155"}, 409)

    def test_gate_change_uses_same_desk_in_chat_and_live(self):
        event = self.post("recalculate", {**self.pos, "gate_event": "B155"})
        reply = self.post("ask", {**self.pos, "question": "登机口改到 B155", "locale": "en"})
        card = reply["proposals"][0]
        self.assertIn("Gate B155", card["summary"])
        self.assertIn("confirm", reply["answer"])
        updated = self.post("recalculate", {**self.pos, "proposal": card["token"]})
        self.assertEqual(updated["trip"], event["trip"])
        self.assertEqual(updated["result"]["stages"], event["result"]["stages"])
        self.assertEqual(updated["trip"]["island"], "G")

    def test_switch_language_without_losing_urgent_stop(self):
        first = self.post("ask", {**self.pos, "question": "我现在就要上厕所", "locale": "en"})
        self.assertIn("restroom", first["answer"])
        self.assertTrue(first["local"])
        self.assertIn("Restroom", first["proposals"][0]["summary"])
        token = first["proposals"][0]["token"]
        follow = self.post("ask", {
            **self.pos, "question": "compare options", "locale": "zh",
            "selected": first["selected"], "candidates": [token],
        })
        self.assertIn("对比", follow["answer"])
        self.assertIn("卫生间", follow["proposals"][0]["summary"])
        self.assertEqual(follow["proposals"][0]["priority"], first["priority"])
        self.assertTrue(self.post("recalculate", {**self.pos, "proposal": token})["trip"]["stops"][0]["urgent"])
