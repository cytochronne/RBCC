"""Tests for the separate T2 simulation and the local boarding pass reader."""

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend import baiyun, main, ticket
from backend.journey import apply_command, fresh


class Baiyun(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        patch_db = patch.object(main, "DB", Path(temp.name) / "local.sqlite")
        patch_db.start()
        self.addCleanup(patch_db.stop)
        self.client = TestClient(main.app)
        self.addCleanup(self.client.close)

    def test_api_isolation(self):
        self.assertNotIn("B211", self.client.get("/api/map").json()["nodes"])
        t2 = self.client.get("/api/map?terminal=T2").json()
        self.assertEqual({f["floor_id"] for f in t2["floors"]}, {"3F", "2F", "1F", "B1"})
        self.assertTrue(
            {"access", "water", "family", "wc", "seat", "elevator"}
            <= {s["type"] for s in t2["facilities"].values()}
        )
        self.assertEqual(self.client.post("/api/journeys", json={}).json()["flight"]["id"], "YG206")
        create = {"gate": "A152", "departure": "16:30"}
        for changes in [
            {"gate": "G01"},
            {"departure": "01:59"},
            {"departure": "24:00"},
            {"passenger": "DO NOT STORE"},
            {"number": "CZ385"},
        ]:
            r = self.client.post("/api/journeys", json={**create, **changes})
            self.assertEqual(r.status_code, 422)
        s = self.client.post("/api/journeys", json=create).json()
        self.assertEqual(s["profile"]["start"], "14:30")
        self.assertEqual(s["profile"]["flight"], "CAN-T2")
        self.assertFalse(s["date"])
        self.assertEqual(s["plan"]["source"], "can_t2_demo")
        self.assertEqual(main.load(s["id"])["t2"], create)
        with self.assertRaises(ValueError):
            apply_command(s, "profile", {"flight": "YG206"})

    def test_all_gates_and_step_free_floors(self):
        for gate in baiyun.GATES:
            with self.subTest(gate=gate):
                s = fresh("t2", scenario=dict(gate=gate, departure="14:00"))
                plan = s["plan"]
                self.assertIn(plan["status"], {"ok", "tight"})
                self.assertEqual(plan["steps"][-2]["dst"], gate)
                self.assertEqual("border" in plan["times"], gate.startswith("A"))
                nodes = baiyun.MAP["nodes"]
                transitions = [
                    (nodes[e["src"]]["floor_id"], nodes[e["dst"]]["floor_id"])
                    for e in plan["events"]
                ]
                self.assertEqual(
                    [(a, b) for a, b in transitions if a != b],
                    [("B1", "1F"), ("1F", "3F"), ("3F", "2F")],
                )
                self.assertNotIn("ES1", [e["dst"] for e in plan["events"]])
                apply_command(s, "gate", {})
                self.assertEqual(s["gate"], baiyun.alternate(gate))
                self.assertEqual(s["plan"]["steps"][-2]["dst"], s["gate"])
                self.assertEqual(apply_command(s, "reset", {})["gate"], gate)

    def test_accessible_reroute(self):
        s = fresh("test", scenario=dict(gate="B212", departure="02:00"))
        self.assertEqual(s["now"], 0)
        apply_command(s, "live", {})
        apply_command(s, "closure", {"station": "E1"})
        self.assertIn("E2", [e["dst"] for e in s["plan"]["events"]])
        self.assertNotIn("ES1", [e["dst"] for e in s["plan"]["events"]])
        s = apply_command(s, "reset", {})
        apply_command(s, "profile", {"step_free": False})
        self.assertIn("ES1", [e["dst"] for e in s["plan"]["events"]])
        apply_command(s, "profile", {"origin": "BUS", "step_free": True})
        self.assertEqual(s["plan"]["events"][0]["src"], "BUS")

    def test_labelled_fields_only(self):
        self.assertEqual(
            ticket.parse_ticket(
                [
                    "PASSENGER TEST TRAVELLER",
                    "TICKET 1234567890000",
                    "SEAT 2B",
                    "FLIGHT NO. 3U 8888",
                    "TO HND",
                    "GATE A152",
                    "CAN T2",
                    "BOARDING 09:45",
                    "DEPARTURE TIME 10:25",
                    "17 DEC 2026",
                ]
            ),
            dict(
                number="3U8888",
                gate="A152",
                destination="HND",
                date="2026-12-17",
                terminal="T2",
                departure="10:25",
            ),
        )
        self.assertEqual(
            ticket.parse_ticket(["座位 21A", "登记号 12345678", "登机时间 09:30", "2025年2月29日"]),
            {},
        )
        self.assertEqual(
            ticket.parse_ticket(
                ["航班号：ＣＺ３５３１", "广州白云 T1", "起飞 9：10", "登机口 B 211", "北京大兴"]
            ),
            dict(number="CZ3531", terminal="T1", departure="09:10", gate="B211", destination="PKX"),
        )

    def test_reject_invalid_images(self):
        def send(data, mime="image/png"):
            return self.client.post(
                "/api/tickets/recognize", content=data, headers={"Content-Type": mime}
            )

        self.assertEqual(send(b"not an image", "application/pdf").status_code, 415)
        self.assertEqual(send(b"corrupt").status_code, 422)
        with patch.object(ticket, "MAX_BYTES", 8):
            self.assertEqual(send(b"over limit").status_code, 413)
        with patch.object(ticket, "recognize", return_value={}):
            self.assertEqual(send(b"blank").status_code, 422)
        self.assertFalse(main.DB.exists())
