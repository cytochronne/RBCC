"""Baiyun T2 gate itineraries on the illustrative terminal model.

The only positional handoff is a passenger-selected public entrance. No
geographic coordinate is projected onto the unsurveyed model.
"""

import json
import math
from contextlib import closing
from datetime import datetime
from functools import lru_cache
from itertools import pairwise
from pathlib import Path
from typing import Literal

import httpx
from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import FileResponse
from pydantic import AwareDatetime, Field, field_validator

from .. import accounts, deepseek, equipment, vision
from . import advisor, amap, equipment_advice
from .itinerary import Schedule, ShopStop, solve_itinerary
from .models import Data, Edge, Entry, Floor, Gate, Id, Manifest, Node

# One logical area, not inferred storefront coordinates. Point lies on the
# existing post-screening transfer aisle. Units below are original scene units.
ZONE = [37.0, -37.0]
SCALE = 0.4
DIRECTORY = "https://www.baiyunport.com/byairport-web/shops?type=4"
GRAPH = Path(__file__).with_name("t2-graph.json")


class Shop(Data):
    id: Id
    name: str
    category: str
    opens: str = "07:00"
    closes: str = "23:00"


SHOPS = [
    Shop(id="beauty", name="免税香化", category="香水与美妆"),
    Shop(id="tumi", name="TUMI", category="旅行箱包"),
    Shop(id="coach", name="COACH", category="皮具与配饰"),
    Shop(id="mcm", name="MCM", category="箱包"),
    Shop(id="marc", name="MARCJACOBS", category="时尚精品"),
    Shop(id="ferragamo", name="菲拉格慕", category="鞋履与皮具"),
    Shop(id="chloe", name="Chloe", category="时尚精品"),
    Shop(id="boutique", name="免税精品", category="综合精品"),
    Shop(id="general", name="免税烟酒综合", category="综合免税", opens="00:00", closes="24:00"),
]


class Catalog(Data):
    amap_ready: bool
    assistant_ready: bool
    vision_ready: bool
    map_version: str
    source: Literal["training"] = "training"
    directory: str = DIRECTORY
    shops: list[Shop]
    zone_xz: list[float]


class Selection(Data):
    id: Id
    minutes: int = Field(ge=1, le=60)


class Trip(Data):
    gate: str = Field(pattern=r"^[AB][0-9]{2,3}(?:,[AB]?[0-9]{2,3})?$")
    origin: Literal["B2", "B1", "1F", "3F"]
    online: bool = False
    bag: bool = True
    step_free: bool = False
    stairs: bool = False
    island: str | None = Field(default=None, pattern=r"^[C-HJ-NPQ]$")
    start_at: AwareDatetime
    cutoff_at: AwareDatetime
    buffer_min: int = Field(default=10, ge=0, le=120)
    shops: list[Selection] = Field(default_factory=list, max_length=5)

    @field_validator("start_at", "cutoff_at", mode="before")
    @classmethod
    def iso_time(cls, value):
        if isinstance(value, str):
            value = datetime.fromisoformat(value)
        if isinstance(value, datetime) and not 2 <= value.year <= 9998:
            raise ValueError("Time outside supported range.")
        return value


class Question(Data):
    trip: Trip | None = None
    question: str = Field(min_length=1, max_length=600)
    share_with_model: bool = False
    live: advisor.Live | None = None
    road: advisor.Road | None = None
    history: list[advisor.Turn] = Field(default_factory=list, max_length=4)
    position: equipment_advice.Position | None = None


class Stage(Data):
    name: str
    desc: str
    kind: str
    floor: str
    next_floor: str | None = None
    path_xz: list[list[float]]
    distance_m: float
    walk_s: int
    service_s: int


class Result(Data):
    schedule: Schedule
    map_version: str
    step_free: bool
    distance_m: float
    stages: list[Stage]


@lru_cache(maxsize=1)
def graph():
    return json.loads(GRAPH.read_text(encoding="utf-8"))


def version():
    return "T2-" + graph()["source_sha256"][:16]


def xyz(point):
    return [point[0] / SCALE, 0.0, point[1] / SCALE]


def corridor(q, *, lifts_only=False):
    """Build a directed corridor through mandatory controls with a shopping alternative."""
    data = graph()
    key = f"{q.gate[0]}/{q.origin}/{int(q.step_free)}/{int(q.bag)}/{int(q.online)}"
    # Account-level step-free constraints always take precedence, including
    # when an itinerary was first submitted from a guest session.
    if lifts_only:
        key = f"{q.gate[0]}/{q.origin}/0/{int(q.bag)}/{int(q.online)}/trolley"
    elif q.stairs and not q.step_free:
        key += "/stairs"
    island = q.island
    if not island and (not q.online or q.bag or q.gate.startswith("A")):
        island = data["gate_islands"].get(q.gate)
    if island:
        key += "/" + island
    prefix = data["procedures"].get(key)
    if not prefix:
        # The exported combinations only include islands in the correct area
        # and omit desk selection for online domestic trips without baggage.
        raise HTTPException(422, "所选值机岛不适用于本次行程，请重新选择或使用自动分配。")
    info = data["instructions"]
    landing = info[prefix[-1]["poi"]]["id"]
    pier = data["piers"].get(f"{q.gate}/{landing}")
    if not pier:
        raise HTTPException(422, "登机口不在当前 T2 模型中。")
    steps = [{**s, **info[s["poi"]]} for s in prefix + pier]
    nodes, edges, labels, checkpoints = {}, [], {}, []

    def node(key, floor, pt):
        nodes[key] = Node(floor=floor, xyz_m=xyz(pt))
        return key

    def connect(src, dst, path, label, kind="walk", service=0):
        edge_id = f"e{len(edges)}"
        distance = sum(math.dist(a, b) for a, b in pairwise(path)) / SCALE
        edges.append(Edge(
            id=edge_id, src=src, dst=dst, distance_m=distance, extra_s=service,
            via_m=[xyz(point) for point in path[1:-1]], kind=kind,
            step_free=kind not in {"escalator", "stairs"},
        ))
        labels[edge_id] = label

    start = steps[0]
    previous = node("entry", start["f"], start["path"][0])
    for index, step in enumerate(steps[1:], 1):
        path, floor = step["path"], step["f"]
        assert nodes[previous] == Node(floor=floor, xyz_m=xyz(path[0]))
        transfer = step.get("next")
        if len(path) > 1 or (not transfer and step["service"]):
            dest = node(f"p{index}", floor, path[-1])
            connect(previous, dest, path, step, service=0 if transfer else step["service"])
            if transfer == "4F" and q.shops:
                # The same corridor can be traversed directly or via the zone.
                # On an accessible itinerary the nearest lift can require a detour.
                zone = node("duty", floor, ZONE)
                connect(previous, zone, [*path[:2], ZONE], {
                    "name": "国际出发免税集中区", "kind": "duty",
                    "desc": "通过国际查验后进入免税区。区域示意，具体店面请看现场导视。",
                })
                connect(zone, dest, [ZONE, *path[-2:]], step)
            previous = dest
        if transfer:
            dest = node(f"landing{index}", transfer, path[-1])
            kind = "elevator" if step["kind"] == "lift" else step["kind"]
            connect(previous, dest, [path[-1]], step, kind, step["service"])
            previous = dest
        if step["kind"] in {"screen", "checkin", "bag", "customs", "border", "security"}:
            checkpoints.append(previous)
    floors = sorted({n.floor for n in nodes.values()})
    pack = Manifest(
        schema_version=1, airport="CAN", terminal="T2", source="training", frame="glTF-m-Y-up",
        floors=[Floor(id=f, name=f, model_sha256=data["source_sha256"]) for f in floors],
        nodes=nodes, edges=edges,
        entries=[Entry(id="public", name=start["name"], node="entry", transfer_s=0)],
        gates=[Gate(id="scanner", name=q.gate, node=previous, checkpoints=checkpoints)],
    )
    return pack, labels


def plan(q: Trip, *, lifts_only=False) -> Result:
    if q.shops and not q.gate.startswith("A"):
        raise HTTPException(422, "国内出发路线无法进入国际出发免税区。")
    directory = {shop.id: shop for shop in SHOPS}
    stops = []
    for item in q.shops:
        shop = directory.get(item.id)
        if not shop:
            raise HTTPException(422, "未找到这家免税店。")
        stops.append(ShopStop(
            id=item.id, name=shop.name, node="duty", duration_min=item.minutes,
            opens=shop.opens, closes=shop.closes,
        ))
    pack, labels = corridor(q, lifts_only=lifts_only)
    leg, schedule = solve_itinerary(
        pack, version(), pack.entries[0], pack.gates[0], q.step_free,
        (48 if q.step_free else 68) / 60, start=q.start_at, cutoff=q.cutoff_at,
        buffer_min=q.buffer_min, stops=stops,
    )
    stages = []
    for segment in leg.segments:
        label = labels[segment.edge_id]
        path = [[round(x * SCALE, 4), round(z * SCALE, 4)] for x, _, z in segment.points_m]
        if segment.kind != "walk":
            if stages and stages[-1].kind == label["kind"] and stages[-1].next_floor is None:
                stages[-1].service_s = segment.duration_s
                stages[-1].next_floor = segment.to_floor
                continue
            service = segment.duration_s
        else:
            service = 0 if label.get("next") else label.get("service", 0)
        stages.append(Stage(
            name=label["name"], desc=label["desc"], kind=label["kind"], floor=segment.from_floor,
            next_floor=segment.to_floor if segment.kind != "walk" else None,
            path_xz=path, distance_m=segment.distance_m,
            walk_s=segment.duration_s - service, service_s=service,
        ))
        if label["kind"] == "duty":
            for visit in schedule.visits:
                wait = int((visit.start_at - visit.arrival_at).total_seconds())
                stages.append(Stage(
                    name=visit.name, desc=f"免税集中区内停留 {visit.duration_s // 60} 分钟。" +
                    (f"预计等候开店 {math.ceil(wait/60)} 分钟。" if wait else ""),
                    kind="shop", floor="3F", path_xz=[ZONE], distance_m=0.0,
                    walk_s=0, service_s=wait + visit.duration_s,
                ))
    if sum(s.walk_s + s.service_s for s in stages) != schedule.elapsed_s:
        raise HTTPException(500, "路线时间不一致，无法生成行程。")
    return Result(
        schedule=schedule, map_version=version(), step_free=q.step_free,
        distance_m=leg.distance_m, stages=stages,
    )


def explain(query: Question, result: Result | None, config: tuple[str, str, str]) -> str:
    """Only send opted-in conversation and a reduced, server-generated journey summary."""
    url, model, key = config
    context = advisor.summary(query, result)
    instructions = (
        "你是 GateMate 白云机场 T2 行程助手。用旅客的语言简洁、友好地回答。"
        "未规划时可解释登机口、登机截止、地铁从 B1 进楼、打车到 3F、手动设置到达时间。"
        "有行程时只按最新数据估算。steps 是楼层、阶段、步行秒数、办理或停留秒数。"
        "demo_clock 是演示时间，gate_arrival 已含走动延误，计算可用时间要扣除提前预留。"
        "不要猜测旅客身份、健康、位置或机场政策。没有实时航班、排队或路况信息，"
        "不能办理业务、改路线或保证赶上航班。若晚到建议尽快联系航司。限 120 字。"
        + json.dumps(context, ensure_ascii=False)
    )
    messages = [{"role": "system", "content": instructions}]
    for turn in query.history:
        if not equipment_advice.is_equipment_question(turn.question):
            messages.extend([{"role": "user", "content": turn.question},
                             {"role": "assistant", "content": turn.answer}])
    messages.append({"role": "user", "content": query.question.strip()})
    limit = "max_completion_tokens" if url == deepseek.OPENAI else "max_tokens"
    options = {"store": False} if url == deepseek.OPENAI else {}
    response = httpx.post(
        url, headers={"Authorization": f"Bearer {key}"}, follow_redirects=False, timeout=18,
        json={"model": model, limit: 512, "messages": messages, **options},
    )
    response.raise_for_status()
    answer = response.json()["choices"][0]["message"]["content"]
    if not isinstance(answer, str) or not answer.strip():
        raise ValueError("Empty response")
    return answer.strip()


def routes(connect):
    api = APIRouter(prefix="/api/v2/t2", tags=["Baiyun T2"])

    @api.get("/catalog")
    def catalog() -> Catalog:
        return Catalog(
            amap_ready=amap.configured(), assistant_ready=bool(deepseek.config()),
            vision_ready=bool(vision.api_key()),
            map_version=version(), shops=SHOPS, zone_xz=ZONE,
        )

    @api.get("/graph")
    def download():
        return FileResponse(GRAPH, filename="t2-graph.json")

    def passenger_plan(request: Request, query: Trip | None, *, asking=False) -> Result | None:
        with closing(connect()) as db:
            owner = accounts.current(db, request)
            if not owner:
                raise HTTPException(401, "请刷新页面，重新进入行程。")
            if asking:
                accounts.limit(db, request, "t2-assistant")
            if query is None:
                return None
            support = accounts.support_for(db, owner)
            carrying = equipment.held_kind(db, owner)
        if (support and support.wheelchair) or carrying == "wheelchair":
            query.step_free = True
        # A trolley by itself only requires lifts, not low counters or assistance.
        lifts_only = carrying == "trolley" and not query.step_free
        if lifts_only:
            query.step_free = True
        return plan(query, lifts_only=lifts_only)

    @api.post("/plan")
    def itinerary(request: Request, query: Trip) -> Result:
        return passenger_plan(request, query)

    def recommend(request: Request, position, **kwargs):
        with closing(connect()) as db, db:
            owner = accounts.current(db, request)
            if not owner:
                raise HTTPException(401, "请刷新页面，重新进入行程。")
            return equipment_advice.advise(db, owner, position, **kwargs)

    @api.post("/equipment/nearest")
    def nearest(request: Request, query: equipment_advice.Lookup) -> dict:
        return recommend(request, query.position, kind=query.kind)

    @api.post("/ask")
    def ask(request: Request, query: Question) -> dict:
        if not query.question.strip():
            raise HTTPException(422, "请先输入问题。")
        result = passenger_plan(request, query.trip, asking=True)
        if equipment_advice.is_equipment_question(query.question):
            entry = None
            if result:
                first = result.stages[0]
                x, z = first.path_xz[0]
                entry = equipment_advice.Position(floor=first.floor, x=x, z=z)
            answer = recommend(request, query.position, question=query.question, entry=entry)
            return {**answer, "local": True}
        target = advisor.facility(query.question)
        action = {"facility": target} if target else {}
        config = deepseek.config() if query.share_with_model else None
        if config:
            try:
                return {"answer": explain(query, result, config), **action}
            except (httpx.HTTPError, KeyError, IndexError, TypeError, ValueError):
                # Do not expose upstream errors, prompts or keys in the response.
                pass
        return {"answer": advisor.local_answer(query, result, target), "local": True, **action}

    return api
