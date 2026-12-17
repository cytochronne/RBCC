import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Plane,
  PlaneTakeoff,
  Map,
  Navigation,
  Route,
  RotateCcw,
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
  const deadlineName = deadline === "bag" ? "托运" : deadline === "checkin" ? "值机" : "检票";
  return (
    <>
      <header>
        <div className="wrap">
          <div className="brand">
            {logo}云途<span>机场出发助手</span>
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
              模拟数据
            </span>
            <button className="plain" onClick={() => send("reset")}>
              <RotateCcw />
              重置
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
          <button disabled={s.boarded || !!s.proposal} onClick={edit}>
            <SlidersHorizontal />
            调整行程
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
          查看明细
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
                <span>
                  {e.task === "scan"
                    ? s.gate + " 检票"
                    : "stay" in e && e.stay
                      ? "离开" + e.label
                      : e.label}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="warning">{s.alert || "当前没有可执行路线，请调整条件。"}</p>
      )}
      <div className="playback">
        {planMode ? (
          <>
            <span>
              {p.speed} 米/秒 · {p.step_free ? "无台阶" : "常规路线"} ·{" "}
              {s.catalog.scenarios[p.scenario]}客流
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
                          " · " +
                          at.label +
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
        <button className="plain" onClick={close}>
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
            {clock(e.arrival, true)} 到达 · 路程 {minutes(e.move)} 分钟 · 排队 {minutes(e.wait)}{" "}
            分钟 · 办理 {minutes(e.service)} 分钟
            {!!e.stay && " · 停留 " + minutes(e.stay) + " 分钟"}
          </p>
          {e.end - e.start - e.move - e.stay > e.service + e.wait && (
            <small>
              等待开放 {minutes(e.end - e.start - e.move - e.stay - e.service - e.wait)} 分钟
            </small>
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

function Guidance({ s, send, g }: { s: State; g: Geometry; send: Send }) {
  const p = s.preview || s.profile,
    plan = s.plan;
  const offer = s.proposal || s.live_candidate;
  const alts = plan.alternatives;
  const [faster, other] = [...alts].sort((a, b) => a.end - b.end);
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
        <h2>云途助手</h2>
        <small className={s.provider ? "blue" : ""}>
          {pending
            ? "正在处理…"
            : s.provider
              ? s.provider +
                " · " +
                (s.agent === "model" ? tools[s.tool ?? ""] || "对话" : "已配置")
              : "未连接模型"}
        </small>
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
              ) : plan.reason_codes.includes("SEARCH_LIMIT") ? (
                "达到搜索上限，尚未找到可行方案。可指定活动顺序或地点再试。"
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
                  建议从 <strong>{g.facilities[plan.security].name}</strong> 通行，
                </>
              )}
              预计 <strong>{plan.times.scan}</strong> 完成检票，{plan.times.board} 登机。
              {plan.status === "tight" && <>未达到 {p.buffer} 分钟的余量目标。</>}
            </div>
            {!s.done.includes("security") && alts.length > 0 && (
              <div className="comparison">
                <h3>安检方案对比</h3>
                {alts.map((a) => (
                  <div
                    key={a.security}
                    className={"choice " + (a.security === plan.security ? "best" : "")}
                  >
                    <span>
                      <ShieldCheck />
                      {g.facilities[a.security].name}
                    </span>
                    <span>排队 {minutes(a.wait)} 分钟</span>
                    <b>{clock(a.end)} 完成</b>
                  </div>
                ))}
                {other && other.end !== faster.end && (
                  <small>
                    {g.facilities[faster.security].name}
                    {faster.move !== other.move &&
                      (faster.move > other.move ? "多" : "少") +
                        "走 " +
                        minutes(Math.abs(faster.move - other.move)) +
                        " 分钟，"}
                    {faster.wait !== other.wait &&
                      (faster.wait > other.wait ? "多" : "少") +
                        "排 " +
                        minutes(Math.abs(faster.wait - other.wait)) +
                        " 分钟，"}
                    早 {minutes(other.end - faster.end)} 分钟通过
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
                        停留 {minutes(st.stay)} 分钟
                        {st.activity_ids.length > 1
                          ? "（同时进行 " + st.activity_ids.length + " 项活动）"
                          : ""}
                        。{st.leave_by && "按检票余量目标，最晚 " + st.leave_by + " 离开。"}
                      </p>
                    </div>
                  </div>
                );
              })}
            {plan.excluded_activities.map((a) => {
              const reasons: Record<string, string> = {
                BUFFER: "保留检票余量",
                DEADLINE: "可能超时",
                NO_FEASIBLE_ROUTE: "没有可行路线或时段",
                LOWER_UTILITY: "优先安排其他活动",
                SEARCH_LIMIT: "搜索达到上限",
                PAST_STAGE: "已错过指定环节",
              };
              const activity = p.activities.find((x) => x.id === a.id);
              const name = activity?.facility_id
                ? g.facilities[activity.facility_id].name
                : activity?.type;
              return (
                <p className="warning" key={a.id}>
                  未安排 {name}（{a.id}）· {reasons[a.reason]}
                </p>
              );
            })}
            {plan.search?.limited && (
              <p className="warning">已达到搜索上限，展示已找到的最佳路线。</p>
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
            <div className="bubble">{s.provider || "助手"} 正在理解你的需求…</div>
          </>
        )}
      </div>
      <div className="suggestions">
        {offer ? (
          <div className="proposal">
            <strong>
              <BellRing />
              {s.gate} · 建议 {offer.times.scan} 完成检票 · {offer.activities.length} 项活动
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
            {usable(s) && !s.done.includes("scan") && (
              <select
                aria-label="模拟换口"
                value=""
                onChange={(e) => send("gate", { gate: e.target.value })}
              >
                <option value="" disabled>
                  模拟换口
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
                aria-label="模拟设施变化"
                value=""
                onChange={(e) => send("closure", { station: e.target.value })}
              >
                <option value="" disabled>
                  模拟设施变化
                </option>
                {Object.keys(g.facilities).map((id) => (
                  <option key={id} value={id}>
                    {s.closed.includes(id) ? "恢复" : "停用"} {g.facilities[id].name} {id}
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
    const id = localStorage.getItem("rbcc-journey-v2");
    Promise.all([
      request("map"),
      id ? request("journeys/" + id).catch(() => request("journeys", {})) : request("journeys", {}),
    ])
      .then(([data, journey]) => {
        geometry(data);
        save(journey);
        localStorage.setItem("rbcc-journey-v2", journey.id);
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
