"""PAJP contracts against the simulator, with no route or duration overrides."""

import unittest
from unittest.mock import patch

from algorithms.handoff import solve
from algorithms.routing import Router, Blocked, closed
from algorithms.waiting import predict_wait, Missing
from backend.airport import (
    AIRPORT,
    CAT,
    EDGES,
    FAC,
    FLIGHTS,
    GATES,
    STOPS,
    environment,
    seconds,
    hhmm,
    wheelchair_edge,
)
from backend.journey import fresh, trial


def stop(key="a", duration=15, **kwargs):
    return dict(id=key, duration_min=duration, **kwargs)


class Planner(unittest.TestCase):
    def setUp(self):
        self.state = fresh("test", access=False)
        self.state["profile"]["online"] = True

    def solve_for(self, **fields):
        return trial(self.state, fields)[1]

    def test_catalog_and_network(self):
        original = {e["edge_id"]: e for e in AIRPORT["edges"] if e["status"] == "open"}
        self.assertEqual({e["id"] for e in EDGES}, original.keys())
        for flight, row in CAT["flights"].items():
            with self.subTest(flight=flight):
                start = hhmm(
                    max(seconds(CAT["start"]), seconds(row["deadlines"]["departure"]) - 150 * 60)
                )
                plan = self.solve_for(flight=row["flight_number"], start=start, online=False)
                self.assertEqual(plan["status"], "ok")
                self.assertEqual(plan["activities"], [])
                self.assertEqual("border" in plan["times"], row["immigration_required"])
                self.assertEqual(plan["steps"][0]["dst"], row["checkin_counter_group"])
                self.assertEqual(plan["steps"][1]["dst"], row["baggage_drop_group"])
                self.assertEqual(plan["steps"][-1]["dst"], GATES[row["initial_gate"]])
                self.assertEqual(
                    plan["steps"][-2]["end"] + plan["margins_s"]["scan"],
                    seconds(row["deadlines"]["boarding_close"]),
                )
                t = seconds(start)
                pos = self.state["profile"]["origin"]
                for e in plan["events"]:
                    self.assertEqual((e["start"], e["src"]), (t, pos))
                    if e["kind"] == "move":
                        edge = original[e["edge_id"]]
                        self.assertTrue(edge["step_free"])
                        self.assertEqual({pos, e["dst"]}, {edge["from_node"], edge["to_node"]})
                        if edge["direction"] != "bidirectional":
                            self.assertEqual(pos, edge["from_node"])
                    t, pos = e["end"], e["dst"]
                self.assertEqual(t, plan["steps"][-1]["end"])

    def test_charge_route_and_processing(self):
        a = self.solve_for(activities=[stop(type="charge", after=["security"])])
        self.assertEqual(a["status"], "ok")
        self.assertEqual(
            [x["task"] for x in a["steps"]], ["bag", "security", "border", "a", "scan", "board"]
        )
        visit = a["steps"][3]
        self.assertEqual((visit["dst"], visit["stay"]), ("CH02", 900))
        self.assertTrue(any(e["kind"] == "move" and e["dst"] == "CH02" for e in a["events"]))
        self.assertTrue(any(e["kind"] == "move" and e["src"] == "CH02" for e in a["events"]))
        self.assertGreaterEqual(seconds(visit["leave_by"]), visit["end"])
        self.assertLessEqual(seconds(visit["leave_by"]), seconds(FLIGHTS["FL001"]["scan"]) - 600)
        self.assertEqual(a["activities"][0]["duration_s"], 900)
        self.assertFalse(a["excluded_activities"])
        self.assertEqual({x["security"] for x in a["alternatives"]}, {"SEC-A", "SEC-B"})
        meal = self.solve_for(activities=[stop(facility_id="FD02")])
        st = next(x for x in meal["steps"] if x["task"] == "a")
        self.assertEqual(st["service"], FAC["FD02"]["processing_min"] * 60)
        self.assertEqual(st["end"] - st["arrival"], st["service"] + st["wait"] + 900)
        self.assertEqual(st["sample"]["wait_s"], st["wait"])

    def test_all_service_points_use_same_interface(self):
        for key in STOPS:
            with self.subTest(station=key):
                a = self.solve_for(activities=[stop(facility_id=key, duration=1)])
                self.assertEqual(a["activities"][0]["facility_id"], key)

    def test_multiple_order_windows_and_same_type(self):
        a = self.solve_for(
            flight="FL006",
            activities=[
                stop("last", duration=5, type="charge", after=["meal"]),
                stop(
                    "first",
                    duration=5,
                    type="charge",
                    before=["security"],
                    time_window={"start": "11:50", "end": "12:30"},
                ),
                stop("meal", duration=5, type="food", after=["security"]),
            ],
        )
        self.assertEqual([x["facility_id"] for x in a["activities"]], ["CH01", "FD02", "CH02"])
        self.assertGreaterEqual(seconds(a["activities"][0]["start"]), seconds("11:50"))
        self.assertEqual(a["status"], "ok")
        bad = stop(facility_id="CH01", after=["security"])
        self.assertEqual(self.solve_for(activities=[bad])["status"], "blocked")
        bad = stop(facility_id="CH02", time_window={"start": "12:00", "end": "12:05"})
        missed = self.solve_for(activities=[bad])
        self.assertEqual(missed["status"], "blocked")
        self.assertTrue(
            any(c["dst"] == "CH02" and c["reason"] == "WINDOW_MISSED" for c in missed["conflicts"])
        )
        for acts in [
            [stop(type="charge", after=["a"])],
            [stop(type="wc", before=["gone"])],
            [stop(type="wc"), stop(type="charge")],
            [stop(facility_id="SEC-A")],
        ]:
            with self.assertRaises(ValueError):
                self.solve_for(activities=acts)

    def test_optional_priority_and_duration(self):
        v = stop(type="charge", after=["security"], duration=60)
        fixed = self.solve_for(activities=[v])
        self.assertEqual(fixed["status"], "late")
        self.assertIsNone(fixed["next_action"])
        flex = self.solve_for(activities=[v | {"min_duration_min": 5}])
        self.assertEqual(flex["status"], "ok")
        self.assertTrue(300 <= flex["activities"][0]["duration_s"] < 3600)
        skip = self.solve_for(activities=[v | {"required": False}])
        self.assertEqual(skip["excluded_activities"], [dict(id="a", reason="DEADLINE")])
        a = stop(type="charge", after=["security"], duration=30, required=False)
        plan = self.solve_for(activities=[a, a | dict(id="second", priority=9)])
        self.assertEqual([x["id"] for x in plan["activities"]], ["second"])
        self.assertEqual(plan["excluded_activities"][0]["id"], "a")

    def test_overlap_must_be_explicit_and_compatible(self):
        a = stop(facility_id="CH02", duration=30, can_overlap=True)
        b = a | dict(id="b", duration_min=25)
        plan = self.solve_for(activities=[a, b])
        self.assertEqual(plan["status"], "ok")
        self.assertEqual(sum(s["stay"] for s in plan["steps"]), 1800)
        self.assertEqual(set(plan["times"]) & {"a", "b"}, {"a", "b"})
        for change in [dict(can_overlap=False), dict(after=["a"])]:
            separate = self.solve_for(activities=[a, b | change])
            self.assertEqual(sum(s["stay"] for s in separate["steps"]), 3300)
            self.assertIn(separate["status"], ("tight", "late"))

    def test_preferences_and_obligations(self):
        a = self.solve_for()
        self.assertNotIn("bag", self.solve_for(bag=False)["times"])
        self.assertNotIn("checkin", a["times"])
        self.assertNotEqual(a["times"]["bag"], self.solve_for(speed=1.3)["times"]["bag"])
        self.assertNotEqual(a["times"]["bag"], self.solve_for(step_free=False)["times"]["bag"])
        self.assertEqual(self.solve_for(buffer=40)["status"], "tight")
        self.assertIn(
            "BUFFER_REQUIRED", self.solve_for(buffer=40, strict_buffer=True)["reason_codes"]
        )
        self.assertEqual(self.solve_for(start="12:40")["first_late"], "bag")
        self.assertTrue(any(e["kind"] == "opening" for e in a["events"]))
        with patch("algorithms.optimizer.SEARCH_LIMIT", 2):
            self.assertIn("SEARCH_LIMIT", self.solve_for()["reason_codes"])

    def test_wheelchair_routes_across_flight_catalog(self):
        self.state["_access"] = True
        nodes = AIRPORT["nodes"]
        edges = {e["id"]: e for e in EDGES}
        for flight, row in CAT["flights"].items():
            with self.subTest(flight=flight):
                start = hhmm(
                    max(seconds(CAT["start"]), seconds(row["deadlines"]["departure"]) - 150 * 60)
                )
                plan = self.solve_for(flight=flight, start=start, step_free=False, online=False)
                self.assertEqual(plan["status"], "ok")
                for event in plan["events"]:
                    if event["kind"] != "move":
                        continue
                    self.assertTrue(edges[event["edge_id"]]["wheelchair"])
                    if nodes[event["src"]]["floor_id"] != nodes[event["dst"]]["floor_id"]:
                        self.assertEqual(event["type"], "elevator")

    def test_wheelchair_requires_verified_lifts_even_if_a_path_is_mislabeled(self):
        connectors = {c["connector_id"]: c for c in AIRPORT["connectors"]}
        for edge in AIRPORT["edges"]:
            connector = connectors.get(edge["connector_id"])
            if not connector:
                continue
            with self.subTest(edge=edge["edge_id"]):
                self.assertFalse(wheelchair_edge(edge, None))
                self.assertFalse(wheelchair_edge(edge, dict(connector, accessible=False)))
                self.assertEqual(
                    wheelchair_edge(dict(edge, step_free=True), dict(connector, accessible=True)),
                    edge["edge_type"] == "elevator",
                )
                self.assertFalse(wheelchair_edge(dict(edge, step_free=False), connector))
                self.assertFalse(wheelchair_edge(edge, dict(connector, to_node="unknown")))

    def test_wheelchair_checks_lift_hours_and_outage_during_ride(self):
        env = environment("FL001", "NORMAL_DAY", -1, ["E1"])
        t = seconds("11:40")
        profile = dict(self.state["profile"], wheelchair=True)
        # E2 is the only remaining connection. Its upper landing closes during the ride.
        env["facilities"] = dict(
            env["facilities"], E2T=dict(env["facilities"]["E2T"], closes=t + 30)
        )
        router = Router(env, profile, FLIGHTS["FL001"])
        self.assertEqual(router.path("E2", "E2T", t - 600)[0]["type"], "elevator")
        with self.assertRaises(Blocked):
            router.path("E2", "E2T", t)
        env = environment("FL001", "NORMAL_DAY", -1, ["E1"])
        env["notices"].append(dict(station="E2", status="closed", start=t + 30, end=t + 300))
        router = Router(env, profile, FLIGHTS["FL001"])
        with self.assertRaises(Blocked):
            router.path("E2", "E2T", t)
        self.assertEqual(router.path("E2", "E2T", t + 300)[0]["type"], "elevator")

    def test_no_legal_connection_and_wrong_direction(self):
        self.state["closed"] = ["E1", "E2"]
        self.assertEqual(self.solve_for()["status"], "blocked")
        self.assertEqual(self.solve_for(step_free=False)["status"], "ok")
        r = Router(
            environment("FL001", "NORMAL_DAY", -1, []), self.state["profile"], FLIGHTS["FL001"]
        )
        with self.assertRaises(Blocked):
            r.path("PG01", "G01", 0)
        with self.assertRaises(Blocked):
            r.path("WG04", "G04", 0)

    def test_missing_information(self):
        j = dict(pos="M1", at_s=0, profile=self.state["profile"], active={"task": "bag"})
        r = dict(
            journey_id="test",
            data_version="v1",
            revision=1,
            journey=j,
            airport=environment("FL001", "NORMAL_DAY", -1, []),
        )
        self.assertEqual(solve(r)["status"], "needs_info")
        j["pos"] = None
        self.assertEqual(solve(r)["status"], "needs_info")

    def test_wait_distinguishes_unknown_zero_and_closed(self):
        env = environment("FL001", "NORMAL_DAY", -1, ["SEC-A"])
        self.assertEqual(predict_wait(env, "G01", 0), 0)
        with self.assertRaises(Missing):
            predict_wait(env, "SEC-B", -100)
        with self.assertRaises(Blocked):
            predict_wait(env, "SEC-A", seconds("12:45"))

    def test_multiple_flexible_visits_fit_without_exhausting_budget(self):
        a = [
            stop(
                str(i),
                type=kind,
                duration=10,
                min_duration_min=5,
                required=(i == 0),
                after=["security"],
            )
            for i, kind in enumerate(["charge", "food", "wc", "shop"])
        ]
        plan = self.solve_for(activities=a)
        self.assertEqual(plan["status"], "ok")
        self.assertEqual(len(plan["activities"]), 4)
        self.assertFalse(plan["search"]["limited"])

    def test_notice_visibility(self):
        before = environment("FL001", "DISRUPTION", seconds("12:44"), [])
        after = environment("FL001", "DISRUPTION", seconds("12:45"), [])
        self.assertFalse(closed(before, "E1", seconds("12:55")))
        self.assertFalse(closed(after, "E1", seconds("12:49")))
        self.assertTrue(closed(after, "E1", seconds("12:50")))
        self.assertFalse(closed(after, "E1", seconds("14:00")))
        self.assertNotIn("new_gate", str(after["notices"]))
