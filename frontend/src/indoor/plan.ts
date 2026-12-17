import osm from "./osm.json";
export { osm };
import { stands, walk, unitsPerMetre, type P } from "./terminal";
export type { P } from "./terminal";
export const floors = ["B1", "1F", "2F", "3F", "4F"] as const;
export type Floor = (typeof floors)[number];
export type View = Floor | "stack";
export const titles: Record<View, string> = {
  B1: "机场北站",
  "1F": "地面换乘",
  "2F": "国内候机厅",
  "3F": "值机与安检",
  "4F": "国际候机厅",
  stack: "分层总览",
};
export type Gate = (typeof osm.gates)[number];
export const gates = [...osm.gates].sort((a, b) =>
  a.ref.localeCompare(b.ref, "en", { numeric: true }),
);
export function lookup(query: string) {
  const q = query.trim().toUpperCase();
  return gates.find(
    (g) =>
      g.ref
        .split(",")
        .map((t) => (/^\d/.test(t) ? g.ref[0] + t : t))
        .includes(q) || g.ref === q,
  );
}
export type Kind =
  | "train"
  | "bus"
  | "door"
  | "lift"
  | "escalator"
  | "checkin"
  | "bag"
  | "security"
  | "customs"
  | "border"
  | "cafe"
  | "food"
  | "shop"
  | "duty"
  | "lounge"
  | "wait"
  | "gate"
  | "board"
  | "family"
  | "water"
  | "wc"
  | "access"
  | "info"
  | "charge"
  | "ticket"
  | "pharmacy"
  | "kiosk";
export interface Location {
  id: string;
  name: string;
  f: Floor;
  x: number;
  z: number;
  kind: Kind;
  note: string;
  minutes: number;
  optional?: boolean;
  label?: string;
  group?: string;
  ref?: string;
}
export type Prefs = {
  gate: string;
  origin: "B1" | "1F" | "3F";
  bag: boolean;
  online: boolean;
  accessible: boolean;
  counter: string;
  stops: string[];
  closed: string[];
};
export const defaults: Prefs = {
  gate: "A152",
  origin: "B1",
  bag: true,
  online: false,
  accessible: false,
  counter: "auto",
  stops: [],
  closed: [],
};

export type Step = {
  poi: Location;
  path: P[];
  m: number;
  start: number;
  end: number;
  name: string;
  desc: string;
  next?: Floor;
};
export type Area = {
  id: string;
  name: string;
  kind: Kind;
  f: Floor;
  x: number;
  z: number;
  w: number;
  d: number;
  entry: number;
  side?: boolean;
};
const anchors = [-55, -19, 19, 55];
export function addStop(s: Prefs, id: string) {
  return { ...s, stops: s.stops.includes(id) ? s.stops.filter((x) => x !== id) : [...s.stops, id] };
}
// All levels share the same horizontal coordinate system.
export function layout(ref: string) {
  const points: Location[] = [],
    areas: Area[] = [];
  function add(
    f: Floor,
    id: string,
    name: string,
    kind: Kind,
    x: number,
    z: number,
    note: string,
    minutes = 0,
    extra: Partial<Location> = {},
  ) {
    const p = { id, name, kind, f, x, z, note, minutes, ...extra };
    points.push(p);
    return p;
  }
  function amenity(
    f: Floor,
    key: string,
    name: string,
    kind: Kind,
    x: number,
    z: number,
    w: number,
    d: number,
    mins: number,
    note: string,
    entry: 1 | -1 = 1,
  ) {
    const id = f + "-" + key;
    areas.push({ f, id, name, kind, x, z, w, d, entry });
    add(f, id, name, kind, x, z + entry * (d / 2 + 1.25), note, mins, {
      optional: true,
      label: name,
    });
  }
  for (const f of ["B1", "1F", "3F"] as const) {
    for (const side of [-1, 1]) {
      const code = side < 0 ? "L1" : "L2",
        dir = side < 0 ? "西" : "东";
      add(
        f,
        code + f,
        dir + "侧直梯 " + code,
        "lift",
        54 * side,
        23,
        "公共区直梯，连接 B1、1F 与 3F。可容纳轮椅和行李车。",
        1.5,
        { group: code, label: code + " 直梯" },
      );
      const es = side < 0 ? "S1" : "S2";
      add(
        f,
        es + f,
        dir + "侧扶梯 " + es,
        "escalator",
        21 * side,
        23,
        "上行扶梯，B1 至 1F，1F 至 3F。轮椅请选择直梯。",
        0.8,
        { group: es, label: es + " 扶梯" },
      );
    }
  }
  add("B1", "metro", "机场北站出站", "train", 0, -29, "从地铁站出口进入航站楼换乘区。");
  add("1F", "bus", "接驳车下客点", "bus", 0, 49, "从接驳站步行进入公共换乘大厅。");
  add("3F", "entry", "出发层入口", "door", 0, 45, "从落客车道进入值机大厅。");
  amenity(
    "B1",
    "assist",
    "轮椅服务",
    "access",
    -57,
    -3,
    21,
    13,
    5,
    "出站后到服务台登记轮椅协助需求。",
  );
  amenity("B1", "mart", "便利店", "shop", -28, -3, 21, 13, 4, "饮料、零食及日常用品。");
  amenity("B1", "help", "综合问询", "info", 27, -3, 21, 13, 2, "咨询航站楼位置和中转方式。");
  amenity("B1", "wc", "无障碍卫生间", "wc", 56, -3, 21, 13, 4, "设无台阶入口与扶手。");
  amenity("1F", "taxi", "出租车服务台", "info", -60, -20, 24, 14, 2, "地面交通问询。");
  amenity("1F", "pharm", "药房", "pharmacy", -30, -20, 24, 14, 5, "常用药品及急救用品。");
  amenity("1F", "snack", "轻食烘焙", "food", 0, -20, 24, 14, 8, "安检前可外带的简餐。");
  amenity("1F", "baby", "母婴室", "family", 30, -20, 24, 14, 10, "哺乳区、护理台与洗手池。");
  amenity("1F", "wc", "卫生间", "wc", 60, -20, 24, 14, 4, "含无障碍厕位。");
  amenity(
    "3F",
    "special",
    "特殊旅客服务",
    "access",
    -69,
    37,
    17,
    12,
    5,
    "可申请陪同与轮椅协助。",
    -1,
  );
  amenity(
    "3F",
    "kiosk",
    "自助值机",
    "kiosk",
    -37,
    37,
    17,
    10,
    3,
    "自助打印登机牌，证件核查仍需按航司要求办理。",
    -1,
  );
  amenity("3F", "info", "航班问询", "info", 37, 37, 17, 10, 2, "咨询柜台、值机时间与登机口。", -1);
  amenity("3F", "oversize", "超规行李", "bag", 69, 37, 17, 12, 6, "大件行李交运窗口。", -1);
  amenity(
    "B1",
    "access",
    "无障碍闸机服务",
    "info",
    -93,
    -5,
    15,
    10,
    2,
    "宽通道、语音提示与人工协助。",
  );
  amenity("B1", "lift-help", "陪同会合点", "access", 88, 0, 14, 9, 3, "与预约的陪同人员会合。");
  amenity("1F", "assist", "无障碍接驳", "access", 89, -10, 16, 10, 4, "低地板车辆和轮椅坡板服务。");
  amenity(
    "1F",
    "medical",
    "医疗急救 · AED",
    "pharmacy",
    -95,
    -10,
    14,
    9,
    3,
    "到达大厅急救点与自动体外除颤器。",
  );
  amenity(
    "3F",
    "desk",
    "低位值机援助",
    "access",
    -94,
    29,
    16,
    9,
    4,
    "人工辅助、自助终端指导与盲人旅客陪同。",
    -1,
  );
  amenity(
    "3F",
    "care",
    "家庭卫生间",
    "wc",
    102,
    28,
    14,
    8,
    4,
    "宽门、无障碍卫生间及儿童护理台。",
    -1,
  );
  for (const [k, x] of anchors.entries()) {
    const bank = "ABCD"[k],
      local = k < 2;
    for (let i = 1; i <= 4; i++) {
      const id = bank + "0" + i;
      const queue = [5, 3, 7, 4, 4, 6, 2, 3, 6, 3, 5, 4, 7, 5, 2, 4][k * 4 + i - 1];
      const role = ["人工值机", "人工值机", "行李托运", "优先服务"][i - 1];
      add(
        "3F",
        id,
        id + " " + role,
        i === 3 ? "bag" : "checkin",
        x + (i - 2.5) * 6,
        8,
        (local ? "国内" : "国际") +
          " · " +
          role +
          "，预计排队 " +
          queue +
          " 分钟，办理 2 分钟。" +
          (i === 4 ? "优先服务资格请到现场确认。" : ""),
        queue + 2,
        { group: bank, label: i === 2 ? bank + " 岛 · 01–04" : undefined },
      );
    }
  }
  for (const [i, side] of [-1, 1].entries()) {
    const intl = side > 0;
    const f = intl ? "4F" : "2F";
    for (const [j, xx] of [22, 57].entries()) {
      const x = xx * side;
      const gate = intl ? "I" : "D";
      const lane = gate + (j + 1);
      if (intl) {
        add(
          "3F",
          "custom" + j,
          "海关通道 " + (j + 1),
          "customs",
          x,
          -16,
          "按申报要求通过海关，有需申报物品时按现场指引办理。",
          2,
        );
        add(
          "3F",
          "exit" + j,
          "出境边检 " + (j + 1),
          "border",
          x,
          -24,
          "出示护照、登机凭证，完成出境查验。",
          4,
          { label: "出境边检 " + (j + 1) },
        );
      }
      add(
        "3F",
        "sec" + lane,
        (intl ? "国际" : "国内") + "安检 " + lane,
        "security",
        x,
        -32,
        "准备有效证件和登机凭证，按要求进行随身物品检查。",
        j === 0 ? 6 : 9,
        { label: intl ? "国际 " + lane : "国内安检 " + lane },
      );
    }
    for (const [k, xx] of (intl ? [19, 83, 53] : [18, 83, 46]).entries()) {
      const es = k === 2,
        code = es ? "S" + (i + 3) : "L" + (3 + i * 2 + k);
      const name = (es ? "扶梯 " : "直梯 ") + code;
      for (const l of ["3F", f] as const) {
        add(
          l,
          code + l,
          name,
          es ? "escalator" : "lift",
          xx * side,
          -40,
          "安检后专用" +
            (es ? "扶梯" : "直梯") +
            "，连接 3F 与 " +
            f +
            "。" +
            (es ? "轮椅不可用。" : "设无台阶入口。"),
          es ? 0.7 : 1.4,
          { group: code, label: code + " " + (es ? "扶梯" : "直梯") },
        );
      }
    }
    // The main hall has two parallel concourses. Entrances face the nearest
    // aisle. Smaller kiosks follow the actual east and west pier branches.
    function sideShop(
      key: string,
      name: string,
      kind: Kind,
      east: boolean,
      z: number,
      minutes: number,
      note: string,
    ) {
      const x = east ? 129.1 : -114.6,
        id = f + "-" + key,
        entry = -1;
      areas.push({ f, id, name, kind, x, z, w: 3.9, d: 9, entry, side: true });
      add(f, id, name, kind, x + entry * 3.1, z, note, minutes, { optional: true, label: name });
    }
    sideShop(
      "east-charge",
      "东廊充电角",
      "charge",
      true,
      141,
      5,
      "靠近自动步道末端，设坐席和低位插座。",
    );
    sideShop("west-aid", "西廊急救 · AED", "pharmacy", false, 129, 3, "急救设备与紧急呼叫点。");
    sideShop("east-assist", "东廊协助点", "access", true, 183, 4, "无障碍登机与电瓶车接驳咨询。");
    sideShop("west-mart", "西廊便利店", "shop", false, 169, 3, "步道旁的饮料与旅行用品。");
    sideShop("west-care", "亲子护理室", "family", false, 250, 6, "护理台和母婴休憩空间。");
    sideShop("east-water", "南端饮水点", "water", true, 265, 1, "远端候机区的高低位饮水机。");
    amenity(
      f,
      "south-east",
      "岭南面馆",
      "food",
      190,
      226,
      20,
      9,
      14,
      "东南指廊休息区，设宽通道座位。",
      -1,
    );
    amenity(
      f,
      "south-west",
      "书店与文创",
      "shop",
      -198,
      210,
      16,
      8,
      6,
      "西南转角书店，销售本地文创与旅行读物。",
    );
    amenity(
      f,
      "nw-shop",
      "西北手信店",
      "shop",
      -181,
      -120,
      9,
      5,
      4,
      "指廊末端，提供点心和伴手礼。",
    );
    amenity(f, "ne-info", "东北中转服务", "info", 181, -105, 12, 6, 3, "问询换口与陪同服务。", -1);
    amenity(
      f,
      "book",
      "书报旅行店",
      "shop",
      -94,
      -21,
      14,
      9,
      5,
      "随身旅行用品、书刊和充电线。",
      -1,
    );
    amenity(
      f,
      "cafe",
      "云朵咖啡",
      "cafe",
      35,
      -17,
      20,
      13,
      8,
      "北侧步道旁，可外带，设低位取餐台。",
      -1,
    );
    amenity(
      f,
      "main",
      intl ? "国际免税店" : "岭南手信",
      intl ? "duty" : "shop",
      -52,
      9,
      28,
      15,
      12,
      intl ? "国际隔离区内，购物资格与提货方式以现场规定为准。" : "广式点心与本地礼品。",
    );
    amenity(f, "food", "粤式茶餐厅", "food", 60, 8, 23, 12, 18, "主厅东侧，提供热食、茶点与简餐。");
    amenity(
      f,
      "lounge",
      "贵宾休息室",
      "lounge",
      -58,
      -18,
      24,
      15,
      15,
      "独立座席、充电及茶点。使用资格需现场确认。",
      -1,
    );
    amenity(
      f,
      "wc",
      "无障碍卫生间",
      "wc",
      -17,
      -20,
      12,
      8,
      4,
      "靠近换层直梯，设轮椅回转空间、扶手和紧急按钮。",
      -1,
    );
    amenity(f, "water", "茶水间", "water", 94, -20, 10, 8, 2, "提供低位饮水口、热水与直饮水。", -1);
    amenity(
      f,
      "charge",
      "充电区",
      "charge",
      -16,
      36,
      15,
      7,
      6,
      "带插座的共享桌台，预留轮椅席位。",
      -1,
    );
    amenity(f, "baby", "母婴室", "family", -94, 11, 12, 10, 10, "独立哺乳间、护理台和洗手池。");
    amenity(
      f,
      "mobility",
      "轮椅协助",
      "access",
      15,
      13,
      14,
      8,
      4,
      "申请优先登机、登机窄椅或远机位升降车协助。",
    );
    amenity(
      f,
      "aid",
      "急救站 · AED",
      "pharmacy",
      65,
      36,
      13,
      8,
      3,
      "医务服务与自动体外除颤器示意点。",
      -1,
    );
    amenity(
      f,
      "quiet",
      "安静休息区",
      "lounge",
      -59,
      38,
      21,
      10,
      10,
      "低刺激等候空间，设陪护座位及轮椅停靠位。",
      -1,
    );
    amenity(
      f,
      "help",
      "低位问询台",
      "info",
      96,
      9,
      13,
      8,
      2,
      "提供书写板、助听服务与登机协助预约。",
    );
    amenity(f, "kiosk", "自助查询", "kiosk", 14, 49, 10, 6, 1, "查询航班动态与登机口。", -1);
    amenity(f, "e-cafe", "东指廊咖啡", "cafe", 172, -121, 11, 6, 6, "东侧远端指廊的外带咖啡窗口。");
    amenity(f, "e-water", "东廊饮水点", "water", 143, 73, 9, 5, 1, "沿东侧指廊设置的低位饮水器。");
    amenity(f, "e-store", "旅行便利店", "shop", 177, 87, 11, 5, 3, "行李用品与便携食品。", -1);
    amenity(
      f,
      "w-water",
      "西廊饮水点",
      "water",
      -168,
      -107,
      9,
      4,
      1,
      "西北指廊饮水与热水服务。",
      -1,
    );
    amenity(
      f,
      "w-cafe",
      "西廊茶点",
      "food",
      -146,
      87,
      12,
      5,
      7,
      "近西侧指廊，提供饮品和茶点。",
      -1,
    );
    amenity(f, "w-wc", "西廊无障碍卫生间", "wc", -149, 74, 8, 4, 4, "设辅助扶手和紧急呼叫。");
    amenity(
      f,
      "e-wc",
      "东廊无障碍卫生间",
      "wc",
      155,
      226,
      12,
      6,
      4,
      "靠近东南步道，含无障碍厕位。",
      -1,
    );
    amenity(f, "w-quiet", "西廊休息区", "lounge", -170, 210, 14, 5, 8, "带充电插座和轮椅位。");
    for (const { ref: r, wait, check, pos, bus } of stands.filter(
      (g) => g.ref[0] === (intl ? "A" : "B"),
    )) {
      add(
        f,
        "wait" + r,
        r + " 候机区",
        "wait",
        ...wait,
        "在登机口前的候机座席等候广播，留意电子屏与分组通知。预留轮椅及陪护座位。",
        10,
        { ref: r },
      );
      add(
        f,
        "gate" + r,
        r + " 登机核验",
        "gate",
        ...check,
        "按分组排队，出示登机牌及所需证件。",
        3,
        { label: r, ref: r },
      );
      add(
        f,
        "board" + r,
        bus ? "摆渡车登机" : "经廊桥登机",
        "board",
        ...pos,
        bus ? "跟随工作人员乘摆渡车前往远机位。" : "通过廊桥，按机组指引进入客舱。",
        bus ? 7 : 3,
        { ref: r },
      );
    }
  }
  return { points, areas };
}
export function plan(pref: Prefs) {
  const { points, areas } = layout(pref.gate),
    intl = pref.gate.startsWith("A"),
    air: Floor = intl ? "4F" : "2F";
  const byId = (id: string) => points.find((p) => p.id === id)!;
  const steps: Step[] = [];
  let elapsed = 0,
    meters = 0,
    at: P | undefined;
  const hasCounter = !pref.online || pref.bag || intl;
  const bagOnly = pref.online && pref.bag && !intl;
  const counters = points
    .filter(
      (p) =>
        /^[ABCD]0[123]$/.test(p.id) &&
        (intl ? /[CD]/ : /[AB]/).test(p.id) &&
        (bagOnly ? p.kind === "bag" : p.kind === "checkin"),
    )
    .sort((a, b) => a.minutes - b.minutes);
  const counter = counters.find((p) => p.id === pref.counter) || counters[0];
  const side = intl ? 1 : -1,
    outer = Math.abs(counter.x) > 37,
    channel = outer && hasCounter ? 1 : 0;
  const lane = side * [22, 57][channel];
  const origins = { B1: "metro", "1F": "bus", "3F": "entry" };
  const possible = (p: Location) =>
    p.f === "3F" || p.f === air || p.f === pref.origin || (p.f === "1F" && pref.origin === "B1");
  function stops(f: Floor) {
    return pref.stops.map(byId).filter((p) => p?.optional && possible(p) && p.f === f);
  }
  function add(poi: Location, via: P[] = [], name = poi.name, next?: Floor, desc = poi.note) {
    const path: P[] = [...(at ? [at] : []), ...via, [poi.x, poi.z] as P].filter(
      ([x, z], i, a) => !i || x !== a[i - 1][0] || z !== a[i - 1][1],
    );
    let m = 0;
    for (let i = 1; i < path.length; i++)
      m += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
    m /= unitsPerMetre;
    const start = elapsed;
    elapsed += m / (pref.accessible ? 48 : 68) + poi.minutes;
    meters += m;
    steps.push({ poi, path, m, start, end: elapsed, name, desc, next });
    if (next) {
      const arrival = byId(poi.group + next);
      at = [arrival.x, arrival.z];
    } else at = [poi.x, poi.z];
  }
  function transfer(f: Floor, to: Floor, groups: string[], aisle: number) {
    const options = groups
      .map((g) => byId(g + f))
      .filter(
        (p) => p && !pref.closed.includes(p.group!) && (!pref.accessible || p.kind === "lift"),
      );
    if (!options.length) return false;
    const p = options[0];
    add(
      p,
      at![0] === p.x && at![1] === p.z
        ? []
        : [
            [at![0], aisle],
            [p.x, aisle],
          ],
      p.name + " → " + to,
      to,
      p.note + " 到达后前往" + titles[to] + "。",
    );
    return true;
  }
  function visit(f: Floor, aisle: number) {
    for (const p of stops(f))
      add(p, [
        [at![0], aisle],
        [p.x, aisle],
      ]);
  }
  const result = (error = "") => ({
    points,
    areas,
    steps,
    elapsed,
    meters,
    counters,
    counter,
    hasCounter,
    possible,
    air,
    intl,
    error,
  });
  add(byId(origins[pref.origin]));
  const blocked = "所需的直梯已停用。请恢复一部直梯或联系现场人员协助。";
  if (pref.origin !== "3F") {
    const left = (hasCounter ? counter.x : lane) < 0;
    const groups = left ? ["S1", "S2", "L1", "L2"] : ["S2", "S1", "L2", "L1"];
    if (pref.origin === "B1") {
      visit("B1", 11);
      const direct = pref.accessible && !stops("1F").length;
      if (!transfer("B1", direct ? "3F" : "1F", groups, 11)) return result(blocked);
    }
    if (pref.origin === "1F" || steps.at(-1)?.next === "1F") {
      visit("1F", 8);
      if (!transfer("1F", "3F", groups, 8)) return result(blocked);
    }
  }
  visit("3F", 16);
  if (hasCounter) {
    const label = bagOnly ? "自助托运" : pref.online ? "证件核验" : "人工值机";
    add(
      counter,
      [
        [at![0], 16],
        [counter.x, 16],
      ],
      counter.id + " " + label + (pref.bag && !bagOnly ? "与托运" : ""),
      undefined,
      counter.note + (pref.bag ? " 在此办理行李交运并保留行李凭条。" : " 无需托运。"),
    );
  }
  const gaps = [-73, -37, 0, 37, 73];
  const x = at![0],
    gap = gaps.sort(
      (a, b) => Math.abs(x - a) + Math.abs(lane - a) - Math.abs(x - b) - Math.abs(lane - b),
    )[0];
  const aisle: P[] = [
    [x, 14],
    [gap, 14],
    [gap, -11],
    [lane, -11],
  ];
  if (intl) {
    add(byId("custom" + channel), aisle);
    add(byId("exit" + channel));
  }
  const screening = byId("sec" + (intl ? "I" : "D") + (channel + 1));
  add(
    screening,
    intl ? [] : aisle,
    screening.name + (pref.accessible ? " · 无障碍通道" : ""),
    undefined,
    pref.accessible ? "请在宽通道入口示意工作人员，按指引完成轮椅与随身物品检查。" : screening.note,
  );
  const lifts = intl ? ["L5", "L6"] : ["L3", "L4"];
  if (channel) lifts.reverse();
  if (!transfer("3F", air, [intl ? "S4" : "S3", ...lifts], -37)) return result(blocked);
  function via(p: Location) {
    add(p, walk(at!, [p.x, p.z]));
    const step = steps.at(-1)!;
    const branch =
      Math.abs(p.x) > 110
        ? (p.x > 0 ? "东" : "西") + (p.z < -38 ? "北" : p.z > 195 ? "南" : "") + "指廊"
        : "主厅";
    step.desc = "沿" + branch + "指引步行约 " + Math.round(step.m) + " 米。" + step.desc;
  }
  for (const p of stops(air)) via(p);
  const wait = byId("wait" + pref.gate);
  via(wait);
  add(byId("gate" + pref.gate));
  const board = byId("board" + pref.gate);
  if (pref.accessible) {
    const bus = board.name.startsWith("摆渡");
    add(
      { ...board, minutes: board.minutes + (bus ? 8 : 3) },
      [],
      bus ? "升降车协助登机" : "无台阶廊桥协助登机",
      undefined,
      "请在候机区提前联系航司，确认" +
        (bus ? "升降车" : "廊桥坡度和登机窄椅") +
        "可用。本演示按已安排协助估算。",
    );
  } else add(board);
  return result();
}
export type Plan = ReturnType<typeof plan>;
