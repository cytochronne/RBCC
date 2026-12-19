"""Live equipment stops use signed walks and a separate on-site confirmation."""

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend import main

CHAIR = "wheelchair-3F--61-77"
CART = "trolley-3F--78.5-118"


class EquipmentRoutesTest(unittest.TestCase):
    def setUp(self):
        root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(patch.object(main, "DB", root / "stock.sqlite"))
        self.client = self.enterContext(TestClient(main.app))
        self.client.post("/api/auth/guest").raise_for_status()
        trip = {"origin": "3F", "gate": "B267", "start_at": "2026-12-20T11:00:00+08:00",
                "cutoff_at": "2026-12-20T14:00:00+08:00"}
        self.start = self.frame(trip, self.post("plan", trip), 8)

    def post(self, path, data, status=200):
        response = self.client.post("/api/v2/t2/" + path, json=data)
        self.assertEqual(response.status_code, status, response.text[:300])
        return response.json()

    @staticmethod
    def frame(trip, result, spent):
        return {"trip": trip, "progress": {
            "stages": result["stages"], "route_sig": result["route_sig"],
            "spent_s": spent, "delay_s": 5,
        }}

    def reach(self, state, kind, **change):
        route = self.post("recalculate", {**state, **change})
        elapsed = 0
        for stage in route["result"]["stages"]:
            elapsed += stage["walk_s"]
            if stage["kind"] == kind:
                frame = self.frame(**route, spent=elapsed)
                frame["progress"]["position"] = stage["path_xz"][-1]
                return frame
            elapsed += stage["service_s"]
        self.fail(f"Missing {kind} on route")

    def test_only_confirm_at_station_and_continue_by_lift(self):
        self.post("equipment/pickup", {**self.start, "station_id": CHAIR}, 409)
        here = self.reach(self.start, "wheelchair", equipment_station=CHAIR)
        stock = self.post("equipment/pickup", {**here, "station_id": CHAIR})
        loan = stock["held"]["loan_id"]
        self.post("equipment/return", {**here, "station_id": "wheelchair-2F-23-18", "loan_id": loan}, 409)
        stages = self.post("recalculate", here)["result"]["stages"]
        self.assertEqual([s["kind"] for s in stages if s["next_floor"]], ["lift"])
        self.assertFalse(any(s["stop_id"] == CHAIR for s in stages))
        self.assertEqual(sum(s["kind"] == "screen" for s in stages), 1)

    def test_return_from_trolley_barrier_before_security(self):
        here = self.reach(self.start, "trolley", equipment_station=CART)
        loan = self.post("equipment/pickup", {**here, "station_id": CART})["held"]["loan_id"]
        line = self.reach(here, "security")
        bank = "trolley-3F--65--24"
        returned = self.reach(line, "trolley", equipment_station=bank)
        self.assertGreater(returned["progress"]["spent_s"], line["progress"]["spent_s"])
        self.post("equipment/return", {**returned, "station_id": bank, "loan_id": loan})
        self.assertGreater(self.reach(returned, "security")["progress"]["spent_s"],
                           returned["progress"]["spent_s"])

    def test_gate_change_preserves_approach_and_pending_confirmation(self):
        here = self.reach(self.start, "wheelchair", equipment_station=CHAIR)
        progress = here["progress"]
        index = next(i for i, s in enumerate(progress["stages"]) if s["stop_id"] == CHAIR)
        for spent in [progress["spent_s"] - 5, progress["spent_s"]]:
            changed = self.post("recalculate", {
                **here, "progress": {**progress, "spent_s": spent, "position": None}, "gate_event": "B156",
            })
            result = changed["result"]
            self.assertEqual(result["stages"][:index + 1], progress["stages"][:index + 1])
            self.assertIn("B156", result["stages"][-1]["name"])
            schedule = result["schedule"]
            self.assertEqual(schedule["evidence"]["remaining_s"], schedule["elapsed_s"] - spent)
