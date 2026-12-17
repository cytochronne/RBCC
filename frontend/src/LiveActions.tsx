import React, { useEffect, useRef } from "react";
import {
  Check,
  Coffee,
  Footprints,
  Plane,
  ShieldCheck,
  SkipForward,
  Utensils,
  X,
  Luggage,
  ClipboardList,
  Clock3,
  ShoppingBag,
  Pause,
  TicketCheck,
  Armchair,
} from "lucide-react";
import {
  Geometry,
  State,
  Send,
  Segment,
  clock,
  activeAt,
  canRun,
} from "./model";

export const visitLabel = (g: Geometry, id: string, fallback: string) =>
  ["wc", "family"].includes(g.facilities[id]?.type) ? "Short break" : fallback;
export const elapsedText = (n: number) => {
  const seconds = Math.max(0, Math.floor(n));
  return (
    Math.floor(seconds / 60) +
    "m " +
    String(seconds % 60).padStart(2, "0") +
    "s"
  );
};
export const hasMeals = (s: State) =>
  !s.missed &&
  !s.boarded &&
  s.profile.activities.some(
    (a) => !s.done.includes(a.id) && ["coffee", "food"].includes(a.type || ""),
  );
export const visitNow = (s: State, now: number) =>
  !s.missed &&
  !s.alert &&
  s.plan.steps.find(
    (x) => x.activity_ids.length && x.arrival <= now && x.end > now,
  );

type Controls = { s: State; send: Send };
export function Pace({ s, send }: Controls) {
  if (s.boarded || s.missed || s.done.includes("scan")) return null;
  const speed = s.profile.speed;
  return (
    <label className="walk-pace" title="Walking speed in metres per second">
      <Footprints />
      <select
        aria-label="Walking speed"
        value={speed}
        disabled={!canRun(s)}
        onChange={(e) => send("profile", { speed: Number(e.target.value) })}
      >
        {![0.8, 1.3, 1.8].includes(speed) && (
          <option value={speed}>{speed} m/s</option>
        )}
        <option value={0.8}>Easy · 0.8 m/s</option>
        <option value={1.3}>Brisk · 1.3 m/s</option>
        <option value={1.8}>Fast · 1.8 m/s</option>
      </select>
    </label>
  );
}

export function RouteChoices({
  s,
  g,
  send,
  close,
}: Controls & { g: Geometry; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);
  const active = activeAt(s.plan, s.now);
  const locked =
    s.done.includes("scan") || !!s.missed || !!s.proposal || !!s.live_candidate;
  const securityDone = s.done.includes("security");
  const screening = active?.task === "security" && active.kind === "service";
  const queuing = active?.task === "security" && active.kind === "queue";
  const choose = (action: string, args: object = {}) => {
    close();
    send(action, args);
  };
  const selected = s.plan.security;
  const laneOptions = Object.keys(g.facilities).filter(
    (id) => g.facilities[id].type === "security",
  );
  const add = (type: string, minutes: number) =>
    choose("profile", {
      upsert_activities: [
        {
          id: "visit-" + s.revision + "-" + type,
          type,
          duration_min: minutes,
          after: ["security"],
          required: true,
        },
      ],
    });
  return (
    <dialog
      ref={ref}
      className="route-choices"
      onCancel={close}
      aria-label="Route choices"
    >
      <div className="row">
        <h2>Route choices</h2>
        <button
          className="plain"
          aria-label="Close route choices"
          onClick={close}
        >
          <X />
        </button>
      </div>
      <h3>
        <ShieldCheck /> Security {securityDone && <small>Completed</small>}
      </h3>
      <div className="lane-options">
        <button
          aria-pressed={!s.lane}
          disabled={locked || securityDone || screening || !s.lane}
          onClick={() => choose("lane", { lane: "auto" })}
        >
          Auto{" "}
          <small>
            {selected ? g.facilities[selected].name : "Best available"}
          </small>
        </button>
        {laneOptions.map((l) => {
          const wait = s.waits[l],
            blocked = wait == null || s.unavailable.includes(l);
          const alternative = s.plan.alternatives.find((a) => a.security === l);
          return (
            <button
              key={l}
              aria-pressed={s.lane === l}
              disabled={
                locked ||
                securityDone ||
                screening ||
                blocked ||
                s.lane === l ||
                (queuing && l === selected)
              }
              onClick={() => choose("lane", { lane: l })}
            >
              <span>
                {g.facilities[l].name}
                {selected === l && <Check />}
              </span>
              <small>{blocked ? "Closed" : wait + " min now"}</small>
              {alternative && !securityDone && (
                <small>Through by {clock(alternative.end)}</small>
              )}
            </button>
          );
        })}
      </div>
      {!securityDone && (
        <p>
          {screening
            ? "Screening in progress."
            : queuing
              ? "Changing lanes means leaving this queue and joining the other one at the back."
              : "Auto considers walking time and the expected queue when you arrive."}
        </p>
      )}
      <h3>
        <Plane /> Gate change <small>Simulation</small>
      </h3>
      <div className="gate-options">
        {s.catalog.gates.map((id) => (
          <button
            key={id}
            aria-pressed={id === s.gate}
            disabled={
              locked ||
              id === s.gate ||
              s.unavailable.includes(id) ||
              (active?.task === "scan" && active.kind === "service")
            }
            onClick={() => choose("gate", { gate: id })}
          >
            {id}
            <small>
              {g.edges.some(
                (e) => e.to_node === "P" + id && e.edge_type === "bus",
              )
                ? "Bus"
                : "Bridge"}
            </small>
          </button>
        ))}
      </div>
      <p>
        Simulate an airline announcement. The remaining route updates from your
        position.
      </p>
      <h3>
        <Coffee /> Food &amp; coffee
      </h3>
      <div className="meal-options">
        <button
          disabled={locked || !!s.alert}
          onClick={() => add("coffee", 10)}
        >
          <Coffee /> Coffee · 10 min
        </button>
        <button disabled={locked || !!s.alert} onClick={() => add("food", 20)}>
          <Utensils /> Meal · 20 min
        </button>
        {hasMeals(s) && (
          <button disabled={locked} onClick={() => choose("skip_meals")}>
            <SkipForward /> Skip food &amp; coffee
          </button>
        )}
      </div>
      <p>
        Stops are added after security. Walking, queues and service take extra
        time.
      </p>
    </dialog>
  );
}

export function servicePhase(
  s: State,
  g: Geometry,
  seg: Segment | undefined,
  time: number,
) {
  if (!seg || seg.kind === "move" || s.missed || s.alert) return null;
  const step = s.plan.steps.find((st) => st.task === seg.task);
  const type = g.facilities[seg.dst]?.type;
  let label = visitLabel(g, seg.dst, seg.label),
    start = seg.start,
    end = seg.end;
  const queue = seg.kind === "queue";
  let baggage = seg.task === "bag" && seg.kind === "service";
  if (seg.kind === "service" && step?.includes_bag) {
    const split = end - g.facilities[s.flight.bag_station].processing_min * 60;
    if (time >= split) {
      start = split;
      baggage = true;
    } else {
      end = split;
      label = "Check-in";
    }
  }
  if (baggage) label = "Bag drop";
  if (queue)
    label =
      "In line · " +
      visitLabel(g, seg.dst, g.facilities[seg.dst]?.name || seg.label);
  if (seg.kind === "opening")
    label = seg.task === "scan" ? "Waiting at " + s.gate : "Waiting to open";
  const Icon =
    queue || seg.kind === "opening"
      ? Clock3
      : baggage
        ? Luggage
        : seg.task === "security"
          ? ShieldCheck
          : seg.task === "scan"
            ? TicketCheck
            : type === "coffee"
              ? Coffee
              : type === "food"
                ? Utensils
                : type === "shop"
                  ? ShoppingBag
                  : type === "wc" || type === "family"
                    ? Pause
                    : type === "seat"
                      ? Armchair
                      : ClipboardList;
  return {
    Icon,
    label,
    baggage,
    remaining: elapsedText(Math.ceil(end - time)),
    progress: Math.min(
      1,
      Math.max(0, (time - start) / Math.max(1, end - start)),
    ),
  };
}
