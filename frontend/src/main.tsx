import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Plane,
  PlaneTakeoff,
  Map,
  Navigation,
  Route,
  ChevronRight,
  CalendarDays,
  RotateCcw,
  SlidersHorizontal,
  ShieldCheck,
  TrainFront,
  Armchair,
  TicketCheck,
  Coffee,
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
  ArrowRightLeft,
  X,
  AlarmClockPlus,
  Sparkles,
  AlertTriangle,
  Footprints,
  Car,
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
  scenarios,
  stages,
} from "./model";
import Terminal from "./Map";
import { Settings } from "./Settings";
import "./style.css";
import { Entry, TicketData, displayTicket } from "./Entry";

const usable = (s: State) => !s.alert && ["ok", "tight"].includes(s.plan.status);
const stopAt = (s: State) => s.plan.steps.at(-1)?.end ?? s.now;
const icons: Record<string, typeof Plane> = {
  bag: Luggage,
  buy: Coffee,
  sit: Armchair,
  security: ShieldCheck,
  scan: TicketCheck,
  board: PlaneTakeoff,
  checkin: ClipboardList,
  border: TicketCheck,
  wc: PersonStanding,
};
const logo = (
  <svg viewBox="0 0 40 40" className="logo" aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="#205df6" />
    <path d="M6 20 34 7 22 34l-4-11 10-10-13 9z" fill="white" />
    <path d="m8 31 7-7m-4 10 4-5" stroke="#a2daff" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

function CurrentTask({ s, g, t }: { s: State; g: Geometry; t: number }) {
  const step = s.plan.steps.find((item) => item.end > t);
  const at = activeAt(s.plan, t);
  const title = s.boarded
    ? "已完成登机"
    : s.proposal
      ? "请在助手中确认调整"
      : !usable(s)
        ? "请查看行程诊断"
        : !step
          ? "预演结束"
          : g.nodes[step.dst].floor_id + " · " + step.label;
  return (
    <div className="mobileOnly currentTask">
      <div>
        <small>
          {s.flight.id} · {s.flight.destination} · {s.mode === "preview" ? "地图预演" : "模拟现场"}
        </small>
        <strong>{title}</strong>
        {step && at && usable(s) && !s.proposal && (
          <span>
            {stageName[at.kind]}中 · 预计 {clock(step.end)} 完成
          </span>
        )}
      </div>
      <div>
        <small>登机口</small>
        <b>{s.gate}</b>
        <span>{s.flight.scan} 截止检票</span>
      </div>
    </div>
  );
}

function Header({
  s,
  g,
  t,
  send,
  edit,
  assistant,
  showAssistant,
}: {
  g: Geometry;
  t: number;
  s: State;
  send: Send;
  edit: () => void;
  assistant: boolean;
  showAssistant: (visible: boolean) => void;
}) {
  const f = s.flight;
  const deadline = s.plan.first_late || "scan";
  const margin = s.plan.margins_s?.[deadline];
  const deadlineName = deadline === "bag" ? "托运" : deadline === "checkin" ? "值机" : "检票";
  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand homeLink" href="/assets/flight.html" title="返回航班入口" aria-label="返回航班入口">
            {logo}云途<span>GateMate</span>
          </a>
          <nav aria-label="出行模式">
            {[Route, Map, Navigation].map((Icon, i) => {
              const id = (["plan", "preview", "live"] as const)[i];
              return (
                <button
                  key={id}
                  aria-pressed={s.mode === id && !assistant}
                  disabled={s.mode === "live" && id !== "live"}
                  onClick={() => {
                    showAssistant(false);
                    if (s.mode !== id) send(id);
                  }}
                >
                  <Icon />
                  {stages[id]}
                </button>
              );
            })}
            <button
              className="mobileOnly"
              aria-pressed={assistant}
              onClick={() => showAssistant(true)}
            >
              <Sparkles />
              云途助手
              {(s.proposal || s.alert || s.reminder) && !assistant && <i className="attention" />}
            </button>
          </nav>
          <div className="controls">
            <span className="sim">
              <i />
              {s.t2 ? "T2 模拟" : "模拟数据"}
            </span>
            {s.t2 && (
              <a className="newFlight" href="/assets/flight.html">
                换航班
              </a>
            )}
            <button
              className="plain reset"
              aria-label="重置"
              title="重置"
              onClick={() => send("reset")}
            >
              <RotateCcw />
            </button>
            <button className="edit" disabled={s.boarded || !!s.proposal} onClick={edit}>
              <SlidersHorizontal />
              调整行程
            </button>
          </div>
        </div>
      </header>
      <div className="wrap pass">
        {s.mode !== "plan" && <CurrentTask {...{ s, g, t }} />}
        <section className="section ticket" aria-label="航班信息">
          <div className="sky">
            <div className="flight">
              <PlaneTakeoff />
              <strong>{f.id}</strong>
              <CalendarDays />
              {s.date.replaceAll("-", ".")}
            </div>
            <div className="cities">
              <div>
                {s.t2 ? "CAN" : "YGA"}
                <small>{s.t2 ? "广州白云 · T2" : "云港 · T1"}</small>
              </div>
              <div className="air">
                <Plane />
              </div>
              <div>
                {f.code}
                <small>{f.destination}</small>
              </div>
            </div>
          </div>
          <div className="stub">
            <div className="stat">
              <small>计划起飞</small>
              <b>{f.departure}</b>
            </div>
            <div className="stat">
              <small>登机口</small>
              <b className="blue">{s.gate}</b>
            </div>
            <div className="stat">
              <small>{deadlineName}截止</small>
              <b>{f[deadline as "bag" | "checkin" | "scan"]}</b>
            </div>
            <div className="stat">
              <small>{deadlineName}余量</small>
              <b className={s.plan.status === "ok" && !s.alert ? "green" : "orange"}>
                {margin == null || s.alert ? (
                  "—"
                ) : (
                  <>
                    {margin >= 0 ? "+" : ""}
                    {minutes(margin)} <em>分钟</em>
                  </>
                )}
              </b>
            </div>
          </div>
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
  focus,
  assistant,
}: {
  assistant: boolean;
  s: State;
  g: Geometry;
  t: number;
  send: Send;
  playing: boolean;
  play: (v: boolean) => void;
  speed: number;
  rate: (v: number) => void;
  show: () => void;
  focus: (id: string) => void;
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
  }, [current?.task, planMode, assistant]);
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
          {usable(s) ? "行程时间线" : "行程诊断"}
        </h2>
        {!!steps.length && (
          <span className="distance">
            <Clock3 />
            {duration(first, end)} 分钟 <Footprints />
            {Math.round(plan.walk_m)} 米
          </span>
        )}
        <button className="plain blue" onClick={show}>
          <ListChecks />
          查看明细 <ChevronRight />
        </button>
      </div>
      {steps.length && !s.alert ? (
        <div ref={row} className="track">
          {list.map((e, i) => {
            const Icon =
              i === 0 ? (p.origin === "M1" ? TrainFront : Car) : icons[e.task] || PersonStanding;
            const done = !planMode && e.end <= t;
            return (
              <button
                key={e.task}
                title={"地图定位 · " + e.label}
                onClick={() => focus(e.task === "board" ? s.gate : e.dst)}
                className={
                  (done ? "past " : current?.task === e.task && !planMode ? "current " : "") +
                  (plan.first_late === e.task ? "miss" : "")
                }
              >
                <b>{clock(e.end)}</b>
                <i>{done ? <Check /> : <Icon />}</i>
                <span>
                  {e.task === "scan" ? s.gate + " 检票" : e.task === "sit" ? "离开休息区" : e.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="warning">{s.alert || "当前没有可执行路线，请调整条件。"}</p>
      )}
      <div className="playback">
        {planMode ? (
          <>
            <span className="preferences">
              <PersonStanding />
              {p.speed} 米/秒 · {p.step_free ? "无台阶" : "常规路线"} · {scenarios[p.scenario]}客流
            </span>
            <button
              className="primary"
              disabled={disabled}
              onClick={() => send("preview").then(() => play(true))}
            >
              <Play />
              开始预演
            </button>
          </>
        ) : (
          <>
            <button
              className="primary"
              disabled={disabled}
              aria-label={playing ? "暂停" : "播放"}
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
                ? "通行受阻"
                : s.proposal
                  ? "等待确认"
                  : !usable(s)
                    ? "仅供诊断"
                    : t >= end
                      ? s.boarded
                        ? "已登机"
                        : "预演结束"
                      : at
                        ? stageName[at.kind] +
                          (at.label === stageName[at.kind] ? "中" : " · " + at.label) +
                          (at.kind === "queue" ? " 余 " + minutes(at.end - t) + " 分" : "")
                        : ""}
            </span>
            {s.mode === "preview" ? (
              <input
                aria-label="预演时刻"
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
            <select value={speed} aria-label="速度" onChange={(e) => rate(+e.target.value)}>
              {[30, 60, 180, 300, 600].map((v) => (
                <option key={v} value={v}>
                  {v}×
                </option>
              ))}
            </select>
            <button disabled={disabled || t >= end} onClick={() => send("next")}>
              <SkipForward />
              下一站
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
          各环节明细
        </h2>
        <button className="plain" onClick={close} aria-label="关闭明细">
          <X />
        </button>
      </div>
      <p>时间均为模拟机场当地时间。排队按预计入队时段计算。</p>
      {s.plan.steps.map((e) => (
        <article key={e.task}>
          <strong>
            {e.label} · {g.nodes[e.dst].floor_id} {e.dst}
          </strong>
          <b>{clock(e.end, true)}</b>
          <p>
            {clock(e.arrival, true)} 到达 · 路程 {duration(e.start, e.arrival)} 分钟 · 排队{" "}
            {minutes(e.wait)} 分钟 · {e.task === "sit" ? "休息" : "办理"} {minutes(e.service)} 分钟
          </p>
          {e.end - e.arrival > e.service + e.wait && (
            <small>等待开放 {minutes(e.end - e.arrival - e.service - e.wait)} 分钟</small>
          )}
          {s.plan.margins_s[e.task] != null && (
            <small>
              截止 {s.flight[e.task as "bag" | "checkin" | "scan"]} · 余量{" "}
              {minutes(s.plan.margins_s[e.task])} 分钟
            </small>
          )}
        </article>
      ))}
      <small>计划版本 {s.plan.plan_version}</small>
    </dialog>
  );
}

function Guidance({
  s,
  send,
  close,
  visible,
}: {
  s: State;
  send: Send;
  close: () => void;
  visible: boolean;
}) {
  const p = s.preview || s.profile,
    plan = s.plan;
  const alts = plan.alternatives;
  const [faster, other] = [...alts].sort((a, b) => a.end - b.end);
  const longestWait = Math.max(1, ...alts.map((option) => option.wait));
  const late = plan.first_late;
  const title = late === "bag" ? "托运" : late === "checkin" ? "值机" : "检票";
  const [text, input] = useState("");
  const [pending, setPending] = useState("");
  const tools: Record<string, string> = {
    profile: "需求解析",
    compare: "安检对比",
    delay: "延误试算",
    whatif: "行程试算",
    summary: "行程查询",
    ask: "设施查询",
    clarify: "需求确认",
    leave: "离店时间",
    next_action: "下一步",
  };
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (box.current)
      box.current.scrollTop = pending || s.messages.length ? box.current.scrollHeight : 0;
  }, [s.messages.at(-1)?.text, s.mode, s.proposal, pending, visible]);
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
        <h2>云途助手</h2>
        <small className={s.provider && s.agent !== "fallback" ? "blue" : ""}>
          {pending
            ? "正在处理…"
            : s.agent === "fallback"
              ? "模型不可用 · 本地回答"
              : s.provider
                ? s.agent === "model"
                  ? s.provider + " · " + (tools[s.tool ?? ""] || "工具调用")
                  : s.agent === "local"
                    ? "本地操作"
                    : s.provider + " · 已配置"
                : "本地助手"}
        </small>
        <button className="plain mobileOnly" aria-label="返回行程" onClick={close}>
          <X />
        </button>
      </div>
      <div className="feed" ref={box} aria-live="polite">
        {s.boarded ? (
          <div className="notice">
            <h3>
              <CheckCircle2 />
              已完成登机
            </h3>
            祝旅途愉快！
          </div>
        ) : !usable(s) ? (
          <div className="notice danger">
            <h3>
              <AlertTriangle />
              {late
                ? "预计" + title + "超时"
                : plan.status === "needs_info"
                  ? "需要更多信息"
                  : "当前行程受阻"}
            </h3>
            {s.alert ||
              (late ? (
                <>
                  {plan.times[late]} 完成{title}，比截止时间晚 {minutes(-plan.margins_s[late])}{" "}
                  分钟。
                </>
              ) : plan.reason_codes.includes("BUFFER_REQUIRED") ? (
                "无法严格保留检票余量，请提前抵达或调整目标。"
              ) : (
                "请检查时间、通行条件或停用的设施。"
              ))}
          </div>
        ) : (
          <>
            <div className={"summary " + (plan.status === "tight" ? "dangerText" : "")}>
              <h3>
                {plan.status === "ok" ? <CheckCircle2 /> : <AlertTriangle />}
                {plan.status === "ok" ? "行程时间充足" : "检票余量不足"}
              </h3>
              {s.done.includes("security") ? (
                "已完成安检。"
              ) : (
                <>
                  建议从 <strong>安检 {plan.security}</strong> 通行，
                </>
              )}
              预计 <strong>{plan.times.scan}</strong> 完成检票，{plan.times.board} 登机。
              {plan.status === "tight" && <>未达到 {p.buffer} 分钟的余量目标。</>}
            </div>
            {!s.done.includes("security") && alts.length > 0 && (
              <div className="comparison">
                <h3>
                  安检方案对比<small>预计排队时长</small>
                </h3>
                {alts.map((a) => (
                  <div
                    key={a.security}
                    className={"choice " + (a.security === plan.security ? "best" : "")}
                  >
                    <span>
                      <ShieldCheck />
                      安检 {a.security}
                    </span>
                    <span className="meter">
                      <i style={{ width: (100 * a.wait) / longestWait + "%" }} />
                    </span>
                    <span>{minutes(a.wait)} 分钟</span>
                    <b>{clock(a.end)} 完成</b>
                  </div>
                ))}
                {other && other.end !== faster.end && (
                  <small>
                    {faster.security} 口
                    {faster.move === other.move
                      ? "步行用时相同"
                      : (faster.move > other.move ? "多" : "少") +
                        "走 " +
                        minutes(Math.abs(faster.move - other.move)) +
                        " 分钟"}
                    ，{faster.wait > other.wait ? "多" : "少"}排{" "}
                    {minutes(Math.abs(faster.wait - other.wait))} 分钟，早{" "}
                    {minutes(other.end - faster.end)} 分钟通过
                  </small>
                )}
              </div>
            )}
            {plan.times.sit && !s.done.includes("sit") && (
              <div className="tip">
                {plan.times.buy ? <Coffee /> : <Armchair />}
                <div>
                  <b>
                    {clock(plan.steps.find((x) => x.task === "sit")!.arrival)} – {plan.times.sit} ·{" "}
                    {plan.times.buy ? "云朵咖啡" : "安静休息区"}
                  </b>
                  <p>
                    休息 {minutes(plan.coffee_s)} 分钟。
                    {plan.leave_by
                      ? "按余量目标，最晚 " + plan.leave_by + " 离开。"
                      : "请留意后续办理时间。"}
                  </p>
                </div>
              </div>
            )}
          </>
        )}
        {s.messages.map((m, i) => (
          <div className={"bubble " + m.role} key={i}>
            {m.text}
          </div>
        ))}
        {pending && (
          <>
            <div className="bubble user">{pending}</div>
            <div className="bubble">{s.provider || "助手"} 正在理解你的需求…</div>
          </>
        )}
      </div>
      <div className="suggestions">
        {s.proposal ? (
          <div className="proposal">
            <strong>
              <BellRing />
              {s.gate} ·{" "}
              {s.proposal.times.sit ? "建议 " + s.proposal.times.sit + " 出发" : "建议取消咖啡停留"}
            </strong>
            <div className="actions">
              <button onClick={() => send("decline")}>保留原安排</button>
              <button className="primary" onClick={() => send("accept")}>
                采纳建议
              </button>
            </div>
          </div>
        ) : s.boarded ? (
          <button onClick={() => send("reset")}>
            <RotateCcw />
            重新演示
          </button>
        ) : s.preview ? (
          <>
            <button onClick={() => send("plan")}>
              <RotateCcw />
              返回原计划
            </button>
            {usable(s) && <button onClick={() => send("accept")}>采用此方案</button>}
          </>
        ) : (
          <>
            {!live && (
              <button onClick={() => send("delay", { minutes: 20 })}>
                <AlarmClockPlus />
                晚到 20 分钟
              </button>
            )}
            {s.gate === (s.t2?.gate || "G01") && usable(s) && !s.done.includes("scan") && (
              <button onClick={() => send("gate")}>
                <ArrowRightLeft />
                模拟换口
              </button>
            )}
            {live ? (
              <select
                aria-label="模拟设施变化"
                value=""
                onChange={(e) => send("closure", { station: e.target.value })}
              >
                <option value="" disabled>
                  模拟设施变化
                </option>
                {["E1", "E2", "E3", "E4", "SEC-A", "SEC-B", "CF02"].map((id) => (
                  <option key={id} value={id}>
                    {s.closed.includes(id) ? "恢复" : "停用"} {id}
                  </option>
                ))}
              </select>
            ) : (
              <button onClick={() => ask("托运要准备什么？")}>
                <MessageCircleQuestion />
                托运须知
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
          aria-label="向云途助手提问"
          value={text}
          maxLength={500}
          placeholder="试试说「我不需要托运」"
          onChange={(e) => input(e.target.value)}
        />
        <button className="primary" disabled={!text.trim() || !!pending} aria-label="发送">
          <ArrowUp />
        </button>
      </form>
    </aside>
  );
}

const legacy = new URLSearchParams(location.search).get("demo") === "legacy";
function App() {
  const ticket = useRef<TicketData>();
  const [s, update] = useState<State>(),
    [g, geometry] = useState<Geometry>();
  const [error, warn] = useState(""),
    [dialog, open] = useState("");
  const [playing, play] = useState(false),
    [speed, rate] = useState(180);
  const [time, tick] = useState(0);
  const [focus, locate] = useState<{ id: string }>();
  const [assistant, showAssistant] = useState(false);
  useEffect(() => {
    const layout = window.matchMedia("(max-width: 980px)");
    const reset = () => showAssistant(false);
    layout.addEventListener("change", reset);
    return () => layout.removeEventListener("change", reset);
  }, []);
  const state = useRef<State>();
  const queue = useRef(Promise.resolve());
  const save = (next: State) => {
    state.current = next;
    update(ticket.current ? displayTicket(next, ticket.current) : next);
    tick(next.now);
  };
  useEffect(() => {
    if (!legacy) return;
    const id = localStorage.getItem("rbcc-journey");
    Promise.all([
      request("map"),
      id ? request("journeys/" + id).catch(() => request("journeys", {})) : request("journeys", {}),
    ])
      .then(([data, journey]) => {
        geometry(data);
        save(journey);
        localStorage.setItem("rbcc-journey", journey.id);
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
          (next.reminder && !prev.reminder) ||
          next.gate !== prev.gate ||
          !usable(next)
        )
          play(false);
        save(next);
        if (window.matchMedia("(max-width: 980px)").matches) {
          if (["reset", "plan", "accept", "decline"].includes(action)) showAssistant(false);
          else if (
            next.proposal ||
            (next.alert && !prev.alert) ||
            (next.reminder && !prev.reminder) ||
            next.boarded ||
            action === "delay" ||
            (action === "profile" && !usable(next))
          )
            showAssistant(true);
        }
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
  if (!legacy && !s)
    return (
      <Entry
        logo={logo}
        start={(data, journey, map) => {
          ticket.current = data;
          geometry(map);
          save(journey);
        }}
      />
    );
  if (!s || !g)
    return (
      <div className="loading">
        {logo}
        {error || "正在载入机场地图…"}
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
      <div className={assistant ? "app assistantOpen" : "app"}>
        <Header
          {...{ s, g, t, send, assistant }}
          showAssistant={(visible) => {
            if (visible) play(false);
            showAssistant(visible);
          }}
          edit={() => popup("edit")}
        />
        <main className="wrap">
          <Terminal {...{ s, g, t, focus, playing }} pause={() => play(false)} />
          <Timeline
            {...{ s, g, t, send, playing, play, speed, rate, assistant }}
            show={() => popup("detail")}
            focus={(id) => {
              play(false);
              locate({ id });
            }}
          />
          <Guidance s={s} send={send} visible={assistant} close={() => showAssistant(false)} />
        </main>
      </div>
      {error && (
        <div className="toast" role="alert">
          {error}
        </div>
      )}
      {dialog === "edit" && <Settings {...{ s, send, close }} />}
      {dialog === "detail" && <Details {...{ s, g, close }} />}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
