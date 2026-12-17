"""English and Chinese query expansion for the policy search tool."""

import logging
import re
from functools import lru_cache

from simulator.knowledge import ROOT, load_documents

from ..airport import AIRPORT, CAT, FAC, FLIGHTS

# Query expansion inside the chapter index.
ALIASES = {
    "出境检查": r"护照|出境|边检|边防|过关|查验旅行证件|passport|immigration|border control|exit check",
    "轮椅协助": r"轮椅|无障碍(?!路线|通道)|行动不便|特殊协助|ASST01|wheelchair|mobility assistance|special assistance",
    "无台阶通行": r"无台阶|无障碍路线|无障碍通道|避开楼梯|不能走楼梯|step[- ]free|avoid stairs|accessible route|no stairs",
    "行李托运": r"行李托运|托运|托行李|行李办理|bag(?:gage)?[ -]?drop|check(?:ed|ing)? (?:a |my )?(?:bag|luggage)|checked baggage",
    "安检准备": r"安检|安全检查|过检|security|screening",
    "出发流程": r"出发流程|乘机流程|登机流程|出发手续|乘机手续|哪些手续|办理流程|怎么坐飞机|departure (?:process|procedure|steps|formalities)|boarding process",
}

# A general service description is not evidence for prices, timing or eligibility.
DETAILS = (
    r"收费|费用|价格|多少钱|免费|花费|付费|fee|price|cost|how much|(?<!step-)(?<!step )\bfree\b",
    r"提前|小时|几天|多久|多长时间|分钟|时限|hours?|minutes?|how long|in advance|days",
    r"额度|重量|限重|公斤|尺寸|几件|超重|weight|allowance|size|overweight|\bkg\b",
    r"签证|有效期|过期|入境|免签|居留|visa|expiry|validity",
    r"液体|充电宝|电池|打火机|违禁|携带物品|刀具|宠物|药品|liquid|power bank|batter(?:y|ies)|lighter|prohibited|knife|knives|\bpets?\b|medicine",
    r"电话|网址|邮箱|微信|phone number|website|email",
)


def topics(query):
    result = [name for name, aliases in ALIASES.items() if re.search(aliases, query, re.I)]
    if "行李托运" in result and re.search(
        "截止|最晚|关柜|close|deadline|cut[- ]?off|latest", query, re.I
    ):
        result[result.index("行李托运")] = "托运截止"
    if (
        "安检准备" in result
        and "出境检查" in result
        and re.search("区别|一样|区别在哪|differ|same|versus|vs", query, re.I)
    ):
        return ["安检与出境的区别"]
    return result


def scope_for(flight):
    return dict(
        airport_id=AIRPORT["airport_id"],
        terminal=AIRPORT["terminal"],
        date=CAT["date"],
        flight_type="international" if FLIGHTS[flight]["international"] else "domestic",
        airline=CAT["flights"].get(flight, {}).get("airline"),
    )


def grams(text):
    words = re.findall(r"[\u4e00-\u9fff]+|[a-z0-9-]+", text.lower())
    return {w[i : i + 2] for w in words for i in range(len(w) - 1)}


@lru_cache(maxsize=64)
def _chapters(text):
    # Cache by the complete file contents, so removal and edits take effect on the next query.
    parts = re.split(r"(?m)^## (.+)$", text)
    if len(parts) < 3:
        raise ValueError("guide has no chapters")
    result = {}
    for title, body in zip(parts[1::2], parts[2::2]):
        if title in result or not body.strip():
            raise ValueError("duplicate or empty chapter")
        result[title] = (body.strip(), grams(title), grams(body))
    return result


def _applicable(m, scope):
    day = scope["date"]
    return (
        m["airport_id"] == scope["airport_id"]
        and m["terminal"] == scope["terminal"]
        and m["published_on"] <= day
        and m["effective_from"] <= day
        and (not m["effective_until"] or day < m["effective_until"])
        and (not scope.get("authority") or m["authority"] == scope["authority"])
        and (not scope.get("flight_type") or scope["flight_type"] in m["flight_types"])
        and (not m["airline"] or not scope.get("airline") or m["airline"] == scope["airline"])
    )


def _search(query, scope, docs):
    names = topics(query)
    words = grams(query)
    required = [p for p in DETAILS if re.search(p, query, re.I)]
    ranked = []
    missing = False
    for m, text in docs:
        if not _applicable(m, scope):
            continue
        if any(fid not in FAC for fid in m["facility_ids"]):
            raise ValueError("unknown facility")
        for title, (body, title_words, body_words) in _chapters(text).items():
            topic = next(
                (n for n in names if n == title or n == "出发流程" and title.endswith(n)), None
            )
            if names and not topic:
                continue
            score = 4 * len(words & title_words) + len(words & body_words)
            if not topic and score < 3:
                continue
            if any(not re.search(p, body, re.I) for p in required):
                continue
            if (not scope.get("flight_type") and len(m["flight_types"]) == 1) or (
                m["airline"] and not scope.get("airline")
            ):
                missing = True
                continue
            hit = dict(
                m, chapter=title, text=body, ref=f"{m['document_id']}@{m['version']}#{title}"
            )
            ranked.append((score, hit))
    if not ranked:
        return {"status": "needs_context" if missing else "no_evidence", "hits": []}
    ranked.sort(key=lambda pair: pair[0], reverse=True)
    hits = []
    for _, hit in ranked:
        for previous in hits:
            if hit["chapter"] == previous["chapter"] and hit["text"] != previous["text"]:
                return {"status": "conflict", "hits": [previous, hit]}
        hits.append(hit)
    return {"status": "ok", "hits": hits[:3]}


def search_airport_policy(query, scope, root=ROOT):
    try:
        return _search(query, scope, load_documents(root))
    except (OSError, TypeError, KeyError, ValueError) as exc:
        logging.getLogger(__name__).warning("Simulator knowledge unavailable: %s", exc)
        return {"status": "unavailable", "hits": []}


def citation(hit):
    return f"模拟资料 · {hit['document_id']}《{hit['title']}》v{hit['version']} · {hit['chapter']}"
