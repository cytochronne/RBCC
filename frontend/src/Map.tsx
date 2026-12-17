import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Plus,
  Minus,
  LocateFixed,
  ArrowUpDown,
  Plane,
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
import {
  Geometry,
  State,
  Send,
  Segment,
  activeAt,
  clock,
  minutes,
} from "./model";

declare function architecture(floor: string): string;
declare global {
  interface Window {
    M: Geometry;
  }
}

export const facilityIcons: Record<string, typeof Info> = {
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
  family: Toilet,
  shop: ShoppingBag,
  checkin: Ticket,
  passport: Ticket,
  access: Accessibility,
  charge: Plug,
  stairs: ArrowUpRight,
  escalator: ArrowUpRight,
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
function at(points: number[][], progress: number) {
  const lengths = points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let left = progress * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (lengths[i] > 0 && left <= lengths[i])
      return points[i].map(
        (x, j) => x + ((points[i + 1][j] - x) * left) / lengths[i],
      );
    left -= lengths[i];
  }
  return points.at(-1)!;
}

export default function Terminal({
  s,
  g,
  t,
  focus,
  send,
}: {
  s: State;
  g: Geometry;
  t: number;
  focus?: { id: string; sequence: number };
  send: Send;
}) {
  const [manual, level] = useState<string | null>(null);
  const [picked, pick] = useState("");
  const [full, expand] = useState(false);
  const [zoom, scale] = useState(1);
  const [pan, move] = useState([0, 0]);
  const drag = useRef<number[]>();
  const plan = s.plan;
  const wheelchair = (s.preview || s.profile).wheelchair;
  const Traveler = wheelchair ? Accessibility : PersonStanding;
  const assistance = s.catalog.stops.find(
    (id) => g.facilities[id].type === "access",
  );
  const lifts = plan.events.filter((e) => e.type === "elevator" && e.end > t);
  const blocked = plan.reason_codes.includes("NO_WHEELCHAIR_ROUTE");
  const seg = activeAt(plan, t);
  const floors = Object.fromEntries(
    [...g.floors].reverse().map((f) => [f.floor_id, f.name]),
  );
  const node =
    seg?.src || plan.steps.at(-1)?.dst || (s.preview || s.profile).origin;
  const here = g.nodes[node].floor_id;
  const floor = manual || (s.mode === "plan" ? g.nodes[s.gate].floor_id : here);
  const factor = g.metres_per_unit;
  const xy = (id: string) => [
    g.nodes[id].x_m / factor,
    g.nodes[id].y_m / factor,
  ];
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
  function locate(id: string) {
    level(g.nodes[id].floor_id);
    reset();
    pick(id);
  }
  useEffect(() => {
    level(null);
    reset();
    pick("");
  }, [s.mode, s.gate]);
  useEffect(() => {
    if (!manual) {
      reset();
      pick("");
    }
  }, [here]);
  useEffect(() => {
    if (focus && g.facilities[focus.id]) {
      level(g.facilities[focus.id].floor_id);
      reset();
      pick(focus.id);
    }
  }, [focus, g]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        expand(false);
        pick("");
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const base = useMemo(() => {
    window.M = g;
    const signs: Record<string, string> = {
      "安 检 区": "CHECKPOINTS",
      "出 发 大 厅": "DEPARTURES",
      "机 场 快 线  ·  站 台": "AIRPORT EXPRESS",
      "前 往 出 发 大 厅": "TO DEPARTURES",
    };
    return {
      __html: Object.entries(signs).reduce(
        (svg, [from, to]) => svg.replaceAll(">" + from + "<", ">" + to + "<"),
        architecture(floor),
      ),
    };
  }, [g, floor]);
  const route = plan.events.filter(
    (e) =>
      e.edge_id &&
      g.nodes[e.src].floor_id === floor &&
      g.nodes[e.dst].floor_id === floor,
  );
  const pieces = route.map((e) => points(e));
  const changeZoom = (delta: number) => {
    const n = Math.min(3, Math.max(1, zoom + delta));
    scale(n);
    if (n === 1) move([0, 0]);
  };
  const selected = g.facilities[picked];
  const centerY = -26 + pan[1] + 333;
  const mobilityDetails = selected?.type === "access" || selected?.lift_id;
  const visits = plan.steps.filter((x) => x.dst === picked);
  const overview = s.mode === "plan";
  return (
    <section className={"map section " + (full ? "full" : "")}>
      <div className="mapHead">
        <h2>
          <MapPin />
          {s.catalog.terminal} <span>/</span> {floors[floor]}
        </h2>
        <div className="legend">
          <i />
          {s.plan.status === "late" ? "Late route" : "Your route"} <b />
          Facilities
        </div>
        <button
          type="button"
          className="wheelchairToggle"
          aria-pressed={wheelchair}
          disabled={s.boarded || !!s.proposal || !!s.live_candidate}
          title="Step-free paths and accessible lifts only"
          onClick={() =>
            send(s.mode === "preview" ? "whatif" : "profile", {
              wheelchair: !wheelchair,
            })
          }
        >
          <Accessibility aria-hidden="true" />
          Wheelchair
        </button>
        <button
          className="plain"
          aria-label="Toggle full map"
          onClick={() => expand(!full)}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </div>
      {wheelchair && (
        <div className="liftRoute" role="group" aria-label="Wheelchair route">
          {blocked ? (
            <strong role="alert">No wheelchair route available</strong>
          ) : lifts.length ? (
            lifts.map((e) => (
              <button
                key={e.start}
                className="liftLink"
                title={g.facilities[e.src].name + " at " + clock(e.start)}
                onClick={() => locate(e.src)}
              >
                <ArrowUpDown aria-hidden="true" />
                <b>{g.facilities[e.src].lift_id}</b>
                {g.nodes[e.src].floor_id} → {g.nodes[e.dst].floor_id}
              </button>
            ))
          ) : (
            <span>
              {plan.steps.length
                ? "No more lift transfers"
                : "Check your route"}
            </span>
          )}
          {assistance && (
            <button className="helpLink" onClick={() => locate(assistance)}>
              Assistance
            </button>
          )}
        </div>
      )}
      <div
        className="canvas"
        onWheel={(e) => {
          if (e.ctrlKey) changeZoom(e.deltaY > 0 ? -0.25 : 0.25);
        }}
      >
        <svg
          className="airport"
          viewBox={[
            -42 + pan[0] + 602 * (1 - 1 / zoom),
            centerY - 333 / zoom,
            1204 / zoom,
            666 / zoom,
          ].join(" ")}
          onPointerDown={(e) => {
            if (zoom > 1) {
              drag.current = [e.clientX, e.clientY, ...pan];
              if (e.target === e.currentTarget)
                e.currentTarget.setPointerCapture(e.pointerId);
            }
          }}
          onPointerUp={() => (drag.current = undefined)}
          onPointerLeave={() => (drag.current = undefined)}
          onPointerMove={(e) => {
            if (drag.current && e.buttons) {
              const [x, y, a, b] = drag.current,
                k = 1204 / zoom / e.currentTarget.clientWidth;
              const bound = (v: number, l: number) =>
                Math.min(l, Math.max(-l, v));
              move([
                bound(a + (x - e.clientX) * k, 602 * (1 - 1 / zoom)),
                bound(b + (y - e.clientY) * k, 333 * (1 - 1 / zoom)),
              ]);
            }
          }}
        >
          <g dangerouslySetInnerHTML={base} pointerEvents="none" />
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
                  stroke={
                    route[i].end <= t && !overview ? "#8bb7b6" : "#087e83"
                  }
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
                            (Math.atan2(y - p[j][1], x - p[j][0]) * 180) /
                              Math.PI +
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
                I = facilityIcons[f.type] || Info;
              const gate = f.type === "gate",
                sec = f.type === "security";
              const routeLift =
                wheelchair && lifts.some((e) => e.src === id || e.dst === id);
              const active =
                routeLift ||
                id === s.gate ||
                id === picked ||
                plan.steps.some((st) => st.dst === id);
              const off = s.unavailable.includes(id) || s.waits[id] === null;
              const coffee = f.type === "coffee" || f.type === "food";
              const color = off
                ? "#8a96a7"
                : active
                  ? "#075e63"
                  : coffee
                    ? "#ad622f"
                    : "#455e79";
              const compact =
                hideLabels.includes(id) && !(wheelchair && f.type === "access");
              const label =
                wheelchair && f.lift_id
                  ? f.lift_id + (off ? " closed" : " lift")
                  : gate
                    ? id
                    : f.type === "wc"
                      ? "WC"
                      : f.name;
              const w = sec
                ? 187
                : gate
                  ? 94
                  : compact
                    ? 36
                    : Math.max(65, label.length * 8.5 + 40);
              const bg = off
                ? "#e0e6ee"
                : routeLift
                  ? "#007466"
                  : active
                    ? "#087e83"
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
                  aria-label={gate ? id : f.name + " " + id}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") pick(id);
                  }}
                  transform={"translate(" + x + " " + y + ")"}
                  onClick={() => pick(picked === id ? "" : id)}
                >
                  <title>
                    {f.name}
                    {off ? " · Unavailable" : ""}
                  </title>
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
                  <I
                    size={20}
                    x={-w / 2 + 8}
                    y={-10}
                    color={fg}
                    strokeWidth={2.2}
                  />
                  {!compact && (
                    <text
                      x="12"
                      y="6"
                      textAnchor="middle"
                      fontSize={gate ? 22 : 15.5}
                      fontWeight={700}
                      fill={fg}
                    >
                      {label}
                    </text>
                  )}
                  {sec && (
                    <text y={28} fontSize="16" textAnchor="middle" fill={fg}>
                      {off ? "Closed" : "Wait now · " + wait + " min"}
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
              <circle r="34" fill="#087e83" opacity=".15" />
              <circle r="22" fill="#13545a" stroke="#fff" strokeWidth="4" />
              <Traveler x={-15} y={-15} size={30} color="white" />
            </g>
          )}
        </svg>
        <div className="levels tools">
          {Object.keys(floors).map((f) => (
            <button
              key={f}
              className={floor === f ? "selected" : ""}
              onClick={() => {
                level(f);
                reset();
                pick("");
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="magnify tools">
          <button title="Zoom in" onClick={() => changeZoom(0.5)}>
            <Plus />
          </button>
          <button title="Zoom out" onClick={() => changeZoom(-0.5)}>
            <Minus />
          </button>
          <button
            title="Follow traveler"
            onClick={() => {
              level(overview ? here : null);
              reset();
              pick("");
            }}
          >
            <LocateFixed />
          </button>
        </div>
        {selected && (
          <div
            className={
              mobilityDetails
                ? "details mobilityDetails" +
                  (xy(picked)[1] < centerY ? " below" : "")
                : "details"
            }
          >
            <button
              className="plain"
              onClick={() => {
                pick("");
                if (wheelchair && !overview) level(null);
              }}
              title="Close details"
            >
              <X />
            </button>
            <strong>
              {selected.name} · {selected.lift_id || picked}
            </strong>
            <p>
              {s.unavailable.includes(picked) && selected.lift_id
                ? "Lift unavailable"
                : selected.type === "elevator"
                  ? selected.wheelchair_lift
                    ? "Wheelchair accessible"
                    : "Wheelchair access unconfirmed"
                  : selected.type === "access"
                    ? "Ask staff here about wheelchair assistance. No booking is made."
                    : selected.eligibility + ". " + selected.description}
            </p>
            {lifts
              .filter((e) => picked === e.src || picked === e.dst)
              .map((e) => (
                <b key={e.start}>
                  {clock(e.start)} · {g.nodes[e.src].floor_id} →{" "}
                  {g.nodes[e.dst].floor_id}
                </b>
              ))}
            <small>
              {s.unavailable.includes(picked) ? "Unavailable · " : ""}Hours{" "}
              {selected.open_at} – {selected.close_at}
            </small>
            {s.waits[picked] !== undefined && (
              <p>
                {s.waits[picked] == null
                  ? "Service unavailable"
                  : "Current wait · " +
                    s.waits[picked] +
                    " min · Service " +
                    selected.processing_min +
                    " min"}
              </p>
            )}
            {visits.map((visit) => (
              <b key={visit.task}>
                Arrive at {clock(visit.arrival)} · Wait {minutes(visit.wait)}{" "}
                min
                {!!visit.stay && " · Stay " + minutes(visit.stay) + " min"}
              </b>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
