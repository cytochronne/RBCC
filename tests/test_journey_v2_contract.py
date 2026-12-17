"""Design-only contract tests. No network, credentials, V2 server or model needed."""
import copy
import json
import unittest
from datetime import datetime, timedelta
from pathlib import Path

try:
    from jsonschema import Draft202012Validator, FormatChecker
except ImportError:
    Draft202012Validator = None

ROOT = Path(__file__).resolve().parents[1]
CONTRACTS = ROOT / "contracts"
SPEC = json.loads((CONTRACTS / "journey-v2.openapi.json").read_text(encoding="utf-8"))
SCHEMAS = SPEC["components"]["schemas"]


def fixture(name):
    return json.loads((CONTRACTS / "examples" / name).read_text(encoding="utf-8"))


def stamp(s):
    return datetime.fromisoformat(s)


def seconds(s):
    value = stamp(s)
    return value.hour * 3600 + value.minute * 60 + value.second


@unittest.skipIf(Draft202012Validator is None, "install jsonschema for schema validation")
class Schemas(unittest.TestCase):
    def validator(self, name):
        return Draft202012Validator(
            {"$ref": "#/components/schemas/" + name, "components": SPEC["components"]},
            format_checker=FormatChecker(),
        )

    def test_schemas_and_examples(self):
        for name, schema in SCHEMAS.items():
            with self.subTest(schema=name):
                Draft202012Validator.check_schema(schema)
        for file, name in [
            ("journey-create.json", "Input"),
            ("candidates.json", "CandidateResponse"),
            ("journey-view.json", "JourneyView"),
            ("accept-command.json", "Command"),
            ("indoor-map.json", "IndoorMap"),
        ]:
            with self.subTest(file=file):
                self.validator(name).validate(fixture(file))

    def test_invalid_inputs(self):
        validator = self.validator("Input")
        base = fixture("journey-create.json")
        both = copy.deepcopy(base)
        both["manual_entry"] = {"node_id": "M1", "entry_at": "2026-12-17T12:20:00+08:00"}
        no_modes = copy.deepcopy(base)
        no_modes["modes"] = []
        bad_speed = copy.deepcopy(base)
        bad_speed["profile"]["speed_mps"] = 0
        bad_time = copy.deepcopy(base)
        bad_time["depart_at"] = "2026-12-17T11:10:00"
        for invalid in [both, no_modes, bad_speed, bad_time]:
            self.assertFalse(validator.is_valid(invalid))
        manual = copy.deepcopy(base)
        manual.update(origin=None, depart_at=None, modes=[], manual_entry=both["manual_entry"])
        self.assertTrue(validator.is_valid(manual))

    def test_invalid_commands(self):
        v = self.validator("Command")
        c = fixture("accept-command.json")
        for change in [
            {"args": {}},
            {"revision": -1},
            {"action": "unknown"},
            {"action": "confirm_arrival", "args": {"entry_node_id": "M1"}},
        ]:
            self.assertFalse(v.is_valid(c | change))
        self.assertTrue(v.is_valid(c))

    def test_all_refs_local_and_resolvable(self):
        def scan(item):
            if isinstance(item, dict):
                if "$ref" in item:
                    self.assertTrue(item["$ref"].startswith("#/components/schemas/"))
                    self.assertIn(item["$ref"].rsplit("/", 1)[1], SCHEMAS)
                for v in item.values():
                    scan(v)
            elif isinstance(item, list):
                for v in item:
                    scan(v)
        scan(SPEC)
        self.assertEqual(SPEC["openapi"], "3.1.0")
        self.assertEqual(len(SPEC["paths"]), 5)


class ContractSemantics(unittest.TestCase):
    def setUp(self):
        self.candidates = fixture("candidates.json")["candidates"]
        self.plan = self.candidates[1]["plan"]
        self.map = fixture("indoor-map.json")

    def test_time_handoff_and_segments(self):
        plan = self.plan
        route, handoff = plan["outdoor"], plan["handoff"]
        self.assertEqual(stamp(route["eta"]), stamp(route["depart_at"]) + timedelta(seconds=route["duration_s"]))
        self.assertEqual(stamp(handoff["entry_at"]), stamp(route["eta"]) + timedelta(seconds=handoff["transfer_s"]))
        events = plan["segments"]
        self.assertEqual([x["phase"] for x in events[:2]], ["outdoor", "handoff"])
        self.assertTrue(all(x["phase"] == "indoor" for x in events[2:]))
        self.assertEqual(events[2]["from_node_id"], handoff["entry_node_id"])
        self.assertEqual(events[2]["start_at"], handoff["entry_at"])
        self.assertEqual(events[-1]["end_at"], "2026-12-17T13:31:00+08:00")
        for e in events:
            self.assertEqual(stamp(e["end_at"]) - stamp(e["start_at"]), timedelta(seconds=e["duration_s"]))
        for a, b in zip(events, events[1:]):
            self.assertEqual(a["end_at"], b["start_at"])
        for a, b in zip(events[2:], events[3:]):
            self.assertEqual(a["to_node_id"], b["from_node_id"])

    def test_map_linkage_and_unconfigured_3d(self):
        plan, geo = self.plan, self.map
        nodes = {n["node_id"]: n for n in geo["nodes"]}
        edges = {e["edge_id"]: e for e in geo["edges"]}
        conns = {c["connector_id"]: c for c in geo["connectors"]}
        floors = {f["floor_id"] for f in geo["floors"]}
        self.assertEqual(plan["indoor"]["map_version"], geo["airport"]["map_version"])
        self.assertEqual(plan["handoff"]["entry_floor_id"], nodes["M1"]["floor_id"])
        for n in nodes.values():
            self.assertIn(n["floor_id"], floors)
        for e in plan["segments"]:
            if e["phase"] != "indoor":
                continue
            self.assertIn(e["from_node_id"], nodes)
            self.assertIn(e["to_node_id"], nodes)
            if e["kind"] == "move":
                edge = edges[e["edge_id"]]
                pair = (e["from_node_id"], e["to_node_id"])
                direction = (edge["from_node_id"], edge["to_node_id"])
                self.assertTrue(pair == direction or (edge["direction"] == "bidirectional" and pair == direction[::-1]))
                if nodes[pair[0]]["floor_id"] != nodes[pair[1]]["floor_id"]:
                    self.assertIn(edge["connector_id"], conns)
            else:
                self.assertIsNone(e["edge_id"])
        self.assertEqual(geo["render_3d"]["status"], "unconfigured")
        self.assertIsNone(geo["render_3d"]["model_url"])
        self.assertTrue(all(f["local_to_scene_matrix"] is None for f in geo["floors"]))
        self.assertTrue(all(e["scene_polyline_xyz_m"] is None for e in geo["edges"]))

    def test_candidates_are_not_applied_and_unknown_is_not_feasible(self):
        bad, good = self.candidates
        self.assertEqual(bad["plan"]["outdoor"]["step_free"], "unknown")
        self.assertEqual(bad["plan"]["status"], "needs_info")
        self.assertEqual(good["plan"]["status"], "ok")
        self.assertEqual(good["plan"]["outdoor"]["source"], "synthetic")
        view = fixture("journey-view.json")
        self.assertIsNone(view["active_plan"])
        self.assertIsNone(view["progress"]["actual_entry_at"])
        self.assertEqual(view["progress"]["done_tasks"], [])
        self.assertFalse(view["progress"]["boarded"])
        self.assertEqual(view["pending_candidate"]["based_on_revision"], view["revision"])
        command = fixture("accept-command.json")
        self.assertEqual(command["revision"], good["based_on_revision"])
        self.assertEqual(command["args"]["candidate_id"], good["candidate_id"])

    def test_deadline_margins(self):
        milestones = {e["task_id"]: e for e in self.plan["indoor"]["milestones"]}
        for e in milestones.values():
            if e["deadline_at"]:
                self.assertEqual(e["margin_s"], int((stamp(e["deadline_at"]) - stamp(e["complete_at"])).total_seconds()))
        self.assertEqual(milestones["bag"]["margin_s"], 1200)
        self.assertEqual(milestones["scan"]["margin_s"], 720)

    def test_baseline_solver_replay_and_outdoor_delay(self):
        # Imports unchanged production modules and uses existing deterministic data.
        from backend.airport import environment, seconds as hhmm_seconds, FLIGHTS, CAT
        from algorithms.handoff import solve

        def replay(arrival):
            p = dict(flight="YG206", scenario="NORMAL_DAY", start=arrival, origin="M1",
                     speed=.8, step_free=True, bag=True, online=True, coffee=15,
                     rest=0, buffer=10, strict_buffer=False, wc=False, prefer="time")
            f = {k: hhmm_seconds(v) if isinstance(v, str) and ":" in v else v
                 for k, v in FLIGHTS["YG206"].items()}
            j = dict(pos="M1", at_s=hhmm_seconds(arrival), profile=p, flight=f,
                     done=[], prefix=[], history=[], mode="plan", lock_coffee=False,
                     day=CAT["date"], timezone="Asia/Shanghai")
            return solve(dict(journey_id="demo-v2", revision=0, journey=j,
                              airport=environment("YG206", "NORMAL_DAY", -1, []),
                              prediction={"method": "table", "as_of": -1},
                              source="airport_simulator", data_version="YG206-NORMAL_DAY-v1"))

        normal = replay("12:20")
        self.assertEqual(normal["status"], "ok")
        self.assertEqual(normal["plan_version"], self.plan["indoor"]["plan_version"])
        actual = [(e["src"], e["dst"], e.get("edge_id"), e["start"], e["end"]) for e in normal["events"]]
        expected = [(e["from_node_id"], e["to_node_id"], e["edge_id"], seconds(e["start_at"]), seconds(e["end_at"]))
                    for e in self.plan["segments"] if e["phase"] == "indoor"]
        self.assertEqual(actual, expected)
        late = replay("12:40")
        self.assertEqual((late["status"], late["first_late"], late["times"]["bag"], late["margins_s"]["bag"]),
                         ("late", "bag", "13:10", -600))


if __name__ == "__main__":
    unittest.main()
