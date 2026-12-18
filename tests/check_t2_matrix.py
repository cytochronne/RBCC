"""Optional exhaustive T2 procedure sweep and seeded time-window stress run."""

import random
import sys
from datetime import datetime, timedelta, timezone
from itertools import product
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from backend.navigation.t2 import SHOPS, Selection, Trip, graph, plan

GATES = sorted({s.split("/")[0] for s in graph()["piers"]})
DAY = datetime(2027, 1, 1, tzinfo=timezone(timedelta(hours=8)))


def matrix():
    assert len(GATES) == 68
    cases = 0
    flags = (False, True)
    for gate, origin, free, online, bag in product(GATES, ["B1", "1F", "3F"], flags, flags, flags):
        query = Trip(
            gate=gate, origin=origin, step_free=free, online=online, bag=bag,
            start_at=DAY.replace(hour=9), cutoff_at=DAY.replace(hour=11),
        )
        result = plan(query)
        assert result.stages[-1].kind == "gate" and gate in result.stages[-1].name, query
        assert result.stages[0].floor == origin
        assert not (free and any(s.kind == "escalator" for s in result.stages))
        assert result.schedule.status == "ok", query
        for a, b in zip(result.stages, result.stages[1:]):
            assert (a.next_floor or a.floor) == b.floor and a.path_xz[-1] == b.path_xz[0], query
        cases += 1
        if gate.startswith("A"):
            query.shops = [Selection(id=s.id, minutes=6) for s in SHOPS[:5]]
            visit = plan(query).schedule
            assert len(visit.visits) == 5 and visit.dwell_s == 1800
            assert visit.elapsed_s >= result.schedule.elapsed_s + 1799
            cases += 1
    print(f"Passed {cases} combinations across {len(GATES)} stands.")


def windows(count=360):
    rng = random.Random(832)
    gates = [g for g in GATES if g.startswith("A")]
    for _ in range(count):
        start = DAY + timedelta(seconds=rng.randint(0, 86400))
        span = rng.choice([rng.randint(-400, 14400), rng.randint(3600, 86400)])
        deadline = start + timedelta(seconds=span)
        shops = [Selection(id=s.id, minutes=rng.randint(3, 30))
                 for s in rng.sample(SHOPS, rng.randint(1, 5))]
        query = Trip(
            gate=rng.choice(gates), origin=rng.choice(["3F", "1F", "B1"]),
            step_free=rng.choice([True, False]), online=True, start_at=start, cutoff_at=deadline,
            buffer_min=rng.choice([0, 10, 20]), shops=shops,
        )
        schedule = plan(query).schedule
        assert len(schedule.visits) + len(schedule.excluded) == len(shops), query
        assert schedule.margin_s == int((deadline - schedule.arrival_at).total_seconds()), query
        assert not schedule.visits or schedule.margin_s >= query.buffer_min * 60, query
        for visit in schedule.visits:
            if visit.id != "general":
                opening = visit.start_at.astimezone(DAY.tzinfo)
                assert opening.hour >= 7, query
                assert visit.end_at <= opening.replace(hour=23, minute=0, second=0), query
    print(f"Passed {count} seeded shopping and deadline cases.")


if __name__ == "__main__":
    matrix()
    windows()
