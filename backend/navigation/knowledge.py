"""Local lexical retrieval for the Baiyun T2 demo. Never index passenger content."""

import json
import re
from functools import lru_cache
from pathlib import Path
from unicodedata import normalize

ROOT = "https://github.com/cytochronne/RBCC/blob/feature/baiyun-web/doc/"
DOCS = {"sources": ROOT + "baiyun-t2-sources.md", "guide": ROOT + "baiyun-t2.md"}
LIMITS = re.compile(
    r"收费|免费|价格|费用|多少钱|提前几|限重|公斤|重量|超重|尺寸|几件|签证|有效期|免签|电话|液体|充电宝|锂电|"
    r"违禁|打火机|刀具|宠物|关柜时间|托运截止|实时排队|\bfees?\b|how much (?:does|is|to|for)|\bcosts?\b|allowance|visa|weight|price|power bank|batter(?:y|ies)|liquid|\bkg\b",
    re.IGNORECASE,
)


def _grams(text):
    return {w[i:i+2] for w in re.findall(r"[\u4e00-\u9fff]+|[a-z0-9-]+", text.lower())
            for i in range(len(w) - 1)}


@lru_cache(maxsize=1)
def _index():
    docs = json.loads(Path(__file__).with_name("t2-guide.json").read_text(encoding="utf8"))
    return [(title, aliases.lower().split("|"), body, source, scope, _grams(title), _grams(body))
            for title, aliases, body, source, *scope in docs]


@lru_cache(maxsize=1)
def _gates():
    # These are two different studies. A discrepancy never changes the routing graph.
    from .t2 import graph
    ref = json.loads(Path(__file__).with_name("t2-reference-gates.json").read_text())
    web = {}
    for point in graph()["walk_points"]:
        if point["kind"] != "gate":
            continue
        code = point["id"].removeprefix("gate")
        for part in code.split(","):
            web[part if part[0].isalpha() else code[0] + part] = point["floor"]
    return web, {code: floor for floor, group in ref.items() for code in group}


def _gate_hit(text, gate):
    if not re.search(r"楼|几层|哪层|第.层|层数|floor|level|在哪|位置|[1-4]\s*[层f]", text):
        return None
    refs = re.findall(r"(?<![a-z0-9])[ab]\d{2,3}(?!\d)", text)
    if not refs and re.search("我的登机口|我该去|my gate", text):
        refs = [gate.split(",")[0]] if gate else []
    if not refs:
        return None
    notes = []
    current, study = _gates()
    for key in dict.fromkeys(k.upper() for k in refs[:4]):
        if key not in current and key not in study:
            notes.append(f"两份演示资料均未收录 {key}。")
            continue
        web = f"Web 路线标在 {current[key]}" if key in current else "Web 未收录"
        walk = f"T2 Walk 标在 {study[key]}" if key in study else "T2 Walk 未收录"
        notes.append(f"{key} 在两份模型中，{web}，{walk}。")
    return {"title": "登机口楼层 · 两份模型对照", "url": DOCS["sources"],
            "excerpt": "".join(notes) + "模型不是实测楼层，现场请核对航显和指示牌。"}


def search(text: str, gate: str = "") -> list[dict]:
    """Rank chapter and phrase matches. As on main, don't infer policy from a service name."""
    text = normalize("NFKC", text).lower()
    if LIMITS.search(text):
        return []
    # People often describe the two concourses by appearance, not by name.
    if re.search(r"[ab]\s*区|[ab]\s*(?:和|、|与|/)\s*[ab](?![a-z0-9])|两层.*(?:相似|相同|一样|外观)", text):
        text += " 楼层"
    scope = ("A" if re.search("国际|边检|出境|international|immigration|passport", text)
             else "B" if re.search("国内|domestic", text) else gate[:1])
    if re.search(r"(?<![a-z])[ab]\d{2,3}(?!\d)", text) and re.search(r"层|楼|floor", text):
        text += " 楼层"
    words = _grams(text)
    exact = _gate_hit(text, gate)
    ranked = [(1000, exact)] if exact else []
    for title, aliases, body, source, areas, heading, terms in _index():
        if areas and scope and scope not in areas:
            continue
        hits = sum(1 for s in aliases if s in text)
        if not hits and len(words & heading) < 2:
            continue
        score = 12 * hits + 4 * len(words & heading) + len(words & terms)
        ranked.append((score, {"title": title, "excerpt": body, "url": DOCS[source]}))
    return [hit for _, hit in sorted(ranked, key=lambda x: -x[0])[:3]]


def local_info(text, hits):
    if LIMITS.search(text):
        return "现有白云 T2 演示资料没有这项实时或航司政策依据，请向航司或机场现场服务台核实。"
    if hits and hits[0]["title"].startswith("登机口楼层"):
        return hits[0]["excerpt"]
    if hits and not re.search(r"咖啡|coffee|用餐|吃饭|来得及|赶得上|余量|多久|还[能剩]|晚到|改签|打车还是|路线|下一步|路上", text):
        return hits[0]["excerpt"]
    return None
