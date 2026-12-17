"""Regression checks for the two data sets and PAJP P0 constraints."""

import unittest
from algorithms import solve
from algorithms.routing import Router, closed, Blocked
from algorithms.waiting import predict_wait, Missing
from backend.airport import environment, seconds, FLIGHTS
from backend.journey import fresh, calculate


class Planning(unittest.TestCase):
    def setUp(self):
        self.state = fresh("demo")

    def solve_for(self, **fields):
        return calculate(self.state, self.state["profile"] | fields)

    def test_story(self):
        a = self.state["plan"]
        self.assertEqual(a["status"], "ok")
        self.assertEqual(
            a["times"],
            dict(
                bag="12:40", security="12:53", buy="13:00", sit="13:15", scan="13:28", board="13:31"
            ),
        )
        self.assertEqual(a["steps"][0]["arrival"], seconds("12:26"))
        self.assertEqual(a["margins_s"], {"bag": 1200, "scan": 720})
        aa, bb = a["alternatives"]
        self.assertEqual(
            (bb["move"] - aa["move"], aa["wait"] - bb["wait"], aa["end"] - bb["end"]),
            (120, 480, 360),
        )
        self.assertEqual(a["prediction_details"][0]["sample"], "12:25")
        self.assertEqual(a["next_action"], {"task": "bag", "dst": "B01-B03"})
        self.assertEqual(a["plan_version"], self.solve_for()["plan_version"])
        for left, right in zip(a["events"], a["events"][1:]):
            self.assertEqual((left["end"], left["dst"]), (right["start"], right["src"]))

    def test_late_is_diagnostic_only(self):
        for coffee in [0, 15]:
            a = self.solve_for(start="12:40", coffee=coffee)
            self.assertEqual(
                (a["status"], a["first_late"], a["margins_s"]["bag"]), ("late", "bag", -600)
            )
            self.assertEqual(a["times"]["bag"], "13:10")
            self.assertIsNone(a["next_action"])
            self.assertEqual(a["steps"][0]["arrival"], seconds("12:46"))
            self.assertEqual(a["steps"][0]["wait"], 1200)

    def test_airport_international(self):
        a = self.solve_for(flight="FL001")
        self.assertEqual(a["status"], "late")
        self.assertIn("border", a["times"])
        self.assertEqual(a["steps"][0]["end"] + a["margins_s"]["bag"], seconds("12:50"))
        self.assertEqual(a["steps"][-2]["end"] + a["margins_s"]["scan"], seconds("13:45"))
        self.assertFalse(any(e.get("type") == "domestic_exit" for e in a["events"]))
        self.assertEqual(self.solve_for(flight="FL001", start="11:30")["status"], "ok")

    def test_preferences_and_obligations(self):
        a = self.solve_for(bag=False, online=False)
        self.assertNotIn("bag", a["times"])
        self.assertIn("checkin", a["times"])
        self.assertIn("wc", self.solve_for(wc=True)["times"])
        self.assertNotEqual(self.solve_for(speed=1.3)["times"]["bag"], "12:40")
        self.assertTrue(all(e.get("type") not in ("stairs", "escalator") for e in a["events"]))
        self.assertNotEqual(self.solve_for(step_free=False)["times"]["bag"], "12:40")
        self.assertEqual(self.solve_for(buffer=30)["status"], "tight")
        self.assertIn(
            "BUFFER_REQUIRED", self.solve_for(buffer=30, strict_buffer=True)["reason_codes"]
        )
        self.assertGreaterEqual(self.solve_for(rest=20)["coffee_s"], 1200)
        self.state["closed"] = ["CF02"]
        a = self.solve_for(rest=15)
        self.assertNotIn("buy", a["times"])
        self.assertEqual(a["coffee_s"], 900)

    def test_arriving_before_opening(self):
        a = self.solve_for(start="10:20")
        self.assertEqual(a["leave_by"], "13:17")
        self.assertEqual(a["times"]["scan"], "13:23")
        self.assertTrue(any(e["kind"] == "opening" for e in a["events"]))

    def test_no_legal_connection_and_wrong_direction(self):
        self.state["closed"] = ["E1", "E2"]
        self.assertEqual(self.solve_for()["status"], "blocked")
        self.assertEqual(self.solve_for(step_free=False)["status"], "ok")
        r = Router(
            environment("YG206", "NORMAL_DAY", -1, []), self.state["profile"], FLIGHTS["YG206"]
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
            airport=environment("YG206", "NORMAL_DAY", -1, []),
        )
        self.assertEqual(solve(r)["status"], "needs_info")
        j["pos"] = None
        self.assertEqual(solve(r)["status"], "needs_info")

    def test_wait_distinguishes_unknown_zero_and_closed(self):
        env = environment("YG206", "NORMAL_DAY", -1, ["SEC-A"])
        self.assertEqual(predict_wait(env, "G01", 0), 0)
        with self.assertRaises(Missing):
            predict_wait(env, "SEC-B", -100)
        with self.assertRaises(Blocked):
            predict_wait(env, "SEC-A", seconds("12:45"))

    def test_notice_visibility(self):
        before = environment("YG206", "DISRUPTION", seconds("12:44"), [])
        after = environment("YG206", "DISRUPTION", seconds("12:45"), [])
        self.assertFalse(closed(before, "E1", seconds("12:55")))
        self.assertFalse(closed(after, "E1", seconds("12:49")))
        self.assertTrue(closed(after, "E1", seconds("12:50")))
        self.assertFalse(closed(after, "E1", seconds("14:00")))
        self.assertNotIn("new_gate", str(after["notices"]))
