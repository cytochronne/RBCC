"""Passenger separation, check-in options and the Live clock across deadlines."""

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend import main
from backend.airport import NODES, seconds
from backend.tools import Tools


class PassengerTest(unittest.TestCase):
    def setUp(self):
        root = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.object(main, "DB", Path(root) / "trip.sqlite"))
        self.enterContext(
            patch.dict(os.environ, RBCC_STAFF_KEY="demo-test-review-key", RBCC_OFFLINE="1")
        )
        self.client = self.enterContext(TestClient(main.app))
        self.credentials = {"user_id": "demo-user", "password": "example pass 123"}
        self.support = {
            "wheelchair": True,
            "disability": None,
            "pregnant": False,
            "age_group": "senior",
        }

    def register(self):
        result = self.client.post(
            "/api/auth/register",
            json={
                **self.credentials,
                "support": self.support,
                "preferences": {"prefer": "walk", "gender": "other", "frequency": "first"},
            },
        )
        self.assertEqual(result.status_code, 200)
        self.assertNotIn("support", result.json())
        self.assertIn("HttpOnly", result.headers["set-cookie"])
        return result.json()

    def start(self, **options):
        if not self.client.get("/api/account").json():
            self.client.post("/api/auth/guest", json={})
        result = self.client.post("/api/journeys", json=options)
        self.assertEqual(result.status_code, 200)
        self.trip = result.json()
        self.path = "/api/journeys/" + self.trip["id"]
        return self.trip

    def act(self, action, expected=200, **args):
        result = self.client.post(
            self.path + "/commands",
            json={"action": action, "args": args, "revision": self.trip["revision"]},
        )
        self.assertEqual(result.status_code, expected, result.text[:150])
        if expected == 200:
            self.trip = result.json()
        return self.trip

    def test_login_support_and_owner_isolation(self):
        self.register()
        trip = self.start()
        self.assertEqual(trip["profile"]["prefer"], "walk")
        self.assertTrue(main.load(trip["id"])["_access"])
        context = Tools(main.load(trip["id"])).get_journey_context()
        for data in (trip, context, self.client.get("/api/account").json()):
            for private in ("pregnant", "disability", "age_group", "wheelchair", "_access"):
                self.assertNotIn(private, json.dumps(data))
        self.assertNotIn("demo-user", str(context))
        with main.connect() as db:
            profile = db.execute("SELECT verifier,support FROM passengers").fetchone()
            self.assertNotIn(b"example pass", profile[0])
            self.assertNotIn(b"senior", profile[1])
            self.assertNotIn("_access", db.execute("SELECT state FROM journeys").fetchone()[0])
        self.assertEqual(
            self.client.post("/api/account/staff", json={"key": "wrong"}).status_code, 403
        )
        staff = self.client.post("/api/account/staff", json={"key": "demo-test-review-key"})
        self.assertEqual(staff.json(), self.support)
        self.assertEqual(staff.headers["cache-control"], "no-store")
        self.assertEqual(self.client.get("/api/account").json()["frequency"], "first")
        self.client.post("/api/auth/logout")
        self.assertEqual(self.client.get(self.path).status_code, 401)
        self.client.post("/api/auth/guest")
        self.assertEqual(self.client.get(self.path).status_code, 404)
        self.act("live", 404)
        self.assertEqual(
            self.client.post(
                "/api/account/staff", json={"key": "demo-test-review-key"}
            ).status_code,
            403,
        )
        denied = self.client.post(
            "/api/auth/login", json={**self.credentials, "password": "fake test password"}
        )
        self.assertEqual(denied.status_code, 401)
        user = self.client.post("/api/auth/login", json=self.credentials).json()
        self.assertEqual(user["journey_id"], trip["id"])
        self.assertEqual(self.client.get(self.path).status_code, 200)

    def test_invalid_registration_does_not_echo_details(self):
        res = self.client.post(
            "/api/auth/register",
            json={**self.credentials, "support": {"disability": "sensitive sample input"}},
        )
        self.assertEqual(res.status_code, 422)
        self.assertNotIn("sensitive", res.text)
        self.assertNotIn("example pass", res.text)

    def test_four_arrival_modes_and_separate_bag_counter(self):
        for online, bag, prefix in (
            (True, False, []),
            (True, True, ["bag"]),
            (False, False, ["checkin"]),
            (False, True, ["checkin"]),
        ):
            plan = self.start(online=online, bag=bag)["plan"]
            keys = [s["task"] for s in plan["steps"]]
            self.assertEqual(keys[: keys.index("security")], prefix)
            self.assertEqual("bag" in plan["margins_s"], bag)
            self.assertEqual("checkin" in plan["margins_s"], not online)
            if not online and bag:
                self.assertEqual(plan["times"]["checkin"], plan["times"]["bag"])
                self.assertTrue(plan["steps"][0]["includes_bag"])
                self.act("live")
                self.assertEqual(self.act("next")["done"], ["checkin", "bag"])
                self.assertEqual(self.act("move", node="WC01")["active"]["task"], "security")
        separate = self.start(counter_bag=False)
        self.assertEqual([s["task"] for s in separate["plan"]["steps"][:2]], ["checkin", "bag"])

    def test_live_recovery_moves_without_skipping_deadlines(self):
        self.start()
        risk = self.act("live", start="12:15")
        self.assertEqual(risk["now"], seconds("12:15"))
        self.assertEqual(risk["timing"]["level"], "late")
        self.assertIn("at risk", risk["urgency"])
        self.assertNotIn("missed", risk)
        self.assertTrue(risk["live_nodes"])
        moved = self.act("move", node="T1")
        self.assertNotIn("missed", moved)
        self.assertTrue(moved["live_nodes"])
        self.act("advance", at=moved["now"] + 10)
        lost = self.act("jump", time="13:05")
        self.assertEqual(lost["now"], seconds("13:05"))
        self.assertEqual(lost["missed"]["at"], seconds("12:50"))
        self.assertNotIn("checkin", lost["done"])
        self.assertIn("rebooking", lost["urgency"])
        self.assertTrue(lost["live_nodes"])
        node = lost["live_nodes"][-1]
        self.assertEqual(self.act("move", node=node)["missed"]["node"], node)
        self.act("confirm", 422, task="checkin")
        self.act("jump", time="14:10")
        self.assertFalse(self.trip["boarded"])
        self.assertIsNone(self.trip["active"])
        self.act("jump", 422, time="12:00")
        self.act("restart_live", start="12:10")
        self.assertEqual(self.trip["timing"]["level"], "tight")
        self.assertTrue(self.act("jump", time="14:00")["boarded"])

    def test_late_counter_scenario_and_speed_recovery(self):
        self.register()
        self.start()
        live = self.act("live", start="13:05", after_counter=True)
        self.assertEqual(live["done"], ["checkin", "bag"])
        self.assertEqual(live["timing"]["task"], "scan")
        self.assertEqual(live["status"], "late")
        self.assertNotIn("checkin", live["plan"]["margins_s"])
        self.assertEqual(self.act("advance", at=seconds("14:00"))["missed"]["task"], "scan")
        self.act("restart_live", start="13:05", after_counter=True)
        quicker = self.act("profile", speed=1.3)
        self.assertGreaterEqual(quicker["plan"]["margins_s"]["scan"], 0)
        self.assertTrue(self.act("jump", time="13:59")["boarded"])
        self.assertEqual(self.client.get("/api/account").json()["completed_trips"], 1)
        self.assertEqual(self.client.get("/api/account").json()["frequency"], "first")

    def test_crossing_the_cutoff_by_drag_does_not_lock_the_map(self):
        self.start()
        self.act("live", start="12:49")
        lost = self.act("move", node="T1")
        self.assertEqual(lost["status"], "missed")
        self.assertIn("M1", lost["live_nodes"])
        self.assertEqual(self.act("move", node="M1")["missed"]["node"], "M1")
        self.assertFalse(self.trip["boarded"])

    def test_gate_cutoff_preserves_queue_floor_and_completed_desk_exit(self):
        self.start()
        self.act("live", start="13:35", after_counter=True)
        queued = self.act("jump", time="14:10")
        self.assertEqual(queued["done"], ["checkin", "bag"])
        self.assertEqual(NODES[queued["missed"]["node"]]["floor_id"], "L2")
        self.assertTrue(queued["live_nodes"])
        self.assertNotIn("WG01", queued["live_nodes"])
        at_desk = self.act("restart_live", start="13:46", after_counter=True)
        self.assertEqual(at_desk["missed"]["task"], "scan")
        self.assertIn("WC01", at_desk["live_nodes"])
        self.assertFalse(self.act("move", node="WC01")["boarded"])
