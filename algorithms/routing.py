"""A2. Per-leg shortest paths on a directed, access-controlled graph."""

from collections import defaultdict
from heapq import heappop, heappush
from math import ceil


class Blocked(Exception):
    def __init__(self, station, code="NO_ROUTE"):
        super().__init__(station)
        self.code = code


def closed(env, station, t):
    return station in env["closed"] or any(
        e["station"] == station and e.get("status") == "closed" and e["start"] <= t < e["end"]
        for e in env["notices"]
    )


class Router:
    def __init__(self, env, profile, flight):
        self.env = env
        self.adj = defaultdict(list)
        self.cache = {}
        for e in env["edges"]:
            if profile["step_free"] and not e["step_free"]:
                continue
            cond = e["condition"]
            if cond == "assigned_gate" and e["guard"] != flight["gate"]:
                continue
            if cond == ("domestic_only" if flight["international"] else "international_only"):
                continue
            duration = ceil(e["metres"] / profile["speed"] - 1e-9) + e["extra"]
            self.adj[e["src"]].append((e["dst"], duration, e))
            if e["both"]:
                self.adj[e["dst"]].append((e["src"], duration, e))

    def path(self, src, dst, start):
        key = src, dst, start if self.env["notices"] else None
        if key in self.cache:
            return self.cache[key]
        best, previous = {src: 0}, {}
        heap = [(0, src)]
        while heap:
            cost, u = heappop(heap)
            if cost != best[u]:
                continue
            if u == dst:
                path = []
                while u != src:
                    prev, dt, edge = previous[u]
                    path.append(
                        dict(
                            src=prev,
                            dst=u,
                            duration_s=dt,
                            edge_id=edge["id"],
                            metres=edge["metres"],
                            type=edge["kind"],
                        )
                    )
                    u = prev
                self.cache[key] = path[::-1]
                return self.cache[key]
            for v, dt, edge in self.adj[u]:
                guard = edge["guard"]
                leaving = guard and src in (
                    guard,
                    self.env["facilities"].get(guard, {}).get("exit_node"),
                )
                if (
                    guard
                    and not leaving
                    and guard != dst
                    and edge["kind"] in ("queue", "service", "immigration", "security")
                ):
                    continue
                if (
                    guard
                    and closed(self.env, guard, start + cost)
                    and not (leaving and edge["kind"] != "elevator")
                ):
                    continue
                if cost + dt < best.get(v, float("inf")):
                    best[v] = cost + dt
                    previous[v] = (u, dt, edge)
                    heappush(heap, (cost + dt, v))
        raise Blocked(dst)
