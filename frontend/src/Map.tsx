import { Scene } from "./navigation/Scene";
import { ClockBar } from "./LiveClock";
import {
  elapsedText,
  RouteChoices,
  servicePhase,
  visitLabel,
} from "./LiveActions";
import { canRun, stopAt } from "./model";
import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  MessageCircle,
  Footprints,
  Luggage,
  SlidersHorizontal,
  Pause,
  Play,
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
  Headset,
  Ticket,
  Plug,
  MapPin,
  Car,
} from "lucide-react";
import {
  Geometry,
  State,
  Segment,
  Send,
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
  access: Headset,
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
  t: wallTime,
  send,
  focus,
  playing,
  play,
  onMove,
  hold,
  ask,
  chatOpen,
  speed,
  rate,
  editTime,
}: {
  speed: number;
  send: Send;
  rate: (value: number) => void;
  editTime: () => void;
  s: State;
  g: Geometry;
  t: number;
  playing: boolean;
  play: (running: boolean) => void;
  onMove: (id: string) => void;
  hold: (active: boolean) => void;
  ask: () => void;
  chatOpen: boolean;
  focus?: { id: string; sequence: number };
}) {
  const [three, setThree] = useState(false);
  const [manual, level] = useState<string | null>(null);
  const [picked, pick] = useState("");
  const [full, expand] = useState(false);
  const [zoom, scale] = useState(1);
  const [pan, move] = useState([0, 0]);
  const drag = useRef<number[]>();
  const live = s.mode === "live";
  const [choices, showChoices] = useState(false);
  const t = s.stationary ? s.now : wallTime;
  const [target, aim] = useState<string>();
  const pointer = useRef<{ id: number; x: number; y: number }>();
  const plan = s.plan;
  const seg = s.missed ? undefined : activeAt(plan, t);
  const phase = servicePhase(s, g, seg, t);
  const floors = Object.fromEntries(
    [...g.floors].reverse().map((f) => [f.floor_id, f.name]),
  );
  const node =
    s.missed?.node ||
    seg?.src ||
    plan.steps.at(-1)?.dst ||
    (s.preview || s.profile).origin;
  const here = g.nodes[node].floor_id;
  const floor = manual || (s.mode === "plan" ? g.nodes[s.gate].floor_id : here);
  const factor = g.metres_per_unit;
  const xy = (id: string) => [
    g.nodes[id].x_m / factor,
    g.nodes[id].y_m / factor,
  ];
  // The solver's control node is at the sign. Approach its public side,
  // then follow the side aisle after service instead of crossing the desk.
  const aisle = (id: string) => {
    const type = g.facilities[id]?.type;
    const [x, y] = xy(id);
    if (type === "checkin" || type === "bag")
      return { x, y, offset: 44, side: 99, front: 48 };
    if (type === "security") return { x, y, offset: 69, side: 111, front: 61 };
    if (type === "passport") return { x, y, offset: 30, side: 107, front: 38 };
    if (type === "gate") return { x, y, offset: 62, side: 64, front: 32 };
  };
  const atFacility = (id: string) => {
    const [x, y] = xy(id);
    // Keep the stop name visible next to the traveler.
    return ["coffee", "food", "wc", "family", "shop"].includes(
      g.facilities[id]?.type,
    )
      ? [x, y + 35]
      : [x, y];
  };
  const points = (e: Segment) => {
    const edge = g.edges.find((x) => x.edge_id === e.edge_id);
    if (!edge) return [xy(e.src)];
    const pts = edge.polyline_m.map((p) => p.map((x) => x / factor));
    const from = aisle(e.src),
      to = aisle(e.dst);
    if (from) {
      const { x, y, offset, side, front } = from;
      return [
        [x + offset, y + front],
        [x + side, y + front],
        [x + side, xy(e.dst)[1]],
        xy(e.dst),
      ];
    }
    if (to) {
      const { x, y, offset, front } = to;
      const start = xy(e.src);
      if (g.facilities[e.dst]?.type === "gate")
        return [start, [x + offset, y + front]];
      return [
        start,
        [x - offset, start[1]],
        [x - offset, y + front],
        ...(e === seg &&
        plan.events.some(
          (ev) => ev.kind === "queue" && ev.dst === e.dst && ev.start === e.end,
        )
          ? []
          : [[x + offset, y + front]]),
      ];
    }
    if (e.src !== edge.from_node) pts.reverse();
    pts[0] = atFacility(e.src);
    pts[pts.length - 1] = atFacility(e.dst);
    return pts;
  };
  const desk = aisle(node);
  const ratio = seg ? (t - seg.start) / (seg.end - seg.start) : 0;
  const atDesk =
    desk &&
    seg &&
    (seg.kind === "queue" || seg.kind === "service" || seg.kind === "opening");
  const position = target
    ? atFacility(target)
    : seg?.kind === "move" && g.nodes[seg.dst].floor_id === here
      ? at(points(seg), ratio)
      : atDesk
        ? [
            desk.x + desk.offset * (seg.kind === "queue" ? 2 * ratio - 1 : 1),
            desk.y + desk.front,
          ]
        : atFacility(node);
  const destinations = (s.live_nodes || []).filter(
    (id) => g.nodes[id].floor_id === here,
  );
  const draggable = live && destinations.length > 0 && !s.boarded;
  const walking = live && !s.missed && !s.boarded && !s.done.includes("scan");
  const go = (id: string) => {
    level(null);
    pick("");
    reset();
    onMove(id);
  };
  function snap(e: React.PointerEvent<SVGGElement>) {
    const drag = pointer.current;
    const matrix = e.currentTarget.ownerSVGElement?.getScreenCTM();
    if (
      !drag ||
      drag.id !== e.pointerId ||
      !matrix ||
      Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4
    )
      return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    let nearest: string | undefined;
    let limit = 100;
    for (const id of destinations) {
      const [x, y] = xy(id);
      const distance = Math.hypot(x - pt.x, y - pt.y);
      if (distance < limit) {
        nearest = id;
        limit = distance;
      }
    }
    return nearest;
  }
  function drop(e: React.PointerEvent<SVGGElement>, cancel = false) {
    if (pointer.current?.id !== e.pointerId) return;
    const id = cancel ? undefined : snap(e);
    pointer.current = undefined;
    aim(undefined);
    if (id) go(id);
    hold(false);
  }
  const reset = () => {
    move([0, 0]);
    scale(1);
  };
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
      !s.missed &&
      e.edge_id &&
      (!live || e.end > t) &&
      g.nodes[e.src].floor_id === floor &&
      g.nodes[e.dst].floor_id === floor,
  );
  const pieces = route.map((e) => {
    const path = points(e);
    if (!live || e !== seg || t <= e.start) return path;
    const lengths = path
      .slice(1)
      .map(([x, y], i) => Math.hypot(x - path[i][0], y - path[i][1]));
    let left =
      (lengths.reduce((a, b) => a + b, 0) * (t - e.start)) / (e.end - e.start);
    let i = 0;
    while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++];
    return [at(path, (t - e.start) / (e.end - e.start)), ...path.slice(i + 1)];
  });
  const changeZoom = (delta: number) => {
    const n = Math.min(3, Math.max(1, zoom + delta));
    scale(n);
    if (n === 1) move([0, 0]);
  };
  const selected = g.facilities[picked];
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
          {s.missed
            ? "Route ended"
            : s.plan.status === "late"
              ? "At risk"
              : "Your route"}{" "}
          <b />
          Facilities
        </div>
        <div className="map-dimensions" role="group" aria-label="Map view">
          <button aria-pressed={!three} onClick={() => setThree(false)}>
            2D
          </button>
          <button aria-pressed={three} onClick={() => setThree(true)}>
            3D
          </button>
        </div>
        {walking && (
          <button
            className="route-trigger"
            disabled={!!s.proposal || !!s.live_candidate}
            onClick={() => showChoices(true)}
          >
            <SlidersHorizontal /> Route choices
          </button>
        )}
        <button
          className="plain"
          aria-label="Toggle full map"
          onClick={() => expand(!full)}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </div>
      {!overview && (
        <div className={"simulation-bar " + (live ? "live" : "preview")}>
          {live && (
            <ClockBar {...{ s, speed, rate }} t={wallTime} edit={editTime} />
          )}
          <span className="mode-name">{live ? "Live" : "Preview"}</span>
          <span className="motion-hint" aria-live="polite">
            {target
              ? visitLabel(g, target, g.facilities[target]?.name || "Walkway")
              : s.stationary
                ? s.stationary.label +
                  " · " +
                  elapsedText(wallTime - s.stationary.since)
                : s.boarded
                  ? "On board"
                  : s.alert
                    ? "Route blocked"
                    : live
                      ? floor !== here
                        ? "Follow traveler to move"
                        : draggable
                          ? seg && t === seg.start && g.facilities[node]
                            ? `${g.facilities[node].name} · Drag to move`
                            : "Drag the red dot to move"
                          : "Following your route"
                      : phase?.label || seg?.label || "Preview complete"}
          </span>
          {walking && (
            <button
              className={
                "person-control" + (s.stationary ? " moving-again" : "")
              }
              title={
                s.stationary
                  ? "Continue from here"
                  : "Stay here while airport time advances"
              }
              disabled={!canRun(s) || (!s.stationary && !draggable)}
              onClick={() => send(s.stationary ? "resume" : "hold")}
            >
              {s.stationary ? (
                <>
                  <Footprints /> Resume walk
                </>
              ) : (
                <>
                  <PersonStanding /> Stop here
                </>
              )}
            </button>
          )}
          {!s.boarded && (
            <button
              className="bar-control"
              aria-label={
                live
                  ? playing
                    ? "Pause clock"
                    : "Resume clock"
                  : playing
                    ? "Pause movement"
                    : "Resume movement"
              }
              title={
                playing
                  ? "Pause the entire simulation"
                  : "Resume the simulation clock"
              }
              disabled={
                !!s.proposal ||
                !!s.live_candidate ||
                !!s.alert ||
                !canRun(s) ||
                t >= stopAt(s)
              }
              onClick={() => play(!playing)}
            >
              {playing ? <Pause /> : <Play />}
              {live && (
                <span className="clock-label">
                  {playing ? "Pause clock" : "Run clock"}
                </span>
              )}
            </button>
          )}
          <button
            className="map-ask"
            aria-label="Ask on map"
            aria-expanded={chatOpen}
            onClick={() => {
              expand(false);
              ask();
            }}
          >
            <MessageCircle /> Ask
          </button>
        </div>
      )}
      {choices && walking && (
        <RouteChoices {...{ s, g, send }} close={() => showChoices(false)} />
      )}
      <div
        className="canvas"
        onWheel={(e) => {
          if (!three && e.ctrlKey) changeZoom(e.deltaY > 0 ? -0.25 : 0.25);
        }}
      >
        {three ? (
          <Scene
            view={{ g, floor }}
            focusPoint={
              picked && g.nodes[picked]?.floor_id === floor
                ? [g.nodes[picked].x_m, 0, g.nodes[picked].y_m]
                : undefined
            }
            onPick={pick}
            back={() => setThree(false)}
            overlay={{
              lines: pieces.map((path) =>
                path.map(([x, z]) => [x * factor, 0, z * factor]),
              ),
              traveler:
                !overview && floor === here
                  ? [position[0] * factor, 0, position[1] * factor]
                  : undefined,
              pins: Object.entries(g.facilities)
                .filter(([, f]) => f.floor_id === floor)
                .map(([id, f]) => {
                  const transfer =
                    !s.missed &&
                    plan.events.some(
                      (e) =>
                        e.edge_id &&
                        (e.src === id || e.dst === id) &&
                        g.nodes[e.src].floor_id !== g.nodes[e.dst].floor_id,
                    );
                  const stop =
                    plan.steps.some((st) => st.dst === id) ||
                    id === (s.preview || s.profile).origin;
                  return {
                    id,
                    name: f.type === "gate" ? id : f.name,
                    point: [g.nodes[id].x_m, 0, g.nodes[id].y_m],
                    priority: id === picked ? 4 : stop ? 3 : transfer ? 2 : 0,
                  };
                }),
            }}
          />
        ) : (
          <svg
            className="airport"
            viewBox={[
              -42 + pan[0] + 602 * (1 - 1 / zoom),
              -26 + pan[1] + 333 * (1 - 1 / zoom),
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
                      route[i].end <= t && !overview ? "#99aecb" : "#2961ae"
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
                const active =
                  id === picked ||
                  (!s.missed &&
                    (id === s.gate || plan.steps.some((st) => st.dst === id)));
                const off = s.unavailable.includes(id) || s.waits[id] === null;
                const coffee = f.type === "coffee" || f.type === "food";
                const color = off
                  ? "#8a96a7"
                  : active
                    ? "#244d87"
                    : coffee
                      ? "#ad622f"
                      : "#455e79";
                const compact = hideLabels.includes(id);
                const label = gate ? id : f.type === "wc" ? "WC" : f.name;
                const w = sec
                  ? 187
                  : gate
                    ? 94
                    : compact
                      ? 36
                      : Math.max(65, label.length * 8.5 + 40);
                const bg = off
                  ? "#e0e6ee"
                  : active
                    ? "#2961ae"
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
                        fill="#d8a34a"
                        stroke="#fff"
                        strokeWidth="2"
                      />
                    )}
                  </g>
                );
              })}
            {floor === here &&
              !overview &&
              !s.alert &&
              desk &&
              seg?.kind === "queue" && (
                <g
                  pointerEvents="none"
                  transform={`translate(${desk.x} ${desk.y + desk.front})`}
                >
                  <path
                    d={`M${-desk.offset} 0 H${desk.offset}`}
                    stroke="#2961ae"
                    strokeDasharray="6 5"
                    strokeWidth="4"
                  />
                  {[0.25, 0.5, 0.75, 1]
                    .filter((n) => n > ratio + 0.11)
                    .map((n) => (
                      <circle
                        key={n}
                        cx={desk.offset * (n * 2 - 1)}
                        cy={0}
                        r={8}
                        fill="#89a1bf"
                        stroke="white"
                        strokeWidth="2"
                      />
                    ))}
                </g>
              )}
            {floor === here &&
              !overview &&
              !s.alert &&
              desk &&
              phase?.baggage && (
                <g
                  className="bag-belt"
                  transform={`translate(${desk.x} ${desk.y + 47})`}
                  pointerEvents="none"
                >
                  <rect
                    x="-84"
                    y="-15"
                    width="108"
                    height="30"
                    rx="15"
                    fill="#364959"
                    stroke="#fff"
                    strokeWidth="3"
                  />
                  <path
                    d="M-74 0 H15"
                    stroke="#90a5b3"
                    strokeWidth="17"
                    strokeDasharray="4 6"
                    strokeDashoffset={-100 * phase.progress}
                  />
                  <g transform={`translate(${10 - 80 * phase.progress} 0)`}>
                    <rect
                      x="-17"
                      y="-19"
                      width="34"
                      height="38"
                      rx="8"
                      fill="#ffcf6c"
                      stroke="#fff"
                      strokeWidth="2"
                    />
                    <Luggage x={-14} y={-14} size={28} color="#66410a" />
                  </g>
                </g>
              )}
            {floor === here &&
              !overview &&
              !s.alert &&
              plan.steps.length > 0 && (
                <g
                  className={live ? "traveler live-dot" : "traveler"}
                  data-draggable={draggable}
                  aria-label={live ? "Live position" : "Preview position"}
                  transform={
                    "translate(" + position[0] + " " + position[1] + ")"
                  }
                  pointerEvents={draggable ? "all" : "none"}
                  onPointerDown={(e) => {
                    if (!draggable || !e.isPrimary || e.button !== 0) return;
                    e.stopPropagation();
                    e.preventDefault();
                    e.currentTarget.setPointerCapture(e.pointerId);
                    pointer.current = {
                      id: e.pointerId,
                      x: e.clientX,
                      y: e.clientY,
                    };
                    pick("");
                    hold(true);
                  }}
                  onPointerMove={(e) => {
                    if (pointer.current) aim(snap(e));
                  }}
                  onPointerUp={(e) => drop(e)}
                  onPointerCancel={(e) => drop(e, true)}
                  onLostPointerCapture={(e) => drop(e, true)}
                >
                  {live ? (
                    <>
                      <circle r="47" fill="transparent" />
                      <circle r="36" fill="#dc3e38" opacity=".16" />
                      <circle
                        r="17"
                        stroke="white"
                        strokeWidth="5"
                        fill="#d52f2b"
                      />
                      {s.stationary && (
                        <path
                          d="M-5 -7V7 M5 -7V7"
                          stroke="white"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      )}
                    </>
                  ) : (
                    <>
                      <circle r="34" fill="#2961ae" opacity=".15" />
                      <circle
                        r="22"
                        fill="#213e69"
                        stroke="#fff"
                        strokeWidth="4"
                      />
                      <PersonStanding x={-15} y={-15} size={30} color="white" />
                    </>
                  )}
                </g>
              )}
          </svg>
        )}
        {phase && !overview && !picked && !s.stationary && floor === here && (
          <div className="process-badge">
            <phase.Icon />
            <div>
              <strong>{phase.label}</strong>
              <small>{phase.remaining} left</small>
              <progress value={phase.progress} max={1} />
            </div>
          </div>
        )}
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
        {!three && (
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
        )}
        {selected && (
          <div
            className={
              "details" + (xy(picked)[1] > 307 + pan[1] ? " above" : "")
            }
          >
            <button
              className="plain"
              onClick={() => pick("")}
              title="Close details"
            >
              <X />
            </button>
            <strong>
              {selected.name} · {selected.lift_id || picked}
            </strong>
            <p>
              {selected.type === "elevator"
                ? selected.wheelchair_lift
                  ? "Step-free access"
                  : "Access unconfirmed"
                : selected.type === "access"
                  ? "Ask airport staff for assistance here."
                  : selected.eligibility + ". " + selected.description}
            </p>
            <small>
              {s.unavailable.includes(picked) ? "Unavailable · " : ""}Hours{" "}
              {selected.open_at} – {selected.close_at}
            </small>
            {draggable && destinations.includes(picked) && (
              <button className="move-here primary" onClick={() => go(picked)}>
                <LocateFixed /> Move here
              </button>
            )}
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
