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

    def test_preview_reversible(self):
        original = self.state["plan"]
        self.command("preview")
        self.command("advance", at=seconds("14:00"))
        self.assertFalse(self.state["boarded"])
        self.assertEqual(self.state["done"], [])
        self.command("advance", at=seconds("12:33"))
        self.command("delay", minutes=20)
        self.assertEqual(self.state["status"], "late")
        self.command("accept", 422)
        self.command("plan")
        self.assertEqual(self.state["plan"], original)
        self.command("live")
        self.assertEqual(self.state["now"], seconds("12:20"))
        self.assertEqual(self.state["done"], [])

    def test_gate_switch_and_reminder(self):
        s = self.command("gate")
        self.assertEqual((s["gate"], s["now"]), ("G04", seconds("13:03")))
        self.assertEqual(s["done"], ["bag", "security", "buy"])
        self.assertEqual(s["plan"]["margins_s"]["scan"], 240)
        self.assertEqual(s["proposal"]["coffee_s"], 540)
        self.assertEqual(s["proposal"]["leave_by"], "13:09")
        self.command("gate", 422)
        self.command("next", 422)
        self.command("accept")
        self.assertEqual(self.state["plan"]["plan_version"], s["proposal"]["plan_version"])
        self.assertEqual(self.state["plan"]["steps"][-2]["arrival"], seconds("13:27"))
        self.command("advance", at=seconds("13:40"))
        self.assertTrue(self.state["reminder"])
        self.assertEqual(self.state["now"], seconds("13:09"))
        self.command("next")
        self.assertFalse(self.state["boarded"])
        self.assertEqual(self.state["now"], seconds("13:30"))
        self.command("next")
        self.assertEqual(self.state["status"], "boarded")
        self.assertEqual(self.state["now"], seconds("13:33"))
        self.assertEqual(self.client.get(self.path).json(), self.state)

    def test_decline_retains_gate(self):
        self.command("gate")
        s = self.command("decline")
        self.assertEqual(s["gate"], "G04")
        self.assertEqual(s["plan"]["times"]["sit"], "13:15")
        self.assertEqual(s["status"], "tight")
        self.command("next")
        self.assertEqual(self.state["now"], seconds("13:15"))

    def test_queue_update(self):
        self.command("live")
        s = self.command("advance", at=seconds("12:30"))
        self.assertEqual(s["active"]["remaining_s"], 360)
        self.command("profile", speed=1.0)
        self.assertEqual(self.state["plan"]["times"]["bag"], "12:40")
        s = self.command("observe", minutes=5)
        self.assertEqual(s["active"]["remaining_s"], 300)
        self.assertEqual(s["plan"]["times"]["bag"], "12:39")
        self.assertEqual(s["done"], [])
        self.command("next")
        self.assertEqual(self.state["done"], ["bag"])
        self.command("advance", 422, at=seconds("12:00"))

    def test_airport_notice_shared_but_other_flight_gate_ignored(self):
        self.command("profile", scenario="DISRUPTION")
        self.command("live")
        s = self.command("advance", at=seconds("13:15"))
        self.assertEqual(s["now"], seconds("12:45"))
        self.assertEqual(s["gate"], "G01")
        self.assertIn("电梯", s["messages"][-1]["text"])
        s = self.command("advance", at=seconds("13:15"))
        self.assertEqual(s["gate"], "G01")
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
        self.assertEqual((s["now"], s["done"]), (seconds("12:20"), []))
        self.assertIn("核实", s["messages"][-1]["text"])
        self.command("advance", at=seconds("12:38"))
        self.command("confirm", 422, task="bag", at=seconds("12:40"))
        s = self.command("confirm", task="bag")
        self.assertEqual((s["now"], s["done"]), (seconds("12:38"), ["bag"]))
        self.assertEqual(s["plan"]["times"]["bag"], "12:38")

    def test_late_cannot_auto_board(self):
        self.command("live")
        self.command("advance", at=seconds("12:30"))
        s = self.command("observe", minutes=40)
        self.assertEqual(s["status"], "late")
        self.command("next", 422)
        self.command("advance", 422, at=seconds("14:00"))
        self.assertEqual(self.client.get(self.path).json(), s)
        self.assertEqual(self.command("observe", minutes=2)["status"], "ok")

    def test_blockage_and_recovery(self):
        self.command("live")
        self.command("closure", station="E1")
        s = self.command("closure", station="E2")
        self.assertEqual(s["status"], "blocked")
        self.assertFalse(s["plan"]["events"])
        self.command("next", 422)
        self.command("closure", station="E2")
        self.assertEqual(self.state["status"], "ok")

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
        self.assertIn("M1", self.client.get("/api/map").json()["nodes"])
