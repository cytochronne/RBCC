"""Continuity, mandatory controls and timing on real T2 Live diversions."""

import math
import unittest
from datetime import timedelta
from itertools import pairwise

from fastapi import HTTPException
from pydantic import ValidationError

from backend.navigation import replan, t2


def trip(**changes):
    return t2.Trip(**{
        "gate": "B268", "origin": "3F", "start_at": "2027-01-01T08:00:00+08:00",
        "cutoff_at": "2027-01-01T12:00:00+08:00", **changes,
    })


def stage_of(result, kind):
    return next(s for s in result.stages if s.kind == kind)


def duration(stages):
    return sum(s.walk_s + s.service_s for s in stages)


def reached(result, kind):
    stage = stage_of(result, kind)
    return duration(result.stages[:result.stages.index(stage)]) + stage.walk_s


def cursor(result, spent_s, **kwargs):
    return replan.Progress(stages=result.stages, spent_s=spent_s, **kwargs)


class ReplanTest(unittest.TestCase):
    def check_result(self, q, result, delay=0):
        stages, schedule = result.stages, result.schedule
        for a, b in pairwise(stages):
            self.assertEqual(a.path_xz[-1], b.path_xz[0])
            self.assertEqual(a.next_floor or a.floor, b.floor)
        for kind in ("screen", "security", "gate"):
            self.assertEqual(sum(s.kind == kind for s in stages), 1)
        self.assertTrue(stages[-1].name.startswith(q.gate))
        self.assertEqual(schedule.elapsed_s, duration(stages))
        self.assertEqual(schedule.arrival_at, q.start_at + timedelta(seconds=duration(stages) + delay))
        self.assertEqual(schedule.margin_s, (q.cutoff_at - schedule.arrival_at).total_seconds())
        self.assertEqual(result.distance_m, round(sum(s.distance_m for s in stages), 2))
        cursor(result, schedule.elapsed_s)

    def test_unmodified_result_matches_pajp_and_invalid_cursors_fail(self):
        q = trip()
        plan = replan.build(q)
        self.assertEqual(plan, t2.plan(q))
        with self.assertRaises(ValidationError):
            cursor(plan, duration(plan.stages) + 1)
        with self.assertRaises(ValidationError):
            replan.Progress(stages=plan.stages[::2], spent_s=10)
        for other in (trip(origin="B1"), trip(gate="A152")):
            with self.assertRaises(HTTPException):
                replan.build(other, progress=cursor(plan, 20))
        with self.assertRaises(HTTPException):
            replan.build(q, progress=cursor(plan, 20, position=[1, 1]))

    def test_live_stops_in_requested_order_and_removal_during_service(self):
        original = replan.build(trip())
        q = trip(stops=[{"kind": "cafe", "minutes": 5}, {"kind": "wc", "minutes": 3}])
        updated = replan.build(q, progress=cursor(original, 20))
        self.check_result(q, updated)
        self.assertEqual([s.kind for s in updated.stages if s.stop_id], ["cafe", "wc"])
        self.assertEqual([v.duration_s for v in updated.schedule.visits], [300, 180])
        during = reached(updated, "cafe") + 45
        removed = replan.build(trip(), progress=cursor(updated, during))
        self.check_result(trip(), removed)
        self.assertEqual([(s.kind, s.service_s) for s in removed.stages if s.stop_id], [("cafe", 45)])
        later = replan.build(q, progress=cursor(updated, reached(updated, "wc") + 181))
        self.check_result(q, later)
        self.assertEqual([s.kind for s in later.stages if s.stop_id], ["cafe", "wc"])

    def test_explicit_points_reject_wrong_floor_duplicate_or_illegal_order(self):
        coffee = {"kind": "cafe", "id": "2F-cafe", "minutes": 8}
        toilet = {"kind": "wc", "id": "3F-wc", "minutes": 0}
        q = trip(stops=[toilet, coffee])
        updated = replan.build(q)
        self.check_result(q, updated)
        self.assertEqual([s.stop_id for s in updated.stages if s.stop_id], ["3F-wc", "2F-cafe"])
        for invalid in ([coffee, toilet], [toilet, toilet], [{**coffee, "id": "4F-cafe"}]):
            with self.assertRaises(HTTPException):
                replan.build(trip(stops=invalid))

    def test_drag_marker_is_exact_and_does_not_add_distance_or_double_delay(self):
        q = trip()
        plan = replan.build(q)
        first = plan.stages[0]
        exact = [a + (b - a) * 10.7 / first.walk_s for a, b in zip(first.path_xz[0], first.path_xz[-1])]
        drop = [exact[0] + 1, exact[1]]
        updated = replan.build(q, progress=cursor(plan, 10, position=exact, drop=drop, delay_s=14400))
        self.check_result(q, updated, delay=14400)
        walked, moved, next_leg = updated.stages[:3]
        self.assertEqual((walked.kind, walked.walk_s, walked.path_xz[-1]), ("walk", 10, exact))
        self.assertEqual((moved.kind, moved.walk_s, moved.distance_m), ("relocate", 0, 0))
        self.assertEqual(moved.path_xz, [exact, drop])
        self.assertEqual(next_leg.path_xz[0], drop)
        self.assertEqual(updated.schedule.status, "late")

    def test_no_drag_across_checkpoint_even_when_standing_on_it(self):
        q = trip()
        plan = replan.build(q)
        for kind in ("screen", "security"):
            stage = stage_of(plan, kind)
            x, z = stage.path_xz[-1]
            start = reached(plan, kind)
            with self.assertRaises(HTTPException):
                replan.build(q, progress=cursor(plan, start + 1, drop=[x, z - 2]))
            with self.assertRaises(HTTPException):
                replan.build(q, progress=cursor(plan, start + stage.service_s, drop=[x, z + 2]))
            moved = replan.build(q, progress=cursor(plan, start + stage.service_s, drop=[x, z - 2]))
            self.check_result(q, moved)

    def test_accessible_rejoin_from_intermediate_landing_and_walk_speed(self):
        plan = replan.build(trip(origin="B1", stairs=True))
        first = stage_of(plan, "stairs")
        self.assertEqual(first.next_floor, "1F")
        spent = reached(plan, "stairs") + first.service_s
        q = trip(origin="B1", stairs=True, step_free=True, stops=[{"kind": "cafe", "minutes": 4}])
        result = replan.build(q, progress=cursor(plan, spent))
        self.check_result(q, result)
        left = result.stages[plan.stages.index(first) + 1:]
        self.assertEqual(left[0].floor, "1F")
        self.assertTrue(all(s.kind == "lift" for s in left if s.next_floor))
        for s in left:
            seconds = sum(math.dist(a, b) for a, b in pairwise(s.path_xz)) / t2.SCALE * 60 / 48
            self.assertLess(abs(s.walk_s - seconds), 1)

    def test_international_gate_change_keeps_current_control_lane(self):
        plan = replan.build(trip(gate="A152", island="K"))
        q = trip(gate="A173", island="Q")
        for kind in ("customs", "border", "security", "gate"):
            result = replan.build(q, progress=cursor(plan, reached(plan, kind)))
            self.check_result(q, result)
            for control in ("checkin", "customs", "border", "security"):
                self.assertEqual(stage_of(plan, control).name, stage_of(result, control).name)
                self.assertEqual(sum(s.kind == control for s in result.stages), 1)

    def test_baggage_cannot_be_silently_skipped_after_checkin(self):
        plan = replan.build(trip(bag=False))
        q = trip()
        desk = stage_of(plan, "checkin")
        result = replan.build(q, progress=cursor(plan, reached(plan, "checkin") + desk.service_s))
        self.check_result(q, result)
        self.assertEqual(stage_of(result, "checkin"), desk)
        self.assertGreater(stage_of(result, "bag").service_s, 0)
        self.assertLess(reached(result, "bag"), reached(result, "security"))
        with self.assertRaises(HTTPException):
            replan.build(q, progress=cursor(plan, reached(plan, "security") + 1))

    def test_luggage_information_cannot_complete_mandatory_bag_drop(self):
        q = trip(origin="1F", online=True, stops=[{"kind": "bag", "id": "1F-lost", "minutes": 1}])
        original = replan.build(q)
        spent = reached(original, "bag") + 60
        result = replan.build(q, progress=cursor(original, spent))
        self.check_result(q, result)
        self.assertEqual([(s.floor, s.stop_id) for s in result.stages if s.kind == "bag"],
                         [("1F", "1F-lost"), ("3F", None)])

    def test_duty_free_opening_wait_and_deadline_after_hold(self):
        q = trip(gate="A152", start_at="2027-01-01T06:00:00+08:00",
                 shops=[{"id": "coach", "minutes": 5}])
        plan = replan.build(q)
        self.assertGreater(plan.schedule.opening_wait_s, 300)
        late_start = replan.build(q, progress=cursor(plan, 0, delay_s=300))
        self.check_result(q, late_start, delay=300)
        self.assertEqual(late_start.schedule.opening_wait_s, plan.schedule.opening_wait_s - 300)
        self.assertEqual(late_start.schedule.arrival_at, plan.schedule.arrival_at)
        skipped = replan.build(q, progress=cursor(plan, 0, delay_s=6 * 3600))
        self.check_result(q, skipped, delay=6 * 3600)
        self.assertFalse(skipped.schedule.visits)
        self.assertEqual([(e.id, e.reason) for e in skipped.schedule.excluded], [("coach", "DEADLINE")])
        self.assertFalse(any(s.kind in {"duty", "shop"} for s in skipped.stages))
        self.assertEqual(skipped.schedule.status, "late")
