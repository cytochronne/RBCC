import { RoutePlanner } from "./navigation/RoutePlanner";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Plane,
  PlaneTakeoff,
  Map,
  Navigation,
  Route,
  RotateCcw,
  CirclePlay,
  SlidersHorizontal,
  ShieldCheck,
  TicketCheck,
  Check,
  Pause,
  Play,
  SkipForward,
  ArrowUp,
  Clock3,
  ClipboardList,
  CheckCircle2,
  Luggage,
  PersonStanding,
  X,
  AlarmClockPlus,
  Sparkles,
  AlertTriangle,
  Footprints,
  MessageCircleQuestion,
  ListChecks,
  BellRing,
  ChevronRight,
  MessageCircle,
  LifeBuoy,
  Accessibility,
  Info,
  Coffee,
  Toilet,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  PanelRightClose,
  PanelRightOpen,
  MoreHorizontal,
} from "lucide-react";
import {
  request,
  Geometry,
  State,
  Send,
  clock,
  minutes,
  duration,
  activeAt,
  stageName,
  stages,
} from "./model";
import Terminal, { facilityIcons } from "./Map";
import { AssistantReply } from "./AssistantReply";
import { Settings } from "./Settings";
import "./style.css";
import { ProfileDialog, SessionGate, SessionProps } from "./Passenger";
import { CircleUserRound } from "lucide-react";
import { TimeDialog } from "./LiveClock";
import { canRun, stopAt, speeds } from "./model";
import {
  hasMeals,
  visitLabel,
  visitNow,
  elapsedText,
  Pace,
} from "./LiveActions";
import "./live-actions.css";
import "./navigation/navigation.css";

import { T2App } from "./t2/App";
const usable = (s: State) =>
  !s.alert && ["ok", "tight"].includes(s.plan.status);

const icons: Record<string, typeof Plane> = {
  bag: Luggage,
  security: ShieldCheck,
  scan: TicketCheck,
  board: PlaneTakeoff,
  checkin: ClipboardList,
  border: TicketCheck,
};
const logo = (
  <span className="logo" aria-hidden="true">
    <PlaneTakeoff size={23} strokeWidth={2.5} />
  </span>
);

function Header({
  showProfile,
  s,
  send,
  assistantOpen,
  toggleAssistant,
  showHelp,
  showTools,
  toolsOpen,
}: {
  showProfile: () => void;
  s: State;
  send: Send;
  assistantOpen: boolean;
  toggleAssistant: () => void;
  showHelp: () => void;
  showTools: () => void;
  toolsOpen: boolean;
}) {
  return (
    <header className="app-header">
      <div className="wrap header-inner">
        <div className="brand">
          {logo}
          <span>
            GateMate<small>Airport departures</small>
          </span>
        </div>
        <ModeControls s={s} send={send} />
        <div className="controls">
          <span className="sim">
            <i /> Simulated data
          </span>
          <button
            className="utility-button"
            aria-label="Airport help"
            title="Airport help"
            onClick={showHelp}
          >
            <LifeBuoy />
            <span>Airport help</span>
          </button>
          <button
            className={
              "utility-button assistant-toggle " +
              (assistantOpen ? "active" : "")
            }
            aria-label="Assistant"
            title={assistantOpen ? "Collapse assistant" : "Open assistant"}
            aria-expanded={assistantOpen}
            aria-controls="assistant-panel"
            onClick={toggleAssistant}
          >
            {assistantOpen ? <PanelRightClose /> : <PanelRightOpen />}{" "}
            <span>Assistant</span>
          </button>
          <button
            className="utility-button profile-button"
            aria-label="Passenger profile"
            title="Passenger profile"
            onClick={showProfile}
          >
            <CircleUserRound />
          </button>
          <button
            className={"utility-button " + (toolsOpen ? "active" : "")}
            aria-label="Simulation tools"
            aria-expanded={toolsOpen}
            aria-controls="simulation-tools"
            onClick={showTools}
          >
            <MoreHorizontal />
          </button>
        </div>
      </div>
    </header>
  );
}

function TripOverview({
  s,
  g,
  t,
  edit,
  locate,
  expanded,
  toggle,
}: {
  s: State;
  g: Geometry;
  t: number;
  edit: () => void;
  locate: (id: string) => void;
  expanded: boolean;
  toggle: () => void;
}) {
  const [planning, showPlanner] = useState(false);
  const p = s.preview || s.profile,
    f = s.flight;
  const deadline =
      s.missed?.task ||
      (s.urgency && s.timing?.task) ||
      s.plan.first_late ||
      "scan",
    margin = s.plan.margins_s?.[deadline];
  const deadlineName =
    deadline === "bag"
      ? "Bag drop"
      : deadline === "checkin"
        ? "Check-in"
        : "Gate";
  const okay = usable(s);
  const step = s.plan.steps.find(
    (e) =>
      !s.done.includes(e.task) &&
      (s.mode === "plan" || e.end > (s.stationary ? s.now : t)),
  );
  const title = s.missed
    ? "Deadline passed"
    : s.urgency
      ? "Time is tight"
      : s.plan.reason_codes.includes("NO_ROUTE")
        ? "No route available"
        : s.boarded
          ? "You're on board"
          : !okay
            ? "Check your timing"
            : s.plan.status === "tight"
              ? "Tight timing"
              : "On time";
  return (
    <section
      className="section ticket flight-strip"
      aria-label="Flight information"
    >
      <div className="flight-row">
        <div className="flight-id">
          <span className="flight-symbol">
            <PlaneTakeoff />
          </span>
          <div>
            <small>Flight</small>
            <strong>{f.number}</strong>
          </div>
        </div>
        <div className="flight-route">
          <small>
            {s.catalog.terminal} · {f.airline}
          </small>
          <strong>
            {s.catalog.airport}
            <ArrowRight />
            {f.destination}
          </strong>
        </div>
        <div className="flight-metrics">
          <div className="stat">
            <small>Departure</small>
            <b>{f.departure}</b>
          </div>
          <div className="stat">
            <small>Gate</small>
            <b>{s.gate}</b>
          </div>
          <div className="stat buffer">
            <small>
              {deadlineName} {s.missed ? "status" : "buffer"}
            </small>
            <b
              className={
                okay && !s.urgency && s.plan.status === "ok"
                  ? "green"
                  : "orange"
              }
            >
              {s.missed ? (
                "Closed"
              ) : margin == null || s.alert ? (
                "—"
              ) : (
                <>
                  {margin >= 0 ? "+" : ""}
                  {minutes(margin)} <em>min</em>
                </>
              )}
            </b>
          </div>
        </div>
        <div className="flight-buttons">
          <a href="/t2" className="t2-mini">Baiyun T2</a>
          {s.mode === "plan" && (
            <button
              className="home-route"
              aria-label="From home"
              title="From home"
              onClick={() => showPlanner(true)}
            >
              <Route />
              <span>From home</span>
            </button>
          )}
          {planning && <RoutePlanner close={() => showPlanner(false)} />}
          <button
            onClick={edit}
            disabled={s.boarded || !!s.proposal || !!s.missed}
          >
            <SlidersHorizontal /> Edit trip
          </button>
          <button
            className="ticket-toggle"
            aria-label={
              expanded ? "Collapse flight details" : "Expand flight details"
            }
            aria-expanded={expanded}
            aria-controls="flight-details"
            onClick={toggle}
          >
            {expanded ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
      </div>
      {expanded && (
        <div className="flight-details" id="flight-details">
          <div>
            <small>Travel date</small>
            <strong>{s.date}</strong>
          </div>
          <div>
            <small>Route type</small>
            <strong>{f.requires_border ? "International" : "Domestic"}</strong>
          </div>
          <div>
            <small>{deadlineName} closes</small>
            <strong>{f[deadline as "bag" | "checkin" | "scan"]}</strong>
          </div>
          <div>
            <small>Estimated gate scan</small>
            <strong>{s.missed ? "—" : s.plan.times.scan || "—"}</strong>
          </div>
          <div>
            <small>Airport entry</small>
            <strong>
              {s.after_counter
                ? "Check-in desk"
                : g.facilities[p.origin]?.name || p.origin}
            </strong>
          </div>
          <div>
            <small>Arrival at airport</small>
            <strong>{p.start}</strong>
          </div>
        </div>
      )}
      <div className="flight-status">
        <span
          className={
            !okay || !!s.urgency || s.plan.status === "tight"
              ? "status-label attention"
              : "status-label"
          }
        >
          {okay ? <CheckCircle2 /> : <AlertTriangle />}
          {title}
        </span>
        {(okay || (s.mode === "live" && canRun(s))) &&
          !s.missed &&
          !s.boarded &&
          step && (
            <button
              className="next-step-link"
              onClick={() => locate(step.dst)}
              aria-label="View route on map"
            >
              <small>
                {s.mode === "plan"
                  ? "First step"
                  : step.arrival <= s.now
                    ? "In progress"
                    : "Next step"}
              </small>
              <strong>{visitLabel(g, step.dst, step.label)}</strong>
              <span>
                {g.nodes[step.dst]?.floor_id} ·{" "}
                {step.arrival <= s.now
                  ? "until " + clock(step.end)
                  : clock(step.arrival)}
              </span>
              <ChevronRight />
            </button>
          )}
        {!okay && !(s.mode === "live" && s.plan.status === "late") && (
          <span className="route-warning-text">
            {s.alert || "Review your journey settings."}
          </span>
        )}
        <span className="flight-time">
          <Clock3 />{" "}
          {s.mode === "plan"
            ? "Airport start " + p.start
            : "Simulated time " + clock(t)}{" "}
        </span>
      </div>
    </section>
  );
}

function ModeControls({ s, send }: { s: State; send: Send }) {
  return (
    <div className="mode-switch" role="group" aria-label="Journey mode">
      {(
        [
          ["plan", Route],
          ["preview", Map],
          ["live", Navigation],
        ] as const
      ).map(([id, Icon]) => (
        <button
          key={id}
          className={s.mode === id ? "selected" : ""}
          aria-pressed={s.mode === id}
          disabled={
            (s.mode === "live" && id !== "live") ||
            !!s.proposal ||
            (id === "live" && !!s.preview)
          }
          onClick={() => s.mode !== id && send(id)}
        >
          <Icon /> {stages[id]}
        </button>
      ))}
    </div>
  );
}

function Timeline({
  s,
  g,
  t,
  send,
  playing,
  play,
  speed,
  rate,
  show,
  locate,
}: {
  s: State;
  g: Geometry;
  t: number;
  send: Send;
  playing: boolean;
  play: (v: boolean) => void;
  speed: number;
  rate: (v: number) => void;
  show: () => void;
  locate: (id: string) => void;
}) {
  const p = s.preview || s.profile,
    plan = s.plan;
  const steps = plan.steps,
    first = steps[0]?.start ?? t,
    end = stopAt(s);
  const routeTime = s.stationary ? s.now : t;
  const at = s.missed ? undefined : activeAt(plan, routeTime),
    planMode = s.mode === "plan";
  const [drag, seek] = useState<number>();
  const current =
    s.missed || s.stationary ? undefined : steps.find((x) => x.end > t);
  const visiting = visitNow(s, routeTime);
  const pastStops = (s.breaks || []).map((b, i) => ({
    task: "break-" + i,
    label: b.label === "Stopped" ? "Short stop" : b.label,
    dst: b.node,
    end: b.until,
    since: b.since,
    present: false,
  }));
  if (s.stationary)
    pastStops.push({
      task: "standing",
      label: s.stationary.label,
      dst: s.stationary.node,
      end: s.now,
      since: s.stationary.since,
      present: true,
    });
  const list = [
    ...(s.after_counter
      ? []
      : [
          {
            task: "origin",
            label: g.facilities[p.origin].name,
            end: first,
            dst: p.origin,
          },
        ]),
    ...steps,
    ...pastStops,
  ].sort((a, b) => a.end - b.end);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = track.current;
    const item = row?.querySelector<HTMLElement>(".current");
    if (row && item) {
      const x =
        item.getBoundingClientRect().left - row.getBoundingClientRect().left;
      if (x < 0 || x + item.clientWidth > row.clientWidth)
        row.scrollLeft += x + (item.clientWidth - row.clientWidth) / 2;
    }
  }, [current?.task, s.stationary?.since]);
  const disabled = !canRun(s);
  return (
    <section className="section timeline">
      <div className="row">
        <h2>
          <Route />
          {usable(s) ? "Trip timeline" : "Timing check"}
        </h2>
        {!!steps.length && (
          <span className="distance">
            <Clock3 />
            {duration(first, steps.at(-1)!.end)} min <Footprints />
            {Math.round(plan.walk_m)} m
          </span>
        )}
        <button className="plain blue" onClick={show}>
          <ListChecks />
          Details
        </button>
      </div>
      {steps.length && !s.alert ? (
        <div className="track" ref={track}>
          {list.map((e, i) => {
            const stop = "since" in e ? e : null;
            const label = stop ? e.label : visitLabel(g, e.dst, e.label);
            const Icon =
              (label === "Short break" || (stop && label === "Stopped")
                ? Pause
                : undefined) ||
              icons[e.task] ||
              facilityIcons[g.facilities[e.dst]?.type] ||
              PersonStanding;
            const done =
              !planMode &&
              !stop?.present &&
              e.end <= (s.missed?.at ?? routeTime);
            return (
              <div
                key={e.task}
                className={
                  (stop ? "detour " : "") +
                  (done
                    ? "past "
                    : stop?.present || (current?.task === e.task && !planMode)
                      ? "current "
                      : "") +
                  (plan.first_late === e.task ||
                  (plan.first_late === "bag" &&
                    "includes_bag" in e &&
                    e.includes_bag)
                    ? "miss"
                    : "")
                }
              >
                <b>
                  {stop
                    ? elapsedText((stop.present ? t : e.end) - stop.since)
                    : s.missed && !done
                      ? "—"
                      : clock(e.end)}
                </b>
                <button
                  className="track-stop"
                  aria-label={"Locate " + label}
                  disabled={!g.facilities[e.dst]}
                  onClick={() => locate(e.dst)}
                >
                  <i>{done && !stop ? <Check /> : <Icon />}</i>
                </button>
                <span>{e.task === "scan" ? s.gate + " scan" : label}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="warning">
          {s.alert || "No available route. Check your trip settings."}
        </p>
      )}
      <div className="playback">
        {planMode ? (
          <>
            <span>
              {p.speed} m/s · {s.catalog.scenarios[p.scenario]}
            </span>
            <button
              className="primary"
              disabled={disabled}
              onClick={() => send("preview").then(() => play(true))}
            >
              <Play />
              Start preview
            </button>
          </>
        ) : (
          <>
            <button
              className="primary"
              disabled={disabled}
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => {
                if (t >= end) send("preview").then(() => play(true));
                else play(!playing);
              }}
            >
              {t >= end ? <RotateCcw /> : playing ? <Pause /> : <Play />}
            </button>
            <b>{clock(drag ?? t, true)}</b>
            <span>
              {s.alert
                ? "Route blocked"
                : s.proposal
                  ? "Review changes"
                  : s.stationary
                    ? s.stationary.label +
                      " · " +
                      elapsedText(t - s.stationary.since)
                    : s.missed
                      ? "Contact airline"
                      : !canRun(s) && !s.boarded
                        ? "Timing only"
                        : t >= end
                          ? s.boarded
                            ? "On board"
                            : "Preview complete"
                          : at
                            ? stageName[at.kind] +
                              " · " +
                              visitLabel(g, at.dst, at.label) +
                              (at.kind === "queue"
                                ? " · " + minutes(at.end - t) + " min left"
                                : "")
                            : ""}
            </span>
            {s.mode === "preview" ? (
              <input
                aria-label="Preview time"
                type="range"
                value={drag ?? t}
                min={first}
                max={end}
                disabled={disabled}
                onChange={(e) => {
                  play(false);
                  seek(+e.target.value);
                }}
                onPointerUp={(e) => {
                  send("advance", { at: +e.currentTarget.value });
                  seek(undefined);
                }}
                onKeyUp={(e) => {
                  send("advance", { at: +e.currentTarget.value });
                  seek(undefined);
                }}
              />
            ) : (
              <progress
                value={Math.max(0, t - first)}
                max={Math.max(1, (steps.at(-1)?.end ?? first) - first)}
              />
            )}
            {s.mode === "live" ? (
              <Pace s={s} send={send} />
            ) : (
              <select
                value={speed}
                aria-label="Speed"
                onChange={(e) => rate(+e.target.value)}
              >
                {speeds.map((v) => (
                  <option key={v} value={v}>
                    {v}×
                  </option>
                ))}
              </select>
            )}
            {s.stationary ? (
              <button
                className="primary"
                disabled={disabled}
                onClick={() => send("resume")}
              >
                <Footprints /> Resume walk
              </button>
            ) : visiting && s.mode === "live" ? (
              <button disabled={disabled} onClick={() => send("leave_stop")}>
                <SkipForward /> Leave now
              </button>
            ) : (
              <button
                disabled={disabled || !!s.missed || t >= end}
                onClick={() => send("next")}
              >
                <SkipForward />
                Next stop
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function Details({
  s,
  g,
  close,
}: {
  s: State;
  g: Geometry;
  close: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => modal.current?.showModal(), []);
  return (
    <dialog ref={modal} onCancel={close} className="breakdown">
      <div className="row">
        <h2>
          <ListChecks />
          Trip details
        </h2>
        <button className="plain" onClick={close}>
          <X />
        </button>
      </div>
      <p>
        All times are local. Wait estimates reflect when you expect to join each
        line.
      </p>
      {s.plan.steps.map((e) => (
        <article key={e.task}>
          <strong>
            {e.label} · {g.nodes[e.dst].floor_id} {e.dst}
          </strong>
          <b>{clock(e.end, true)}</b>
          <p>
            {clock(e.arrival, true)} arrival · Travel {minutes(e.move)} min ·
            Queue {minutes(e.wait)} min · Service {minutes(e.service)} min
            {!!e.stay && " · Stay " + minutes(e.stay) + " min"}
          </p>
          {e.end - e.start - e.move - e.stay > e.service + e.wait && (
            <small>
              Wait for opening ·{" "}
              {minutes(e.end - e.start - e.move - e.stay - e.service - e.wait)}{" "}
              min
            </small>
          )}
          {s.plan.margins_s[e.task] != null && (
            <small>
              {e.includes_bag ? "Check-in closes" : "Closes"}{" "}
              {s.flight[e.task as "bag" | "checkin" | "scan"]} · Buffer{" "}
              {minutes(s.plan.margins_s[e.task])} min
            </small>
          )}
          {e.includes_bag && s.plan.margins_s.bag != null && (
            <small>
              Bag drop closes {s.flight.bag} · Buffer{" "}
              {minutes(s.plan.margins_s.bag)} min
            </small>
          )}
        </article>
      ))}
      <small>Plan ID {s.plan.plan_version}</small>
    </dialog>
  );
}

function Guidance({
  s,
  send,
  g,
  visible,
  collapse,
}: {
  s: State;
  g: Geometry;
  send: Send;
  visible: boolean;
  collapse: () => void;
}) {
  const p = s.preview || s.profile,
    plan = s.plan;
  const alts = plan.alternatives;
  const [faster, other] = [...alts].sort((a, b) => a.end - b.end);
  const late = plan.first_late;
  const title =
    late === "bag" ? "Bag drop" : late === "checkin" ? "Check-in" : "Gate";
  const [text, input] = useState("");
  const [pending, setPending] = useState("");
  const tools: Record<string, string> = {
    profile: "Trip updates",
    compare: "Security",
    delay: "Delay",
    whatif: "Preview",
    summary: "Trip info",
    ask: "Airport info",
    clarify: "Preferences",
    leave: "Leave by",
    next_action: "Next step",
  };
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (box.current)
      box.current.scrollTop =
        s.boarded ||
        (s.urgency && s.messages.at(-1)?.text === s.urgency && !pending)
          ? 0
          : s.messages.length || pending
            ? box.current.scrollHeight
            : 0;
  }, [
    s.messages.at(-1)?.text,
    s.mode,
    s.proposal,
    s.boarded,
    pending,
    visible,
  ]);
  const ask = async (text: string) => {
    if (pending) return;
    setPending(text);
    try {
      await send("chat", { text });
    } finally {
      setPending("");
    }
  };
  return (
    <aside className="section guidance" id="assistant-panel" hidden={!visible}>
      <div className="agentHead">
        <i>
          <Sparkles />
        </i>
        <h2>GateMate Assistant</h2>
        <small className={s.provider ? "blue" : ""}>
          {pending
            ? "Working…"
            : s.provider
              ? s.provider +
                " · " +
                (s.mode === "live"
                  ? "Live"
                  : s.agent === "model"
                    ? tools[s.tool ?? ""] || "Chat"
                    : "Ready")
              : "Offline"}
        </small>
        <button
          className="plain collapse-agent"
          aria-label="Collapse assistant"
          onClick={collapse}
        >
          <PanelRightClose />
        </button>
      </div>
      <div className="feed" ref={box} aria-live="polite">
        {s.boarded ? (
          <div className="notice">
            <h3>
              <CheckCircle2 />
              You're on board
            </h3>
            Have a great flight!
          </div>
        ) : s.urgency && !s.alert ? (
          <div className="notice danger">
            <h3>
              <AlertTriangle />
              {s.missed
                ? s.missed.label + " closed"
                : (s.timing?.label || "Timing") + " at risk"}
            </h3>
            {s.missed
              ? "Have your booking reference ready when you speak to the airline."
              : s.timing && (
                  <>
                    Estimated finish <b>{plan.times[s.timing.task]}</b> · Cutoff{" "}
                    <b>{clock(s.timing.cutoff)}</b>
                  </>
                )}
          </div>
        ) : !usable(s) ? (
          <div className="notice danger">
            <h3>
              <AlertTriangle />
              {late
                ? s.missed
                  ? s.missed.label + " closed"
                  : title + " at risk"
                : plan.status === "needs_info"
                  ? "More information needed"
                  : "Route unavailable"}
            </h3>
            {s.alert ||
              (s.missed && s.urgency) ||
              (late ? (
                <>
                  {late === "scan" ? "Your gate scan" : title} would finish at{" "}
                  {plan.times[late]}, {minutes(-plan.margins_s[late])} min late.
                </>
              ) : plan.reason_codes.includes("SEARCH_LIMIT") ? (
                "Search limit reached. Try specifying a location or the order of your stops."
              ) : plan.reason_codes.includes("BUFFER_REQUIRED") ? (
                "Arrive earlier or reduce the required gate buffer."
              ) : plan.reason_codes.includes("NO_ROUTE") ? (
                "No route available. Check lift closures and stops or ask staff for help."
              ) : (
                "Check the timing, access rules and facility closures."
              ))}
          </div>
        ) : (
          <>
            <div
              className={
                "summary " + (plan.status === "tight" ? "dangerText" : "")
              }
            >
              <h3>
                {plan.status === "ok" ? <CheckCircle2 /> : <AlertTriangle />}
                {plan.status === "ok" ? "You're on time" : "Tight timing"}
              </h3>
              {s.done.includes("security") ? (
                "Security complete. "
              ) : (
                <>
                  Use <strong>{g.facilities[plan.security].name}</strong>.{" "}
                </>
              )}
              Expect your pass to be scanned at{" "}
              <strong>{plan.times.scan}</strong> and to board at{" "}
              {plan.times.board}.
              {plan.status === "tight" && (
                <> Your target buffer is {p.buffer} min.</>
              )}
            </div>
            {!s.done.includes("security") && alts.length > 0 && (
              <div className="comparison">
                <h3>Security checkpoints</h3>
                {alts.map((a) => (
                  <div
                    key={a.security}
                    className={
                      "choice " + (a.security === plan.security ? "best" : "")
                    }
                  >
                    <span>
                      <ShieldCheck />
                      {g.facilities[a.security].name}
                    </span>
                    <span>{minutes(a.wait)} min wait</span>
                    <b>Clear by {clock(a.end)}</b>
                  </div>
                ))}
                {other && other.end !== faster.end && (
                  <small>
                    {g.facilities[faster.security].name} gets you through{" "}
                    {minutes(other.end - faster.end)} min earlier than{" "}
                    {g.facilities[other.security].name}.
                  </small>
                )}
              </div>
            )}
            {plan.steps
              .filter(
                (st) => st.activity_ids.length && !s.done.includes(st.task),
              )
              .map((st) => {
                const Icon =
                  facilityIcons[g.facilities[st.dst].type] || PersonStanding;
                return (
                  <div className="tip" key={st.task}>
                    <Icon />
                    <div>
                      <b>
                        {clock(st.arrival)} – {clock(st.end)} · {st.label}{" "}
                        {st.dst}
                      </b>
                      <p>
                        {minutes(st.stay)} min stay
                        {st.activity_ids.length > 1
                          ? " (" +
                            st.activity_ids.length +
                            " activities together)"
                          : ""}
                        .
                        {st.leave_by &&
                          " Leave by " + st.leave_by + " to keep your buffer."}
                      </p>
                    </div>
                  </div>
                );
              })}
            {plan.excluded_activities.map((a) => {
              const reasons: Record<string, string> = {
                BUFFER: "To keep your buffer",
                DEADLINE: "Deadline at risk",
                NO_FEASIBLE_ROUTE: "No available route or time slot",
                LOWER_UTILITY: "Other stops take priority",
                SEARCH_LIMIT: "Search limit reached",
                PAST_STAGE: "That stage has passed",
              };
              const activity = p.activities.find((x) => x.id === a.id);
              const name = activity?.facility_id
                ? g.facilities[activity.facility_id].name
                : activity?.type;
              return (
                <p className="warning" key={a.id}>
                  Skipped {name} ({a.id}) · {reasons[a.reason]}
                </p>
              );
            })}
            {plan.search?.limited && (
              <p className="warning">
                Search limit reached. Showing the best route found.
              </p>
            )}
          </>
        )}
        {s.messages
          .filter((m) => m.role !== "assistant" || m.text !== s.urgency)
          .map((m, i) =>
            m.role === "assistant" ? (
              <AssistantReply key={i + m.text} text={m.text} />
            ) : (
              <div className="bubble user" key={i}>
                {m.text}
              </div>
            ),
          )}
        {pending && (
          <>
            <div className="bubble user">{pending}</div>
            <div className="bubble">
              {s.provider || "GateMate"} is working on your request…
            </div>
          </>
        )}
      </div>
      <div className="suggestions chat-prompts">
        <button
          disabled={!!pending}
          onClick={() =>
            ask(
              p.bag
                ? "Where do I check my bag on this trip?"
                : "What should I bring to security?",
            )
          }
        >
          <MessageCircleQuestion /> {p.bag ? "Bag drop" : "Security"}
        </button>
        <button
          disabled={!!pending}
          onClick={() => ask("Where is the nearest restroom along my route?")}
        >
          <Toilet /> Restrooms
        </button>
        <button
          disabled={!!pending}
          onClick={() => ask("How much time do I have before boarding?")}
        >
          <Clock3 /> Timing
        </button>
      </div>
      <form
        className="chat"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim() && !pending) {
            ask(text);
            input("");
          }
        }}
      >
        <input
          aria-label="Ask GateMate"
          value={text}
          maxLength={500}
          placeholder="Ask about your trip or add a stop…"
          onChange={(e) => input(e.target.value)}
        />
        <button
          className="primary"
          disabled={!text.trim() || !!pending}
          aria-label="Send"
        >
          <ArrowUp />
        </button>
      </form>
    </aside>
  );
}

function JourneyActions({ s, send, g }: { s: State; send: Send; g: Geometry }) {
  const offer = s.proposal || s.live_candidate;
  const live = s.mode === "live";
  return (
    <section className="section journey-actions">
      <h2>
        <BellRing />{" "}
        {offer
          ? "Review changes"
          : s.preview
            ? "Review trial route"
            : s.boarded
              ? "Journey complete"
              : "Simulation controls"}
      </h2>
      <p className="muted">
        {offer
          ? "Review the new timing before applying it."
          : s.preview
            ? "Keep this route or return to your original plan."
            : s.boarded
              ? "Your simulation has finished."
              : "Try changes to your simulated journey."}
      </p>
      <div className="suggestions">
        {offer ? (
          <div className="proposal">
            <strong>
              <BellRing />
              {s.gate} · Scan at {offer.times.scan} · {offer.activities.length}{" "}
              stops
            </strong>
            <div className="actions">
              <button onClick={() => send("decline")}>Keep current plan</button>
              <button className="primary" onClick={() => send("accept")}>
                Accept changes
              </button>
            </div>
          </div>
        ) : s.boarded ? (
          <button onClick={() => send("reset")}>
            <RotateCcw />
            Start again
          </button>
        ) : s.preview ? (
          <>
            <button onClick={() => send("plan")}>
              <RotateCcw />
              Back to plan
            </button>
            {usable(s) && (
              <button onClick={() => send("accept")}>Use this plan</button>
            )}
          </>
        ) : (
          <>
            {!live && (
              <button onClick={() => send("delay", { minutes: 20 })}>
                <AlarmClockPlus />
                20 min late
              </button>
            )}
            {usable(s) && !s.done.includes("scan") && (
              <select
                aria-label="Change gate"
                value=""
                onChange={(e) => send("gate", { gate: e.target.value })}
              >
                <option value="" disabled>
                  Change gate
                </option>
                {s.catalog.gates
                  .filter((id) => id !== s.gate && !s.closed.includes(id))
                  .map((id) => (
                    <option key={id} value={id}>
                      {id}
                    </option>
                  ))}
              </select>
            )}
            {live ? (
              <select
                aria-label="Facilities"
                value=""
                onChange={(e) => send("closure", { station: e.target.value })}
              >
                <option value="" disabled>
                  Facilities
                </option>
                {Object.keys(g.facilities)
                  .filter(
                    (id) =>
                      !g.facilities[id].lift_id ||
                      g.facilities[id].lift_id === id,
                  )
                  .map((id) => (
                    <option key={id} value={id}>
                      {s.closed.includes(id) ? "Reopen" : "Close"}{" "}
                      {g.facilities[id].name} {id}
                    </option>
                  ))}
              </select>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

function Help({
  s,
  g,
  locate,
  ask,
}: {
  s: State;
  g: Geometry;
  locate: (id: string) => void;
  ask: () => void;
}) {
  const groups = [
    {
      title: "Accessibility & assistance",
      Icon: Accessibility,
      types: ["access", "elevator", "family"],
    },
    { title: "Restrooms", Icon: Toilet, types: ["wc"] },
    {
      title: "Food & charging",
      Icon: Coffee,
      types: ["food", "coffee", "charge"],
    },
  ];
  const [group, select] = useState(groups[0].title);
  const active = groups.find((x) => x.title === group)!;
  const facilities = Object.entries(g.facilities)
    .filter(
      ([id, f]) =>
        active.types.includes(f.type) && (!f.lift_id || f.lift_id === id),
    )
    .sort(
      ([, a], [, b]) =>
        Number(b.type === "access") - Number(a.type === "access"),
    );
  return (
    <section className="help-panel section">
      <div className="help-intro">
        <LifeBuoy />
        <div>
          <h2>Find help at the airport</h2>
          <p>
            Explore services on the simulated terminal map. Contact airport
            staff for actual assistance.
          </p>
        </div>
      </div>
      <div className="help-tabs" role="group" aria-label="Service category">
        {groups.map(({ title, Icon }) => (
          <button
            key={title}
            className={group === title ? "selected" : ""}
            aria-pressed={group === title}
            onClick={() => select(title)}
          >
            <Icon /> {title}
          </button>
        ))}
      </div>
      <div className="facility-list">
        {facilities.map(([id, f]) => {
          const Icon = facilityIcons[f.type] || Info;
          if (f.lift_id) {
            const landings = Object.entries(g.facilities).filter(
              ([, other]) => other.lift_id === id,
            );
            return (
              <div
                key={id}
                className="facility-card lift-card"
                role="group"
                aria-label={f.name + " " + id}
              >
                <span className="facility-icon">
                  <Icon />
                </span>
                <div>
                  <strong>
                    {f.name} · {id}
                  </strong>
                  <small>
                    {landings.some(([key]) => s.unavailable.includes(key))
                      ? "Unavailable"
                      : f.wheelchair_lift
                        ? "Step-free access"
                        : "Access unconfirmed"}
                  </small>
                  <div className="lift-entrances">
                    {landings.map(([key, landing]) => (
                      <button
                        key={key}
                        onClick={() => locate(key)}
                        aria-label={"Show " + id + " on " + landing.floor_id}
                      >
                        {landing.floor_id}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          }
          return (
            <button
              className="facility-card"
              key={id}
              onClick={() => locate(id)}
            >
              <span className="facility-icon">
                <Icon />
              </span>
              <span>
                <strong>
                  {f.type === "access" ? "Assistance desk" : f.name} · {id}
                </strong>
                <small>
                  {f.floor_id} ·{" "}
                  {s.unavailable.includes(id)
                    ? "Unavailable"
                    : f.open_at + " – " + f.close_at}
                </small>
              </span>
              <ChevronRight className="trailing" />
            </button>
          );
        })}
        {!facilities.length && <p>No matching facilities in this terminal.</p>}
      </div>
      <button className="primary" onClick={ask}>
        <MessageCircle /> Ask GateMate about airport services
      </button>
    </section>
  );
}

function HelpDialog({
  s,
  g,
  locate,
  ask,
  close,
}: {
  s: State;
  g: Geometry;
  locate: (id: string) => void;
  ask: () => void;
  close: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => modal.current?.showModal(), []);
  return (
    <dialog
      ref={modal}
      className="services-dialog"
      aria-label="Airport services"
      onCancel={close}
    >
      <button
        className="plain service-close"
        aria-label="Close airport help"
        onClick={close}
      >
        <X />
      </button>
      <Help {...{ s, g, locate, ask }} />
    </dialog>
  );
}

function App(session: SessionProps) {
  const [assistantOpen, setAssistantOpen] = useState(
    () => window.matchMedia("(min-width: 900px)").matches,
  );
  const [ticketExpanded, setTicketExpanded] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [holding, hold] = useState(false);
  const [pendingActions, setPendingActions] = useState(0);
  const [loadingScene, setLoadingScene] = useState(false);
  const [focus, setFocus] = useState<{ id: string; sequence: number }>();
  const [s, update] = useState<State>(),
    [g, geometry] = useState<Geometry>();
  const [error, warn] = useState(""),
    [dialog, open] = useState("");
  const [playing, play] = useState(false),
    [speed, rate] = useState(180);
  const [time, tick] = useState(0);
  const state = useRef<State>();
  const queue = useRef(Promise.resolve());
  // Keep the clock tied to monotonic time, including time spent awaiting a tick.
  const anchor = useRef<{ at: number; wall: number; rate: number }>();
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 899px)");
    const adapt = () => setAssistantOpen(!narrow.matches);
    narrow.addEventListener("change", adapt);
    return () => narrow.removeEventListener("change", adapt);
  }, []);
  const save = (next: State) => {
    state.current = next;
    update(next);
    tick(next.now);
  };
  useEffect(() => {
    Promise.all([
      request("map"),
      request("journeys/" + session.passenger.journey_id),
    ])
      .then(([data, journey]) => {
        geometry(data);
        if (journey.mode === "live") rate(journey.stationary ? 1 : 30);
        save(journey);
      })
      .catch((e) => warn(String(e)));
  }, []);
  const send: Send = (action, args = {}) => {
    if (action !== "advance" && action !== "reset") syncClock();
    const automatic =
      state.current?.mode === "live" &&
      [
        "move",
        "chat",
        "profile",
        "next",
        "hold",
        "resume",
        "skip_meals",
        "leave_stop",
        "lane",
        "gate",
      ].includes(action);
    if (automatic) setPendingActions((n) => n + 1);
    if (action !== "advance") anchor.current = undefined;
    if (action !== "advance" && !automatic) play(false);
    warn("");
    queue.current = queue.current.then(async () => {
      const prev = state.current!;
      // A tick already in flight may have committed the displayed second.
      if (
        action === "advance" &&
        prev.mode === "live" &&
        "at" in args &&
        Number(args.at) <= prev.now
      )
        return;
      const path = "journeys/" + prev.id;
      try {
        const next: State = await request(path + "/commands", {
          action,
          args,
          revision: prev.revision,
        });
        if (["live", "jump", "restart_live", "resume"].includes(action)) {
          setToolsOpen(false);
          open("");
          setFocus(undefined);
          play(true);
        } else if (action === "reset") {
          rate(180);
        }
        if (
          next.live_candidate ||
          next.proposal ||
          next.alert ||
          next.boarded ||
          next.now >= stopAt(next) ||
          !canRun(next)
        )
          play(false);
        save(next);
      } catch (e) {
        if (!automatic) play(false);
        warn((e as Error).message);
        await request(path)
          .then(save)
          .catch(() => {});
      } finally {
        if (automatic) setPendingActions((n) => n - 1);
      }
    });
    return queue.current;
  };
  // At 600× the gap between ticks can be four simulated minutes. Persist
  // the displayed time before pausing, changing speed or moving the traveler.
  function syncClock() {
    if (!anchor.current || s?.mode !== "live") return;
    anchor.current = undefined;
    const at = Math.floor(time);
    if (at <= s.now) return;
    setPendingActions((n) => n + 1);
    void send("advance", { at }).finally(() => setPendingActions((n) => n - 1));
  }
  useEffect(() => {
    if (
      !s ||
      !playing ||
      holding ||
      pendingActions ||
      s.mode === "plan" ||
      !canRun(s)
    ) {
      anchor.current = undefined;
      return;
    }
    if (!anchor.current || anchor.current.rate !== speed) {
      anchor.current = { at: s.now, wall: performance.now(), rate: speed };
    }
    const origin = anchor.current;
    const end = Math.min(
      stopAt(s),
      s.timing?.level === "late"
        ? Math.max(s.now + 1, s.timing.cutoff)
        : Infinity,
    );
    const target = Math.min(s.now + Math.max(1, Math.round(speed * 0.4)), end);
    const handle = window.setInterval(() => {
      if (anchor.current !== origin) return;
      const now = Math.min(
        end,
        origin.at + ((performance.now() - origin.wall) * speed) / 1000,
      );
      tick(Math.min(now, target));
      if (now >= target) {
        clearInterval(handle);
        send("advance", { at: Math.floor(now) });
      }
    }, 33);
    return () => clearInterval(handle);
  }, [s, speed, playing, holding, pendingActions]);
  useEffect(() => {
    if (error) {
      const h = setTimeout(() => warn(""), 5500);
      return () => clearTimeout(h);
    }
  }, [error]);
  if (!s || !g)
    return (
      <div className="loading">
        {logo}
        {error || "Loading the terminal…"}
      </div>
    );
  const changePlay = (running: boolean) => {
    if (!running) syncClock();
    play(running);
  };
  const changeRate = (multiplier: number) => {
    if (multiplier === speed) return;
    syncClock();
    rate(multiplier);
  };
  const popup = (name: string) => {
    changePlay(false);
    open(name);
  };
  const close = () => open("");
  const t = playing || s.mode === "live" ? time : s.now;
  const locate = (id: string) => {
    if (g.facilities[id])
      setFocus((old) => ({ id, sequence: (old?.sequence || 0) + 1 }));
    close();
    if (window.matchMedia("(max-width: 899px)").matches)
      requestAnimationFrame(() =>
        document.querySelector(".map")?.scrollIntoView({ block: "nearest" }),
      );
  };
  const lastReminded = s.reminded.at(-1);
  const leaveReminder =
    s.mode === "live" &&
    s.reminder &&
    lastReminded &&
    !s.done.includes(lastReminded)
      ? [...s.messages]
          .reverse()
          .find(
            (m) =>
              m.role === "assistant" && m.text.includes(" now and head to "),
          )?.text
      : undefined;
  const pendingChange = s.proposal || s.live_candidate;
  return (
    <>
      <Header
        showProfile={() => {
          setToolsOpen(false);
          popup("profile");
          request("account")
            .then(session.setPassenger)
            .catch((e) => warn(e.message));
        }}
        s={s}
        send={async (action, args) => {
          if (action === "live") popup("clock");
          else await send(action, args);
        }}
        assistantOpen={assistantOpen}
        toggleAssistant={() => setAssistantOpen((v) => !v)}
        showHelp={() => popup("help")}
        showTools={() => setToolsOpen((v) => !v)}
        toolsOpen={toolsOpen}
      />
      <main className="wrap workbench">
        <TripOverview
          {...{ s, g, t, locate }}
          edit={() => popup("edit")}
          expanded={ticketExpanded}
          toggle={() => setTicketExpanded((v) => !v)}
        />
        {(s.alert || s.urgency || leaveReminder || pendingChange) && (
          <div className="journey-alert" role="status">
            <BellRing />
            <div>
              <strong>
                {s.alert
                  ? "Journey alert"
                  : s.missed
                    ? "Contact the airline"
                    : s.urgency
                      ? "Time is tight"
                      : leaveReminder
                        ? "Time to leave"
                        : "Plan update available"}
              </strong>
              <p>
                {s.alert ||
                  s.urgency ||
                  leaveReminder ||
                  "Review the new route and timing below."}
              </p>
            </div>
            {s.missed ? (
              <button className="rush-action" onClick={() => popup("clock")}>
                <RotateCcw />
                Try another time
              </button>
            ) : s.urgency && !pendingChange && hasMeals(s) ? (
              <button
                className="rush-action"
                onClick={() => send("skip_meals")}
              >
                <SkipForward /> Skip food &amp; coffee
              </button>
            ) : (
              s.urgency &&
              !pendingChange &&
              !s.alert &&
              s.profile.speed < 1.3 && (
                <button
                  className="rush-action"
                  onClick={() => send("profile", { speed: 1.3 })}
                >
                  <Footprints />
                  Walk faster
                </button>
              )
            )}
          </div>
        )}
        <div
          className={
            "journey-body " +
            (assistantOpen ? "assistant-open" : "assistant-closed")
          }
        >
          <div className="primary-map">
            <Terminal
              {...{ s, g, t, focus, playing, speed }}
              play={changePlay}
              rate={changeRate}
              hold={(active) => {
                if (active) syncClock();
                hold(active);
              }}
              editTime={() => popup("clock")}
              send={send}
              onMove={(node) => send("move", { node, stay: true })}
              chatOpen={assistantOpen}
              ask={() => {
                setAssistantOpen(true);
                window.requestAnimationFrame(() =>
                  document
                    .querySelector<HTMLInputElement>(".guidance .chat input")
                    ?.focus({ preventScroll: true }),
                );
              }}
            />
          </div>
          <Guidance
            s={s}
            g={g}
            send={send}
            visible={assistantOpen}
            collapse={() => setAssistantOpen(false)}
          />
        </div>
        {(pendingChange || s.preview) && (
          <div className="route-review">
            <JourneyActions s={s} g={g} send={send} />
          </div>
        )}
        <Timeline
          {...{ s, g, t, send, playing, speed, locate }}
          play={changePlay}
          rate={changeRate}
          show={() => popup("detail")}
        />
      </main>
      {toolsOpen && (
        <div id="simulation-tools" className="tools-flyout section">
          <div className="tools-flyout-head">
            <strong>Simulation tools</strong>
            <button
              className="plain"
              aria-label="Close simulation tools"
              onClick={() => setToolsOpen(false)}
            >
              <X />
            </button>
          </div>
          {!pendingChange && !s.preview && (
            <JourneyActions s={s} g={g} send={send} />
          )}
          <div className="scene-picker">
            <strong>Demo scenes</strong>
            <small>Open a new MOCK123 trip with the clock paused.</small>
            <div>
              {Object.entries({
                bag: "Bag drop",
                security: "Security B",
                shop: "Shopping",
                risk: "Gate at risk",
              }).map(([scene, name]) => (
                <button
                  disabled={loadingScene}
                  key={scene}
                  onClick={async () => {
                    changePlay(false);
                    setLoadingScene(true);
                    try {
                      const trip: State = await request("journeys", { scene });
                      session.setPassenger({
                        ...session.passenger,
                        journey_id: trip.id,
                      });
                    } catch (e) {
                      setLoadingScene(false);
                      warn((e as Error).message);
                    }
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="tools-footer">
            <a className="watch" href="/demo">
              <CirclePlay size={18} /> Watch video
            </a>
            <button
              onClick={() => {
                send("reset");
                setToolsOpen(false);
              }}
            >
              <RotateCcw /> Reset
            </button>
          </div>
        </div>
      )}
      {error && (
        <div className="toast" role="alert">
          {error}
        </div>
      )}
      {dialog === "clock" && (
        <TimeDialog
          s={s}
          speed={speed}
          close={close}
          submit={(cmd, args, multiplier) => {
            rate(multiplier);
            close();
            send(cmd, args);
          }}
        />
      )}
      {dialog === "edit" && <Settings {...{ s, g, send, close }} />}
      {dialog === "profile" && <ProfileDialog {...session} close={close} />}
      {dialog === "detail" && <Details {...{ s, g, close }} />}
      {dialog === "help" && (
        <HelpDialog
          {...{ s, g, locate, close }}
          ask={() => {
            close();
            setAssistantOpen(true);
          }}
        />
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  window.location.pathname === "/t2/plan" ? <T2App/> : <SessionGate>
    {(session) => <App key={session.passenger.journey_id} {...session} />}
  </SessionGate>,
);
