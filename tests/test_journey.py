"""Full product API integration tests, isolated from personal sessions."""

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend import main
from backend.airport import seconds


class Journey(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        db = patch.object(main, "DB", Path(temp.name) / "demo.sqlite")
        db.start()
        self.addCleanup(db.stop)
        env = patch.dict(os.environ, {"RBCC_LLM_URL": "", "RBCC_AGENT_ENABLED": "1"})
        env.start()
        self.addCleanup(env.stop)
        self.client = TestClient(main.app)
        self.addCleanup(self.client.close)
        self.state = self.client.post("/api/journeys").json()
        self.path = "/api/journeys/" + self.state["id"]

    def command(self, action, expected=200, **args):
        res = self.client.post(
            self.path + "/commands",
            json=dict(revision=self.state["revision"], action=action, args=args),
        )
        self.assertEqual(res.status_code, expected, res.text[:350])
        if expected == 200:
            self.state = res.json()
        return self.state

    def event(self, task, kind):
        return next(
            e for e in self.state["plan"]["events"] if e["task"] == task and e["kind"] == kind
        )

    def test_preview_reversible(self):
        original = self.state["plan"]
        self.command("preview")
        self.command("advance", at=seconds("14:00"))
        self.assertFalse(self.state["boarded"])
        self.assertEqual(self.state["done"], [])
        self.command("advance", at=seconds("12:33"))
        self.command("delay", minutes=70)
        self.assertEqual(self.state["status"], "late")
        self.command("accept", 422)
        self.command("plan")
        self.assertEqual(self.state["plan"], original)
        self.command("live")
        self.assertEqual(self.state["now"], seconds(self.state["profile"]["start"]))
        self.assertEqual(self.state["done"], [])

    def switch_gate(self):
        self.command(
            "profile",
            activities=[
                dict(
                    type="charge",
                    id="stop",
                    duration_min=46,
                    min_duration_min=5,
                    after=["security"],
                )
            ],
        )
        before = self.state["plan"]["activities"][0]["duration_s"]
        s = self.command("gate", gate="G02")
        self.assertEqual(s["gate"], "G02")
        self.assertEqual(s["done"], [])
        self.assertEqual(s["plan"]["activities"][0]["duration_s"], before)
        self.assertLess(s["proposal"]["activities"][0]["duration_s"], before)
        return s

    def test_gate_switch_and_reminder(self):
        s = self.switch_gate()
        self.command("gate", 422)
        self.command("next", 422)
        self.command("accept")
        self.assertEqual(self.state["plan"]["plan_version"], s["proposal"]["plan_version"])
        end = self.event("stop", "stay")["end"]
        self.command("advance", at=seconds("14:00"))
        self.assertEqual(self.state["now"], end)
        self.assertEqual(self.state["reminded"], ["stop"])
        self.assertIn("Charging", self.state["messages"][-1]["text"])
        self.command("next")
        self.assertFalse(self.state["boarded"])
        self.command("next")
        self.assertEqual(self.state["status"], "boarded")
        self.assertEqual(self.client.get(self.path).json(), self.state)

    def test_decline_retains_gate(self):
        old = self.switch_gate()
        s = self.command("decline")
        self.assertEqual(s["gate"], "G02")
        self.assertEqual(s["plan"], old["plan"])
        self.assertEqual(s["status"], "tight")

    def test_incremental_preview_and_partial_stay(self):
        self.command(
            "whatif",
            upsert_activities=[dict(id="plug", type="charge", duration_min=15, after=["security"])],
        )
        self.command(
            "whatif",
            upsert_activities=[dict(id="second", type="wc", duration_min=3, after=["plug"])],
        )
        self.assertEqual(len(self.state["preview"]["activities"]), 2)
        self.assertEqual(self.state["profile"]["activities"], [])
        self.command("accept")
        self.command("live")
        stay = self.event("plug", "stay")
        self.command("advance", at=stay["start"] + 120)
        self.command("profile", 422, remove_activities=["plug"])
        self.command("gate", gate="G04")
        self.assertEqual(self.state["plan"]["activities"][0]["duration_s"], 900)
        self.assertEqual(
            sum(
                e["duration_s"]
                for e in self.state["plan"]["events"]
                if e["task"] == "plug" and e["kind"] == "stay"
            ),
            900,
        )
        self.command("next")
        self.assertEqual(self.state["now"], stay["end"])
        self.command("next")
        self.assertEqual(self.state["reminded"], ["plug", "second"])
        self.command("profile", 422, upsert_activities=[dict(id="plug", duration_min=22)])

    def test_queue_update(self):
        self.command("live")
        queue = self.event("bag", "queue")
        expected = self.state["plan"]["times"]["bag"]
        s = self.command("advance", at=queue["start"] + 30)
        self.assertEqual(s["active"]["remaining_s"], queue["duration_s"] - 30)
        self.command("profile", speed=1.0)
        self.assertEqual(self.state["plan"]["times"]["bag"], expected)
        s = self.command("observe", minutes=5)
        self.assertEqual(s["active"]["remaining_s"], 300)
        self.assertEqual(self.event("bag", "service")["start"], s["now"] + 300)
        self.assertEqual(s["done"], ["checkin"])
        self.command("next")
        self.assertEqual(self.state["done"], ["checkin", "bag"])
        self.command("advance", 422, at=queue["start"])

    def test_airport_notice_shared_but_other_flight_gate_ignored(self):
        self.command("profile", scenario="DISRUPTION", flight="FL006")
        self.command("live")
        self.command("advance", at=seconds("13:15"))
        s = self.command("advance", at=seconds("13:15"))
        self.assertEqual(s["now"], seconds("12:45"))
        self.assertEqual(s["gate"], "G02")
        self.assertIn("lift", s["messages"][-1]["text"])
        s = self.command("advance", at=seconds("13:15"))
        self.assertEqual(s["gate"], "G02")
        self.assertEqual(s["now"], seconds("13:15"))
        self.assertIsNone(s["proposal"])

    def test_matching_flight_gate_notice(self):
        self.command("profile", scenario="DISRUPTION", flight="FL001", start="11:45")
        self.command("live")
        for at in ("12:10", "12:45", "13:03"):
            s = self.command("advance", at=seconds("13:15"))
            self.assertEqual(s["now"], seconds(at))
        self.assertEqual(s["gate"], "G04")
        self.assertEqual(s["plan"]["steps"][-2]["dst"], "G04")

    def test_actual_confirmation_checks_current_service(self):
        self.command("live")
        s = self.command("confirm", task="security")
        self.assertEqual((s["now"], s["done"]), (seconds(self.state["profile"]["start"]), []))
        self.assertIn("verify", s["messages"][-1]["text"])
        t = self.event("bag", "service")["start"] + 60
        self.command("advance", at=t)
        self.command("confirm", 422, task="bag", at=t + 60)
        s = self.command("confirm", task="bag")
        self.assertEqual((s["now"], s["done"]), (t, ["checkin", "bag"]))
        self.assertEqual(seconds(s["plan"]["times"]["bag"]), t)

    def test_late_cannot_auto_board(self):
        self.command("live")
        self.command("advance", at=self.event("bag", "queue")["start"] + 60)
        s = self.command("observe", minutes=90)
        self.assertEqual(s["status"], "late")
        self.command("advance", at=s["now"] + 20)
        self.assertIsNone(self.state.get("missed"))
        self.assertEqual(self.command("observe", minutes=2)["status"], "ok")
        self.command("observe", minutes=90)
        self.command("advance", at=seconds("14:00"))
        self.assertEqual(self.state["status"], "missed")
        self.assertEqual(self.state["missed"]["task"], "bag")
        self.assertFalse(self.state["boarded"])
        self.command("next", 422)

    def private_trip(self):
        with patch.dict(os.environ, RBCC_WHEELCHAIR="1"):
            self.state = self.client.post("/api/journeys").json()
        self.path = "/api/journeys/" + self.state["id"]

    def test_private_setting_survives_profile_preview_and_reset(self):
        self.private_trip()
        for action in ("profile", "whatif"):
            self.command(action, 422, wheelchair=False)
            self.command(action, 422, _access=False)
        for action, args in [
            ("profile", {"step_free": False}),
            ("whatif", {"speed": 1.1}),
            ("accept", {}),
            ("reset", {}),
        ]:
            s = self.command(action, **args)
            self.assertNotIn("wheelchair", str(s).lower())
            self.assertNotIn("_access", str(s))
            self.assertTrue(main.load(s["id"])["_access"])
            self.assertFalse(any(e.get("type") in ("stairs", "escalator") for e in s["plan"]["events"]))
        self.assertEqual(s["plan"]["activities"], [])
        with main.connect() as db:
            for row in db.execute("SELECT progress FROM decisions WHERE id=?", (s["id"],)):
                self.assertNotIn("wheelchair", row[0])
                self.assertNotIn("_access", row[0])
        s = self.command("profile", activities=[dict(id="help", facility_id="ASST01", duration_min=0)])
        self.assertEqual(s["plan"]["activities"][0]["facility_id"], "ASST01")
        self.assertEqual(self.client.get(self.path).json(), s)

    def test_private_legacy_session_discards_weaker_preview(self):
        self.command("whatif", step_free=False)
        jid = self.state["id"]
        old = main.load(jid)
        old.pop("_access")
        old["profile"]["wheelchair"] = True
        old["preview"]["wheelchair"] = False
        old["messages"].append({"role": "assistant", "text": "No wheelchair route available."})
        with main.connect() as db:
            db.execute("UPDATE journeys SET state=? WHERE id=?", (json.dumps(old), jid))
        s = self.client.get(self.path).json()
        self.assertIsNone(s["preview"])
        self.assertEqual(s["mode"], "plan")
        self.assertNotIn("wheelchair", str(s).lower())
        self.assertNotIn("_access", str(s))
        self.command("reset")
        self.assertTrue(main.load(jid)["_access"])

    def test_planned_stop_with_time_to_spare_is_quiet(self):
        self.command("profile", flight="FL006", online=True, bag=False,
                     activities=[dict(id="plug", facility_id="CH02", after=["security"], duration_min=15)])
        before = self.command("live")["messages"]
        self.command("advance", at=self.event("plug", "stay")["end"])
        self.assertFalse(self.state["reminder"])
        self.assertEqual(self.state["messages"], before)

    def test_manual_movement_is_live_only_and_cannot_skip_controls(self):
        self.command("move", 422, node="T1")
        self.command("preview")
        self.command("move", 422, node="T1")
        self.command("live")
        self.command("move", 422, node="WC01")
        t = self.state["now"]
        s = self.command("move", node="T1")
        self.assertGreater(s["now"], t)
        self.assertEqual(s["active"]["src"], "T1")
        self.assertEqual(s["messages"], [])
        self.command("next")
        s = self.command("move", node="WC01")
        self.assertEqual(s["active"]["src"], "WC01")
        self.assertEqual(s["active"]["task"], "bag")
        self.assertEqual(s["done"], ["checkin"])
        self.assertEqual(s["messages"], [])
        self.assertEqual(self.client.get(self.path).json(), s)
        self.command("next")
        self.command("advance", at=self.event("security", "queue")["start"] + 1)
        self.command("move", 422, node="WC03")
        self.command("move", 422, node="G01")
        s = self.command("move", node="I3")
        self.assertEqual(s["done"], ["checkin", "bag"])
        self.assertEqual(s["active"]["task"], "security")
        self.command("next")
        self.command("move", 422, node="WC03")
        self.command("next")
        s = self.command("move", node="WC03")
        self.assertEqual(s["active"]["task"], "scan")
        self.assertEqual(s["done"], ["checkin", "bag", "security", "border"])

    def test_urgent_detour_warns_once(self):
        self.command("live")
        self.command("advance", at=seconds("13:18"))
        s = self.command("move", node="WC04")
        self.assertIn("Gate scan", s["urgency"])
        self.assertEqual(len(s["messages"]), 1)
        s = self.command("move", node="G1000")
        self.assertEqual(len(s["messages"]), 1)
        self.assertEqual(s["messages"][-1]["text"], s["urgency"])
        self.assertFalse(s["boarded"])

    def test_wheelchair_outage_across_both_floors(self):
        def lifts():
            moves = [e for e in self.state["plan"]["events"] if e["kind"] == "move"]
            self.assertFalse(any(e["type"] in ("stairs", "escalator") for e in moves))
            return [e["src"] for e in moves if e["type"] == "elevator"]

        self.private_trip()
        self.command("profile", online=True, step_free=False)
        self.command("live")
        self.assertEqual(lifts(), ["E2", "E4"])
        s = self.command("closure", station="E2T")
        self.assertTrue({"E2", "E2T"} <= set(s["unavailable"]))
        self.assertEqual(lifts(), ["E1", "E4"])
        self.command("next")
        self.command("closure", station="E4")
        self.assertEqual(lifts(), ["E1", "E3"])
        s = self.command("closure", station="E3T")
        self.assertEqual(s["status"], "blocked")
        self.assertIn("NO_ROUTE", s["plan"]["reason_codes"])
        self.assertNotIn("wheelchair", str(s).lower())
        self.assertFalse(s["plan"]["events"])
        self.command("next", 422)
        s = self.command("closure", station="E3")
        self.assertEqual(s["status"], "ok")
        self.assertEqual(s["done"], ["bag"])
        self.assertEqual(lifts(), ["E1", "E3"])

    def test_blockage_and_recovery(self):
        self.command("live")
        self.command("closure", station="E1")
        s = self.command("closure", station="E2")
        self.assertEqual(s["status"], "blocked")
        self.assertFalse(s["plan"]["events"])
        self.command("next", 422)
        self.command("closure", station="E2")
        self.assertEqual(self.state["status"], "ok")

    def test_skipped_stop_does_not_block_later_replanning(self):
        self.command("profile", online=True)
        self.command(
            "profile",
            activities=[
                dict(
                    id="skip",
                    facility_id="CH02",
                    duration_min=5,
                    required=False,
                    before=["security"],
                )
            ],
        )
        self.command("live")
        self.command("next")
        self.command("next")
        self.assertIn("security", self.state["done"])
        s = self.command("gate", gate="G04")
        self.assertEqual(s["status"], "ok")
        self.assertEqual(s["plan"]["excluded_activities"], [dict(id="skip", reason="PAST_STAGE")])

    def test_gate_announcement_before_start(self):
        s = self.command("profile", flight="FL001", scenario="DISRUPTION", start="13:04", bag=False)
        self.assertEqual(s["gate"], "G04")
        self.assertEqual(s["flight"]["gate"], s["gate"])
        self.assertEqual(s["plan"]["steps"][-2]["dst"], s["gate"])

    def test_input_and_version(self):
        self.command("profile", 422, speed=0)
        self.command("profile", 422, flight="bogus")
        self.command("profile", bag=False)
        self.assertFalse(self.state["profile"]["bag"])
        self.assertNotIn("bag", self.state["plan"]["times"])
        stale = self.client.post(self.path + "/commands", json=dict(revision=0, action="reset"))
        self.assertEqual(stale.status_code, 409)
        self.assertEqual(self.client.get(self.path).json(), self.state)

    def test_chat_needs_model_but_buttons_do_not(self):
        self.command("chat", 503, text="我不需要托运")
        self.assertEqual(self.client.get(self.path).json(), self.state)
        self.assertFalse(self.command("profile", bag=False)["profile"]["bag"])

    def test_map_and_page(self):
        for path in ("/", "/base-map.js", "/assets/main.js", "/assets/main.css"):
            self.assertEqual(self.client.get(path).status_code, 200)
        self.assertIn('lang="en"', self.client.get("/").text)
        airport = self.client.get("/api/map")
        self.assertIn("M1", airport.json()["nodes"])
        self.assertNotRegex(airport.text, r"[\u4e00-\u9fff]")
        self.assertEqual(self.state["flight"]["destination"], "Tokyo")
        self.assertEqual(
            [step["task"] for step in self.state["plan"]["steps"]],
            ["checkin", "bag", "security", "border", "scan", "board"],
        )

    def test_english_walkthrough(self):
        page = self.client.get("/demo")
        self.assertIn('lang="en"', page.text)
        self.assertIn('srclang="en"', page.text)
        for ext in ("jpg", "vtt", "srt", "mp4"):
            media = f"/demo/Yuntu-EN.{ext}"
            self.assertIn(media, page.text)
            response = self.client.get(media, headers={"Range": "bytes=0-127"})
            self.assertEqual(response.status_code, 206)
            self.assertEqual(len(response.content), 128)
        self.assertEqual(response.headers["content-type"], "video/mp4")
        self.assertIn(b"ftyp", response.content)
