"""Answer questions about equipment from the current shared stock, without disclosing a trip."""

import re
from typing import Literal

from fastapi import HTTPException

from .. import equipment
from .equipment_search import nearest, zone
from .models import Data, Id

Kind = Literal["wheelchair", "trolley"]
NAMES = {"trolley": "行李车", "wheelchair": "轮椅"}
CHAIR = re.compile(r"轮椅|輪椅|wheel\s*chair", re.IGNORECASE)
CART = re.compile(r"推车|推車|行李[手小]?车|行李車|购物车|trolley|\bcarts?\b", re.IGNORECASE)
RETURN = re.compile(r"归还|歸還|还车|還車|还到|还在哪|还设备|\breturn\b|drop[ -]?off", re.IGNORECASE)


class Position(Data):
    floor: Id
    x: float
    z: float


class Lookup(Data):
    position: Position
    kind: Kind | None = None
    locale: Literal["en", "zh"] | None = None


def is_equipment_question(text: str) -> bool:
    return bool(
        CHAIR.search(text)
        or CART.search(text)
        or re.search(r"还车|還車|归还设备|归还点|在哪还|哪里还|还到哪|还设备|\breturn (?:my |the )?equipment\b", text, re.I)
    )


def advise(
    db,
    owner: str,
    position: Position | None,
    *,
    kind: Kind | None = None,
    question: str = "",
    entry: Position | None = None,
    english: bool = False,
) -> dict:
    current = equipment.snapshot(db, owner)
    held = current["held"]
    if not position:
        position = Position(**{k: held[k] for k in ("floor", "x", "z")}) if held else entry
    if position is None:
        if english:
            return {"answer": "Select your indoor starting point to find a station."}
        raise HTTPException(422, "请先选择一个室内起点。")
    equipment.validate_position(position.floor, position.x, position.z)
    if question:
        chair, cart = CHAIR.search(question), CART.search(question)
        if chair and cart:
            if english:
                return {"answer": "Search for a wheelchair or a trolley separately to see stock at each station."}
            return {"answer": "请分别查找轮椅或行李车，我会按当前可用数量推荐取还点。"}
        kind = "wheelchair" if chair else "trolley" if cart else None
    if held:
        if kind and kind != held["kind"]:
            if english:
                return {"answer": "Return your current equipment before picking up another item."}
            return {"answer": f"已有一件随行设备。请先归还{NAMES[held['kind']]}，再领取其他设备。"}
        kind = held["kind"]
    if not kind or (not held and RETURN.search(question)):
        if english:
            return {"answer": "You have no equipment to return. Ask for the nearest trolley or wheelchair."}
        return {"answer": "当前没有待归还的设备。可询问最近的行李车或轮椅。"}
    if kind == "trolley" and zone(position.floor, position.x, position.z) != "public":
        if english:
            return {"answer": "Trolleys are only available before security. Wheelchairs are also available after security."}
        return {"answer": "演示中的行李车只在安检前取还，候机区可查找轮椅服务点。"}

    match = nearest(current["stations"], kind, position.model_dump(), returning=bool(held))
    if not match:
        if english:
            return {"answer": f"No {kind} station is available in this area. Please ask airport staff for help."}
        return {"answer": f"当前通行区域没有可用的{NAMES[kind]}站点，请联系现场工作人员。"}
    station = next(s for s in current["stations"] if s["id"] == match["station_id"])
    stock = station["available"]
    action = "可归还" if held else f"可用 {stock} {'台' if kind == 'wheelchair' else '辆'}"
    access = (
        f"{match['via']}，预计步行约 {match['distance_m']} 米。"
        if match["distance_m"]
        else "你已在取还点附近。"
    )
    text = f"{station['floor']} {station['name']}，{action}。{access}"
    if english:
        action = "Returns accepted." if held else f"{stock} available."
        text = (f"The nearest {kind} station is on {station['floor']}, about "
                f"{match['distance_m']} m away. {action} Select the station on the map.")
    return {
        **match,
        "kind": kind,
        "available": stock,
        "returning": bool(held),
        "answer": text,
    }
