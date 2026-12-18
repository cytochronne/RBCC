import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronRight, MapPin, Search, X } from "lucide-react";
import {
  floors,
  titles,
  lookup,
  type Floor,
  type Kind,
  type Location,
} from "../indoor/plan";
import { icons } from "../navigation/MapSymbols";
import "./facilities.css";

const categories: Record<string, Kind[]> = {
  全部: [],
  无障碍: ["wheelchair", "access", "lift", "wc", "parking"],
  交通: [
    "parking",
    "taxi",
    "train",
    "bus",
    "door",
    "lift",
    "stairs",
    "escalator",
    "walkway",
  ],
  值机与安检: [
    "checkin",
    "kiosk",
    "bag",
    "screen",
    "security",
    "customs",
    "border",
  ],
  旅客服务: [
    "info",
    "trolley",
    "carousel",
    "wc",
    "family",
    "water",
    "pharmacy",
    "charge",
  ],
  餐饮购物: ["cafe", "food", "shop", "lounge", "duty"],
  登机口: ["gate"],
};

const aliases: Partial<Record<Kind, string>> = {
  wc: "洗手间 厕所 卫生间 WC toilet restroom",
  lift: "电梯 升降机 无障碍 lift elevator",
  escalator: "自动扶梯 escalator",
  stairs: "楼梯 stairs",
  wheelchair: "轮椅 无障碍 wheelchair",
  family: "母婴室 哺乳室 nursery",
  parking: "停车场 车库 自驾 parking",
  trolley: "手推车 行李车 trolley",
  taxi: "打车 出租车 taxi",
  bus: "大巴 公交 bus",
  cafe: "咖啡 coffee",
  walkway: "平地运输带 自动步道",
  checkin: "值机 柜台 check-in",
  bag: "行李托运 柜台 bag",
  gate: "登机口 gate",
  pharmacy: "医疗 药房 急救 AED",
  food: "餐饮 吃饭",
  water: "饮水 打水 茶水间",
  charge: "充电 电源",
  security: "安检 security",
  screen: "入口扫描 初检",
};
function isDesk(p: Location) {
  return p.group?.length === 1 && (p.kind === "checkin" || p.kind === "bag");
}
function clean(text: string) {
  return text.normalize("NFKC").replace(/\s+/g, "").toUpperCase();
}

export function FacilitySearch({
  points,
  floor,
  select,
  close,
}: {
  points: Location[];
  floor: Floor;
  select: (p: Location) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, write] = useState("");
  const [group, filter] = useState("全部");
  const [level, choose] = useState("");
  const term = clean(query);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  useEffect(() => {
    if (list.current) list.current.scrollTop = 0;
  }, [term, group, level]);
  const results = useMemo(() => {
    const exactGate = term && lookup(term)?.ref;
    const result: { p: Location; rank: number; name: string }[] = [];
    for (const p of points) {
      if ((level && p.f !== level) || ["board", "wait"].includes(p.kind))
        continue;
      const desk = isDesk(p);
      const low = desk && p.name.includes("低位");
      if (group === "无障碍") {
        if (!low && !categories[group].includes(p.kind)) continue;
        if (
          ["parking", "wc"].includes(p.kind) &&
          !/无障碍|宽门/.test(p.name + p.note)
        )
          continue;
      } else if (group !== "全部" && !categories[group].includes(p.kind))
        continue;
      const exact = desk && clean(p.id) === term;
      const matchesGate = p.kind === "gate" && p.ref === exactGate;
      // Group hundreds of desks by island until a user searches a number or a service.
      const numbered = desk && /^[A-Z]\d/.test(term);
      const allDesks =
        numbered || group === "无障碍" || /低位|托运|行李/.test(term);
      if (desk && !allDesks && !p.label) continue;
      const name =
        desk && !allDesks
          ? p.group + " 岛 · 值机柜台 01–24"
          : p.kind === "gate"
            ? p.ref + " 登机口"
            : p.name;
      const haystack = [
        name,
        p.label || "",
        aliases[p.kind] ?? "",
        p.f,
        low ? "无障碍" : "",
      ];
      if (
        term &&
        !matchesGate &&
        !haystack.some((value) => clean(value).includes(term))
      )
        continue;
      const rank =
        exact || matchesGate
          ? 100
          : (p.f === floor ? 8 : 0) +
            (term && clean(name).startsWith(term) ? 4 : 0) +
            (p.kind === "wheelchair" ? 2 : 0);
      result.push({ p, rank, name });
    }
    return result.sort((a, b) => b.rank - a.rank);
  }, [term, group, level, points, floor]);
  return (
    <dialog
      className="t2-discover"
      aria-label="查找机场设施"
      ref={dialog}
      onCancel={close}
    >
      <div className="t2-row">
        <h2>查找机场设施</h2>
        <button
          type="button"
          className="t2-quiet"
          onClick={close}
          aria-label="关闭设施搜索"
        >
          <X />
        </button>
      </div>
      <div className="find-poi">
        <Search />
        <input
          aria-label="搜索设施或编号"
          placeholder="试试轮椅、H08、B253"
          value={query}
          onChange={(e) => write(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.nativeEvent.isComposing &&
              results.length
            )
              select(results[0].p);
          }}
          autoFocus
        />
        <select
          aria-label="筛选楼层"
          value={level}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">全楼层</option>
          {floors.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
      <div className="poi-filters">
        {Object.keys(categories).map((name) => (
          <button
            type="button"
            key={name}
            aria-pressed={group === name}
            onClick={() => filter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="poi-count" role="status">
        {results.length} 项 ·{" "}
        {level ? titles[level as Floor] : floor + " 当前楼层优先"}
      </div>
      <div className="poi-list" ref={list}>
        {results.map(({ p, name }) => {
          const Icon = icons[p.kind] ?? MapPin;
          return (
            <button type="button" key={p.id} onClick={() => select(p)}>
              <Icon />
              <span>{name}</span>
              <small>{p.f}</small>
              <ChevronRight />
            </button>
          );
        })}
        {!results.length && <p>没有匹配的地点，请换个关键词或楼层。</p>}
      </div>
    </dialog>
  );
}

export function FacilityPreview({
  location: p,
  close,
  chooseIsland,
}: {
  location: Location;
  close: () => void;
  chooseIsland?: (island: string) => void;
}) {
  const Icon = icons[p.kind] ?? MapPin;
  const bank = isDesk(p) && p.group;
  return (
    <section className="t2-preview-poi" aria-label="设施详情">
      <div className="t2-row">
        <Icon />
        <b>{p.name}</b>
        <small>{p.f}</small>
        <button
          type="button"
          className="t2-quiet"
          aria-label="关闭设施详情"
          onClick={close}
        >
          <X />
        </button>
      </div>
      <p>{p.note}</p>
      {bank && chooseIsland && (
        <button className="apply-bank" onClick={() => chooseIsland(bank)}>
          改走 {bank} 岛，重新规划 <ChevronRight />
        </button>
      )}
    </section>
  );
}
