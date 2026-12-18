"""Offline T2 commands. Return None for questions or ambiguous instructions.

Route changes are proposals, subject to confirmation in the UI. Stage,
location, gate and permission checks belong to the tools.
"""

import re
import unicodedata

# Long phrases consume shorter alternatives ("coffee shop" is one stop).
_PLACES = {
    "cafe": r"咖啡(?:店|厅|馆)?|拿铁|美式咖啡|\b(?:coffee(?: shop)?|caf[eé]|latte)\b",
    "wc": r"厕所|洗手间|卫生间|\b(?:toilet|restroom|washroom|bathroom|wc)\b",
    "family": r"母婴室|哺乳室|育婴室|\b(?:nursery|baby care room)\b",
    "water": r"饮水|茶水间|接水|打水|喝水|热水|装水|\bwater\b",
    "charge": r"充电|插座|\b(?:charging|charge my phone)\b",
    "lounge": r"休息室|贵宾厅|休息区|\blounge\b",
    "food": r"吃(?:个|点)?(?:饭|东西)|用餐|简餐|[早午晚快]餐|餐厅|餐饮|小吃|\b(?:food|meal|breakfast|lunch|dinner|restaurant)\b",
    "pharmacy": r"药房|药店|买药|\bpharmacy\b",
    "info": r"问询(?:台|处)?|咨询台|\binformation desk\b",
    "access": r"协助服务|特殊旅客服务|\bassistance desk\b",
    "shop": r"便利店|商店|购物|逛街|商场|逛店|\b(?:shop|shopping|store)\b",
}
_SHOPS = {
    "beauty": r"(?:免税)?(?:香化|香水|美妆)|\bperfume\b",
    "boutique": r"(?:免税)?精品",
    "general": r"(?:免税)?烟酒|免税(?:店|区)?|\bduty[ -]?free(?: shop| store)?\b",
    "ferragamo": r"菲拉格慕|ferragamo",
    "chloe": r"chlo[eé]",
    "marc": r"marc ?jacobs",
    "tumi": r"tumi",
    "coach": r"(?<![a-z])coach(?![a-z])",
    "mcm": r"mcm",
}
_TARGET = re.compile(
    "|".join(f"(?P<{key}>{pattern})" for key, pattern in (_PLACES | _SHOPS).items())
)
_DIGITS = {digit: i for i, digit in enumerate("零一二三四五六七八九")} | {"两": 2}
_WORDS = {"one": 1, "two": 2, "five": 5, "ten": 10, "fifteen": 15, "twenty": 20, "thirty": 30}
_TIME = re.compile(
    r"(?P<number>\d+|[零一二两三四五六七八九十]+|half|半|\b(?:"
    + "|".join(_WORDS)
    + r"))[ -]*(?P<unit>分钟?|个?小时|(?:an )?hours?\b|mins?\b|minutes?\b)|一刻钟"
)
_REMOVE = (
    r"不再|不想|不(?:需要|用|要|去|喝|买|吃|上|逛)|取消|跳过|去掉|删除|移除|省掉|略过|"
    r"\b(?:remove|skip|cancel|drop|no|don't want)\b"
)
_VISIT = (
    r"我(?:想|需要|要|得)|带我|顺路|顺便|(?:^|先|再|想|要)去|安排|加(?:上|入|个|一)|增加|"
    r"(?:喝|买)(?:一?杯)?咖啡|上(?:一?下|个)?(?:厕所|洗手间|卫生间)|"
    r"改(?:为|成|到)|停留|逛(?:一?下)?(?:店|街|免税)|"
    r"\b(?:add|include|insert|take me|stop (?:by|at|for)|want|need|let's|visit|go to|grab|change|update|set)\b"
)
# Explicit completions must match the service on the route. In particular,
# "skip break" must never let the user skip a mandatory checkpoint.
_PROGRESS = {
    "break": r"(?:跳过|结束)(?:这个|这次|当前)?(?:停留|休息)|(?:skip|end) (?:this )?break",
    "security": (
        r"我?(?:已经?)?(?:通过了?|过了?|完成了?)安检了?|我?安检(?:已经?)?(?:完成|过了?|结束)了?|"
        r"(?:i )?(?:passed|cleared|finished) security"
    ),
    "checkin": (
        r"我?(?:已经?)?(?:值完机|办完了?值机|完成了?值机)了?|我?值机(?:已经?)?(?:完成|办完|结束)了?|"
        r"(?:finished )?check[ -]in(?: complete| done)"
    ),
    "bag": (
        r"我?(?:已经?)?(?:办好|办完|完成)了?(?:行李)?托运了?|我?(?:行李)?托运(?:已经?)?(?:完成|办完|好了|结束)了?|"
        r"bag drop (?:complete|done)"
    ),
    "current": (
        r"我?(?:已经?)?(?:当前|这)?(?:一步|步骤|任务)?(?:完成|办完|结束)了?|完成当前步骤|"
        r"(?:done|completed|finished|mark (?:this )?step (?:done|complete))"
    ),
}


def _minutes(match: re.Match) -> int:
    number, unit = match.groups()
    if number is None:
        return 15
    hours = unit.endswith("小时") or "hour" in unit
    if number in ("half", "半"):
        return 30 if hours else -1
    if number.isdigit():
        n = int(number)
    elif number in _WORDS:
        n = _WORDS[number]
    elif number in _DIGITS:
        n = _DIGITS[number]
    elif re.fullmatch("[一二两三四五六七八九]?十[一二三四五六七八九]?", number):
        tens, ones = number.split("十")
        n = _DIGITS.get(tens, 1) * 10 + _DIGITS.get(ones, 0)
    else:
        return -1
    return n * 60 if hours else n


def _preferences(text: str) -> dict:
    changes = {}
    if re.search(
        r"不(?:需要|用|要)?托运|没有?(?:行李要?)?托运|取消托运|只有随身|无需?托运|"
        r"\b(?:no checked (?:bags?|baggage|luggage)|carry[ -]on only|remove bag)\b",
        text,
    ):
        changes["bag"] = False
    elif re.search(
        r"有(?:行李要?)?托运|(?:需要|要|加上|办理)托运|托运行李|"
        r"\b(?:add (?:a )?bag|check (?:a|my) bag|have (?:a )?checked (?:bags?|luggage|baggage))\b",
        text,
    ):
        changes["bag"] = True

    if re.search(
        r"没(?:有)?(?:在?线|网)?上?值机|未值机|现场值机|柜台值机|haven't checked in", text
    ):
        changes["online"] = False
    elif re.search(
        r"已(?:经)?(?:在?线|网)上?值机|已(?:经)?值机|值机好了|already checked in|checked in online",
        text,
    ):
        changes["online"] = True

    if re.search(
        r"(?:取消|关闭|不需要)无障碍|(?:用|乘|坐|走|换成)扶梯|(?:take|use) (?:the )?escalator", text
    ):
        changes.update(step_free=False, stairs=False)
    elif re.search(
        r"不(?:想|要)?(?:走|爬)楼梯|避开楼梯|(?:要|用|走|坐|乘|选择|换成|优先)(?:无障碍|电梯|直梯)|"
        r"(?:切换|开启)无障碍|\b(?:avoid (?:the )?stairs|step[ -]free|accessible route|"
        r"(?:take|use) (?:the )?(?:lift|elevator))\b",
        text,
    ):
        changes.update(step_free=True, stairs=False)
    elif re.search(
        r"(?:要|改用|走|爬|换成|优先)(?:步梯|楼梯)|(?:take|use|prefer) (?:the )?stairs", text
    ):
        changes.update(step_free=False, stairs=True)

    if re.search(
        r"自动(?:分配|选择)?(?:值机)?岛|自动选择值机|auto(?:matic)? (?:check.in )?island", text
    ):
        changes["island"] = "auto"
    else:
        island = re.search(
            r"(?:去|选|改到|改成|换到|换成|改为|用)\s*([c-hj-npq])\s*(?:值机)?岛|"
            r"(?:值机岛|island)\s*(?:改成|换成|改到|换到|改为|to)?\s*([c-hj-npq])(?![a-z0-9])",
            text,
        )
        if island:
            changes["island"] = (island[1] or island[2]).upper()
    return changes


def _stops(text: str, changes: dict) -> bool:
    """Treat punctuation and sequencing words as duration/negation boundaries."""
    remove = False
    # A comma before "stay 10 min" belongs to the preceding visit.
    text = re.sub(r",\s*(?=先?停留|停\d|待|逗留|stay|for|\d+\s*(?:分钟|mins?))", " ", text)
    for phrase in re.split(
        r"[,、;]|然后|再(?=去|买|喝|上|到)|接着|之后|最后|\b(?:and|then|next)\b", text
    ):
        targets = [m.lastgroup for m in _TARGET.finditer(phrase)]
        if not targets:
            continue
        if re.search(_REMOVE, phrase):
            remove = True
        elif re.search(_VISIT, phrase):
            remove = False
        times = list(_TIME.finditer(phrase))
        if len(times) > 1:
            return False
        minutes = _minutes(times[0]) if times else None
        if minutes is not None and not 0 <= minutes <= 120:
            return False
        for kind in targets:
            if kind in _SHOPS:
                if remove or (minutes is not None and not 1 <= minutes <= 60):
                    return False
                changes.setdefault("shops", []).append({"id": kind, "minutes": minutes or 10})
            elif remove:
                changes.setdefault("remove_stops", []).append(kind)
            else:
                stop = {"kind": kind}
                if minutes is not None:
                    stop["minutes"] = minutes
                changes.setdefault("add_stops", []).append(stop)
    return all(
        len(changes.get(key, [])) <= limit
        for key, limit in (("add_stops", 6), ("remove_stops", 6), ("shops", 5))
    )


def parse(text: str) -> tuple[str, dict] | None:
    """Parse a single utterance without consulting a profile or mutating state."""
    text = " ".join(unicodedata.normalize("NFKC", text).casefold().split()).strip(" 。.!~")
    text = re.sub(r"^(?:please |(?:请(?:你)?|麻烦)?(?:帮我|给我)?\s*)", "", text, count=1)
    if not text or len(text) > 600:
        return None
    if re.search(
        r"[?]|哪|吗|么|能否|是否|还能|来得及|建议|如果|多久|想知道|想问|或者|还是|我找|想找|寻找|"
        r"^(?:找|查询|查一下)|能不能|可不可以|解释|几点|多少钱|还剩|"
        r"(?:不想|不要|别|不用)(?:改|换|加|走直梯|坐电梯)|"
        r"\b(?:don't|do not|never) (?:change|switch|add|take|apply)\b|"
        r"\b(?:how|why|what|when|where|which|if|or|should|can i|could i|find|show me|want to know)\b",
        text,
    ):
        return None

    if re.fullmatch(
        r"(?:确认|确定)?(?:应用|采纳|采用|执行|使用|切换到|就用)(?:这个|新|该|此|推荐的?)?"
        r"(?:方案|路线|计划|修改|变更)?|确认|同意|按这个走|就按这个(?:走|来)|"
        r"(?:apply|confirm|accept|use)(?: (?:the |this )?(?:new )?(?:plan|route|changes|it))?",
        text,
    ):
        return "apply_plan", {}
    if re.fullmatch(
        r"取消|算了|不用了|保(?:留|持)原(?:来|方案|路线)|(?:取消|放弃|撤销|不应用)"
        r"(?:这次|这个|新)?(?:方案|路线|计划|修改|变更|调整)?|"
        r"(?:dismiss|cancel|discard)(?: (?:the )?(?:plan|changes))?|keep original",
        text,
    ):
        return "dismiss_plan", {}
    if re.fullmatch(
        r"(?:对比|比较|看看区别|对比一下|比较一下)(?:新旧|两个)?(?:方案|路线|计划)?|compare(?: (?:the )?(?:plans|routes|options))?",
        text,
    ):
        return "compare_plans", {}
    if re.fullmatch(
        r"(?:预览|看看)(?:新|这个)?(?:方案|路线|计划)|preview(?: (?:the )?(?:plan|route))?", text
    ):
        return "preview_plan", {}
    if re.fullmatch(
        r"(?:我想|我要|我)?先?(?:原地|在这里)?(?:暂停(?:步行|行走)?|停(?:一?下|一会儿?|止步行)|"
        r"别走|等一下|休息一下)|(?:hold|stop|pause)(?: walking| here)?",
        text,
    ):
        return "set_motion", {"action": "hold"}
    if re.fullmatch(
        r"(?:继续|恢复)(?:走|步行|前进|行走|赶路|导航|出发)?|接着走|(?:resume|continue|keep going)(?: walking)?",
        text,
    ):
        return "set_motion", {"action": "resume"}
    for task, pattern in _PROGRESS.items():
        if re.fullmatch(pattern, text):
            return "report_progress", {"task": task}

    # Do not silently round or reinterpret ranges, negative values or decimals.
    if re.search(r"[-−负]\s*\d|\d\s*(?:[.~至到–]|to)\s*\d|排(?:了|过)|等了", text):
        return None
    times = list(_TIME.finditer(text))
    minutes = _minutes(times[0]) if len(times) == 1 else None
    if minutes is not None and not 0 <= minutes <= 120:
        return None
    if (
        minutes is not None
        and re.search(
            r"还(?:得|要|需)?等|排队|等待|还需等待|(?:^|再)等\s*|\b(?:wait|queue|delay)\b", text
        )
        and not _TARGET.search(text)
    ):
        return "report_wait", {"minutes": minutes}

    changes = _preferences(text)
    gate = re.search(
        r"(?:登机口|改到|换到|改成|换成|改为|gate)\s*(?:改为|改成|变成|改到|换到|换成|to|is now|changed to)?了?\s*([ab])\s*(\d{2,3})(?!\d)",
        text,
    )
    if gate and re.search(r"换|变|改|\b(?:change[ds]?|switch|update|new|now|set)\b", text):
        changes["gate"] = gate[1].upper() + gate[2]

    if re.fullmatch(
        r"(?:取消|清空|删除|不逛|不去)(?:所有)?免税(?:店|区)?(?:购物)?了?|(?:remove|skip) duty[ -]?free",
        text,
    ):
        changes["shops"] = []
    elif re.fullmatch(
        r"(?:取消|去掉)(?:上一个)?停留时间|(?:cancel|remove) (?:the )?duration", text
    ):
        changes["add_stops"] = [{"kind": "last", "minutes": 0}]
    elif re.search(
        r"(?:取消|清空|删除|去掉|跳过)(?:所有|全部)?(?:停留点|停留|可选项|可选停留)$|(?:clear|remove|skip) all (?:stops|breaks)",
        text,
    ):
        changes["clear_stops"] = True
    elif re.search(
        r"(?:去掉|取消|删除|移除)(?:最后|上)一(?:个|次|站)(?:停留)?|remove (?:the )?last stop", text
    ):
        changes["remove_stops"] = ["last"]
    elif _TARGET.search(text):
        if not re.search(_VISIT + "|" + _REMOVE, text) or not _stops(text, changes):
            return None
    elif minutes is not None and re.search(r"缓冲|预留|提前|buffer", text):
        changes["buffer_min"] = minutes
    elif minutes is not None and re.search(
        r"停留|改成|改为|改到|(?:change|set) (?:the )?(?:stop|duration|it)", text
    ):
        changes["add_stops"] = [{"kind": "last", "minutes": minutes}]

    if changes.keys() == {"gate"}:
        return "simulate_gate_change", changes
    return ("simulate_plan", {"changes": changes}) if changes else None
