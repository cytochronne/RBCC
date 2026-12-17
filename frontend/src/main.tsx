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

const usable = (s: State) => !s.alert && ["ok", "tight"].includes(s.plan.status);
const stopAt = (s: State) => s.plan.steps.at(-1)?.end ?? s.now;
const icons: Record<string, typeof Plane> = {
  bag: Luggage,
  security: ShieldCheck,
  scan: TicketCheck,
  board: PlaneTakeoff,
  checkin: ClipboardList,
  border: TicketCheck,
};
const logo = (
  <svg viewBox="0 0 40 40" className="logo" aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="#205df6" />
    <path d="M6 20 34 7 22 34l-4-11 10-10-13 9z" fill="white" />
    <path d="m8 31 7-7m-4 10 4-5" stroke="#a2daff" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

function Header({ s, send, edit }: { s: State; send: Send; edit: () => void }) {
  const p = s.preview || s.profile,
    f = s.flight;
  const deadline = s.plan.first_late || "scan",
    margin = s.plan.margins_s?.[deadline];
  const deadlineName =
    deadline === "bag" ? "Bag drop" : deadline === "checkin" ? "Check-in" : "Gate";
  return (
    <>
      <header>
        <div className="wrap">
          <div className="brand">
            {logo}Yuntu<span>Airport departures</span>
          </div>
          <nav>
            {[Route, Map, Navigation].map((Icon, i) => {
              const id = (["plan", "preview", "live"] as const)[i];
              return (
                <button
                  key={id}
                  className={s.mode === id ? "chosen" : ""}
                  disabled={s.mode === "live" && id !== "live"}
                  onClick={() => s.mode !== id && send(id)}
                >
                  <Icon />
                  {stages[id]}
                </button>
              );
            })}
          </nav>
          <div className="controls">
            <span className="sim">
              <i />
              Simulation
            </span>
            <a className="watch" href="/demo">
              <CirclePlay size={18} />
              Watch demo
            </a>
            <button className="plain" onClick={() => send("reset")}>
              <RotateCcw />
              Reset
            </button>
          </div>
        </div>
      </header>
      <div className="wrap">
        <section className="section ticket">
          <div className="flight">
            <i>
              <PlaneTakeoff />
            </i>
            <div>
              <strong>{f.number}</strong>
              <small>{s.date.replaceAll("-", ".")}</small>
            </div>
          </div>
          <div className="cities">
            <div>
              {s.catalog.airport}
              <small>{s.catalog.terminal}</small>
            </div>
            <div className="air">
              <Plane />
            </div>
            <div>
              {f.destination}
              <small>{f.airline}</small>
            </div>
          </div>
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
            <b className={s.plan.status === "ok" && !s.alert ? "green" : "orange"}>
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
          <button disabled={s.boarded || !!s.proposal} onClick={edit}>
            <SlidersHorizontal />
            Edit trip
          </button>
        </section>
      </div>
    </>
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
  const row = useRef<HTMLDivElement>(null);
  const current = steps.find((x) => x.end > t);
  useEffect(() => {
    if (!planMode && row.current) {
      const b = row.current.querySelector<HTMLElement>(".current");
      if (b)
        row.current.scrollTo({
          left: b.offsetLeft - row.current.clientWidth / 2 + b.clientWidth / 2,
          behavior: "smooth",
        });
    }
  }, [current?.task, planMode]);
  const list = [
    { task: "origin", label: g.facilities[p.origin].name, end: first, dst: p.origin },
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
        <div ref={row} className="track">
          {list.map((e, i) => {
            const Icon =
              icons[e.task] || facilityIcons[g.facilities[e.dst]?.type] || PersonStanding;
            const done = !planMode && e.end <= t;
            return (
              <div
                key={e.task}
                className={
                  (done ? "past " : current?.task === e.task && !planMode ? "current " : "") +
                  (plan.first_late === e.task ? "miss" : "")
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
        <p className="warning">{s.alert || "No available route. Check your trip settings."}</p>
      )}
      <div className="playback">
        {planMode ? (
          <>
            <span>
              {p.speed} m/s · {p.step_free ? "Step-free" : "Standard route"} ·{" "}
              {s.catalog.scenarios[p.scenario]}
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
                          (at.kind === "queue" ? " · " + minutes(at.end - t) + " min left" : "")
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
            <select value={speed} aria-label="Speed" onChange={(e) => rate(+e.target.value)}>
              {[30, 60, 180, 300, 600].map((v) => (
                <option key={v} value={v}>
                  {v}×
                </option>
              ))}
            </select>
            <button disabled={disabled || t >= end} onClick={() => send("next")}>
              <SkipForward />
              Next stop
            </button>
          </>
        )}
      </div>
    </section>
  );
}

function Details({ s, g, close }: { s: State; g: Geometry; close: () => void }) {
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
      <p>All times are local. Wait estimates reflect when you expect to join each line.</p>
      {s.plan.steps.map((e) => (
        <article key={e.task}>
          <strong>
            {e.label} · {g.nodes[e.dst].floor_id} {e.dst}
          </strong>
          <b>{clock(e.end, true)}</b>
          <p>
            {clock(e.arrival, true)} arrival · Travel {minutes(e.move)} min · Queue{" "}
            {minutes(e.wait)} min · Service {minutes(e.service)} min
            {!!e.stay && " · Stay " + minutes(e.stay) + " min"}
          </p>
          {e.end - e.start - e.move - e.stay > e.service + e.wait && (
            <small>
              Wait for opening · {minutes(e.end - e.start - e.move - e.stay - e.service - e.wait)}{" "}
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

function Guidance({ s, send, g }: { s: State; g: Geometry; send: Send }) {
  const p = s.preview || s.profile,
    plan = s.plan;
  const offer = s.proposal || s.live_candidate;
  const alts = plan.alternatives;
  const [faster, other] = [...alts].sort((a, b) => a.end - b.end);
  const late = plan.first_late;
  const title = late === "bag" ? "Bag drop" : late === "checkin" ? "Check-in" : "Gate";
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
  }, [s.messages.at(-1)?.text, s.mode, s.proposal, pending]);
  const live = s.mode === "live";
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
        <h2>Yuntu Assistant</h2>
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
                  {late === "scan" ? "Your gate scan" : title} would finish at {plan.times[late]},{" "}
                  {minutes(-plan.margins_s[late])} min late.
                </>
              ) : plan.reason_codes.includes("SEARCH_LIMIT") ? (
                "Search limit reached. Try specifying a location or the order of your stops."
              ) : plan.reason_codes.includes("BUFFER_REQUIRED") ? (
                "Arrive earlier or reduce the required gate buffer."
              ) : (
                "Check the timing, access rules and facility closures."
              ))}
          </div>
        ) : (
          <>
            <div className={"summary " + (plan.status === "tight" ? "dangerText" : "")}>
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
              Expect your pass to be scanned at <strong>{plan.times.scan}</strong> and to board at{" "}
              {plan.times.board}.
              {plan.status === "tight" && <> Your target buffer is {p.buffer} min.</>}
            </div>
            {!s.done.includes("security") && alts.length > 0 && (
              <div className="comparison">
                <h3>Security checkpoints</h3>
                {alts.map((a) => (
                  <div
                    key={a.security}
                    className={"choice " + (a.security === plan.security ? "best" : "")}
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
              .filter((st) => st.activity_ids.length && !s.done.includes(st.task))
              .map((st) => {
                const Icon = facilityIcons[g.facilities[st.dst].type] || PersonStanding;
                return (
                  <div className="tip" key={st.task}>
                    <Icon />
                    <div>
                      <b>
                        {clock(st.arrival)} – {clock(st.end)} · {st.label} {st.dst}
                      </b>
                      <p>
                        {minutes(st.stay)} min stay
                        {st.activity_ids.length > 1
                          ? " (" + st.activity_ids.length + " activities together)"
                          : ""}
                        .{st.leave_by && " Leave by " + st.leave_by + " to keep your buffer."}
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
              <p className="warning">Search limit reached. Showing the best route found.</p>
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
            <div className="bubble">{s.provider || "Yuntu"} is working on your request…</div>
          </>
        )}
      </div>
      <div className="suggestions">
        {offer ? (
          <div className="proposal">
            <strong>
              <BellRing />
              {s.gate} · Scan at {offer.times.scan} · {offer.activities.length} stops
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
            {usable(s) && <button onClick={() => send("accept")}>Use this plan</button>}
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
                {Object.keys(g.facilities).map((id) => (
                  <option key={id} value={id}>
                    {s.closed.includes(id) ? "Reopen" : "Close"} {g.facilities[id].name} {id}
                  </option>
                ))}
              </select>
            ) : (
              <button onClick={() => ask("What should I bring to bag drop?")}>
                <MessageCircleQuestion />
                Bag drop
              </button>
            )}
          </>
        )}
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
          aria-label="Ask Yuntu"
          value={text}
          maxLength={500}
          placeholder="Ask about your trip or add a stop…"
          onChange={(e) => input(e.target.value)}
        />
        <button className="primary" disabled={!text.trim() || !!pending} aria-label="Send">
          <ArrowUp />
        </button>
      </form>
    </aside>
  );
}

function App() {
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
      id ? request("journeys/" + id).catch(() => request("journeys", {})) : request("journeys", {}),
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
      const now = Math.min(target, s.now + ((performance.now() - start) * speed) / 1000);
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
  return (
    <>
      <Header s={s} send={send} edit={() => popup("edit")} />
      <main className="wrap">
        <Terminal s={s} g={g} t={t} />
        <Timeline {...{ s, g, t, send, playing, play, speed, rate }} show={() => popup("detail")} />
        <Guidance s={s} g={g} send={send} />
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
