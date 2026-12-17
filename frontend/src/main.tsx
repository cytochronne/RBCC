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

const usable = (s: State) =>
  !s.alert && ["ok", "tight"].includes(s.plan.status);
const stopAt = (s: State) => s.plan.steps.at(-1)?.end ?? s.now;
const icons: Record<string, typeof Plane> = {
  bag: Luggage,
  security: ShieldCheck,
  scan: TicketCheck,
  board: PlaneTakeoff,
  checkin: ClipboardList,
  border: TicketCheck,
};
type Tab = "trip" | "ask" | "map" | "help";

const logo = (
  <span className="logo" aria-hidden="true">
    <PlaneTakeoff size={23} strokeWidth={2.5} />
  </span>
);

const tabs = [
  { id: "trip", name: "My trip", Icon: TicketCheck },
  { id: "ask", name: "Ask", Icon: MessageCircle },
  { id: "map", name: "Map", Icon: Map },
  { id: "help", name: "Airport help", Icon: LifeBuoy },
] as const;

function Header({
  s,
  send,
  tab,
  navigate,
}: {
  s: State;
  send: Send;
  tab: Tab;
  navigate: (tab: Tab) => void;
}) {
  return (
    <header className="app-header">
      <div className="wrap header-inner">
        <button className="brand" onClick={() => navigate("trip")}>
          {logo}
          <span>
            GateMate<small>Yuntu · Airport departures</small>
          </span>
        </button>
        <nav className="app-nav" aria-label="Main navigation">
          {tabs.map(({ id, name, Icon }) => (
            <button
              key={id}
              className={tab === id ? "chosen" : ""}
              aria-current={tab === id ? "page" : undefined}
              onClick={() => navigate(id)}
            >
              <Icon /> <span>{name}</span>
            </button>
          ))}
        </nav>
        <div className="controls">
          <span className="sim">
            <i />
            Simulation
          </span>
          <a className="watch" href="/demo">
            <CirclePlay size={18} /> <span>Watch demo</span>
          </a>
          <button
            className="plain reset"
            aria-label="Reset"
            onClick={() => send("reset")}
          >
            <RotateCcw /> <span>Reset</span>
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
  navigate,
  preview,
  locate,
}: {
  s: State;
  g: Geometry;
  t: number;
  edit: () => void;
  navigate: (tab: Tab) => void;
  preview: () => void;
  locate: (id: string) => void;
}) {
  const p = s.preview || s.profile,
    f = s.flight;
  const deadline = s.plan.first_late || "scan",
    margin = s.plan.margins_s?.[deadline];
  const deadlineName =
    deadline === "bag"
      ? "Bag drop"
      : deadline === "checkin"
        ? "Check-in"
        : "Gate";
  const step = s.plan.steps.find(
    (e) => !s.done.includes(e.task) && (s.mode === "plan" || e.end > t),
  );
  const okay = usable(s);
  const title = s.plan.reason_codes.includes("NO_WHEELCHAIR_ROUTE")
    ? "No wheelchair route available"
    : s.boarded
      ? "You're on board"
      : !okay
        ? "Check your timing"
        : s.plan.status === "tight"
          ? "Your timing is tight"
          : "You're on time";
  return (
    <div className="journey-overview">
      <section className="section ticket" aria-label="Flight information">
        <div className="ticket-top">
          <div className="flight">
            <PlaneTakeoff size={19} />
            <strong>{f.number}</strong>
            <small>{f.airline}</small>
          </div>
          <span className="ticket-date">{s.date.replaceAll("-", ".")}</span>
        </div>
        <div className="cities">
          <div>
            <small>FROM</small>
            <strong>{s.catalog.airport}</strong>
            <span>{s.catalog.terminal}</span>
          </div>
          <div className="air">
            <Plane />
          </div>
          <div>
            <small>TO</small>
            <strong>{f.destination}</strong>
            <span>{f.requires_border ? "International" : "Domestic"}</span>
          </div>
        </div>
        <div className="ticket-stats">
          <div className="stat">
            <small>Departure</small>
            <b>{f.departure}</b>
          </div>
          <div className="stat">
            <small>Gate</small>
            <b className="blue">{s.gate}</b>
          </div>
          <div className="stat">
            <small>{deadlineName} closes</small>
            <b>{f[deadline as "bag" | "checkin" | "scan"]}</b>
          </div>
          <div className="stat">
            <small>{deadlineName} buffer</small>
            <b
              className={
                s.plan.status === "ok" && !s.alert ? "green" : "orange"
              }
            >
              {margin == null || s.alert ? (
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
        <button
          className="edit-trip"
          disabled={s.boarded || !!s.proposal}
          onClick={edit}
        >
          <SlidersHorizontal /> Edit trip <ChevronRight className="trailing" />
        </button>
      </section>
      <section
        className={
          "trip-status section " +
          (!okay || s.plan.status === "tight" ? "status-warning" : "")
        }
        aria-live="polite"
      >
        <div className="status-heading">
          <span className="status-icon">
            {okay ? <CheckCircle2 /> : <AlertTriangle />}
          </span>
          <div>
            <h2>{title}</h2>
            <p>
              {s.boarded
                ? "Have a great flight!"
                : s.alert ||
                  (!okay
                    ? "Review your settings before continuing."
                    : `Estimated gate scan at ${s.plan.times.scan}`)}
            </p>
          </div>
        </div>
        {!s.boarded && okay && step && (
          <div className="next-card">
            <div>
              <small>{s.mode === "plan" ? "First step" : "Next step"}</small>
              <strong>{step.label}</strong>
              <span>
                {g.nodes[step.dst]?.floor_id} · {step.dst} ·{" "}
                {clock(step.arrival)} arrival
              </span>
            </div>
            <button
              className="plain"
              onClick={() => locate(step.dst)}
              aria-label="View route on map"
            >
              <ArrowRight />
            </button>
          </div>
        )}
        <div className="trip-meta">
          <Clock3 size={16} />{" "}
          {s.mode === "plan"
            ? "Airport start " + p.start
            : "Simulated time " + clock(t)}{" "}
          <span>·</span>{" "}
          {p.wheelchair
            ? "Wheelchair"
            : p.step_free
              ? "Step-free"
              : "Standard route"}
        </div>
        {!s.boarded && (
          <button
            className="primary overview-cta"
            disabled={!okay || !!s.proposal}
            onClick={s.mode === "plan" ? preview : () => navigate("map")}
          >
            {s.mode === "plan" ? <Play /> : <Navigation />}
            {s.mode === "plan" ? "Preview route" : "Continue on map"}{" "}
            <ChevronRight className="trailing" />
          </button>
        )}
      </section>
    </div>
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
            (id === "live" &&
              !!s.preview &&
              s.preview.wheelchair !== s.profile.wheelchair)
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
}) {
  const p = s.preview || s.profile,
    plan = s.plan;
  const steps = plan.steps,
    first = steps[0]?.start ?? t,
    end = stopAt(s);
  const at = activeAt(plan, t),
    planMode = s.mode === "plan";
  const [drag, seek] = useState<number>();
  const current = steps.find((x) => x.end > t);
  const list = [
    {
      task: "origin",
      label: g.facilities[p.origin].name,
      end: first,
      dst: p.origin,
    },
    ...steps,
  ];
  const disabled = !!s.proposal || !usable(s) || s.boarded;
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
            {duration(first, end)} min <Footprints />
            {Math.round(plan.walk_m)} m
          </span>
        )}
        <button className="plain blue" onClick={show}>
          <ListChecks />
          Details
        </button>
      </div>
      {steps.length && !s.alert ? (
        <div className="track">
          {list.map((e, i) => {
            const Icon =
              icons[e.task] ||
              facilityIcons[g.facilities[e.dst]?.type] ||
              PersonStanding;
            const done = !planMode && e.end <= t;
            return (
              <div
                key={e.task}
                className={
                  (done
                    ? "past "
                    : current?.task === e.task && !planMode
                      ? "current "
                      : "") + (plan.first_late === e.task ? "miss" : "")
                }
              >
                <b>{clock(e.end)}</b>
                <i>{done ? <Check /> : <Icon />}</i>
                <span>{e.task === "scan" ? s.gate + " scan" : e.label}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="warning">
          {s.alert || "No available route. Check your trip settings."}
        </p>
      )}
      <ModeControls s={s} send={send} />
      <div className="playback">
        {planMode ? (
          <>
            <span>
              {p.speed} m/s ·{" "}
              {p.wheelchair
                ? "Wheelchair"
                : p.step_free
                  ? "Step-free"
                  : "Standard route"}{" "}
              · {s.catalog.scenarios[p.scenario]}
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
                if (t >= end) send("preview");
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
                  : !usable(s)
                    ? "Timing only"
                    : t >= end
                      ? s.boarded
                        ? "On board"
                        : "Preview complete"
                      : at
                        ? stageName[at.kind] +
                          " · " +
                          at.label +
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
              <progress value={t - first} max={end - first || 1} />
            )}
            <select
              value={speed}
              aria-label="Speed"
              onChange={(e) => rate(+e.target.value)}
            >
              {[30, 60, 180, 300, 600].map((v) => (
                <option key={v} value={v}>
                  {v}×
                </option>
              ))}
            </select>
            <button
              disabled={disabled || t >= end}
              onClick={() => send("next")}
            >
              <SkipForward />
              Next stop
            </button>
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
              Closes {s.flight[e.task as "bag" | "checkin" | "scan"]} · Buffer{" "}
              {minutes(s.plan.margins_s[e.task])} min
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
}: {
  s: State;
  g: Geometry;
  send: Send;
  visible: boolean;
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
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [s.messages.at(-1)?.text, s.mode, s.proposal, pending, visible]);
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
    <aside className="section guidance">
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
        ) : !usable(s) ? (
          <div className="notice danger">
            <h3>
              <AlertTriangle />
              {late
                ? title + " deadline missed"
                : plan.status === "needs_info"
                  ? "More information needed"
                  : "Route unavailable"}
            </h3>
            {s.alert ||
              (late ? (
                <>
                  {late === "scan" ? "Your gate scan" : title} would finish at{" "}
                  {plan.times[late]}, {minutes(-plan.margins_s[late])} min late.
                </>
              ) : plan.reason_codes.includes("SEARCH_LIMIT") ? (
                "Search limit reached. Try specifying a location or the order of your stops."
              ) : plan.reason_codes.includes("BUFFER_REQUIRED") ? (
                "Arrive earlier or reduce the required gate buffer."
              ) : plan.reason_codes.includes("NO_WHEELCHAIR_ROUTE") ? (
                "No wheelchair route available. Check lift closures and stops or ask staff for help."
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
        {s.messages.map((m, i) =>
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
          onClick={() => ask("What should I bring to bag drop?")}
        >
          <MessageCircleQuestion /> Bag drop
        </button>
        <button
          disabled={!!pending}
          onClick={() => ask("Where can I ask for wheelchair assistance?")}
        >
          <Accessibility /> Special assistance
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
        <BellRing /> {offer ? "Review changes" : "Simulation controls"}
      </h2>
      <p className="muted">
        {offer
          ? "Review the new timing before applying it."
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
            {s.preview.wheelchair !== s.profile.wheelchair && (
              <small>
                Choose which route to keep before starting live guidance.
              </small>
            )}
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
  navigate,
}: {
  s: State;
  g: Geometry;
  locate: (id: string) => void;
  navigate: (tab: Tab) => void;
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
                        ? "Wheelchair accessible"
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
                  {f.type === "access" ? "Wheelchair assistance" : f.name} ·{" "}
                  {id}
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
      <button className="primary" onClick={() => navigate("ask")}>
        <MessageCircle /> Ask GateMate about airport services
      </button>
    </section>
  );
}

function App() {
  const [tab, setTab] = useState<Tab>("trip");
  const [focus, setFocus] = useState<{ id: string; sequence: number }>();
  const navigate = (next: Tab) => {
    setTab(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const [s, update] = useState<State>(),
    [g, geometry] = useState<Geometry>();
  const [error, warn] = useState(""),
    [dialog, open] = useState("");
  const [playing, play] = useState(false),
    [speed, rate] = useState(180);
  const [time, tick] = useState(0);
  const state = useRef<State>();
  const queue = useRef(Promise.resolve());
  const save = (next: State) => {
    state.current = next;
    update(next);
    tick(next.now);
  };
  useEffect(() => {
    const id = localStorage.getItem("rbcc-journey-en-v1");
    Promise.all([
      request("map"),
      id
        ? request("journeys/" + id).catch(() => request("journeys", {}))
        : request("journeys", {}),
    ])
      .then(([data, journey]) => {
        geometry(data);
        save(journey);
        localStorage.setItem("rbcc-journey-en-v1", journey.id);
      })
      .catch((e) => warn(String(e)));
  }, []);
  const send: Send = (action, args = {}) => {
    if (action !== "advance") play(false);
    warn("");
    queue.current = queue.current.then(async () => {
      const prev = state.current!;
      const path = "journeys/" + prev.id;
      try {
        const next: State = await request(path + "/commands", {
          action,
          args,
          revision: prev.revision,
        });
        if (
          next.proposal ||
          next.alert ||
          next.boarded ||
          next.now >= stopAt(next) ||
          next.reminded.length > prev.reminded.length ||
          next.gate !== prev.gate ||
          !usable(next)
        )
          play(false);
        save(next);
      } catch (e) {
        play(false);
        warn((e as Error).message);
        await request(path)
          .then(save)
          .catch(() => {});
      }
    });
    return queue.current;
  };
  useEffect(() => {
    if (!s || !playing || s.mode === "plan" || !usable(s)) return;
    const start = performance.now(),
      target = Math.min(s.now + Math.round(speed * 0.4), stopAt(s));
    const handle = window.setInterval(() => {
      const now = Math.min(
        target,
        s.now + ((performance.now() - start) * speed) / 1000,
      );
      tick(now);
      if (now === target) {
        clearInterval(handle);
        send("advance", { at: target });
      }
    }, 33);
    return () => clearInterval(handle);
  }, [s, speed, playing]);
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
  const popup = (name: string) => {
    play(false);
    open(name);
  };
  const close = () => open("");
  const t = playing ? time : s.now;
  const locate = (id: string) => {
    if (g.facilities[id])
      setFocus((old) => ({ id, sequence: (old?.sequence || 0) + 1 }));
    navigate("map");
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
      <Header s={s} send={send} tab={tab} navigate={navigate} />
      <main className={"wrap workspace view-" + tab}>
        <div className="page-title">
          <div>
            <h1>
              {
                {
                  trip: "Your airport journey",
                  ask: "How can we help?",
                  map: "Find your way",
                  help: "Airport services",
                }[tab]
              }
            </h1>
            <p>
              {
                {
                  trip: "Know what to do next, all the way to your gate.",
                  ask: "Ask a question or change your journey.",
                  map: "Explore your route through the terminal.",
                  help: "Find facilities and assistance in the terminal.",
                }[tab]
              }
            </p>
          </div>
          <span className="simulation-label">
            <Info size={15} /> Simulated airport & flight data
          </span>
        </div>
        {(s.alert || leaveReminder || pendingChange) && (
          <div className="journey-alert" role="status">
            <BellRing />
            <div>
              <strong>
                {s.alert
                  ? "Journey alert"
                  : leaveReminder
                    ? "Time to leave"
                    : "Plan update available"}
              </strong>
              <p>
                {s.alert ||
                  leaveReminder ||
                  "Review the new route and timing in Simulation controls."}
              </p>
            </div>
            {pendingChange && (
              <button
                onClick={() => {
                  if (tab === "help") navigate("trip");
                  window.requestAnimationFrame(() =>
                    document
                      .querySelector(".journey-actions")
                      ?.scrollIntoView({ block: "center" }),
                  );
                }}
              >
                Review
              </button>
            )}
          </div>
        )}
        <div className="workspace-content">
          <div className="trip-column">
            <TripOverview
              {...{ s, g, t, navigate, locate }}
              edit={() => popup("edit")}
              preview={() => {
                navigate("map");
                send("preview").then(() => {
                  if (
                    state.current?.mode === "preview" &&
                    usable(state.current)
                  )
                    play(true);
                });
              }}
            />
            <Timeline
              {...{ s, g, t, send, playing, play, speed, rate }}
              show={() => popup("detail")}
            />
          </div>
          <div className="map-column">
            <div className="map-panel">
              <Terminal s={s} g={g} t={t} focus={focus} send={send} />
              {tab === "trip" && (
                <button className="map-link" onClick={() => navigate("map")}>
                  <Map /> Explore airport map{" "}
                  <ChevronRight className="trailing" />
                </button>
              )}
            </div>
            <JourneyActions s={s} g={g} send={send} />
          </div>
          <Guidance s={s} g={g} send={send} visible={tab === "ask"} />
          <Help s={s} g={g} navigate={navigate} locate={locate} />
        </div>
      </main>
      {error && (
        <div className="toast" role="alert">
          {error}
        </div>
      )}
      {dialog === "edit" && <Settings {...{ s, g, send, close }} />}
      {dialog === "detail" && <Details {...{ s, g, close }} />}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
