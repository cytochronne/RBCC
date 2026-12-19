import { tr, label, english } from "../language";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Clock3, Send, Sparkles, Trash2, X } from "lucide-react";
import { gateFloor } from "../indoor/plan";
import type { AccessLeg } from "./Access";
import type { Position } from "./equipment";
import {
  PriorityPlace,
  RouteProposal,
  Sources,
  type Source,
} from "./RouteProposal";
import {
  type Result,
  type Settings,
  type Selection,
  china,
  fetchTrip,
  tripInput,
  time,
  mins,
} from "./trip";
import "./advisor.css";

export type Priority = {
  id: string;
  name: string;
  floor: string;
  kind: string;
  distance_m: number;
  walk_s: number;
  minutes: number;
};

export type Proposal = {
  candidate_id: string;
  summary: string;
  arrival: string;
  margin_s: number;
  delta_s: number;
  stages: string[];
  needs_confirmation: boolean;
  action?: "hold" | "resume" | "route";
  token: string;
  priority?: Priority;
};

type Props = {
  open?: boolean;
  flightUpdates?: React.ReactNode;
  position: Position;
  carrying: boolean;
  locate(id: string, fromAssistant?: boolean): void;
  settings: Settings;
  leg: AccessLeg | null;
  shops: Selection[];
  result?: Result;
  enabled: boolean;
  start: number;
  delay: number;
  apply: (minutes: number) => void;
  close: () => void;
  openShops: () => void;
  live?: { clock: number; eta: number; stage: string };
  findFacility?: (query: string) => void;
  progress?: unknown;
  journeyKey: number;
  routeKey: string;
  askRequest: (body: object) => Promise<Reply>;
  onConfirm: (proposal: Proposal) => Promise<void>;
  busy?: boolean;
};

type Turn = {
  question: string;
  answer: string;
  station_id?: string;
  facility?: string;
  priority?: Priority;
  routeKey?: string;
  local?: boolean;
  sources?: Source[];
};

export type Reply = Omit<Turn, "question" | "routeKey"> & {
  kind?: string;
  proposals?: Proposal[];
  selected?: string;
  dismissed?: boolean;
  compared?: boolean;
};

type Preview = {
  choices: Proposal[];
  chosen: Proposal;
  compared: boolean;
  highlight: boolean;
};

export function Advisor(props: Props) {
  // Keep the passenger's sharing preference across trips. A new journey gets
  // its own log, draft, model context, outstanding requests and candidate cards.
  const [offline, setOffline] = useState(false);
  return (
    <Conversation
      key={props.journeyKey}
      {...props}
      cloud={props.enabled && !offline}
      setOffline={setOffline}
    />
  );
}

function Conversation(
  props: Props & { cloud: boolean; setOffline: (offline: boolean) => void },
) {
  const {
    open = true,
    position,
    carrying,
    locate,
    settings,
    leg,
    shops,
    result,
    enabled,
    start,
    close,
    live,
    findFacility,
    progress,
    routeKey,
    askRequest,
    cloud,
    setOffline,
    onConfirm,
    busy,
  } = props;
  const [question, write] = useState("");
  const [turns, update] = useState<Turn[]>([]);
  const [pending, wait] = useState("");
  const [failure, setFailure] = useState<Pick<Turn, "question" | "answer">>();
  const [trial, toggle] = useState(true);
  const [preview, show] = useState<Preview>();
  const [confirming, confirmBusy] = useState(false);
  const [error, warn] = useState("");
  const [notice, notify] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const revision = useRef(0);
  const disabled = !!pending || confirming || !!busy;

  // Closing the panel and rerouting both preserve this journey's conversation.
  // Only requests and actions for the current route can still be used.
  useLayoutEffect(() => {
    show(undefined);
    setFailure(undefined);
    warn("");
    notify("");
    wait("");
    confirmBusy(false);
    return () => {
      revision.current++;
    };
  }, [routeKey]);

  useEffect(() => {
    if (open && log.current && (turns.length || pending || failure))
      log.current.scrollTop = log.current.scrollHeight;
  }, [open, turns, pending, failure, preview, error, notice]);

  function dismiss(message: string) {
    show(undefined);
    warn("");
    notify(message);
  }

  async function confirm() {
    if (disabled || closed || !preview?.chosen.needs_confirmation) return;
    const current = revision.current;
    confirmBusy(true);
    warn("");
    try {
      await onConfirm(preview.chosen);
      if (revision.current === current)
        dismiss(tr("已更新行程。", "Trip updated."));
    } catch (e) {
      if (revision.current === current)
        warn(
          e instanceof Error &&
            !(e instanceof TypeError) &&
            !(english() && /[㐀-鿿]/.test(e.message))
            ? e.message
            : tr(
                "更新失败，请稍后重试。",
                "Could not update the trip. Try again.",
              ),
        );
    } finally {
      if (revision.current === current) confirmBusy(false);
    }
  }

  async function send(text: string) {
    const prompt = text.trim();
    if (!prompt || disabled) return;
    const current = revision.current;
    write("");
    wait(prompt);
    setFailure(undefined);
    warn("");
    notify("");
    toggle(false);
    // Only the last four opted-in model exchanges can become model context.
    // Equipment answers, private profile data and road addresses stay out.
    const history = cloud
      ? turns
          .filter((t) => !t.local && !t.station_id && !t.priority)
          .slice(-4)
          .map((t) => ({
            question: t.question,
            answer: t.answer.slice(0, 1200),
          }))
      : [];
    try {
      const response = await askRequest({
        ...(result && { trip: tripInput(settings, start, shops) }),
        flight_number: settings.flight_number || undefined,
        progress,
        candidates: closed ? [] : (preview?.choices.map((p) => p.token) ?? []),
        selected: closed ? undefined : preview?.chosen.candidate_id,
        ...(result &&
          live && {
            live: { clock: live.clock, eta: live.eta, stage: live.stage },
          }),
        ...(leg && {
          road: {
            mode: leg.travel,
            duration_s: Math.round(leg.duration_s),
          },
        }),
        question: prompt,
        locale: english() ? "en" : "zh",
        history,
        position: { floor: position.floor, x: position.x, z: position.z },
        share_with_model: cloud,
      });
      if (current !== revision.current) return;
      const { answer, station_id, facility, sources, priority } = response;
      update((old) => [
        ...old,
        {
          question: prompt,
          answer,
          station_id,
          facility,
          priority: response.proposals?.length ? undefined : priority,
          routeKey,
          sources,
          local: !cloud || !!response.local || !!response.kind || !!priority,
        },
      ]);
      const choices = response.proposals ?? preview?.choices;
      if (response.dismissed || !choices?.length) {
        show(undefined);
      } else {
        const selected = response.selected ?? preview?.chosen.candidate_id;
        show({
          choices,
          chosen:
            choices.find((choice) => choice.candidate_id === selected) ??
            choices[0],
          compared: !!response.compared,
          // A message can select or highlight a candidate but never apply it.
          highlight: /^(确认|采用|同意|就用|好的|应用|可以|yes|ok)/i.test(
            prompt,
          ),
        });
      }
    } catch (e) {
      if (current !== revision.current) return;
      const detail =
        e instanceof Error && !(e instanceof TypeError) ? e.message : "";
      setFailure({
        question: prompt,
        answer: detail.includes("Too many")
          ? tr(
              "提问有些频繁，请稍等一分钟。",
              "Too many requests. Please wait a minute.",
            )
          : detail && !(english() && /[㐀-鿿]/.test(detail))
            ? detail
            : tr(
                "暂时连不上行程助手，请稍后再试。",
                "Could not process this request. Please retry with your current trip.",
              ),
      });
    } finally {
      if (current === revision.current) wait("");
    }
  }

  const eta =
    live?.eta ?? (result ? Date.parse(result.schedule.arrival_at) : 0);
  const cutoff = china(settings.cutoff_at);
  const remaining = result ? cutoff - Math.max(eta, live?.clock ?? eta) : 0;
  const margin = Math.floor(remaining / 60000);
  const late = !!result && remaining <= 0;
  const closed = !!live && live.clock >= cutoff;
  const urgent = closed ? undefined : preview?.chosen.priority;
  const prompts = closed
    ? [
        tr("错过登机了，怎么改签？", "I missed boarding. How can I rebook?"),
        tr("找急救点", "Find first aid"),
        tr("找洗手间", "Find a restroom"),
      ]
    : urgent
      ? [
          ...[5, 10, 15]
            .filter((minutes) => minutes !== urgent.minutes)
            .map((minutes) =>
              tr(
                "停留" + minutes + "分钟",
                "Set the stop to " + minutes + " minutes",
              ),
            ),
          ...(preview && preview.choices.length > 1
            ? [tr("比较方案", "Compare options")]
            : []),
          ...(urgent.kind === "pharmacy"
            ? []
            : [tr("找急救点", "Find first aid")]),
        ]
      : preview
        ? [
            tr("比较方案", "Compare options"),
            preview.chosen.stages.some((stage) =>
              /咖啡|coffee|café/i.test(stage),
            )
              ? tr("取消咖啡", "Remove coffee")
              : tr("加一站咖啡，停留10分钟", "Add a 10 minute coffee stop"),
            tr("改走直梯", "Use the lift"),
            tr("找洗手间", "Find a restroom"),
            tr("找急救点", "Find first aid"),
            tr("来得及登机吗？", "Will I make my flight?"),
          ]
        : [
            ...(result
              ? [
                  tr("加一站咖啡，停留10分钟", "Add a 10 minute coffee stop"),
                  tr("改走直梯", "Use the lift"),
                  tr("来得及登机吗？", "Will I make my flight?"),
                  tr("还能喝咖啡吗？", "Do I have time for coffee?"),
                ]
              : [
                  tr("打车还是地铁？", "Taxi or metro?"),
                  tr("怎么开始规划？", "How do I plan a trip?"),
                ]),
            ...(leg ? [tr("路上要多久？", "How long to the airport?")] : []),
            tr("找洗手间", "Find a restroom"),
            tr("找急救点", "Find first aid"),
            ...(carrying
              ? [tr("最近归还点", "Where can I return my equipment?")]
              : [
                  tr("最近的行李车", "Nearest trolley"),
                  tr("最近的轮椅", "Nearest wheelchair"),
                ]),
          ];
  return (
    <section
      hidden={!open}
      className="t2-info t2-advisor gm-chat"
      aria-label={tr("行程助手", "Trip assistant")}
    >
      <header>
        <span className="chat-logo">
          <Sparkles size={19} />
        </span>
        <div>
          <h2>{tr("行程助手", "Trip assistant")}</h2>
          <small>
            {live
              ? tr("随行中 · ", "Live · ") + time(live.clock)
              : tr("广州白云 T2", "Guangzhou Baiyun T2")}{" "}
            ·{" "}
            {cloud ? tr("AI 问答", "Online AI") : tr("本地问答", "Local help")}
          </small>
        </div>
        {(turns.length > 0 || failure) && (
          <button
            className="t2-quiet"
            type="button"
            aria-label={tr("清空对话", "Clear chat")}
            title={tr("清空对话", "Clear chat")}
            disabled={disabled}
            onClick={() => {
              update([]);
              setFailure(undefined);
              write("");
              dismiss("");
              toggle(true);
            }}
          >
            <Trash2 size={16} />
          </button>
        )}
        <button
          className="t2-quiet"
          type="button"
          aria-label={tr("关闭助手", "Close assistant")}
          onClick={close}
        >
          <X size={20} />
        </button>
      </header>
      {result && (
        <div
          className="chat-status"
          data-tight={late || margin < settings.buffer_min}
        >
          <b>
            {settings.gate} · {gateFloor(settings.gate)}
          </b>
          {tr("预计 " + time(eta, start) + " 抵达", "ETA " + time(eta, start))}
          <strong>
            {closed
              ? tr("登机已截止", "Boarding closed")
              : remaining === 0
                ? tr("抵达时已截止", "Boarding closed on arrival")
                : late
                  ? tr("预计晚 " + -margin + " 分钟", -margin + " min late")
                  : margin
                    ? tr(
                        "距截止余 " + margin + " 分钟",
                        margin + " min to spare",
                      )
                    : tr("距截止不足 1 分钟", "Under 1 min to spare")}
          </strong>
          {live && (
            <small>
              {tr("当前 · ", "Now · ")}
              {label(
                live.stage
                  .replace(" · 办理中", tr(" · 办理中", " · In service"))
                  .replace(" · 等候中", tr(" · 等候中", " · Waiting"))
                  .replace(" · 换层中", tr(" · 换层中", " · Changing floors"))
                  .replace(" · 步行中", tr(" · 步行中", " · Walking"))
                  .replace(" · 途中停留", tr(" · 途中停留", " · On a break"))
                  .replace("前往 ", tr("前往 ", "Towards ")),
              )}
            </small>
          )}
        </div>
      )}
      {props.flightUpdates}
      <div className="t2-question">
        <div
          className="chat-log"
          ref={log}
          role="log"
          aria-label={tr("对话记录", "Chat history")}
        >
          {!turns.length && !pending && !failure && (
            <div className="chat-welcome">
              {result
                ? late
                  ? tr(
                      "时间很紧，请先联系航司确认登机或改签。",
                      "Contact your airline now about boarding or rebooking.",
                    )
                  : tr(
                      "想加一站或换条路线？先看看抵达时间的变化，确认后再更新行程。",
                      "Want a stop or a different route? Compare arrival times before confirming the change.",
                    )
                : tr(
                    "你好，准备去白云机场吗？可以先聊聊怎么去 T2，或问我在哪里找设施。",
                    "Heading to Baiyun? Ask how to reach T2 or where to find a facility.",
                  )}
            </div>
          )}
          {turns.map((turn, i) => (
            <div className="chat-turn" key={i}>
              <p className="chat-mine">{turn.question}</p>
              <p className="chat-reply">{turn.answer}</p>
              {i === turns.length - 1 &&
                !failure &&
                turn.priority &&
                turn.routeKey === routeKey &&
                !urgent && (
                  <PriorityPlace
                    place={turn.priority}
                    locate={locate}
                    disabled={disabled}
                  />
                )}
              {!!turn.sources?.length && <Sources items={turn.sources} />}
              {cloud && turn.local && !turn.station_id && (
                <small>{tr("本地参考", "Local guidance")}</small>
              )}
              {i === turns.length - 1 &&
                turn.routeKey === routeKey &&
                !disabled &&
                !failure && (
                  <>
                    {turn.station_id && (
                      <button
                        className="chat-action"
                        onClick={() => locate(turn.station_id!)}
                      >
                        {tr("在地图上查看", "Show on map")}{" "}
                        <ArrowRight size={15} />
                      </button>
                    )}
                    {turn.facility && findFacility && (
                      <button
                        className="chat-action"
                        onClick={() => findFacility(turn.facility!)}
                      >
                        {tr("查找", "Find ")}
                        {english()
                          ? ((
                              {
                                咖啡: "coffee",
                                饮水: "water",
                                电梯: "a lift",
                                休息: "a lounge",
                                停车: "parking",
                              } as Record<string, string>
                            )[turn.facility] ?? label(turn.facility))
                          : turn.facility}{" "}
                        <ArrowRight size={15} />
                      </button>
                    )}
                  </>
                )}
            </div>
          ))}
          {preview && !closed && (
            <RouteProposal
              choices={preview.choices}
              selected={preview.chosen}
              compared={preview.compared}
              highlight={preview.highlight}
              eta={eta}
              start={start}
              buffer={settings.buffer_min}
              disabled={disabled}
              confirming={confirming}
              error={error}
              locate={locate}
              live={!!progress}
              select={(chosen) => {
                warn("");
                show({ ...preview, chosen, highlight: false });
              }}
              dismiss={() =>
                dismiss(tr("已保留原路线。", "Keeping your original route."))
              }
              confirm={confirm}
            />
          )}
          {notice && (
            <div className="chat-notice" role="status">
              {notice}
            </div>
          )}
          {failure && (
            <div className="chat-turn">
              <p className="chat-mine">{failure.question}</p>
              <p className="chat-reply">{failure.answer}</p>
              <button
                className="chat-action"
                disabled={disabled}
                onClick={() => send(failure.question)}
              >
                {tr("重试", "Retry")}
              </button>
            </div>
          )}
          {pending && (
            <div className="chat-turn">
              <p className="chat-mine">{pending}</p>
              <div role="status">
                {tr("正在查看行程…", "Reviewing your trip…")}
              </div>
            </div>
          )}
        </div>
      </div>
      {result && !live && !preview && !pending && (
        <div className="chat-trial">
          <button
            className="t2-quiet"
            aria-expanded={trial}
            onClick={() => toggle(!trial)}
          >
            <Clock3 size={15} />{" "}
            {tr("晚到机场会怎样？", "What if I arrive late?")}{" "}
            <span>{trial ? tr("收起", "Hide") : tr("试算", "Compare")}</span>
          </button>
          {open && trial && <Delay {...props} result={result} />}
        </div>
      )}
      <div className="chat-prompts">
        {prompts.map((q) => (
          <button key={q} disabled={disabled} onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        className="chat-compose"
        onSubmit={(e) => {
          e.preventDefault();
          send(question);
        }}
      >
        <input
          maxLength={600}
          aria-label={tr("询问行程", "Ask about your trip")}
          placeholder={
            preview
              ? tr("继续调整或比较方案…", "Refine or compare options…")
              : tr(
                  "问路线、时间或附近设施…",
                  "Ask about routes, time or facilities…",
                )
          }
          value={question}
          onChange={(e) => write(e.target.value)}
        />
        <button
          aria-label={tr("发送", "Send")}
          disabled={disabled || !question.trim()}
        >
          <Send size={16} />
        </button>
      </form>
      <footer>
        {enabled && (
          <label>
            <input
              type="checkbox"
              checked={cloud}
              onChange={(e) => setOffline(!e.target.checked)}
            />{" "}
            AI
          </label>
        )}
        <small>
          {cloud
            ? tr(
                "发送问题、近 4 轮 AI 对话与行程摘要。查询机票时可能发送航班号。请勿输入隐私信息。",
                "Shares your question, up to four AI exchanges and a trip summary. Flight queries may include your flight number. Avoid personal details.",
              )
            : tr(
                "本地估算，不含实时航班和排队信息。",
                "Local estimates. No live flight or queue data.",
              )}
        </small>
      </footer>
    </section>
  );
}

function Delay({
  settings,
  shops,
  start,
  delay,
  result,
  apply,
  openShops,
  leg,
}: Props & { result: Result }) {
  const [test, setTest] = useState(delay || 15);
  const [preview, show] = useState<Result>();
  const [error, warn] = useState("");
  useEffect(() => {
    warn("");
    if (test === delay) {
      show(result);
      return;
    }
    const abort = new AbortController();
    show(undefined);
    const id = setTimeout(async () => {
      try {
        const next = await fetchTrip(
          settings,
          start + (test - delay) * 60000,
          shops,
          abort.signal,
        );
        if (!abort.signal.aborted) show(next);
      } catch {
        if (!abort.signal.aborted)
          warn(
            tr(
              "暂时无法试算，请检查登机时间。",
              "Check your boarding time and try again.",
            ),
          );
      } finally {
        clearTimeout(timeout);
      }
    }, 120);
    const timeout = setTimeout(() => {
      abort.abort();
      warn(tr("等待超时，请重新试算。", "Timed out. Please try again."));
    }, 20000);
    return () => {
      clearTimeout(id);
      clearTimeout(timeout);
      abort.abort();
    };
  }, [test, settings, start, delay, shops, result]);
  const trial = preview?.schedule;
  const lost = result.schedule.visits.filter((v) =>
    trial?.excluded.some((e) => e.id === v.id),
  );
  const base = start - delay * 60000;
  return (
    <>
      {leg && (
        <p>
          {tr("室外与室内合计约 ", "Total travel time including the terminal ")}
          {mins(
            leg.duration_s +
              (settings.transfer + delay) * 60 +
              result.schedule.elapsed_s,
          )}
          {tr("。", ".")}
        </p>
      )}
      {settings.gate.startsWith("A") && (
        <button onClick={openShops} className="t2-quiet">
          {result.schedule.visits.length
            ? tr("已安排 ", "Planned · ") +
              result.schedule.visits
                .map((v) => label(v.name))
                .join(tr("、", ", "))
            : tr("查看商店", "Browse shops")}{" "}
          <ArrowRight size={14} />
        </button>
      )}
      <div className="t2-tests">
        {[0, 15, 30, 60].map((n) => (
          <button
            key={n}
            onClick={() => {
              show(undefined);
              setTest(n);
            }}
            disabled={test === n}
            aria-pressed={test === n}
          >
            {n ? "+" + n + tr(" 分", " min") : tr("准时", "On time")}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {error ||
          (trial
            ? time(base + test * 60000, base) +
              tr(" 进楼，", " at T2 · ") +
              time(Date.parse(trial.arrival_at), base) +
              tr(" 到登机口。", " at gate. ") +
              (trial.margin_s === 0
                ? tr("抵达时已截止。", "Boarding closes at arrival. ")
                : trial.margin_s < 0
                  ? tr(
                      "预计晚到 " + mins(-trial.margin_s) + "。",
                      mins(-trial.margin_s) + " late. ",
                    )
                  : tr(
                      "距截止还有 " +
                        Math.floor(trial.margin_s / 60) +
                        " 分钟。",
                      Math.floor(trial.margin_s / 60) + " min to spare. ",
                    )) +
              (lost.length
                ? tr("将跳过 ", "Skipping ") +
                  lost.map((v) => label(v.name)).join(tr("、", ", ")) +
                  tr("。", ".")
                : "")
            : tr("正在重新计算…", "Recalculating…"))}
      </p>
      <button
        className="t2-submit"
        disabled={!preview || delay === test}
        onClick={() => apply(test)}
      >
        {delay === test
          ? tr("已使用此方案", "Current option")
          : test
            ? tr(
                "将到达时间延后 " + test + " 分钟",
                "Arrive " + test + " min later",
              )
            : tr("恢复原到达时间", "Reset arrival time")}
      </button>
    </>
  );
}
