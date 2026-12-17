"""CAN T2 teaching model. All local coordinates, gates and waits are synthetic.

The external Seeklane viewer is independent. No scraped geometry is used here.
"""

from math import dist

from pydantic import BaseModel, ConfigDict, Field, field_validator

from .airport import hhmm, seconds

FLOORS = {"3F": "出发大厅", "2F": "候机指廊", "1F": "到达换乘", "B1": "机场北站"}
GATES = (
    "B211",
    "B212",
    "B213",
    "A151",
    "A152",
    "A153",
    "B221",
    "B222",
    "B223",
    "A161",
    "A162",
    "A163",
)


class Scenario(BaseModel):
    model_config = ConfigDict(extra="forbid")
    gate: str
    departure: str = Field(pattern=r"^(?:0[2-9]|1\d|2[0-3]):[0-5]\d$")

    @field_validator("gate")
    @classmethod
    def supported_gate(cls, gate):
        if gate not in GATES:
            raise ValueError("请选择示意图中的登机口")
        return gate


def flight(scenario, gate):
    t = seconds(scenario["departure"])
    return dict(
        id="CAN-T2",
        departure=scenario["departure"],
        gate=gate,
        international=gate.startswith("A"),
        destination="模拟目的地",
        code="DEMO",
        checkin_open=hhmm(max(0, t - 10800)),
        checkin=hhmm(t - 2700),
        bag=hhmm(t - 2700),
        boarding_start=hhmm(t - 2400),
        scan=hhmm(t - 1200),
    )


def alternate(gate):
    return GATES[(GATES.index(gate) + 6) % len(GATES)]


def build():
    nodes, facilities, edges, links, waits = {}, {}, [], [], {}

    # One drawing unit represents 0.6 m in this simulation.
    def node(key, floor, x, y, name="", kind="", queue=None, service=0, desc=""):
        nodes[key] = dict(floor_id=floor, x_m=x * 0.6, y_m=y * 0.6, name=name or key)
        if kind:
            facilities[key] = dict(
                name=name,
                type=kind,
                floor_id=floor,
                open_at="00:00",
                close_at="24:00",
                opens=0,
                closes=86400,
                processing_min=service,
                has_queue=queue is not None,
                eligibility="模拟设施",
                description=desc or f"{FLOORS[floor]} · {name}",
            )
        if queue is not None:
            waits[key] = {t: queue * 60 for t in range(0, 86400, 300)}

    def edge(a, b, kind="walk", guard=None, extra=0, both=True, via=(), condition=None):
        def xy(key):
            return [nodes[key]["x_m"], nodes[key]["y_m"]]

        points = [xy(a), *([x * 0.6, y * 0.6] for x, y in via), xy(b)]
        metres = round(sum(dist(p, q) for p, q in zip(points, points[1:])), 1)
        if nodes[a]["floor_id"] != nodes[b]["floor_id"] or kind == "bridge":
            metres = 0
        key = "can-" + str(len(edges))
        edges.append(dict(edge_id=key, from_node=a, to_node=b, polyline_m=points))
        links.append(
            dict(
                id=key,
                src=a,
                dst=b,
                metres=metres,
                extra=extra,
                guard=guard,
                kind=kind,
                both=both,
                condition=condition,
                step_free=kind != "escalator",
            )
        )

    def chain(*keys):
        for a, b in zip(keys, keys[1:]):
            edge(a, b)

    node("M1", "B1", 560, 503, "机场北站", "train")
    node("M2", "B1", 560, 345, "地铁出口", "exit")
    node("BT", "B1", 560, 180)
    chain("M1", "M2", "BT")
    node("TRANSFER", "1F", 560, 370, "换乘大厅", "info")
    node("BUS", "1F", 560, 540, "航站楼接驳", "car")
    edge("BUS", "TRANSFER")
    node("ENTRY", "3F", 560, 500)
    node(
        "B01-B03", "3F", 560, 330, "行李托运", "bag", 8, 4, "备好有效身份证件，按航司要求办理托运。"
    )
    node("C01-C04", "3F", 400, 380, "人工值机", "checkin", 6, 3)
    node("HALL", "3F", 560, 255)
    node("LANDING", "2F", 560, 490)
    node("IM01", "2F", 560, 450, "出境检查", "passport", 5, 3)
    node("LOBBY", "2F", 560, 365)
    node("MID", "2F", 560, 280)
    node("CF02", "2F", 560, 207, "云朵咖啡", "coffee", 3, 2)
    node("RS02", "2F", 442, 381, "休息室", "seat")
    node("WC03", "2F", 733, 357, "卫生间", "wc")
    chain("ENTRY", "B01-B03", "HALL")
    edge("ENTRY", "HALL", via=[[620, 500], [620, 255]])
    edge("ENTRY", "C01-C04", via=[[400, 500]])
    edge("C01-C04", "B01-B03", via=[[400, 330]])
    edge("C01-C04", "HALL", via=[[400, 255]])
    edge("MID", "CF02")
    edge("MID", "LOBBY")
    # Quiet rest is available before the international border check.
    edge("LANDING", "RS02", via=[[442, 490]])
    edge("LANDING", "IM01", condition="international_only")
    edge("LANDING", "LOBBY", via=[[645, 490], [645, 365]], condition="domestic_only")
    edge("LOBBY", "WC03")
    for i, (x, side, sec) in enumerate([(300, "西", "A"), (820, "东", "B")]):
        lift = f"E{i + 1}"
        top = f"E{i + 3}"
        arrival = f"D{i + 1}"
        for suffix, floor, y in [("", "B1", 180), ("M", "1F", 370), ("T", "3F", 500)]:
            node(lift + suffix, floor, x, y, side + "无障碍电梯", "elevator")
        edge("BT", lift)
        edge(lift, lift + "M", "elevator", lift, 50)
        edge(lift + "M", lift + "T", "elevator", lift, 80)
        edge(lift + "M", "TRANSFER")
        edge(lift + "T", "ENTRY")
        node(arrival, "3F", x, 585, side + "落客区", "car")
        edge(arrival, lift + "T")
        security = "SEC-" + sec
        node(
            security,
            "3F",
            x,
            173,
            "安检口 " + sec,
            "security",
            12 if not i else 5,
            4,
            "准备登机凭证和有效证件，按现场要求接受检查。",
        )
        edge("HALL", security, via=[[x, 255]])

        sx = 410 + 300 * i
        node(top, "3F", sx, 78, side + "电梯", "elevator")
        edge(security, top, "security", security, both=False, via=[[x, 78]])
        landing_x = 485 + 150 * i
        node(top + "T", "2F", landing_x, 545, side + "电梯", "elevator")
        edge(top, top + "T", "elevator", top, 60)
        edge(top + "T", "LANDING", via=[[560, 545]])
    edge("E3", "E4")
    edge("IM01", "LOBBY", "immigration", "IM01", both=False, condition="international_only")
    node("ES1", "B1", 455, 245, "上行扶梯", "escalator")
    node("ES1T", "3F", 455, 500, "扶梯出口", "escalator")
    edge("M2", "ES1", via=[[455, 345]])
    edge("ES1", "ES1T", "escalator", extra=90, both=False)
    edge("ES1T", "ENTRY")
    # Gate aisles lie between service counters and seats.
    for i, (x, aisle) in enumerate(
        [(90, 185), (230, 302), (370, 326), (750, 794), (890, 820), (1030, 960)]
    ):
        mid = f"PIER{i}"
        node(mid, "2F", aisle, 280)
        for row, y in enumerate((135, 430)):
            gate = GATES[i + row * 6]
            node(gate, "2F", x, y, gate, "gate", 1, 2)
            node("P" + gate, "2F", x, y + (87 if row else -87))
            edge(mid, gate, guard=gate, condition="assigned_gate", via=[[aisle, y]])
            edge(gate, "P" + gate, "bridge", gate, 180, both=False, condition="assigned_gate")
    chain("PIER0", "PIER1", "PIER2", "MID", "PIER3", "PIER4", "PIER5")

    for floor, places in {
        "B1": [
            ("IA", 260, 340, "问询处", "info"),
            ("W1", 815, 340, "卫生间", "wc"),
            ("ASST01", 725, 247, "轮椅服务", "access"),
            ("CH", 330, 245, "充电区", "charge"),
        ],
        "1F": [
            ("A1", 280, 170, "到达出口", "exit"),
            ("A2", 840, 170, "行李提取", "bag"),
            ("W2", 850, 275, "无障碍卫生间", "wc"),
            ("BABY1", 295, 275, "母婴室", "family"),
            ("INFO", 560, 213, "问询处", "info"),
            ("TX", 280, 540, "出租车", "car"),
            ("P1", 840, 540, "停车场", "park"),
        ],
        "3F": [
            ("ASST02", 148, 411, "轮椅服务", "access"),
            ("INF", 730, 365, "服务台", "info"),
            ("BABY3", 944, 410, "母婴室", "family"),
            ("W3", 940, 309, "卫生间", "wc"),
            ("WATER3", 155, 311, "茶水间", "water"),
            ("SELF", 695, 440, "自助值机", "checkin"),
            ("SP", 560, 173, "无障碍协助", "access"),
        ],
        "2F": [
            ("BABY", 243, 213, "母婴室", "family"),
            ("WATER", 96, 353, "饮水处", "water"),
            ("TEA", 893, 213, "茶水间", "water"),
            ("CH2", 1028, 353, "充电区", "charge"),
            ("W4", 95, 213, "无障碍卫生间", "wc"),
            ("LOUNGE", 1028, 213, "休息室", "seat"),
            ("ACCESS", 228, 353, "轮椅服务", "access"),
            ("STORE", 890, 353, "便利店", "shop"),
        ],
    }.items():
        for key, x, y, label, kind in places:
            node(key, floor, x, y, label, kind)
    return (
        dict(
            nodes=nodes,
            facilities=facilities,
            edges=edges,
            metres_per_unit=0.6,
            floors=[{"floor_id": key, "name": name} for key, name in FLOORS.items()],
            synthetic=True,
            airport_id="CAN",
            source="can_t2_demo",
            terminal="T2",
            gates=GATES,
        ),
        links,
        waits,
    )


MAP, LINKS, WAITS = build()


def environment(scenario, closed):
    return dict(
        edges=LINKS,
        facilities=MAP["facilities"],
        table=WAITS,
        notices=[],
        peak=scenario == "PEAK_HOUR",
        closed=closed,
    )
