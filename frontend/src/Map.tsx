import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Plus,
  Minus,
  LocateFixed,
  ArrowUpDown,
  Plane,
  Search,
  Droplets,
  ChevronRight,
  ShoppingCart,
  ParkingSquare,
  Baby,
  TrainFront,
  Coffee,
  ShieldCheck,
  Utensils,
  Briefcase,
  DoorOpen,
  Info,
  Toilet,
  Armchair,
  ArrowUpRight,
  PersonStanding,
  X,
  Maximize,
  Minimize,
  ShoppingBag,
  Accessibility,
  Ticket,
  Plug,
  MapPin,
  Car,
} from "lucide-react";
import { Geometry, State, Segment, activeAt, clock, minutes } from "./model";

import { Baiyun } from "./Baiyun";
import { Seeklane } from "./Entry";

declare function architecture(floor: string): string;
declare global {
  interface Window {
    M: Geometry;
  }
}

const icons: Record<string, typeof Info> = {
  elevator: ArrowUpDown,
  gate: Plane,
  security: ShieldCheck,
  coffee: Coffee,
  food: Utensils,
  bag: Briefcase,
  car: Car,
  train: TrainFront,
  exit: DoorOpen,
  seat: Armchair,
  wc: Toilet,
  family: Baby,
  water: Droplets,
  cart: ShoppingCart,
  park: ParkingSquare,
  shop: ShoppingBag,
  checkin: Ticket,
  passport: Ticket,
  access: Accessibility,
  charge: Plug,
  stairs: ArrowUpRight,
  escalator: ArrowUpRight,
};
const originalFloors: Record<string, string> = {
  L2: "安检候机层",
  L1: "出发大厅",
  B1: "交通连接层",
};
const hideLabels = [
  "Q",
  "IM02",
  "IM-DESK",
  "ASST01",
  "I3",
  "WA01",
  "TC01",
  "CH01",
  "T1",
  "C1",
  "I2",
  "WC02",
];
function floorLabels(g: Geometry): Record<string, string> {
  if (g.terminal !== "T2") return originalFloors;
  return Object.fromEntries(g.floors.map((f) => [f.floor_id, f.name]));
}
function at(points: number[][], progress: number) {
  const lengths = points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let left = progress * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (lengths[i] > 0 && left <= lengths[i])
      return points[i].map((x, j) => x + ((points[i + 1][j] - x) * left) / lengths[i]);
    left -= lengths[i];
  }
  return points.at(-1)!;
}

function FacilitySearch({
  g,
  select,
  close,
}: {
  g: Geometry;
  select: (id: string) => void;
  close: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [query, search] = useState("");
  useEffect(() => modal.current?.showModal(), []);
  const floors = floorLabels(g);
  const results = Object.entries(g.facilities).filter(([id, f]) =>
    (
      id +
      " " +
      f.name +
      " " +
      f.floor_id +
      " " +
      floors[f.floor_id] +
      (f.type === "gate" ? " 登机口" : "") +
      (f.type === "water" ? " 茶水间" : "") +
      (f.type === "access" ? " 轮椅" : "")
    )
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <dialog className="finder" aria-label="查找设施" ref={modal} onCancel={close}>
      <div className="row">
        <h2>
          <Search />
          查找设施
        </h2>
        <button className="plain" aria-label="关闭搜索" onClick={close}>
          <X />
        </button>
      </div>
      <input
        type="search"
        placeholder="搜索设施、编号或楼层"
        aria-label="搜索设施"
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      <div className="keywords">
        {["母婴室", "无障碍", "饮水", "卫生间", "电梯"].map((name) => (
          <button key={name} onClick={() => search(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="results">
        {!results.length && <p>没有匹配的设施，请尝试其他名称或编号。</p>}
        {results.map(([id, f]) => {
          const Icon = icons[f.type] || Info;
          return (
            <button key={id} onClick={() => select(id)}>
              <Icon />
              <span>
                {f.name} {f.name !== id && id}
              </span>
              <small>
                {f.floor_id} · {floors[f.floor_id]}
              </small>
              <ChevronRight />
            </button>
          );
        })}
      </div>
    </dialog>
  );
}

export default function Terminal({
  s,
  g,
  t,
  focus,
  pause,
  playing,
}: {
  s: State;
  g: Geometry;
  t: number;
  focus?: { id: string };
  pause: () => void;
  playing: boolean;
}) {
  const floors = floorLabels(g);
  const indoor = new URLSearchParams({
    gate: s.gate,
    origin: s.profile.origin === "M1" ? "B1" : s.profile.origin === "BUS" ? "1F" : "3F",
    bag: String(Number(s.profile.bag)),
    online: String(Number(s.profile.online)),
    accessible: String(Number(s.profile.step_free)),
  });
  const [viewer, view] = useState(false);
  const [searching, search] = useState(false);
  const map = useRef<HTMLElement>(null);
  const [manual, level] = useState<string | null>(null);
  const [picked, pick] = useState("");
  const [full, expand] = useState(false);
  const [zoom, scale] = useState(1);
  const [pan, move] = useState([0, 0]);
  const drag = useRef<number[]>();
  const plan = s.plan;
  const seg = activeAt(plan, t);
  const node = seg?.src || plan.steps.at(-1)?.dst || "M1";
  const here = g.nodes[node].floor_id;
  const floor = manual || (s.mode === "plan" ? (s.t2 ? "2F" : "L2") : here);
  const factor = g.metres_per_unit;
  const xy = (id: string) => [g.nodes[id].x_m / factor, g.nodes[id].y_m / factor];
  const points = (e: Segment) => {
    const edge = g.edges.find((x) => x.edge_id === e.edge_id);
    if (!edge) return [xy(e.src)];
    const pts = edge.polyline_m.map((p) => p.map((x) => x / factor));
    return e.src === edge.from_node ? pts : pts.reverse();
  };
  const position =
    seg?.kind === "move" && g.nodes[seg.dst].floor_id === here
      ? at(points(seg), (t - seg.start) / (seg.end - seg.start))
      : xy(node);
  const reset = () => {
    move([0, 0]);
    scale(1);
  };
  useEffect(() => {
    level(null);
    reset();
    pick("");
  }, [s.mode, s.gate, playing]);
  useEffect(() => {
    if (!manual) {
      reset();
      pick("");
    }
  }, [here]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "Escape") {
        expand(false);
        pick("");
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const base = useMemo(() => {
    if (g.terminal === "T2") return null;
    window.M = g;
    return { __html: architecture(floor) };
  }, [g, floor]);
  const route = plan.events.filter(
    (e) => e.edge_id && g.nodes[e.src].floor_id === floor && g.nodes[e.dst].floor_id === floor,
  );
  const pieces = route.map((e) => points(e));
  const transfers = s.t2
    ? plan.events.filter((e) => e.edge_id && g.nodes[e.src].floor_id !== g.nodes[e.dst].floor_id)
    : [];
  const nextFloor = transfers.find((e) => g.nodes[e.src].floor_id === floor);
  function showFloor(f: string) {
    level(f);
    reset();
    pick("");
  }
  const changeZoom = (delta: number) => {
    const n = Math.min(3, Math.max(1, zoom + delta));
    scale(n);
    if (n === 1) move([0, 0]);
  };
  function locate(id: string) {
    const [x, y] = xy(id);
    const k = window.matchMedia("(max-width: 700px)").matches ? 2.5 : 1.75;
    level(g.nodes[id].floor_id);
    pick(id);
    scale(k);
    const bound = (value: number, extent: number) => {
      const limit = extent * (1 - 1 / k);
      return Math.max(-limit, Math.min(limit, value));
    };
    move([bound(x - 560, 602), bound(y - 307, 333)]);
    map.current?.scrollIntoView({ block: "nearest" });
  }
  useEffect(() => {
    if (focus) locate(focus.id);
  }, [focus]);
  const selected = g.facilities[picked];
  const visit = plan.steps.find((x) => x.dst === picked);
  const overview = s.mode === "plan";
  return (
    <section ref={map} className={"map section " + (full ? "full" : "")}>
      <div className="mapHead">
        <h2>
          <MapPin />
          {s.t2 ? "白云 T2" : "T1 航站楼"} <span>/</span> {floors[floor]}
        </h2>
        {s.t2 && (
          <a
            className="indoorLink"
            href={"/assets/indoor.html#" + indoor.toString()}
            target="_blank"
            rel="noreferrer"
            onClick={pause}
          >
            3D 室内预演
          </a>
        )}
        {s.t2 && (
          <button
            className="seekButton"
            onClick={() => {
              pause();
              view(true);
            }}
          >
            在线原图
          </button>
        )}
        <div className="legend">
          <i />
          {s.plan.status === "late" ? "诊断路线" : "推荐路线"} <b />
          服务设施
        </div>
        <button
          className="find"
          aria-label="查找设施"
          onClick={() => {
            pause();
            search(true);
          }}
        >
          <Search />
          <span>查找设施</span>
        </button>
        <button className="plain" aria-label="切换大地图" onClick={() => expand(!full)}>
          {full ? <Minimize /> : <Maximize />}
        </button>
      </div>
      {viewer && <Seeklane close={() => view(false)} />}
      {searching && (
        <FacilitySearch
          g={g}
          close={() => search(false)}
          select={(id) => {
            search(false);
            locate(id);
          }}
        />
      )}
      <div
        className="canvas"
        onWheel={(e) => {
          if (e.ctrlKey) changeZoom(e.deltaY > 0 ? -0.25 : 0.25);
        }}
      >
        <svg
          className="airport"
          style={{ touchAction: zoom === 1 && !full ? "pan-y" : "none" }}
          viewBox={[
            -42 + pan[0] + 602 * (1 - 1 / zoom),
            -26 + pan[1] + 333 * (1 - 1 / zoom),
            1204 / zoom,
            666 / zoom,
          ].join(" ")}
          onPointerDown={(e) => {
            if (zoom > 1) {
              drag.current = [e.clientX, e.clientY, ...pan];
              if (e.target === e.currentTarget) e.currentTarget.setPointerCapture(e.pointerId);
            }
          }}
          onPointerUp={() => (drag.current = undefined)}
          onPointerLeave={() => (drag.current = undefined)}
          onPointerMove={(e) => {
            if (drag.current && e.buttons) {
              const [x, y, a, b] = drag.current,
                k =
                  Math.max(1204 / e.currentTarget.clientWidth, 666 / e.currentTarget.clientHeight) /
                  zoom;
              const bound = (v: number, l: number) => Math.min(l, Math.max(-l, v));
              move([
                bound(a + (x - e.clientX) * k, 602 * (1 - 1 / zoom)),
                bound(b + (y - e.clientY) * k, 333 * (1 - 1 / zoom)),
              ]);
            }
          }}
        >
          {base ? (
            <g dangerouslySetInnerHTML={base} pointerEvents="none" />
          ) : (
            <Baiyun floor={floor} />
          )}
          {!s.alert &&
            pieces.map((p, i) => (
              <g key={i}>
                <polyline
                  points={p.join(" ")}
                  fill="none"
                  stroke="white"
                  strokeWidth="12"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <polyline
                  points={p.join(" ")}
                  fill="none"
                  stroke={route[i].end <= t && !overview ? "#8baed9" : "#2161f3"}
                  strokeWidth="7"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {p
                  .slice(1)
                  .map(
                    ([x, y], j) =>
                      Math.hypot(x - p[j][0], y - p[j][1]) > 60 && (
                        <path
                          key={j}
                          transform={
                            "translate(" +
                            (x + p[j][0]) / 2 +
                            " " +
                            (y + p[j][1]) / 2 +
                            ") rotate(" +
                            (Math.atan2(y - p[j][1], x - p[j][0]) * 180) / Math.PI +
                            ")"
                          }
                          d="M-4 -4L1 0 -4 4"
                          fill="none"
                          stroke="white"
                          strokeWidth="2.4"
                        />
                      ),
                  )}
              </g>
            ))}
          {Object.entries(g.facilities)
            .filter(([_, f]) => f.floor_id === floor)
            .map(([id, f]) => {
              const [x, y] = xy(id),
                I = icons[f.type] || Info;
              const gate = f.type === "gate",
                sec = f.type === "security";
              const active =
                id === s.gate ||
                id === picked ||
                plan.steps.some((st) => st.dst === id) ||
                (s.t2 && !s.alert && transfers.some((e) => e.src === id || e.dst === id));
              const off =
                s.closed.includes(id) ||
                s.waits[id] === null ||
                (s.t2 && f.type === "elevator" && s.closed.includes(id.replace(/[MT]$/, "")));
              const coffee = f.type === "coffee" || f.type === "food";
              const color = off ? "#8a96a7" : active ? "#1858e6" : coffee ? "#ad622f" : "#455e79";
              const compact = !s.t2 && hideLabels.includes(id) && picked !== id;
              const label = gate ? id : f.name;
              const w = sec
                ? 187
                : gate
                  ? s.t2
                    ? 111
                    : 94
                  : compact
                    ? 36
                    : Math.max(65, label.length * 19 + 46);
              const bg = off
                ? "#e0e6ee"
                : active
                  ? "#215ff0"
                  : coffee
                    ? "#fff2da"
                    : sec
                      ? "#dbe9fb"
                      : "#f4f8fd";
              const fg = active && !off ? "white" : color;
              const wait = s.waits[id];
              return (
                <g
                  key={id}
                  className="poi"
                  role="button"
                  aria-label={label + " " + id}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") pick(id);
                  }}
                  transform={"translate(" + x + " " + y + ")"}
                  onClick={() => pick(picked === id ? "" : id)}
                >
                  <title>{f.name}</title>
                  <rect
                    x={-w / 2}
                    y="-17"
                    width={w}
                    height={sec ? 52 : 35}
                    rx="10"
                    stroke={active ? "white" : "#c2d0e0"}
                    strokeWidth="1.8"
                    fill={bg}
                  />
                  <I size={20} x={-w / 2 + 8} y={-10} color={fg} strokeWidth={2.2} />
                  {!compact && (
                    <text
                      x="12"
                      y="6"
                      textAnchor="middle"
                      fontSize={gate ? 22 : 18}
                      fontWeight={700}
                      fill={fg}
                    >
                      {label}
                    </text>
                  )}
                  {sec && (
                    <text y={28} fontSize="16" textAnchor="middle" fill={fg}>
                      {off ? "暂不可用" : "此刻等候 " + wait + " 分钟"}
                    </text>
                  )}
                  {id === s.gate && (
                    <circle
                      cx={w / 2 - 2}
                      cy={-13}
                      r="7"
                      fill="#12c3a0"
                      stroke="#fff"
                      strokeWidth="2"
                    />
                  )}
                </g>
              );
            })}
          {floor === here && !overview && !s.alert && plan.steps.length > 0 && (
            <g
              transform={
                "translate(" +
                position[0] +
                " " +
                (position[1] - (seg?.kind === "move" ? 0 : 39)) +
                ")"
              }
              pointerEvents="none"
            >
              <circle r="34" fill="#235af5" opacity=".15" />
              <circle r="22" fill="#0b338e" stroke="#fff" strokeWidth="4" />
              <PersonStanding x={-15} y={-15} size={30} color="white" />
            </g>
          )}
        </svg>
        <div className="levels tools">
          {Object.keys(floors).map((f) => (
            <button
              key={f}
              aria-pressed={floor === f}
              className={floor === f ? "selected" : ""}
              onClick={() => showFloor(f)}
            >
              {f}
            </button>
          ))}
        </div>
        {nextFloor && !s.alert && !picked && (
          <button
            className="transferHint"
            onClick={() => showFloor(g.nodes[nextFloor.dst].floor_id)}
          >
            <ArrowUpDown />
            {g.nodes[nextFloor.src].name} → {g.nodes[nextFloor.dst].floor_id}
            <ChevronRight />
          </button>
        )}
        <div className="magnify tools">
          <button title="放大" onClick={() => changeZoom(0.5)}>
            <Plus />
          </button>
          <button title="缩小" onClick={() => changeZoom(-0.5)}>
            <Minus />
          </button>
          <button
            title="跟随旅客"
            onClick={() => {
              level(overview ? here : null);
              reset();
              pick("");
            }}
          >
            <LocateFixed />
          </button>
        </div>
      </div>
      {selected && (
        <div className={"details " + (xy(picked)[0] < 560 ? "east" : "")}>
          <button className="plain" onClick={() => pick("")} title="关闭详情">
            <X />
          </button>
          <strong>
            {selected.name} · {picked}
          </strong>
          <p>
            {selected.eligibility}。{selected.description}
          </p>
          <small>
            开放 {selected.open_at} – {selected.close_at}
          </small>
          {s.waits[picked] !== undefined && (
            <p>
              {s.waits[picked] == null
                ? "暂无服务"
                : "当前等待 " +
                  s.waits[picked] +
                  " 分钟 · 办理 " +
                  selected.processing_min +
                  " 分钟"}
            </p>
          )}
          {visit && (
            <b>
              行程预计 {clock(visit.arrival)} 抵达 · 等候 {minutes(visit.wait)} 分钟
            </b>
          )}
        </div>
      )}
    </section>
  );
}
