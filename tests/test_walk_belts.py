"""Verify moving-walkway alternatives against the pinned model and PAJP."""

from itertools import pairwise
from math import ceil, dist
import unittest

from backend.navigation.walk import WalkRequest, plan, terminal
from backend.navigation.walk_belts import BeltRouter


class WalkBeltTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.model = terminal()

    def test_reciprocal_poses_only(self):
        belts = [b for floor in self.model.belts.by_floor.values() for b in floor]
        self.assertEqual(len(belts), 36)
        for belt in belts:
            spot = self.model.spots[belt.poi_id]
            floor = spot["f"]
            self.assertEqual(belt.exit, (spot["x"], spot["end"]))
            self.assertEqual(dist(belt.entry, (spot["x"], spot["y"])), 2)
            mesh = self.model.airside
            self.assertTrue(mesh.valid(floor, belt.entry))
            self.assertTrue(mesh.valid(floor, belt.exit))
            self.assertFalse(mesh.clear(floor, belt.entry, belt.exit))
        incomplete = BeltRouter([self.model.spots[belts[0].poi_id]])
        self.assertFalse(incomplete.by_floor)

    def compare(self, gate, *, floor=3, x=-49, y=161.66, stage=0,
                speed=1.2, stops=(), minutes_left=90):
        query = WalkRequest(floor=floor, x=x, y=y, stage=stage, gate=gate, speed=speed,
                            stops=list(stops), minutes_left=minutes_left)
        direct = plan(query)
        self.assertNotIn("walkway", [s.kind for s in direct.steps])
        result = plan(query.model_copy(update={"walkways": True}))
        self.assertEqual(result.schedule.solver, "PAJP")
        self.assertEqual(sum(s.duration_s for s in result.steps), result.schedule.elapsed_s)
        self.assertAlmostEqual(sum(s.distance_m for s in result.steps), result.distance_m, delta=.01)
        self.assertEqual([s.poi_id for s in result.steps if s.kind == "shop"],
                         [v.node for v in result.schedule.visits])
        current = (x, y)
        screened = stage == 2
        for step in result.steps:
            self.assertEqual(step.floor, floor)
            self.assertEqual(step.path_xy[0], current)
            mesh = self.model.airside if screened else self.model.mesh
            for a, b in pairwise(step.path_xy):
                self.assertTrue(mesh.clear(floor, a, b))
            if step.kind == "walkway":
                self.assertTrue(screened)
                spot = self.model.spots[step.poi_id]
                self.assertEqual(spot["f"], floor)
                self.assertEqual(step.exit_xy, (spot["x"], spot["end"]))
                self.assertEqual(step.ride_m, dist(step.path_xy[-1], step.exit_xy))
                self.assertEqual(step.service_s, ceil(step.ride_m / (speed + .8)) + 2)
            else:
                self.assertEqual(step.ride_m, 0)
            if step.kind == "sec":
                screened = True
            current = step.exit_xy or step.path_xy[-1]
            floor = step.to_floor or floor
        if not stops:
            self.assertLessEqual(result.schedule.elapsed_s, direct.schedule.elapsed_s)
        return direct, result

    def test_both_piers_offer_faster_belts_without_changing_mandatory_stops(self):
        for gate in ("B238", "A135"):
            with self.subTest(gate=gate):
                direct, result = self.compare(gate)
                self.assertEqual([s.kind for s in result.steps if s.kind != "walkway"],
                                 [s.kind for s in direct.steps])
                self.assertEqual(sum(s.ride_m for s in result.steps), 222)
                self.assertLess(result.schedule.elapsed_s, direct.schedule.elapsed_s)

    def test_replan_at_entry_in_both_directions_and_skip_when_not_useful(self):
        for y, gate, exit_y in ((181, "B247", 255), (439, "B253", 365)):
            _, result = self.compare(gate, x=-303, y=y, floor=2, stage=2, speed=.8)
            self.assertEqual(result.steps[0].exit_xy, (-303, exit_y))
        direct, result = self.compare("B253")
        self.assertEqual(result.steps, direct.steps)

    def test_multiple_shops_and_deadline_exclusions_still_follow_the_selected_order(self):
        stops = ["p944", "p947", "p938", "p950"]
        _, result = self.compare("B238", stops=stops, minutes_left=180)
        self.assertCountEqual([v.node for v in result.schedule.visits], stops)
        self.assertTrue(any(s.kind == "walkway" for s in result.steps))
        _, urgent = self.compare("B238", stops=stops, minutes_left=1)
        self.assertFalse(urgent.schedule.visits)
        self.assertCountEqual([e.id for e in urgent.schedule.excluded], stops)
