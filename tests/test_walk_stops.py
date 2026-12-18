"""The walkthrough must preserve checkpoint and POI semantics across replans."""

import unittest
from itertools import pairwise
from unittest.mock import patch

from fastapi.testclient import TestClient

from algorithms import handoff
from backend.main import app
from backend.navigation.walk import approach, terminal

ENTRANCE = dict(floor=3, x=-14, y=162, gate="B253", minutes_left=180)
STOPS = ["p895", "p1097", "p944", "p940"]


class WalkStopsTest(unittest.TestCase):
    def setUp(self):
        self.client = self.enterContext(TestClient(app))
        self.model = terminal()

    def plan(self, status=200, **changes):
        data = ENTRANCE | changes
        response = self.client.post("/api/v2/walk/plan", json=data)
        self.assertEqual(response.status_code, status, response.text[:250])
        body = response.json()
        if status != 200:
            return body["detail"]

        schedule, steps = body["schedule"], body["steps"]
        self.assertFalse(schedule["search_limited"])
        self.assertEqual(sum(step["duration_s"] for step in steps), schedule["elapsed_s"])
        self.assertAlmostEqual(sum(s["distance_m"] for s in steps), body["distance_m"], delta=0.01)
        self.assertEqual([(s["poi_id"], s["service_s"]) for s in steps if s["kind"] == "shop"],
                         [(v["node"], v["duration_s"]) for v in schedule["visits"]])
        mesh = self.model.airside if data.get("stage") == 2 else self.model.landside
        floor, point = data["floor"], [data["x"], data["y"]]
        for step in steps:
            spot, path = self.model.spots[step["poi_id"]], step["path_xy"]
            self.assertEqual(step["floor"], floor)
            self.assertEqual(spot["f"], floor)
            self.assertEqual(path[0], point)
            for a, b in pairwise(path):
                self.assertTrue(mesh.clear(floor, a, b))
            if step["kind"] == "shop":
                self.assertEqual(path[-1], list(approach(spot)))
                self.assertEqual(step["service_s"], self.model.shops[step["poi_id"]]["minutes"] * 60)
            if step["kind"] == "sec":
                mesh = self.model.airside
            floor = step["to_floor"] or floor
            point = step["exit_xy"] or path[-1]
        return body

    def test_all_eight_door_spawns(self):
        doors = [s for s in self.model.spots.values() if s["t"] == "door" and s["f"] == 3]
        self.assertEqual(len(doors), 8)
        for door in doors:
            with self.subTest(door=door["n"]):
                route = self.plan(x=door["x"], y=door["y"] - 3.5)
                self.assertEqual(route["steps"][0]["kind"], "check")

    def test_every_departure_store_reachable_and_arrivals_rejected(self):
        self.assertEqual(len(self.model.shops), 76)
        for key, info in self.model.shops.items():
            with self.subTest(key=key):
                if info["zone"] == "arrival":
                    self.assertIn("到达区", self.plan(422, stops=[key]))
                    continue
                route = self.plan(stops=[key])
                ids = [s["poi_id"] for s in route["steps"]]
                self.assertIn(key, ids)
                self.assertEqual(ids.index(key) < ids.index("p914"), info["zone"] == "public")

    def test_original_solver_reorders_both_sides_of_security_and_guards_visits(self):
        with patch.object(handoff, "solve", wraps=handoff.solve) as solve:
            route = self.plan(stops=STOPS)
            solve.assert_called_once()
        req = solve.call_args.args[0]
        for edge in req["airport"]["edges"]:
            if edge["dst"] in STOPS:
                self.assertEqual(edge["guard"], edge["dst"])
        self.assertEqual([step["poi_id"] for step in route["steps"]],
                         ["p667", "p299", "p1097", "p453", "p895", "p914",
                          "p300", "p940", "p944", self.model.gates["B253"]["id"]])
        self.assertFalse(route["schedule"]["excluded"])

    def test_cutoff_keeps_one_or_skips_all_no_phantom_landings(self):
        partial = self.plan(stops=STOPS, minutes_left=40)["schedule"]
        self.assertEqual([v["id"] for v in partial["visits"]], ["p944"])
        self.assertEqual({s["id"] for s in partial["excluded"]}, set(STOPS) - {"p944"})
        self.assertEqual({s["reason"] for s in partial["excluded"]}, {"BUFFER"})
        late = self.plan(stops=STOPS, seconds_left=899)
        self.assertEqual([s["kind"] for s in late["steps"]], ["check", "sec", "lift", "gate"])
        self.assertEqual(late["schedule"]["margin_s"], 899 - late["schedule"]["elapsed_s"])
        self.assertEqual({s["reason"] for s in late["schedule"]["excluded"]}, {"DEADLINE"})

    def test_resume_at_dining_platform_and_international_controls(self):
        route = self.plan(stage=1, floor=4, x=84, y=-18.7, stops=["p1097", "p971"], gate="A168")
        ids = [s["poi_id"] for s in route["steps"]]
        self.assertEqual(ids[:3], ["p1097", "p453", "p925"])
        self.assertLess(ids.index("p925"), ids.index("p971"))
        route = self.plan(stage=2, x=139, y=-49, stops=["p971"], gate="A168")
        self.assertEqual([s["kind"] for s in route["steps"]], ["lift", "shop", "gate"])

    def test_repeated_visits_and_walkways_have_distinct_costs(self):
        route = self.plan(stops=["p944", "p947", "p940", "p931"], walkways=True)
        self.assertEqual(len(route["schedule"]["visits"]), 4)
        self.assertTrue(any(s["kind"] == "walkway" and s["ride_m"] > 0 for s in route["steps"]))

    def test_legacy_coffee_id_resolves_one_named_shop(self):
        schedule = self.plan(coffee=True)["schedule"]
        self.assertEqual([(v["id"], v["node"]) for v in schedule["visits"]], [("coffee", "p944")])
        schedule = self.plan(stops=["p944"], coffee=True)["schedule"]
        self.assertEqual([v["id"] for v in schedule["visits"]], ["p944"])

    def test_validation_rejects_unknown_duplicate_and_unusable_stops(self):
        with patch.object(handoff, "solve") as solver:
            for stops in (["p667"], ["p944", "p944"], ["p9999"], STOPS + ["p931"],
                          [{"id": "p944"}], None):
                with self.subTest(stops=stops):
                    self.plan(422, stops=stops)
            self.assertIn("已过安检", self.plan(422, stage=2, x=-111, y=-49, stops=["p895"]))
            for stage in (0, 1):
                self.assertIn("3F 出发入口", self.plan(422, stage=stage, x=-111, y=-49))
                self.assertIn("3F 出发入口", self.plan(422, stage=stage, floor=2, x=-270, y=-97))
            self.plan(422, seconds_left=-1)
            self.plan(422, seconds_left=86401)
            solver.assert_not_called()
