import { useEffect, useRef, useState } from "react";
import { ArrowRight, Coffee, X, Clock3 } from "lucide-react";
import { decide } from "../decision/policy";
import { gates } from "../indoor/plan";
import { tr } from "../language";
import type { useLive } from "./live";
import type { CoffeeOption, useRecalculate } from "./recalculate";
import { china, time, type Result, type Settings, type Timed } from "./trip";
import "./decisions.css";

type Props = {
  settings: Settings;
  stages: Timed[];
  result: Result;
  live: ReturnType<typeof useLive>;
  replan: ReturnType<typeof useRecalculate>;
  previewTraffic: (traffic: "default" | "busy") => void;
};

function formatAt(seconds: number, base: number) {
  return (
    time(seconds * 1000, base) + ":" + String(seconds % 60).padStart(2, "0")
  );
}
function message(e: unknown) {
  return e instanceof Error && !(e instanceof TypeError)
    ? e.message
    : tr(
        "无法连接行程服务，原安排未变。",
        "Could not reach the planner. Your trip is unchanged.",
      );
}

function CoffeeChoices({
  live,
  replan,
  stages,
  settings,
  wasHolding,
  cancel,
}: Props & {
  wasHolding: boolean;
  cancel: () => void;
}) {
  const [options, set] = useState<CoffeeOption[]>();
  const [error, warn] = useState("");
  const [pack, prepare] = useState<0 | 3>(settings.pack_min ?? 0);
  const [revision, retry] = useState(0);
  const latest = useRef(replan.compareCoffee);
  latest.current = replan.compareCoffee;
  useEffect(() => {
    let active = true;
    set(undefined);
    warn("");
    latest.current(pack).then(
      ({ options }) => {
        if (active) set(options);
      },
      (e) => {
        if (active) warn(message(e));
      },
    );
    return () => {
      active = false;
    };
  }, [pack, revision]);
  const cutoff = china(settings.cutoff_at);
  const stage = stages[live.stageIndex];
  const consumed =
    stage?.kind === "cafe"
      ? Math.max(
          0,
          Math.floor(live.spent - live.indoor - stage.start - stage.walk_s),
        )
      : 0;
  // Only the displayed position is held during comparison. Delay keeps advancing.
  const rows = options?.map((option) => {
    if ("error" in option) return option;
    const eta = Math.ceil(
      live.eta / 1000 + option.elapsed_s - (live.duration - live.indoor),
    );
    return { ...option, eta };
  });
  const policy = decide({
    now: Math.ceil(live.clock / 1000),
    cutoff: cutoff / 1000,
    buffer: settings.buffer_min * 60,
    preparation: pack * 60,
    options:
      rows?.flatMap((row) =>
        "error" in row
          ? []
          : [
              {
                minutes: row.minutes,
                approach: row.approach_s,
                consumed,
                eta: row.eta - (row.minutes ? pack * 60 : 0),
              },
            ],
      ) ?? [],
  });
  return (
    <div className="decision-coffee">
      <div className="decision-row">
        <strong>{tr("喝咖啡还来得及吗？", "Time for coffee?")}</strong>
        <button
          type="button"
          onClick={cancel}
          disabled={replan.busy}
          aria-label={tr("关闭", "Close")}
        >
          <X size={15} />
        </button>
      </div>
      <label>
        <input
          type="checkbox"
          checked={!!pack}
          disabled={replan.busy}
          onChange={(e) => {
            set(undefined);
            prepare(e.target.checked ? 3 : 0);
          }}
        />{" "}
        {tr("离店前需要 3 分钟收拾", "Add 3 min to pack up")}
      </label>
      <small>
        {tr(
          "停步比较中。点选方案确认，时间按当前倍速计算。",
          "Walking is on hold. Select an option to confirm. The clock keeps its current speed.",
        )}
      </small>
      {error ? (
        <p role="alert">
          {error}{" "}
          <button onClick={() => retry((n) => n + 1)}>
            {tr("重新比较", "Refresh")}
          </button>
        </p>
      ) : !rows ? (
        <p role="status">{tr("正在比较路线…", "Comparing routes…")}</p>
      ) : (
        rows.map((row) => {
          const possible = policy.rows.find((v) => v.minutes === row.minutes);
          const selected = policy.best === row.minutes;
          return (
            <button
              type="button"
              className="decision-choice"
              key={row.minutes}
              disabled={replan.busy || !possible?.feasible || "error" in row}
              data-best={selected}
              onClick={() => {
                if ("token" in row)
                  replan
                    .chooseCoffee(row.token, wasHolding)
                    .catch((e) => warn(message(e)));
              }}
            >
              <span>
                {row.minutes
                  ? row.minutes + tr(" 分钟", " min")
                  : tr("不喝咖啡", "Skip coffee")}
                {selected && <b>{tr("推荐", "Best")}</b>}
              </span>
              <span>
                {"error" in row
                  ? tr("不可用", "Unavailable")
                  : !possible?.feasible
                    ? tr("时间不足", "Too late")
                    : formatAt(row.eta, live.clock)}
                {possible?.feasible &&
                  !possible.meetsBuffer &&
                  tr(" · 余量不足", " · Tight")}
              </span>
            </button>
          );
        })
      )}
      {policy.latestWalk !== undefined && !!policy.best && (
        <small>
          {tr("按推荐方案最晚离店 ", "Leave the café by ")}
          {formatAt(policy.latestWalk, live.clock)}
        </small>
      )}
    </div>
  );
}

export function JourneyDecisions(props: Props) {
  const { settings, live, result, stages, replan, previewTraffic } = props;
  const [coffee, compare] = useState<{ held: boolean }>();
  const [gate, chooseGate] = useState("");
  const [error, warn] = useState("");
  const cutoff = china(settings.cutoff_at);
  const evidence = result.schedule.evidence;
  const latest = evidence?.latest_full_at,
    flex = evidence?.latest_flex_at;
  const security = stages.find((s) => s.kind === "security");
  const entered =
    security &&
    live.active &&
    (live.spent - live.indoor >= security.start + security.walk_s ||
      security.queue_s == null ||
      stages.some((s) => s.kind === "walk" && s.queue_s != null));
  const traffic = settings.traffic ?? "default";
  const past = live.active && live.clock >= cutoff;
  const indoor = !!replan.progress && !live.blocked && !past && !replan.expired;
  useEffect(() => {
    if (!live.holding || !indoor) compare(undefined);
  }, [live.holding, indoor]);
  if (live.active && !indoor && !past) return null;
  if (past)
    return (
      <p className="t2-warn">
        {tr(
          "已过登机截止，请联系航司确认改签。仍可向助手求助。",
          "Boarding has closed. Contact the airline about rebooking. You can still ask the assistant for help.",
        )}
      </p>
    );
  function attempt(action: Promise<void>) {
    warn("");
    action.catch((e) => warn(message(e)));
  }
  return (
    <section
      className="journey-decisions"
      aria-label={tr("行程选择", "Trip options")}
    >
      {!live.active && evidence && (
        <>
          <div className="decision-row">
            <span>
              <Clock3 size={15} /> {tr("最晚进入 T2", "Enter T2 by")}
            </span>
            <strong>
              {latest
                ? time(Date.parse(latest), cutoff)
                : tr("需调整", "Review plan")}
            </strong>
          </div>
          {flex && flex !== latest && (
            <div className="decision-row">
              <span>{tr("取消可选停留", "Without optional stops")}</span>
              <b>{time(Date.parse(flex), cutoff)}</b>
            </div>
          )}
          <small>
            {tr(
              "已计入登机预留，请另核对值机与托运截止。",
              "Includes your buffer. Check bag drop and check-in deadlines separately.",
            )}
          </small>
        </>
      )}
      {!entered && security && (
        <div className="decision-row">
          <span
            title={tr(
              "用历史客流差值模拟，非实时安检数据",
              "Simulated using historical data",
            )}
          >
            {tr("模拟排队", "Simulated wait")}{" "}
            {Math.ceil((security.queue_s ?? 0) / 60)} {tr("分钟", "min")}
          </span>
          <div className="traffic-options">
            {(["default", "busy"] as const).map((t) => (
              <button
                key={t}
                type="button"
                disabled={replan.busy || !!coffee}
                aria-pressed={traffic === t}
                onClick={() => {
                  if (t === traffic) return;
                  if (live.active) attempt(replan.changeTraffic(t));
                  else previewTraffic(t);
                }}
              >
                {t === "busy" ? tr("繁忙", "Busy") : tr("常规", "Normal")}
              </button>
            ))}
          </div>
        </div>
      )}
      {indoor && !coffee && (
        <div className="decision-row">
          <select
            aria-label={tr("新的登机口", "New gate")}
            value={gate}
            onChange={(e) => chooseGate(e.target.value)}
          >
            <option value="">{tr("模拟换口", "Gate change")}</option>
            {gates
              .filter(
                (g) => g.ref[0] === settings.gate[0] && g.ref !== settings.gate,
              )
              .map((g) => (
                <option key={g.ref} value={g.ref}>
                  {g.ref} · {g.floor}
                </option>
              ))}
          </select>
          <button
            type="button"
            disabled={!gate || replan.busy}
            aria-label={tr("确认换口", "Confirm gate change")}
            onClick={() => attempt(replan.changeGate(gate, live.holding))}
          >
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            disabled={replan.busy}
            onClick={() => {
              warn("");
              compare({ held: live.holding });
              live.setHolding(true);
            }}
          >
            <Coffee size={15} />
            {tr("比较咖啡方案", "Coffee options")}
          </button>
        </div>
      )}
      {coffee && indoor && live.holding && (
        <CoffeeChoices
          {...props}
          wasHolding={coffee.held}
          cancel={() => {
            compare(undefined);
            live.setHolding(coffee.held);
          }}
        />
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
