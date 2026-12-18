"""Adapt model_T2's free-roam coordinates to the existing PAJP journey solver."""

from collections import defaultdict
from datetime import UTC, datetime, timedelta
from functools import lru_cache
import hashlib
from itertools import pairwise
import json
from math import cos, dist, sin
from pathlib import Path
from threading import Lock
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import Field

from .itinerary import Schedule, ShopStop, solve_itinerary
from .models import Data, Edge, Entry, Floor, Gate, Id, Manifest, Node
from .walk_asset import COMMIT, SHA256

router = APIRouter(prefix="/api/v2/walk", tags=["Baiyun T2"])
WALK_SHA256 = "ef8db7e7d93329ad1faf5c72937867aab9fc16f973dc1afc4670cb3652c37a29"
VERSION = "T2Walk-" + COMMIT[:7]
XY = tuple[float, float]
_lock = Lock()


class WalkRequest(Data):
    floor: int = Field(ge=1, le=4)
    x: float = Field(ge=-1000, le=1000)
    y: float = Field(ge=-1000, le=1000)
    gate: Id = "B253"
    stage: int = Field(default=0, ge=0, le=2)
    minutes_left: int = Field(default=90, ge=0, le=1440)
    buffer_min: int = Field(default=10, ge=0, le=120)
    speed: float = Field(default=1.2, ge=0.5, le=2)
    coffee: bool = False


class Step(Data):
    kind: Literal["check", "sec", "lift", "gate", "shop"]
    name: str
    floor: int
    path_xy: list[XY]
    yaw: float
    to_floor: int | None = None
    exit_xy: XY | None = None
    distance_m: float
    duration_s: int
    service_s: int = 0


class WalkPlan(Data):
    version: str = VERSION
    surveyed: Literal[False] = False
    gate: str
    distance_m: float
    steps: list[Step]
    schedule: Schedule


class RemainingGate(Gate):
    # This internal journey may start beyond screening. The map import contract
    # for complete itineraries still requires at least one checkpoint.
    checkpoints: list[Id]


def approach(spot):
    a = spot["a"]
    return spot["x"] - 3.74 * sin(a), spot["y"] + 3.74 * cos(a)


class Terminal:
    def __init__(self):
        try:
            from .walkmesh import WalkMesh
        except ImportError:
            raise HTTPException(503, "请在后端环境安装 requirements.txt 中的 Shapely。") from None
        raw = Path(__file__).with_name("walk.json").read_bytes()
        if hashlib.sha256(raw).hexdigest() != WALK_SHA256:
            raise HTTPException(503, "漫游地图与模型版本不匹配。")
        data = json.loads(raw)
        self.mesh = WalkMesh(data)
        # Policy masks in the pinned model's frame, only for *guided* departures.
        # The viewer permits free entry across both security openings. Do not
        # send a cleared passenger back through those, baggage claim, landside
        # transfer hall or public dining platform as a shorter route to a gate.
        public = {
            "1": [0, 84, 499.5, 235.5, 0],
            "2": [0, 30.5, 447.5, 298.5, 0],
            "3": [-18.5, 265.75, 604.5, 628, 0],
            "4": [-35, 37.5, 569.5, 138.5, 0],
        }
        self.airside = WalkMesh({
            "maps": data["maps"],
            "obstacles": {k: boxes + [public[k]] for k, boxes in data["obstacles"].items()},
        })
        self.gates = {s["n"]: s for s in data["spots"] if s["t"] == "gate"}
        self.cafes = [s for s in data["spots"] if s.get("store") == "coffee"]
        self.lifts = defaultdict(list)
        endpoints = [s for s in data["spots"] if s["t"] == "lift"]
        for s in endpoints:
            if not any(t["f"] == s["to"] and t["to"] == s["f"] and
                       (t["n"], t["x"], t["y"]) == (s["n"], s["x"], s["y"])
                       for t in endpoints):
                raise HTTPException(503, "电梯上下层落点不匹配。")
            self.lifts[s["f"]].append(s)


@lru_cache(maxsize=1)
def terminal():
    return Terminal()


class Graph:
    """Directed edges between interactive poses. Floor changes use paired lifts.

    A walking segment never spans a lift or the viewer's security transition.
    Each leg has its own transfer nodes so that it cannot bypass an activity.
    """

    def __init__(self, model):
        self.model = model
        self.mesh = model.mesh
        self.nodes = {}
        self.edges = []
        self.actions = {}

    def add(self, key, floor, xy, **action):
        self.nodes[key] = Node(floor=f"F{floor}", xyz_m=[xy[0], 0, xy[1]])
        self.actions[key] = action
        return key

    def pose(self, key):
        node = self.nodes[key]
        return int(node.floor[1:]), (node.xyz_m[0], node.xyz_m[2])

    def edge(self, src, dst, path=(), delay=0, kind="walk"):
        metres = sum(dist(a, b) for a, b in pairwise(path))
        self.edges.append(Edge(
            id=f"e{len(self.edges)}", src=src, dst=dst, kind=kind, step_free=True,
            distance_m=metres, via_m=[[x, 0, y] for x, y in path[1:-1]],
            extra_s=delay or int(not metres),
        ))

    def connect(self, start, end):
        # Search by lift changes, then let PAJP compare the feasible walks and
        # elevator choices. 1F has three separate components, not a single hall.
        goal_floor, goal = self.pose(end)
        frontier = [start]
        used = set()
        while frontier:
            found = False
            for src in frontier:
                floor, here = self.pose(src)
                if floor == goal_floor and (path := self.mesh.path(floor, here, goal)):
                    self.edge(src, end, path, self.actions[end].get("delay", 0))
                    found = True
            if found:
                return
            next_level = {}
            for src in frontier:
                floor, here = self.pose(src)
                for lift in self.model.lifts[floor]:
                    name = lift["n"]
                    if name in used:
                        continue
                    xy = (lift["x"], lift["y"] + 3.31)
                    path = self.mesh.path(floor, here, xy)
                    if not path:
                        continue
                    if name not in next_level:
                        dst = lift["to"]
                        key = f"lift{len(self.nodes)}"
                        self.add(key, floor, xy, kind="lift", name=name, yaw=lift["a"],
                                 exit_xy=xy, to_floor=dst)
                        out = self.add(key + "out", dst, xy)
                        self.edge(key, out, delay=45, kind="elevator")
                        next_level[name] = (key, out)
                    self.edge(src, next_level[name][0], path)
            used.update(next_level)
            frontier = [out for _, out in next_level.values()]
        raise HTTPException(422, "当前位置与目标没有连通步道。请用楼层地图选择可达落点。")

    def steps(self, legs, schedule):
        for leg in legs.segments:
            action = self.actions[leg.dst]
            if not action:  # Exit pose after security or an elevator ride.
                continue
            params = action.copy()
            check = params.pop("delay", 0)
            service = check
            if action["kind"] == "sec":
                service = 360
            elif action["kind"] == "lift":
                service = 45
            elif action["kind"] == "shop":
                service = schedule.dwell_s
            yield Step(
                **params, floor=int(leg.from_floor[1:]),
                path_xy=[(x, y) for x, _, y in leg.points_m],
                distance_m=leg.distance_m, duration_s=leg.duration_s - check + service,
                service_s=service,
            )


@router.post("/plan")
def plan(req: WalkRequest) -> WalkPlan:
    with _lock:
        model = terminal()
    spot = model.gates.get(req.gate)
    if not spot:
        raise HTTPException(422, "该登机口不在当前模型中。")
    if not model.mesh.valid(req.floor, (req.x, req.y)):
        raise HTTPException(422, "当前位置不可行走，请起身或在楼层地图重新定位。")
    g = Graph(model)
    pos = g.add("start", req.floor, (req.x, req.y))
    entry = Entry(id="origin", name="当前位置", node=pos, transfer_s=0)
    checkpoints = []
    if req.stage == 0:
        check = g.add("check", 3, (-35.65, 131.95), kind="check", name="H 岛自助值机",
                      yaw=0, delay=120)
        g.connect(pos, check)
        checkpoints.append(check)
        pos = check
    if req.stage <= 1:
        intl = req.gate.startswith("A")
        x = 139 if intl else -111
        exit_xy = (x, -49)
        sec = g.add("screen", 3, (x, -40.2 if intl else -40.3), kind="sec",
                    name="国际联检" if intl else "国内安检", yaw=0, exit_xy=exit_xy)
        g.connect(pos, sec)
        checkpoints.append(sec)
        pos = g.add("cleared", 3, exit_xy)
        # This is the viewer's E confirmation, never a straight walking line.
        g.edge(sec, pos, delay=360)
    g.mesh = model.airside
    if not g.mesh.valid(*g.pose(pos)):
        raise HTTPException(422, "当前在公共区。请用登机牌回到安检后区域，再开启指引。")
    dest = g.add("gate", spot["f"], approach(spot), kind="gate", name=req.gate, yaw=spot["a"])
    g.connect(pos, dest)
    gate = RemainingGate(id=req.gate, name=req.gate, node=dest, checkpoints=checkpoints)
    stops = []
    if req.coffee:
        # Use an existing airside shop near the pier. 1F remote gates use the
        # corresponding departure level, never a fictional shop in baggage claim.
        level = spot["f"] if spot["f"] != 1 else (3 if req.gate.startswith("A") else 2)
        cafes = [s for s in model.cafes if s["f"] == level and
                 (s["y"] < -50 or abs(s["x"]) > 300)]
        cafe = min(cafes, key=lambda s: dist(approach(s), approach(spot)))
        shop = g.add("coffee", level, approach(cafe), kind="shop", name=cafe["n"], yaw=cafe["a"])
        g.connect(pos, shop)
        g.connect(shop, dest)
        stops.append(ShopStop(id="coffee", name=cafe["n"], node=shop, duration_min=5))
    pack = Manifest(
        schema_version=1, airport="CAN", terminal="T2", source="training", frame="glTF-m-Y-up",
        floors=[Floor(id=f"F{k}", name=f"{k}F", model_sha256=SHA256) for k in range(1, 5)],
        nodes=g.nodes, edges=g.edges, entries=[entry], gates=[gate],
    )
    start = datetime.now(UTC).replace(microsecond=0)
    leg, schedule = solve_itinerary(
        pack, VERSION, entry, gate, True, req.speed, start=start,
        cutoff=start + timedelta(minutes=req.minutes_left), buffer_min=req.buffer_min, stops=stops,
    )
    return WalkPlan(gate=req.gate, steps=list(g.steps(leg, schedule)), schedule=schedule,
                    distance_m=leg.distance_m)
