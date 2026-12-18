import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronRight, MapPin, RefreshCw, Search, X } from "lucide-react";
import {
  floors,
  titles,
  lookup,
  type Floor,
  type Kind,
  type Location,
} from "../indoor/plan";
import { icons } from "../navigation/MapSymbols";
import type { Equipment } from "./equipment";
import "./facilities.css";

const categories: Record<string, Kind[]> = {
  全部: [],
  取还设备: ["trolley", "wheelchair"],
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
  wheelchair: "轮椅 无障碍 取还设备 领取轮椅 归还轮椅 wheelchair",
  family: "母婴室 哺乳室 nursery",
  parking: "停车场 车库 自驾 parking",
  trolley: "手推车 小推车 行李车 取还设备 领取行李车 归还行李车 trolley",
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

function Stock({ count, error }: { count?: number; error: string }) {
  return (
    <strong
      className="poi-stock"
      data-empty={count == null ? undefined : count === 0}
    >
      {count == null
        ? error
          ? "库存未知"
          : "查询中…"
        : count === 0
          ? "暂无库存"
          : "可用 " + count}
    </strong>
  );
}

export function FacilitySearch({
  points,
  floor,
  equipment,
  equipmentOnly = false,
  select,
  close,
}: {
  points: Location[];
  floor: Floor;
  equipment: Equipment;
  equipmentOnly?: boolean;
  select: (p: Location) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, write] = useState("");
  const [group, filter] = useState(equipmentOnly ? "取还设备" : "全部");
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
        {group === "取还设备" && " · 演示库存"}
      </div>
      <div className="poi-list" ref={list}>
        {results.map(({ p, name }) => {
          const Icon = icons[p.kind] ?? MapPin;
          const station = categories.取还设备.includes(p.kind);
          return (
            <button type="button" key={p.id} onClick={() => select(p)}>
              <Icon />
              <span className={station ? "poi-station" : undefined}>
                {name}
                {station && (
                  <Stock
                    count={equipment.counts[p.id]}
                    error={equipment.error}
                  />
                )}
              </span>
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

function Station({
  point,
  equipment,
}: {
  point: Location;
  equipment: Equipment;
}) {
  const { counts, held, busy, notice, error } = equipment;
  const count = counts[point.id];
  const returning = held?.kind === point.kind;
  const canPickup = !held && count > 0;
  const heldName = held?.kind === "trolley" ? "行李车" : "轮椅";
  return (
    <>
      <div className="poi-inventory">
        <Stock count={count} error={error} />
        演示库存
        <button
          type="button"
          className="t2-quiet"
          aria-label="刷新库存"
          title="刷新库存"
          disabled={busy}
          onClick={() => equipment.refresh()}
        >
          <RefreshCw />
        </button>
        {held && (
          <span>
            持有{heldName} <b>{held.id}</b>
          </span>
        )}
      </div>
      <p>
        请到站后再确认。
        {point.kind === "trolley"
          ? "行李车请在安检前归还。"
          : "轮椅服务请在现场联系航司。"}
      </p>
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        notice && <p role="status">{notice}</p>
      )}
      <button
        type="button"
        className="primary poi-confirm"
        disabled={busy || !(returning || canPickup)}
        onClick={() =>
          returning ? equipment.giveBack(point) : equipment.pickup(point)
        }
      >
        {returning
          ? "确认在此归还"
          : held
            ? "请先归还" + heldName
            : "确认在此领取"}
      </button>
    </>
  );
}

export function FacilityPreview({
  location: p,
  equipment,
  close,
  chooseIsland,
}: {
  location: Location;
  equipment: Equipment;
  close: () => void;
  chooseIsland?: (island: string) => void;
}) {
  const Icon = icons[p.kind] ?? MapPin;
  const bank = isDesk(p) && p.group;
  const station = categories.取还设备.includes(p.kind);
  return (
    <section
      className={station ? "t2-preview-poi poi-equipment" : "t2-preview-poi"}
      aria-label="设施详情"
    >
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
      {station ? <Station point={p} equipment={equipment} /> : <p>{p.note}</p>}
      {bank && chooseIsland && (
        <button className="apply-bank" onClick={() => chooseIsland(bank)}>
          改走 {bank} 岛，重新规划 <ChevronRight />
        </button>
      )}
    </section>
  );
}
