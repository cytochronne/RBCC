"""Run PAJP from the original viewer's spawn and interaction points, without a GLB."""

import json
import math
import unittest
from itertools import pairwise
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from shapely.geometry import LineString

from algorithms import handoff
from backend import main
from backend.navigation.walkmesh import WalkMesh

SPAWN = dict(floor=3, x=-49, y=146, stage=0, gate="B253", minutes_left=90, speed=1.2, buffer_min=10)
SCREENING = LineString([(-137, -45), (165, -45)])  # Domestic and international lanes


class WalkTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        model = json.loads((Path(main.__file__).parent / "navigation/walk.json").read_bytes())
        cls.mesh = WalkMesh(model)
        cls.gates = {s["n"]: s for s in model["spots"] if s["t"] == "gate"}
        cls.lifts = {(s["f"], s["to"], s["x"], s["y"] + 3.31)
                     for s in model["spots"] if s["t"] == "lift"}

    def setUp(self):
        self.client = self.enterContext(TestClient(main.app))

    def plan(self, code=200, **changes):
        query = SPAWN | changes
        response = self.client.post("/api/v2/walk/plan", json=query)
        self.assertEqual(response.status_code, code, response.text[:250])
        self.assertIn("no-store", response.headers["cache-control"])
        result = response.json()
        if code == 200:
            self.check_route(query, result)
        return result

    def check_route(self, query, result):
        gate = self.gates[query["gate"]]
        steps, schedule = result["steps"], result["schedule"]
        self.assertEqual(schedule["solver"], "PAJP")
        self.assertFalse(result["surveyed"])
        self.assertEqual(sum(s["duration_s"] for s in steps), schedule["elapsed_s"])
        self.assertEqual(schedule["margin_s"], query["minutes_left"] * 60 - schedule["elapsed_s"])
        self.assertEqual([s["kind"] for s in steps if s["kind"] not in ("lift", "shop")],
                         ["check", "sec", "gate"][query["stage"]:])
        self.assertEqual(steps[-1]["kind"], "gate")
        self.assertIn(gate["n"], steps[-1]["name"])
        floor, pos, metres = query["floor"], [query["x"], query["y"]], 0
        screened = query["stage"] == 2
        for step in steps:
            path = step["path_xy"]
            self.assertEqual(step["floor"], floor)
            self.assertEqual(path[0], pos)
            if screened and floor == 3 and len(path) > 1:
                self.assertFalse(LineString(path).intersects(SCREENING), "Route exits via screening")
            for start, end in pairwise(path):
                self.assertTrue(self.mesh.clear(floor, start, end), (floor, start, end))
                metres += math.dist(start, end)
            pos = path[-1]
            # Only these two E interactions change the player's position.
            if step["kind"] == "sec":
                domestic = gate["n"].startswith("B")
                self.assertIn("国内安检" if domestic else "国际联检", step["name"])
                self.assertEqual(pos, [-111, -40.3] if domestic else [139, -40.2])
                pos = [pos[0], -49]
                self.assertEqual(step["exit_xy"], pos)
                screened = True
            elif step["kind"] == "lift":
                target = step["to_floor"]
                self.assertEqual(step["exit_xy"], pos)
                self.assertIn((floor, target, *pos), self.lifts)
                self.assertIn((target, floor, *pos), self.lifts)
                floor = target
        self.assertEqual(floor, gate["f"])
        self.assertAlmostEqual(pos[0], gate["x"] - 3.74 * math.sin(gate["a"]))
        self.assertAlmostEqual(pos[1], gate["y"] + 3.74 * math.cos(gate["a"]))
        self.assertAlmostEqual(metres, result["distance_m"], delta=0.01)

    def test_all_model_gates_from_departures_and_after_screening(self):
        self.assertEqual(len(self.gates), 89)
        for gate in self.gates:
            exit_x = -111 if gate.startswith("B") else 139
            for stage, x, y in ((0, -49, 146), (1, -35.65, 131.95), (2, exit_x, -49)):
                for minutes, coffee in ((90, False), (90, True), (1, True)):
                    with self.subTest(gate=gate, stage=stage, minutes=minutes, coffee=coffee):
                        route = self.plan(gate=gate, stage=stage, x=x, y=y, minutes_left=minutes, coffee=coffee)
                        self.assertEqual(bool(route["schedule"]["visits"]), coffee and minutes == 90)

    def test_replan_after_interactions_uses_original_solver(self):
        with patch.object(handoff, "solve", wraps=handoff.solve) as solve:
            original = self.plan()
            solve.assert_called_once()
        self.assertEqual([s["kind"] for s in original["steps"]], ["check", "sec", "lift", "gate"])
        landed = self.plan(stage=2, floor=2, x=-270, y=-97)
        self.assertEqual([s["kind"] for s in landed["steps"]], ["gate"])

    def test_disconnected_1f_piers_use_actual_transfers(self):
        # Both piers are on 1F, but neither connects directly to the other.
        route = self.plan(stage=2, gate="A50", floor=1, x=-422, y=164)
        self.assertEqual([s["to_floor"] for s in route["steps"] if s["kind"] == "lift"], [2, 3, 1])

    def test_optional_coffee_respects_the_deadline(self):
        relaxed = self.plan(coffee=True)
        kinds = [s["kind"] for s in relaxed["steps"]]
        self.assertLess(kinds.index("sec"), kinds.index("shop"))
        self.assertEqual(len(relaxed["schedule"]["visits"]), 1)
        self.assertGreater(relaxed["schedule"]["dwell_s"], 0)
        urgent = self.plan(coffee=True, minutes_left=1)
        self.assertEqual(urgent["schedule"]["status"], "late")
        self.assertEqual(len(urgent["schedule"]["excluded"]), 1)
        self.assertNotIn("shop", [s["kind"] for s in urgent["steps"]])

    def test_invalid_requests_never_reach_solver(self):
        with patch.object(handoff, "solve") as solve:
            for edits in (
                {"x": -296, "y": -128},  # Centre of a column on 3F
                # Completed screening cannot enable a shortcut from a public area.
                {"stage": 2, "floor": 1, "x": -125, "y": 48.3},
                {"stage": 2, "floor": 2, "x": 0, "y": -17},
                {"stage": 2}, {"stage": 2, "floor": 4, "x": 84, "y": -18.7},
                {"x": 501, "y": 35}, {"floor": 5}, {"stage": 3}, {"gate": "A999"},
                {"minutes_left": -1}, {"minutes_left": 1441}, {"buffer_min": -1},
                {"speed": 4}, {"coffee": "yes"}, {"node": "gate"},
            ):
                with self.subTest(edits=edits):
                    self.plan(422, **edits)
            solve.assert_not_called()
