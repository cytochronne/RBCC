import osm from "./osm.json";
export { osm };
export { floorOutline } from "./terminal";
import { stands, walk, unitsPerMetre, type P } from "./terminal";
export type { P } from "./terminal";
export const floors = ["B2", "B1", "1F", "2F", "3F", "4F"] as const;
export type Floor = (typeof floors)[number];
export type View = Floor | "stack";
export const titles: Record<View, string> = {
  B2: "停车与换乘 · 示意层",
  B1: "机场北站 · 交通中心",
  "1F": "到达与地面接驳",
  "2F": "国内候机厅",
  "3F": "出发 · 值机与安检",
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
  | "parking"
  | "screen"
  | "stairs"
  | "wheelchair"
  | "trolley"
  | "taxi"
  | "carousel"
  | "walkway"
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
  initiallyEmpty?: boolean;
  label?: string;
  group?: string;
  ref?: string;
}
export type Prefs = {
  gate: string;
  origin: "B2" | "B1" | "1F" | "3F";
  stairs?: boolean;
  // A trolley needs lifts, but does not imply a need for assistance.
  liftsOnly?: boolean;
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
// Building and route coordinates share the same local frame. The supplied
// T2 study provides the island and doorway order, not surveyed distances.
export const islands = [..."CDEFGHJKLMNPQ"];
export const islandX = (bank: string) => (islands.indexOf(bank) - 6) * 19;
export const doorXs = [-124, -85.5, -60, -27, 0, 32, 67, 110];
export const splitXs = [10, 42, 75, 107];
export const lanes = [22, 57, 92, 124];
export const departureIslands = (international: boolean) =>
  international ? islands.slice(7) : islands.slice(0, 7);
// Demo assignment: keep adjacent gate numbers together, including shared stands.
// The graph exporter publishes this same lookup to the server.
export const gateIslands: Record<string, string> = {};
for (const area of ["A", "B"]) {
  const stands = gates.filter((gate) => gate.ref.startsWith(area));
  const banks = departureIslands(area === "A");
  stands.forEach(({ ref }, i) => {
    gateIslands[ref] = banks[Math.floor((i * banks.length) / stands.length)];
  });
}
export const departureDoor = (international: boolean) =>
  international ? 48 : 42;
export const publicAisle = { B2: 63, B1: 63, "1F": 63, "3F": 70 };
export function addStop(s: Prefs, id: string) {
  return {
    ...s,
    stops: s.stops.includes(id)
      ? s.stops.filter((x) => x !== id)
      : [...s.stops, id],
  };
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
  // Each connector has a physical landing in the same place on every served level.
  for (const f of ["B2", "B1", "1F", "3F"] as const) {
    for (const side of [-1, 1]) {
      const n = side < 0 ? 1 : 2;
      const dir = side < 0 ? "西侧" : "东侧";
      for (const [prefix, kind, distance, title, duration] of [
        ["L", "lift", 54, "直梯", 1.5],
        ["S", "escalator", 21, "扶梯", 0.8],
        ["T", "stairs", 36, "楼梯", 1.5],
      ] as const) {
        const code = prefix + n;
        add(
          f,
          code + f,
          dir + title + " " + code,
          kind,
          side * distance,
          82,
          kind === "lift"
            ? "无台阶换乘，联通停车区、交通中心、到达层和出发层。"
            : "公共区" +
                title +
                "，经到达层前往出发大厅。需要无台阶通行请走直梯。",
          duration,
          { group: code, label: code + " " + title },
        );
      }
    }
  }
  function screening(
    f: Floor,
    id: string,
    title: string,
    x: number,
    z: number,
  ) {
    add(
      f,
      id,
      title + " · 入楼初检",
      "screen",
      x,
      z,
      "按现场指引通过入口检查，再前往出发大厅。模拟预留 1 分钟，值机后仍需正式安检。",
      1,
      { label: title + "初检" },
    );
  }
  function equipment(
    f: Floor,
    x: number,
    z: number,
    kind: "wheelchair" | "trolley",
    where: string,
    initiallyEmpty = false,
  ) {
    const chair = kind === "wheelchair";
    const title = chair ? "轮椅服务点" : "行李车取还点";
    add(
      f,
      [kind, f, x, z].join("-"),
      where + " · " + title,
      kind,
      x,
      z,
      chair
        ? "示意位置。请提前向承运航司申请轮椅协助，到场后联系工作人员。"
        : "示意位置。请在标记处取还行李车，数量以现场为准。",
      0,
      { label: title, initiallyEmpty },
    );
  }
  for (const side of [-1, 1]) {
    const zone = side < 0 ? "西" : "东";
    add(
      "3F",
      "hall" + zone,
      zone + "侧出发大厅",
      "door",
      side * 112,
      70,
      "沿大厅横向通道查看值机岛编号和航班信息。",
    );
    add(
      "B2",
      "parking" + zone,
      zone + "区停车场",
      "parking",
      side * 96,
      -23,
      "停车层为示意。沿标线人行通道前往交通中心，留意车流。",
      0,
      { label: zone + "区停车场" },
    );
    add(
      "B2",
      "parking-access" + zone,
      zone + "区无障碍停车位",
      "parking",
      side * 103,
      38,
      "靠近人行通道的示意泊位，实际位置及开放情况请现场确认。",
      0,
      { label: "无障碍车位" },
    );
    screening("B2", "screen-parking" + zone, zone + "区连廊", side * 96, 50);
    equipment("B2", side * 87, 43, "trolley", zone + "区连廊");
    equipment("B2", side * 62, 77, "wheelchair", zone + "区直梯旁");
    amenity(
      "B2",
      "pay" + zone,
      zone + "区停车缴费机",
      "kiosk",
      side * 76,
      86,
      14,
      9,
      2,
      "停车缴费与寻车服务示意点。",
      -1,
    );
    amenity(
      "B2",
      "help" + zone,
      zone + "区换乘服务台",
      "info",
      side * 9,
      86,
      12,
      9,
      2,
      "问询停车区域、接驳路线和直梯位置。",
      -1,
    );
    amenity(
      "B2",
      "wc" + zone,
      zone + "区无障碍卫生间",
      "wc",
      side * 118,
      86,
      15,
      9,
      3,
      "设宽门、扶手与求助按钮。",
      -1,
    );
    add(
      "1F",
      "taxi" + zone,
      zone + "侧出租车候车区",
      "taxi",
      side * 96,
      118,
      "到达旅客乘车示意区，出发旅客请选择 3F 下客点。",
      0,
      { label: "出租车候车" },
    );
    equipment("1F", side * 60, 107, "trolley", zone + "侧到达口");
    equipment("1F", side * 72, 74, "wheelchair", zone + "侧换乘区");
    equipment("B1", side * 66, 74, "wheelchair", zone + "侧换乘区");
    equipment("B1", side * 15, 3, "trolley", zone + "侧出站口");
    equipment("3F", side * 61, 77, "wheelchair", zone + "侧直梯旁");
    equipment("3F", side * 100, 77, "trolley", zone + "侧值机区");
    equipment("3F", side * 134, 1, "wheelchair", zone + "侧安检前");
  }
  add(
    "B1",
    "metro",
    "机场北站 · 地铁出站",
    "train",
    0,
    -29,
    "从地铁 3 号线机场北站出站，前往 T2 交通中心。",
    0,
    { label: "地铁 3 号线 · 机场北" },
  );
  add(
    "B1",
    "rail",
    "白云机场北 · 城际换乘",
    "train",
    95,
    0,
    "前往城际站的换乘方向示意，请以交通中心标识为准。",
    0,
    { label: "城际换乘" },
  );
  screening("B1", "screen-metro", "地铁连廊", 0, -13);
  add(
    "1F",
    "bus",
    "接驳车下客点",
    "bus",
    0,
    118,
    "从接驳站步行进入公共换乘大厅。",
    0,
    { label: "巴士下客点" },
  );
  add(
    "1F",
    "bus-hall",
    "交通中心换乘厅",
    "door",
    0,
    63,
    "沿换乘标识前往出发层，注意选择正确的垂直交通。",
  );
  screening("1F", "screen-bus", "接驳大厅", 0, 100);
  for (const [i, x] of [-112, -80, -48, -16, 16, 48, 80, 112].entries()) {
    const belt = 31 + i;
    add(
      "1F",
      "belt" + belt,
      belt + " 号行李转盘",
      "carousel",
      x,
      -14,
      "到达区行李提取示意点，请按到达航班屏确认转盘。",
      0,
      { label: belt + " 号转盘" },
    );
  }
  for (const [index, x] of doorXs.entries()) {
    const code = 41 + index;
    const name = code + " 号门";
    add(
      "3F",
      "taxi" + code,
      "出租车下客 · " + name,
      "taxi",
      x,
      128,
      "由出发车道下车，沿人行道进入 " + name + "。",
      0,
      { label: name + "下客" },
    );
    add(
      "3F",
      "door" + code,
      name,
      "door",
      x,
      111,
      "出发大厅入口。请按门内指示配合入口检查。",
      0,
      { label: name },
    );
    screening("3F", "screen" + code, name, x, 101);
    equipment("3F", x + 7, 118, "trolley", name);
  }

  // Keep the approach from the metro gates and the ground transport hall open at x=0.
  for (const f of ["B1", "1F"] as const) {
    const shops: [string, string, Kind, number, string][] =
      f === "B1"
        ? [
            ["wc", "无障碍卫生间", "wc", 4, "设无台阶入口与扶手。"],
            [
              "assist",
              "轮椅服务台",
              "access",
              5,
              "咨询轮椅服务和陪同会合位置。",
            ],
            ["mart", "便利店", "shop", 4, "饮料、零食及日常用品。"],
            ["help", "交通问询", "info", 2, "机场北站换乘和站内指引。"],
            ["coffee", "咖啡外带", "cafe", 6, "热饮和简餐。"],
            ["family", "母婴室", "family", 8, "哺乳区和婴儿护理台。"],
            ["water", "饮水点", "water", 2, "提供高低位饮水设施。"],
            [
              "first-aid",
              "急救 · AED",
              "pharmacy",
              1,
              "紧急求助和急救设备示意。",
            ],
          ]
        : [
            [
              "medical",
              "医疗急救 · AED",
              "pharmacy",
              1,
              "急救设备与紧急呼叫。",
            ],
            ["wc", "无障碍卫生间", "wc", 4, "设扶手与无台阶入口。"],
            ["pharm", "药房", "pharmacy", 5, "常用药品及急救用品。"],
            ["help", "接驳问询", "info", 2, "咨询机场巴士与接驳方式。"],
            ["snack", "轻食烘焙", "food", 8, "安检前可外带的简餐。"],
            ["baby", "母婴室", "family", 10, "哺乳区、护理台与洗手池。"],
            ["lost", "行李查询", "bag", 5, "行李延误和遗失物品咨询。"],
            ["assist", "无障碍接驳", "access", 4, "低地板车辆和轮椅坡板服务。"],
          ];
    shops.forEach(([id, title, kind, min, note], i) =>
      amenity(
        f,
        id,
        title,
        kind,
        [-107, -77, -47, -19, 19, 47, 77, 107][i],
        32,
        20,
        13,
        min,
        note,
      ),
    );
  }
  const hall: [string, string, Kind, number, number, string][] = [
    ["special", "特殊旅客服务", "access", -127, 5, "可申请陪同与轮椅协助。"],
    ["wc", "无障碍卫生间", "wc", -94, 4, "设有宽门和紧急呼叫装置。"],
    [
      "desk",
      "低位值机援助",
      "access",
      -73,
      4,
      "人工辅助、自助终端指导与陪同。",
    ],
    [
      "kiosk",
      "自助值机",
      "kiosk",
      -8,
      3,
      "自助打印登机牌，证件核查仍需按航司要求办理。",
    ],
    ["info", "航班问询", "info", 8, 2, "咨询柜台、值机时间与登机口。"],
    ["baby", "母婴室", "family", 73, 8, "婴儿护理和哺乳空间。"],
    ["care", "家庭卫生间", "wc", 94, 4, "宽门、无障碍卫生间及儿童护理台。"],
    ["oversize", "超规行李", "bag", 127, 6, "大件行李交运窗口。"],
  ];
  for (const [id, name, kind, x, min, note] of hall)
    amenity(
      "3F",
      id,
      name,
      kind,
      x,
      86,
      Math.abs(x) < 10 ? 12 : 16,
      10,
      min,
      note,
      -1,
    );

  add(
    "3F",
    "sky-stage",
    "天空舞台",
    "info",
    0,
    -14,
    "主厅中部的灯光装置，可作为会合地标。",
    0,
    { label: "天空舞台" },
  );
  for (const [x, name, kind, note] of [
    [-107, "行前便利店", "shop", "旅行用品与零食。"],
    [-74, "候检咖啡", "cafe", "外带咖啡与小食。"],
    [-39, "无障碍卫生间", "wc", "预留回转空间与紧急呼叫。"],
    [39, "证件咨询", "info", "咨询国际出发证件与办理流程。"],
    [74, "茶水间", "water", "设饮水机和低位取水口。"],
    [107, "医疗急救 · AED", "pharmacy", "急救设备与紧急求助。"],
  ] as const)
    amenity(
      "3F",
      "plaza" + x,
      name,
      kind,
      x,
      -14,
      14,
      10,
      kind === "cafe" ? 6 : 3,
      note,
    );

  for (const [k, bank] of islands.entries()) {
    const local = k < 7;
    for (let i = 1; i <= 24; i++) {
      const side = i <= 12 ? -1 : 1;
      const row = (i - 1) % 12;
      const id = bank + String(i).padStart(2, "0");
      const kind = row % 3 === 2 ? "bag" : "checkin";
      const role =
        kind === "bag" ? "行李托运" : row === 10 ? "低位值机" : "人工值机";
      const queue = 2 + ((k * 3 + i * 5) % 6);
      add(
        "3F",
        id,
        id + " " + role,
        kind,
        islandX(bank) + side * 5.7,
        22.5 + 3 * row,
        (local ? "国内" : "国际") +
          " · " +
          bank +
          " 岛" +
          role +
          "，模拟排队 " +
          queue +
          " 分钟，办理 2 分钟。柜台分配以航司为准。",
        queue + 2,
        { group: bank, label: i === 7 ? bank + " 岛" : undefined },
      );
    }
  }
  for (const [i, side] of [-1, 1].entries()) {
    const intl = side > 0;
    const f = intl ? "4F" : "2F";
    for (const [j, xx] of lanes.entries()) {
      const x = xx * side;
      const gate = intl ? "I" : "D";
      const lane = gate + (j + 1);
      // Return bays start empty. Park beside the approach, before the first control.
      equipment("3F", x - 8, intl ? -4 : -24, "trolley",
        (intl ? "国际联检前 " : "国内安检前 ") + lane, true);
      if (intl) {
        add(
          "3F",
          "custom" + j,
          "海关通道 " + (j + 1),
          "customs",
          x,
          -12,
          "按申报要求通过海关，有需申报物品时按现场指引办理。",
          2,
        );
        add(
          "3F",
          "exit" + j,
          "出境边检 " + (j + 1),
          "border",
          x,
          -22,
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
    for (const [k, xx] of (intl
      ? [19, 83, 53, 70]
      : [18, 83, 46, 70]
    ).entries()) {
      const code =
        k < 2 ? "L" + (3 + i * 2 + k) : (k === 2 ? "S" : "T") + (i + 3);
      const title = ["直梯", "直梯", "扶梯", "楼梯"][k];
      for (const l of ["3F", f] as const) {
        add(
          l,
          code + l,
          title + " " + code,
          k < 2 ? "lift" : k === 2 ? "escalator" : "stairs",
          xx * side,
          -40,
          "安检后专用" +
            title +
            "，连接 3F 与 " +
            f +
            "。" +
            (k < 2 ? "设无台阶入口。" : "如需无台阶通行，请使用直梯。"),
          k === 2 ? 0.7 : 1.4,
          { group: code, label: code + " " + title },
        );
      }
    }
    equipment(f, 23, 18, "wheelchair", "候机厅");
    for (const dir of [-1, 1]) {
      for (const z of [132, 176, 253]) {
        const x = dir < 0 ? (z > 200 ? -119 : -122) : 122;
        add(
          f,
          f + "-moving-" + x + "-" + z,
          (dir < 0 ? "西" : "东") + "指廊自动步道",
          "walkway",
          x,
          z,
          "步道旁保留普通步行通道。使用轮椅或推车请遵守现场标识。",
          0,
          { label: "自动步道" },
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
      add(f, id, name, kind, x + entry * 3.1, z, note, minutes, {
        optional: true,
        label: name,
      });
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
    sideShop(
      "west-aid",
      "西廊急救 · AED",
      "pharmacy",
      false,
      129,
      3,
      "急救设备与紧急呼叫点。",
    );
    sideShop(
      "east-assist",
      "东廊协助点",
      "access",
      true,
      183,
      4,
      "无障碍登机与电瓶车接驳咨询。",
    );
    sideShop(
      "west-mart",
      "西廊便利店",
      "shop",
      false,
      169,
      3,
      "步道旁的饮料与旅行用品。",
    );
    sideShop(
      "west-care",
      "亲子护理室",
      "family",
      false,
      250,
      6,
      "护理台和母婴休憩空间。",
    );
    sideShop(
      "east-water",
      "南端饮水点",
      "water",
      true,
      265,
      1,
      "远端候机区的高低位饮水机。",
    );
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
    amenity(
      f,
      "ne-info",
      "东北中转服务",
      "info",
      181,
      -105,
      12,
      6,
      3,
      "问询换口与陪同服务。",
      -1,
    );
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
      intl
        ? "国际隔离区内，购物资格与提货方式以现场规定为准。"
        : "广式点心与本地礼品。",
    );
    amenity(
      f,
      "food",
      "粤式茶餐厅",
      "food",
      60,
      8,
      23,
      12,
      18,
      "主厅东侧，提供热食、茶点与简餐。",
    );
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
    amenity(
      f,
      "water",
      "茶水间",
      "water",
      94,
      -20,
      10,
      8,
      2,
      "提供低位饮水口、热水与直饮水。",
      -1,
    );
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
    amenity(
      f,
      "baby",
      "母婴室",
      "family",
      -94,
      11,
      12,
      10,
      10,
      "独立哺乳间、护理台和洗手池。",
    );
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
    amenity(
      f,
      "kiosk",
      "自助查询",
      "kiosk",
      14,
      49,
      10,
      6,
      1,
      "查询航班动态与登机口。",
      -1,
    );
    amenity(
      f,
      "e-cafe",
      "东指廊咖啡",
      "cafe",
      172,
      -121,
      11,
      6,
      6,
      "东侧远端指廊的外带咖啡窗口。",
    );
    amenity(
      f,
      "e-water",
      "东廊饮水点",
      "water",
      143,
      73,
      9,
      5,
      1,
      "沿东侧指廊设置的低位饮水器。",
    );
    amenity(
      f,
      "e-store",
      "旅行便利店",
      "shop",
      177,
      87,
      11,
      5,
      3,
      "行李用品与便携食品。",
      -1,
    );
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
    amenity(
      f,
      "w-wc",
      "西廊无障碍卫生间",
      "wc",
      -149,
      74,
      8,
      4,
      4,
      "设辅助扶手和紧急呼叫。",
    );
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
    amenity(
      f,
      "w-quiet",
      "西廊休息区",
      "lounge",
      -170,
      210,
      14,
      5,
      8,
      "带充电插座和轮椅位。",
    );
    for (const { ref: r, wait, check, pos, bus } of stands.filter(
      (g) => g.ref[0] === (intl ? "A" : "B"),
    )) {
      add(
        f,
        "wait" + r,
        r + " 候机区",
        "wait",
        ...wait,
        "在登机口前的候机座席等候广播，留意电子屏与分组通知。",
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
        bus
          ? "跟随工作人员乘摆渡车前往远机位。"
          : "通过廊桥，按机组指引进入客舱。",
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
  const side = intl ? 1 : -1;
  const banks = departureIslands(intl);
  const counters = points
    .filter(
      (p) =>
        p.f === "3F" &&
        p.group &&
        banks.includes(p.group) &&
        p.kind === (bagOnly ? "bag" : "checkin"),
    )
    .sort((a, b) => b.z - a.z || a.minutes - b.minutes);
  // A manual choice overrides the demo assignment, including for low desks.
  const bank = banks.includes(pref.counter) ? pref.counter : gateIslands[pref.gate];
  const counter =
    counters.find((p) => p.id === pref.counter) ??
    counters.find(
      (p) =>
        p.group === bank &&
        (bagOnly || pref.accessible === p.name.includes("低位")),
    )!;
  const targetX = hasCounter ? counter.x : side * 22;
  const channel = lanes.reduce(
    (best, x, i) =>
      Math.abs(x * side - targetX) < Math.abs(lanes[best] * side - targetX)
        ? i
        : best,
    0,
  );
  const lane = side * lanes[channel];
  const possible = (p: Location) =>
    p.f === "3F" ||
    p.f === air ||
    p.f === pref.origin ||
    (p.f === "1F" && (pref.origin === "B1" || pref.origin === "B2"));
  function stops(f: Floor) {
    return pref.stops
      .map(byId)
      .filter((p) => p?.optional && possible(p) && p.f === f);
  }
  function add(
    poi: Location,
    via: P[] = [],
    name = poi.name,
    next?: Floor,
    desc = poi.note,
  ) {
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
        (p) =>
          p &&
          !pref.closed.includes(p.group!) &&
          (!(pref.accessible || pref.liftsOnly) || p.kind === "lift"),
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
    for (const p of stops(f).filter((p) => f !== "3F" || p.z > 0))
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
  // Keep the public entrance checkpoint separate from the later airside
  // screening. Each approach starts on its own side of the entrance barrier.
  const origin = pref.origin;
  const door = departureDoor(intl);
  const zone = intl ? "东" : "西";
  const [startId, screenId] = {
    B2: ["parking" + zone, "screen-parking" + zone],
    B1: ["metro", "screen-metro"],
    "1F": ["bus", "screen-bus"],
    "3F": ["taxi" + door, "screen" + door],
  }[origin];
  add(byId(startId));
  if (origin === "3F") add(byId("door" + door));
  add(byId(screenId));
  const blocked = "所需的直梯已停用。请恢复一部直梯或联系现场人员协助。";
  const edge = side * 112;
  if (origin === "3F") {
    // Cross the entrance concourse before leaving the door bank. The aisle
    // between the end kiosks leads past the public lift bank to the islands.
    add(byId("hall" + zone), [
      [at![0], 95],
      [edge, 95],
    ]);
  } else {
    const order = side < 0 ? ["1", "2"] : ["2", "1"];
    const groups = (pref.stairs ? ["T", "L"] : ["S", "L"]).flatMap((prefix) =>
      order.map((n) => prefix + n),
    );
    const aisle = publicAisle[origin];
    if (origin === "1F") {
      add(byId("bus-hall"), [[0, 95]]);
    }
    visit(origin, aisle);
    if (origin === "B2" || origin === "B1") {
      const direct = (pref.accessible || pref.liftsOnly) && !stops("1F").length;
      if (!transfer(origin, direct ? "3F" : "1F", groups, aisle))
        return result(blocked);
      if (!direct) visit("1F", publicAisle["1F"]);
    }
    if (
      origin === "1F" ||
      steps.at(-1)?.next === "1F" ||
      steps.at(-1)?.poi.f === "1F"
    ) {
      if (!transfer("1F", "3F", groups, publicAisle["1F"]))
        return result(blocked);
    }
  }
  visit("3F", publicAisle["3F"]);
  // The longitudinal passage runs outside the entire bank. Enter and leave
  // the same side of the counter instead of walking through the bag belt.
  const center = islandX(counter.group!);
  const gap = hasCounter
    ? center + Math.sign(counter.x - center) * 9.5
    : side * 28.5;
  const approach: P[] = [
    [at![0], 70],
    [gap, 70],
  ];
  if (hasCounter) {
    const title = bagOnly
      ? "自助托运"
      : pref.online
        ? "证件核验"
        : counter.name.includes("低位")
          ? "低位值机"
          : "人工值机";
    add(
      counter,
      [...approach, [gap, counter.z]],
      counter.id + " " + title + (pref.bag && !bagOnly ? "与托运" : ""),
      undefined,
      counter.note +
        (pref.bag ? " 在此办理行李交运并保留行李凭条。" : " 无需托运。"),
    );
  }
  // Enter the correct queue through a break in the belt line. The shops
  // on the far side are served from the transverse aisle before security.
  const split = splitXs[channel] * side;
  const aisle: P[] = [
    ...(hasCounter ? [[gap, counter.z] as P] : approach),
    [gap, 11],
    [split, 11],
    [split, 0],
  ];
  for (const shop of stops("3F").filter((p) => p.z < 0)) {
    add(shop, [...aisle, [shop.x, 0]]);
    aisle.splice(0, aisle.length, [shop.x, 0]);
  }
  aisle.push([lane, 0]);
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
    pref.accessible
      ? "请在宽通道入口示意工作人员，按现场指引完成检查。"
      : screening.note,
  );
  const lifts = intl ? ["L5", "L6"] : ["L3", "L4"];
  if (channel) lifts.reverse();
  const mover = (pref.stairs ? "T" : "S") + (intl ? "4" : "3");
  if (!transfer("3F", air, [mover, ...lifts], -37)) return result(blocked);
  function via(p: Location) {
    add(p, walk(at!, [p.x, p.z]));
    const step = steps.at(-1)!;
    const branch =
      Math.abs(p.x) > 110
        ? (p.x > 0 ? "东" : "西") +
          (p.z < -38 ? "北" : p.z > 195 ? "南" : "") +
          "指廊"
        : "主厅";
    step.desc =
      "沿" + branch + "指引步行约 " + Math.round(step.m) + " 米。" + step.desc;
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
        "可用。请提前向航司确认协助安排。",
    );
  } else add(board);
  return result();
}
export type Plan = ReturnType<typeof plan>;
