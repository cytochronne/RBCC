// Independent passenger network. Units in the drawing are not geographic coordinates.
export const terminals = ["T2", "T3"] as const;
export type T = (typeof terminals)[number];
export type Layer = "hub" | "hall" | "air" | "arr";
export const layers: Record<Layer, string> = {
  hub: "综合交通",
  arr: "到达提取",
  hall: "值机安检",
  air: "候机指廊",
};
export type Scene = "CAN" | `${T}-${Layer}`;
export const scene = (t: T, l: Layer): Scene => `${t}-${l}`;
export const terminalOf = (s: Scene) => (s === "CAN" ? null : (s.slice(0, 2) as T));
export function sceneName(s: Scene) {
  return s === "CAN" ? "全场交通" : s.slice(0, 2) + " · " + layers[s.slice(3) as Layer];
}
export type XY = [number, number];
export type Kind =
  | "metro"
  | "train"
  | "shuttle"
  | "taxi"
  | "bus"
  | "park"
  | "car"
  | "terminal"
  | "lift"
  | "escalator"
  | "belt"
  | "counter"
  | "security"
  | "border"
  | "gate"
  | "arrival"
  | "baggage"
  | "help"
  | "wc"
  | "baby"
  | "water"
  | "lounge"
  | "cafe"
  | "duty"
  | "shop"
  | "aid"
  | "path";
export type Mode =
  | "walk"
  | "metro"
  | "train"
  | "shuttle"
  | "taxi"
  | "bus"
  | "car"
  | "lift"
  | "escalator"
  | "belt"
  | "check"
  | "security"
  | "border"
  | "claim";
export type Place = {
  id: string;
  name: string;
  s: Scene;
  xy: XY;
  k: Kind;
  note: string;
  tag: string;
  intl?: boolean;
  bank?: string;
};
export type Link = {
  id: string;
  a: string;
  b: string;
  mode: Mode;
  min: number;
  line: XY[];
  title: string;
  stepFree: boolean;
  system?: string;
};
export const places: Place[] = [],
  links: Link[] = [];
export const node: Record<string, Place> = Object.create(null);
export const adj: Record<string, Link[]> = Object.create(null);
function put(
  id: string,
  s: Scene,
  k: Kind,
  xy: XY,
  name: string,
  note = "",
  tag = "",
  extra: Partial<Place> = {},
) {
  if (node[id]) throw Error(id);
  const p = { id, s, k, xy, name, note, tag, ...extra };
  node[id] = p;
  places.push(p);
  adj[id] = [];
  return id;
}
function link(
  a: string,
  b: string,
  mode: Mode = "walk",
  min = 0,
  title = "",
  via: XY[] = [],
  one = false,
  system?: string,
  stepFree = !["escalator", "belt"].includes(mode),
) {
  const line = [node[a].xy, ...via, node[b].xy];
  const length = line
    .slice(1)
    .reduce((sum, p, i) => sum + Math.hypot(p[0] - line[i][0], p[1] - line[i][1]), 0);
  const e: Link = {
    a,
    b,
    id: a + ">" + b,
    mode,
    min: min || Math.max(0.15, length / 117),
    title,
    line,
    stepFree,
    system,
  };
  links.push(e);
  adj[a].push(e);
  if (!one) {
    const rev = { ...e, id: b + ">" + a, a: b, b: a, line: [...line].reverse() };
    links.push(rev);
    adj[b].push(rev);
  }
}
export const modes: Record<Mode, string> = {
  metro: "地铁",
  train: "城际",
  shuttle: "接驳巴士",
  walk: "步行",
  taxi: "出租车",
  car: "驾车",
  bus: "机场大巴",
  lift: "直梯",
  escalator: "扶梯",
  belt: "自动步道",
  security: "安检",
  check: "值机",
  border: "出境",
  claim: "提取行李",
};
const alias: Partial<Record<Kind, string>> = {
  lift: "无障碍电梯 升降梯",
  escalator: "自动扶梯 电梯",
  belt: "自动人行道 平地运输带 传送带 平移步道",
  water: "热水 茶水间",
  help: "特殊旅客 轮椅 协助 无障碍",
  baby: "亲子 母婴 喂奶",
  wc: "洗手间 厕所 无障碍",
  shuttle: "穿梭巴士 接驳车 摆渡车 公交",
  taxi: "的士 打车 出租车",
  lounge: "候机室 休息室 充电 座椅",
  cafe: "咖啡厅 餐饮",
  counter: "值机 托运 柜台 窗口",
  security: "安检 检查",
  gate: "登机口",
  aid: "AED 医疗 急救",
  park: "停车场",
};
export const groups: Record<string, Kind[]> = {
  交通: ["metro", "train", "bus", "shuttle", "car", "taxi", "park", "terminal"],
  换层与步道: ["lift", "escalator", "belt"],
  值机安检: ["counter", "security", "border", "baggage"],
  登机口: ["gate", "arrival"],
  无障碍: ["help", "wc", "lift", "aid"],
  餐饮购物: ["cafe", "duty", "shop"],
  旅客服务: ["lounge", "baby", "wc", "water", "help", "aid"],
};
export function search(q: string, filter = "", s?: Scene) {
  const words = q.toLowerCase().trim().split(/\s+/);
  return places.filter(
    (p) =>
      p.k !== "path" &&
      (!filter || groups[filter]?.includes(p.k)) &&
      (!s || p.s === s) &&
      words.every((w) =>
        [p.name, p.id, p.tag, sceneName(p.s), alias[p.k] || ""].join(" ").toLowerCase().includes(w),
      ),
  );
}
const C = "CAN";
const external = (
  id: string,
  k: Kind,
  x: number,
  y: number,
  name: string,
  note: string,
  tag = "",
) => put(id, C, k, [x, y], name, note, tag);
external(
  "metro",
  "metro",
  300,
  287,
  "机场北 · 地铁 3 号线",
  "地铁机场北站服务 T2。前往 T3 需换乘接驳或城际。",
  "T2 机场北站 三号线",
);
external(
  "metroCity",
  "metro",
  90,
  724,
  "嘉禾望岗方向",
  "地铁 3 号线市区端的示意起点，省略中间车站。",
  "广州地铁",
);
external(
  "north",
  "train",
  498,
  266,
  "白云机场北 · 城际",
  "城际白云机场北站对应 T2，与地铁机场北为不同站点。",
  "T2 广州东环",
);
external(
  "east",
  "train",
  973,
  680,
  "白云机场东 · 城际",
  "城际白云机场东站对应 T3。请查验停站及检票时间。",
  "T3 广州东环",
);
external("huadu", "train", 715, 47, "花都方向", "城际网络西北端示意，省略中间站。", "城际");
external(
  "pazhou",
  "train",
  1131,
  765,
  "琶洲方向",
  "经竹料往市区方向。示意区段，具体车次以运营方为准。",
  "城际",
);
external(
  "localBus",
  "bus",
  412,
  610,
  "公交换乘点",
  "模拟城市公交与机场接驳的换乘点。未核实站名、班次和具体运营路线。",
  "公交 接驳",
);
external(
  "coachCity",
  "bus",
  350,
  722,
  "市区大巴站",
  "机场大巴市区端的抽象站点，用于测试巴士进出场。",
  "城际大巴",
);
external(
  "highway",
  "car",
  565,
  724,
  "机场高速入口",
  "出租车、网约车和自驾进场起点。仅示意旅客换乘，不提供车道导航。",
  "高速公路",
);
export const campusPorts: Record<T, Record<string, XY>> = {
  T2: {
    center: [366, 191],
    stop: [550, 164],
    coach: [150, 236],
    taxi: [158, 157],
    drop: [235, 103],
    ride: [110, 320],
    parking: [438, 344],
  },
  T3: {
    center: [899, 527],
    stop: [780, 464],
    coach: [737, 655],
    taxi: [799, 586],
    drop: [1046, 477],
    ride: [1064, 596],
    parking: [1110, 410],
  },
};
for (const t of terminals) {
  const z = campusPorts[t],
    a = t === "T2";
  for (const [key, k, n, d] of [
    ["center", "terminal", "交通中心", "可进入楼内，查看值机、安检、候机指廊和到达流程。"],
    ["stop", "shuttle", "接驳站", "航站楼间穿梭巴士。无障碍出行需预先确认低地板或升降设施。"],
    ["coach", "bus", "机场大巴", "市区巴士上下客区域，站位为示意。"],
    ["taxi", "taxi", "出租车候车区", "到达旅客排队乘车点，与出发层落客区分开。"],
    ["drop", "taxi", "出发落客区", "出租车及网约车送机下客，经入口进入值机大厅。"],
    ["ride", "car", "网约车上客区", "预约车辆接客点，按平台与机场指引确认。"],
    ["parking", "park", "停车场", "社会车辆停车，预留无障碍车位与步行连接。"],
  ] as const)
    external(t + key, k, ...z[key], t + " " + n, d, t);
  const h = t + "center";
  const portal = (suffix: string, via: XY[], minutes: number) =>
    link(h, t + suffix, "walk", minutes, "", via);
  portal(
    "stop",
    a
      ? [
          [466, 191],
          [466, 164],
        ]
      : [
          [856, 527],
          [856, 464],
        ],
    3,
  );
  portal(
    "coach",
    a
      ? [
          [252, 191],
          [252, 236],
        ]
      : [
          [899, 633],
          [737, 633],
        ],
    4,
  );
  portal(
    "taxi",
    a
      ? [
          [248, 191],
          [248, 157],
        ]
      : [[899, 586]],
    3,
  );
  portal(
    "ride",
    a
      ? [
          [263, 191],
          [263, 320],
        ]
      : [
          [949, 527],
          [949, 596],
        ],
    6,
  );
  portal(
    "parking",
    a
      ? [
          [406, 191],
          [406, 344],
        ]
      : [
          [973, 527],
          [973, 410],
        ],
    5,
  );
  link(t + "drop", h, "walk", 2, "进入出发大厅", a ? [[366, 103]] : [[1046, 527]], true);
  link(h, a ? "north" : "east", "walk", 3, "", a ? [[498, 191]] : [[899, 680]]);
  link(
    "coachCity",
    t + "coach",
    "bus",
    a ? 42 : 48,
    "机场大巴 · " + t,
    a
      ? [
          [219, 722],
          [219, 350],
          [150, 350],
        ]
      : [
          [650, 722],
          [650, 655],
        ],
  );
  link(
    "highway",
    t + "parking",
    "car",
    a ? 13 : 17,
    "驾车至停车场",
    a
      ? [
          [565, 375],
          [438, 375],
        ]
      : [
          [1146, 724],
          [1146, 410],
        ],
  );
  link(
    "highway",
    t + "drop",
    "taxi",
    a ? 9 : 12,
    "送机落客",
    a
      ? [
          [605, 724],
          [605, 73],
          [235, 73],
        ]
      : [
          [668, 724],
          [668, 369],
          [1046, 369],
        ],
    true,
  );
  for (const stop of ["taxi", "ride"])
    link(
      t + stop,
      "highway",
      stop === "taxi" ? "taxi" : "car",
      a ? 11 : 14,
      "乘车离场",
      a
        ? [
            [55, z[stop][1]],
            [55, 767],
            [565, 767],
          ]
        : [
            [z[stop][0], 743],
            [565, 743],
          ],
      true,
    );
}
link("localBus", "T2coach", "bus", 18, "公交接驳 · T2", [
  [248, 610],
  [163, 525],
  [163, 361],
  [150, 328],
]);
link("localBus", "T3coach", "bus", 21, "公交接驳 · T3", [
  [530, 610],
  [575, 655],
]);
link("metro", "T2center", "walk", 2, "地铁出站", [[300, 191]]);
link("metroCity", "metro", "metro", 23, "3 号线 · 机场北方向", [
  [90, 622],
  [300, 412],
]);
link("huadu", "north", "train", 15, "城际 · 经花山镇方向", [
  [715, 101],
  [550, 266],
]);
link("north", "east", "train", 6, "城际 · T2 与 T3", [
  [614, 266],
  [705, 357],
  [705, 554],
  [831, 680],
]);
link("east", "pazhou", "train", 29, "广州东环城际", [[1046, 680]]);
link(
  "T2stop",
  "T3stop",
  "shuttle",
  15,
  "航站楼接驳巴士",
  [
    [625, 164],
    [757, 296],
    [757, 441],
  ],
  false,
  "bus",
);
// A single point is shared by the public floor door and its first pedestrian link.
export const banks = { T2: "ABCDEFGHJKLMNP", T3: "ABCDEFGHJKLM" };
export const aisleX = [185, 599, 1013];
export const gateColumns = [115, 310, 505, 695, 890, 1085];
export const lobbyCenters = (t: T) =>
  t === "T2"
    ? [104, 166, 258, 320, 412, 474, 548, 652, 726, 788, 880, 942, 1034, 1096]
    : [111, 173, 277, 339, 443, 505, 695, 757, 861, 923, 1027, 1089];
export const securityX = [140, 315, 480, 720, 885, 1060];
export const corridorY = (t: T, i: number) =>
  t === "T2" ? [311, 345, 345, 345, 345, 311][i] : [259, 307, 353, 353, 307, 259][i];
export const cardinal = ["西", "中", "东"];
export const serviceInfo: Partial<Record<Kind, string>> = {
  wc: "含无障碍厕位及紧急呼叫设施。",
  help: "可申请陪同、轮椅及低位柜台服务。",
  water: "设高低位出水口和热水。",
  baby: "独立哺乳区、护理台及洗手设施。",
  aid: "急救与 AED 示意点。紧急情况请向现场工作人员求助。",
  lounge: "设充电桌、优先座和轮椅停靠空间。",
  duty: "模拟国际隔离区，购物与提货资格以现场规则为准。",
  cafe: "设堂食和外带窗口。",
  shop: "旅行用品、书刊与便携食品。",
};
for (const t of terminals) {
  const id = (n: string) => t + "-" + n;
  const add = (
    l: Layer,
    n: string,
    k: Kind,
    x: number,
    y: number,
    name: string,
    note = "",
    extra: Partial<Place> = {},
  ) => put(id(n), scene(t, l), k, [x, y], name, note || serviceInfo[k] || "", t, extra);
  const road = (l: Layer, n: string, x: number, y: number) => add(l, n, "path", x, y, "步行连廊");
  const chain = (ids: string[]) => ids.slice(1).forEach((n, i) => link(ids[i], n));
  const hub = add(
    "hub",
    "hub",
    "terminal",
    600,
    425,
    t + " 综合交通厅",
    "换乘地铁或城际、航站楼接驳、机场大巴、出租车及停车场。",
  );
  link(t + "center", hub, "walk", 0.5, "进入 " + t + " 综合交通厅");
  const portList: [string, string, Kind, number][] = [
    [
      t === "T2" ? "metro" : "east",
      t === "T2" ? "地铁 3 号线" : "城际 · 机场东",
      t === "T2" ? "metro" : "train",
      116,
    ],
    [
      t === "T2" ? "north" : t + "ride",
      t === "T2" ? "城际 · 机场北" : "网约车",
      t === "T2" ? "train" : "car",
      305,
    ],
    [t + "stop", "接驳巴士", "shuttle", 492],
    [t + "taxi", "出租车", "taxi", 702],
    [t + "coach", "机场大巴", "bus", 891],
    [t + "parking", "停车场", "park", 1080],
  ];
  const hubway = [hub];
  for (const [port, name, k, x] of portList) {
    const entry = add(
      "hub",
      "port-" + port,
      k,
      x,
      628,
      name,
      "连接全场交通图中的 " + node[port].name,
    );
    const j = road("hub", "port-path" + port, x, 425);
    hubway.push(j);
    link(j, entry);
    link(entry, port, "walk", 2.3, "衔接 " + node[port].name);
  }
  const hubService: [Kind, string, number, number][] = [
    ["help", "轮椅借用", 92, 323],
    ["wc", "无障碍卫生间", 322, 299],
    ["shop", "便利店", 431, 493],
    ["baby", "母婴室", 762, 314],
    ["aid", "医务室 · AED", 978, 498],
    ["water", "饮水处", 1105, 314],
  ];
  for (const [k, name, x, y] of hubService) {
    const p = add("hub", "hub-" + k, k, x, y, name),
      j = road("hub", "hway-" + k, x, 425);
    hubway.push(j);
    link(p, j);
  }
  const hallway: string[] = [],
    arrivalway: string[] = [];
  const entry = add(
    "hall",
    "entrance",
    "terminal",
    600,
    712,
    t + " 出发入口",
    "从落客区步行进入。",
  );
  const foyer = road("hall", "foyer", 600, 526);
  link(t + "drop", entry, "walk", 0.8, "从出发层入口进楼", [], true);
  link(entry, foyer);
  hallway.push(foyer);
  const byX = (list: string[]) => chain(list.sort((a, b) => node[a].xy[0] - node[b].xy[0]));
  for (const [i, x] of aisleX.entries()) {
    const name = cardinal[i] + "区";
    for (const [d, k] of [
      [-55, "lift"],
      [55, "escalator"],
    ] as const) {
      const xx = x + d,
        sys = id((k === "lift" ? "L" : "S") + (i + 1));
      const title = name + (k === "lift" ? "直梯 L" : "扶梯 S") + (i + 1);
      const ends: Partial<Record<Layer, string>> = {};
      for (const [l, y, walkY, group] of [
        ["hub", 176, 425, hubway],
        ["hall", 630, 526, hallway],
        ["arr", 615, 504, arrivalway],
      ] as const) {
        const p = add(
          l,
          sys.slice(3) + "-" + l,
          k,
          xx,
          y,
          title,
          k === "lift"
            ? "连接交通、到达与出发层。可进行停梯改道测试。"
            : "连接相邻楼层。无台阶路线不使用扶梯。",
        );
        ends[l] = p;
        const j = road(l, "cross" + l + sys, xx, walkY);
        group.push(j);
        link(j, p);
      }
      link(ends.hub!, ends.arr!, k, k === "lift" ? 1.4 : 0.7, title, [], false, sys);
      link(ends.arr!, ends.hall!, k, k === "lift" ? 1.4 : 0.7, title, [], false, sys);
      if (k === "lift") link(ends.hub!, ends.hall!, k, 1.9, title, [], false, sys);
    }
  }
  byX(hubway);
  for (const [k, x, y, n] of [
    ["help", 394, 626, "特殊旅客服务"],
    ["wc", 803, 628, "无障碍卫生间"],
    ["baggage", 80, 696, "大件托运"],
    ["shop", 1100, 703, "自助值机"],
  ] as const) {
    const p = add(
        "hall",
        "hall-" + k,
        k,
        x,
        y,
        n,
        k === "shop" ? "自助打印登机凭证。托运和证件查验请按航司要求办理。" : "",
      ),
      j = road("hall", "hall-j" + k, x, 526);
    hallway.push(j);
    link(j, p);
  }
  for (const [i, x] of lobbyCenters(t).entries()) {
    const bank = banks[t][i],
      intl = x > 600;
    const p = add(
      "hall",
      bank,
      "counter",
      x,
      459,
      bank + " 岛 · " + (intl ? "国际" : "国内") + "值机",
      "模拟 16 个窗口。01–08 人工值机，09–12 行李托运，13–14 优先服务，15–16 低位服务。",
      { bank, intl },
    );
    const j = road("hall", "isle" + bank, x, 526);
    hallway.push(j);
    link(p, j);
  }
  // Walk around the islands via gaps. Security is strictly one-way.
  const gap = t === "T2" ? [212, 366, 600, 834, 988] : [225, 391, 600, 809, 975];
  const cross = gap.map((x, i) => {
    const j = road("hall", "aisle" + i, x, 242),
      k = road("hall", "base" + i, x, 526);
    hallway.push(k);
    link(k, j);
    return j;
  });
  byX(hallway);
  const secure: string[] = [];
  for (const [i, x] of securityX.entries()) {
    const intl = i >= 3,
      code = (intl ? "I" : "D") + ((i % 3) + 1);
    const approach = road("hall", "lane-" + i, x, 242);
    cross.push(approach);
    const p = add(
      "hall",
      "security-" + i,
      "security",
      x,
      129,
      (intl ? "国际" : "国内") + "安检 " + code,
      "模拟 6 条检查通道。每组第 1 条为无障碍宽通道。",
      { intl },
    );
    let from = approach;
    if (intl) {
      const passport = add(
        "hall",
        "exit-" + i,
        "border",
        x,
        193,
        "海关与边检 " + (i - 2),
        "按申报要求通过海关，再出示护照与登机凭证。",
        { intl },
      );
      link(from, passport, "border", 5, "海关申报与出境边检", [], true);
      from = passport;
    }
    link(
      from,
      p,
      "security",
      [6, 5, 7, 8, 6, 9][i],
      code + " 安检",
      [],
      true,
      id("security-" + code),
    );
    const air = add(
      "air",
      "secure-" + i,
      "security",
      x,
      688,
      code + " 安检出口",
      "安检后区域，不能逆行返回值机大厅。",
      { intl },
    );
    link(p, air, "walk", 1, "进入" + (intl ? "国际" : "国内") + "候机区", [], true);
    secure[i] = air;
  }
  byX(cross);
  // Two separated secured concourses. Parallel pedestrian links stay open when the belts stop.
  for (const side of [0, 1]) {
    const intl = Boolean(side);
    const prefix = intl ? "东" : "西";
    let prev = "";
    const amenities: [Kind, string, number, number][] = [
      ["lounge", "休息室", 0, 465],
      ["water", "饮水处", 1, 410],
      ["baby", "母婴室", 2, 480],
      ["wc", "无障碍卫生间", 0, 602],
      ["cafe", "咖啡厅", 1, 549],
      [intl ? "duty" : "shop", intl ? "免税店" : "旅行商店", 2, 596],
      ["help", "轮椅协助", 0, 220],
      ["aid", "急救站", 1, 211],
      ["shop", "书报店", 2, 214],
    ];
    for (let j = 0; j < 3; j++) {
      const i = j + 3 * side,
        x = gateColumns[i],
        y = corridorY(t, i);
      const p = road("air", "arm" + i, x, y);
      const rear = road("air", "rear" + i, x, 660);
      link(secure[i], rear, "walk", 0, "", [[x, 688]]);
      if (prev) {
        const mid = (node[prev].xy[0] + x) / 2;
        const belt = add(
          "air",
          "belt" + i,
          "belt",
          mid,
          (node[prev].xy[1] + y) / 2,
          "自动步道 W" + i,
          "普通步行道与自动人行道并行。无台阶路线采用旁边的步行道。",
          { intl },
        );
        link(prev, p, "walk", 2.5, "步道旁通道", [
          [node[prev].xy[0], node[prev].xy[1] + 24],
          [x, y + 24],
        ]);
        link(prev, belt, "belt", 0.52, "自动步道 W" + i, [], false, id("W" + i));
        link(belt, p, "belt", 0.52, "自动步道 W" + i, [], false, id("W" + i));
      }
      prev = p;
      const vertical = [p, rear];
      for (const [m, [k, n, column, yy]] of amenities.entries()) {
        if (j !== column) continue;
        const z = yy === 410 ? 437 : yy;
        const left = m % 2 === 0;
        const at = add(
          "air",
          "service" + side + "-" + m,
          k,
          x + (left ? -51 : 51),
          z,
          prefix + "区" + n,
          "",
          { intl },
        );
        const spur = road("air", "serve-" + side + "-" + m, x, z);
        vertical.push(spur);
        link(at, spur);
      }
      for (let v = 0; v < 4; v++) {
        const number = String(j * 4 + v + 1).padStart(2, "0"),
          gz = v < 2 ? 92 : 153;
        const g = add(
          "air",
          "gate-" + (intl ? "E" : "W") + number,
          "gate",
          x + (v % 2 === 0 ? -48 : 48),
          gz,
          t + " " + prefix + number + " 登机口",
          "演示编号，含候机座席和登机核验。以航班实际登机口为准。",
          { intl },
        );
        const join = road("air", "row-" + i + "-" + v, x, gz);
        vertical.push(join);
        link(join, g);
      }
      chain(vertical.sort((a, b) => node[a].xy[1] - node[b].xy[1]));
    }
  }
  for (const [i, x] of [207, 600, 993].entries()) {
    const arrive = add(
      "arr",
      "landing" + i,
      "arrival",
      x,
      106,
      t + " " + cardinal[i] + "区到达",
      "到达旅客单向进入到达流程。国际到达按要求办理入境与海关手续。",
    );
    const bag = add(
      "arr",
      "carousel" + i,
      "baggage",
      x,
      345,
      "行李提取 " + (i * 4 + 1) + "–" + (i * 4 + 4),
      "按航班信息屏核对行李转盘。",
    );
    const exit = road("arr", "arr-exit" + i, x, 504);
    link(
      arrive,
      bag,
      "claim",
      i === 2 ? 17 : 9,
      i === 2 ? "入境查验与提取行李" : "到达与提取行李",
      [],
      true,
    );
    link(bag, exit, "walk", 2, "进入到达大厅", [], true);
    arrivalway.push(exit);
  }
  for (const [k, x, y, n] of [
    ["help", 351, 430, "无障碍接驳"],
    ["wc", 831, 433, "无障碍卫生间"],
    ["baggage", 94, 423, "行李查询"],
    ["aid", 1102, 432, "急救站"],
  ] as const) {
    const p = add("arr", "arr-" + k, k, x, y, n),
      j = road("arr", "arr-j" + k, x, 504);
    arrivalway.push(j);
    link(j, p);
  }
  byX(arrivalway);
}
