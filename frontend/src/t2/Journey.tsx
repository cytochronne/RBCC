import {
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  CarFront,
  Check,
  ChevronRight,
  CircleDot,
  Footprints,
  MapPin,
  MapPinned,
  Navigation,
  Pause,
  PlaneTakeoff,
  Play,
  Radio,
  RotateCcw,
  Settings2,
  TrainFront,
  X,
} from "lucide-react";
import { tr, english, label as translated } from "../language";
import { gateFloor } from "../indoor/plan";
import type { AccessLeg } from "./Access";
import type { useLive } from "./live";
import {
  china,
  entrances,
  mins,
  time,
  type Result,
  type Settings,
  type Timed,
} from "./trip";

const modes = {
  taxi: { label: "打车", Icon: Navigation },
  driving: { label: "自驾", Icon: CarFront },
  transit: { label: "公交地铁", Icon: TrainFront },
  walking: { label: "步行", Icon: Footprints },
};
const travel = (mode: keyof typeof modes) =>
  tr(
    modes[mode].label,
    { taxi: "Taxi", driving: "Drive", transit: "Transit", walking: "Walk" }[
      mode
    ],
  );

function direction(text: string) {
  if (!english()) return text;
  const steps: Record<string, string> = {
    "沿机场大道前往 T2": "Take Airport Avenue to T2.",
    "沿机场高速向北，转入机场大道":
      "Head north on the Airport Expressway, then turn onto Airport Avenue.",
    "进入 T2 停车区，停车后前往 B2 直梯厅":
      "Park at T2 and head to the B2 lifts.",
    "步行至地铁站，安检进站候车":
      "Walk to the metro, pass the entrance check and wait on the platform.",
    "乘地铁8号线，在客村站换乘": "Take Line 8 and transfer at Kecun.",
    "乘地铁2号线，在嘉禾望岗站换乘":
      "Take Line 2 and transfer at Jiahewanggang.",
    "换乘地铁 3 号线至机场北站": "Change to Line 3 for Airport North.",
    "乘地铁 3 号线至机场北站": "Take Line 3 to Airport North.",
    "按现场步行指引前往 T2 出发层": "Follow signs to T2 departures.",
  };
  if (text.startsWith("驶入出发层，在"))
    return "Get off at " + translated(text.slice(7, -2)) + ".";
  return steps[text] ?? translated(text);
}

const km = (value: number) =>
  value >= 1000
    ? (value / 1000).toFixed(1) + tr(" 公里", " km")
    : Math.round(value) + tr(" 米", " m");
type Live = ReturnType<typeof useLive>;

export function Overview({
  settings,
  leg,
  options,
  unavailable,
  start,
  result,
  select,
  edit,
  skipExtras,
  indoor,
  step,
  focus,
  begin,
  changeOrigin,
  live,
  follow,
}: {
  settings: Settings;
  leg: AccessLeg;
  options: AccessLeg[];
  unavailable: string[];
  start: number;
  result?: Result;
  select: (leg: AccessLeg) => void;
  edit: () => void;
  skipExtras: () => void;
  indoor: () => void;
  step: number;
  focus: (index: number) => void;
  begin: () => void;
  changeOrigin: () => void;
  live?: Live;
  follow: () => void;
}) {
  const departure = Date.parse(leg.departure_at),
    arrival = Date.parse(leg.arrival_at);
  const transfer = (start - arrival) / 1000;
  const schedule = result?.schedule;
  const eta = live?.eta ?? (schedule && Date.parse(schedule.arrival_at));
  const { Icon } = modes[leg.travel];
  const label = travel(leg.travel);
  const level = gateFloor(settings.gate);
  const fastest = options[0]?.travel === leg.travel;
  const failures = unavailable
    .map((k) => (k in modes ? travel(k as keyof typeof modes) : undefined))
    .filter(Boolean);
  const margin = eta ? (china(settings.cutoff_at) - eta) / 1000 : 0;
  const late = margin <= 0;
  const status = late
    ? "late"
    : margin < settings.buffer_min * 60
      ? "tight"
      : "ok";
  const canSkipExtras =
    settings.stops?.some(
      (s) => !s.urgent && (s.kind === "cafe" || s.kind === "food"),
    ) || result?.stages.some((s) => s.kind === "shop" && !s.stop_id);
  const lag = live ? live.eta - start - (schedule?.elapsed_s || 0) * 1000 : 0;
  return (
    <section className="journey" aria-label={tr("全程总览", "Trip overview")}>
      <div className="journey-heading">
        <div className="t2-row">
          <span>
            {settings.flight_number && settings.flight_number + " · "}
            {tr("广州白云 T2", "Baiyun T2")}
          </span>
          <button onClick={edit}>
            <Settings2 />
            {tr("调整行程", "Edit trip")}
          </button>
        </div>
        <div className="journey-title">
          <strong title={translated(leg.origin.name)}>
            {translated(leg.origin.name)}
          </strong>
          <ArrowRight />
          <b>{settings.gate}</b>
          <span className="gate-level">{level}</span>
        </div>
        <div className="journey-times">
          <div>
            <span>{tr("出发", "Depart")}</span>
            <strong>{time(departure)}</strong>
          </div>
          <div>
            <span>{tr("预计到登机口", "Gate ETA")}</span>
            <strong>
              {eta ? time(eta, departure) : tr("计算中", "Planning")}
            </strong>
          </div>
          <div>
            <span>
              {tr("登机截止", "Boarding closes")}
              {settings.cutoff_estimate_min ? tr(" · 估算", " · est.") : ""}
            </span>
            <strong>{time(china(settings.cutoff_at), departure)}</strong>
          </div>
        </div>
        {schedule && eta && (
          <div className="journey-slack" data-status={status}>
            <span>
              {tr("全程约 ", "About ")}
              {mins((eta - departure) / 1000)}
            </span>
            <b>
              {margin === 0
                ? tr("预计到达时已截止", "Gate closed at ETA")
                : late
                  ? tr("预计晚到 ", "Late by ") + mins(-margin)
                  : tr("剩余 ", "") +
                    Math.floor(margin / 60) +
                    tr(" 分钟", " min left")}
            </b>
          </div>
        )}
      </div>
      {schedule &&
        !live &&
        (schedule.visits.length > 0 || schedule.excluded.length > 0) && (
          <section
            className="journey-visits"
            aria-label={tr("计划停留", "Planned stops")}
          >
            <div className="t2-row">
              <strong>{tr("计划停留", "Planned stops")}</strong>
              {schedule.dwell_s > 0 && (
                <span>
                  {tr("共 ", "Total ")}
                  {mins(schedule.dwell_s)}
                  {tr(" · 已计入全程", " · Included")}
                </span>
              )}
            </div>
            {schedule.visits.map((visit, i) => (
              <div key={i} className="t2-row">
                <span>
                  {time(Date.parse(visit.start_at), departure)}　
                  {translated(visit.name)}
                </span>
                <span>
                  {visit.duration_s
                    ? mins(visit.duration_s)
                    : tr("仅途经", "Pass by")}
                </span>
              </div>
            ))}
            {schedule.excluded.length > 0 && (
              <span>
                {schedule.excluded.length}{" "}
                {tr(
                  "家免税店未排入，可在「免税店」查看原因。",
                  "omitted. See Duty-free for details.",
                )}
              </span>
            )}
          </section>
        )}
      {schedule && status !== "ok" && (
        <p className="t2-warn">
          {!live && canSkipExtras ? (
            <>
              {late
                ? tr(
                    "预计晚到，可取消餐饮和免税停留后重新计算。",
                    "Arrival is too late. Skip food and duty-free stops to replan.",
                  )
                : tr(
                    "剩余时间不足预留目标，可减少停留。",
                    "Shorten your stops to keep your gate buffer.",
                  )}
              <button className="t2-quiet" onClick={skipExtras}>
                {tr("取消餐饮和免税停留", "Skip food and duty-free")}
              </button>
            </>
          ) : late ? (
            tr(
              "预计赶不上登机，请尽快联系航司确认改签。",
              "You may miss boarding. Ask your airline about rebooking now.",
            )
          ) : !live ? (
            tr(
              "剩余时间不足预留目标，建议提前出发。",
              "Leave earlier to keep your gate buffer.",
            )
          ) : settings.stops?.some((stop) => stop.urgent) ? (
            tr(
              "时间紧张，请联系航司说明情况。",
              "Time is tight. Contact your airline for assistance.",
            )
          ) : (
            tr(
              "时间紧张，请优先前往登机口。",
              "Time is tight. Head straight to the gate.",
            )
          )}
        </p>
      )}
      <div className="journey-actions">
        <button
          disabled={!result}
          className="start-live"
          onClick={live ? follow : begin}
        >
          <Radio />
          {live ? tr("定位当前位置", "Find me") : tr("开始 Live", "Start Live")}
        </button>
        <button disabled={!result} onClick={indoor}>
          {tr("查看航站楼路线", "Terminal route")}
          <ArrowUpRight />
        </button>
      </div>
      <div className="t2-row journey-label">
        <h2>{tr("前往机场", "To the airport")}</h2>
        <button onClick={changeOrigin} className="t2-quiet">
          {tr("更换起点或时间", "Change start or time")}
          <ChevronRight />
        </button>
      </div>
      <div
        className="journey-modes"
        aria-label={tr("到机场用时比较", "Compare travel times")}
      >
        {options.map((option, i) => {
          const { Icon } = modes[option.travel];
          const label = travel(option.travel);
          return (
            <button
              key={option.travel}
              aria-label={tr("选择", "Select ") + label}
              aria-pressed={option.travel === leg.travel}
              onClick={() => option !== leg && select(option)}
            >
              <span>
                <Icon />
                {label}
              </span>
              <strong>{mins(option.duration_s)}</strong>
              {i === 0 && options.length > 1 && (
                <small>{tr("最快", "Fastest")}</small>
              )}
            </button>
          );
        })}
      </div>
      <p className="journey-caption">
        {leg.provider === "amap"
          ? tr("高德路线", "Amap route")
          : tr("本地演示 · 非实时路况", "Demo · No live traffic")}{" "}
        ·{" "}
        {fastest
          ? tr("已选最快可用方案", "Fastest available")
          : tr("手动选择", "Manual selection")}
        {failures.length > 0 &&
          tr(
            " · 暂无" + failures.join("、") + "路线",
            " · Unavailable — " + failures.join(", "),
          )}
      </p>
      <ol className="journey-path">
        <li>
          <MapPin />
          <div>
            <b>{translated(leg.origin.name)}</b>
            <small>{time(departure)}</small>
          </div>
          <details
            onToggle={(event) => {
              if (!event.currentTarget.open) focus(-1);
            }}
          >
            <summary>
              <Icon />
              {label} · {km(leg.distance_m)} · {mins(leg.duration_s)}
              <ChevronRight />
            </summary>
            <button aria-pressed={step < 0} onClick={() => focus(-1)}>
              {tr("显示全程", "Full route")}
            </button>
            {leg.steps.map((road, i) => (
              <button
                key={i}
                aria-pressed={step === i}
                onClick={() => focus(i)}
              >
                <span>{i + 1}</span>
                {direction(road.instruction)}
                {road.distance_m != null && " · " + km(road.distance_m)}
              </button>
            ))}
          </details>
        </li>
        <li>
          <CircleDot />
          <div>
            <b>{translated(leg.destination.name)}</b>
            <small>
              {time(arrival + (live?.phase === "outdoor" ? lag : 0), departure)}
            </small>
          </div>
          <p>
            {tr("换乘", "Transfer")}
            {transfer > settings.transfer * 60
              ? tr("与延误", " and delays")
              : ""}{" "}
            · {mins(transfer)}
          </p>
        </li>
        <li>
          <MapPinned />
          <div>
            <b>
              {leg.travel === "walking"
                ? tr("3F 步行 · 出发层入口", "3F Walk · Departure entrance")
                : tr(
                    entrances[settings.origin],
                    {
                      "3F": "3F Taxi drop-off",
                      B1: "B1 Airport North metro",
                      B2: "B2 Car park",
                      "1F": "1F Bus stop",
                    }[settings.origin],
                  )}
            </b>
            <small>
              {time(
                start +
                  (live &&
                  (live.phase === "outdoor" || live.phase === "transfer")
                    ? lag
                    : 0),
                departure,
              )}
            </small>
          </div>
          <button className="journey-enter" onClick={indoor} disabled={!result}>
            <span>
              {result
                ? tr("室内 ", "Indoor ") +
                  km(result.distance_m) +
                  " · " +
                  mins(result.schedule.elapsed_s)
                : tr("正在规划室内路线…", "Planning terminal route…")}
            </span>
            <ChevronRight />
          </button>
        </li>
        <li>
          <PlaneTakeoff />
          <div>
            <b>
              {settings.gate} {tr("登机口 · ", "Gate · ")}
              {level}
              {level === "1F" && tr(" 摆渡车", " · Bus")}
            </b>
            <small>{eta && time(eta, departure)}</small>
          </div>
        </li>
      </ol>
    </section>
  );
}

export function liveStage(
  live: Live,
  leg: AccessLeg | null,
  active: Timed | undefined,
) {
  if (live.phase === "outdoor" && leg)
    return modes[leg.travel].label + "前往白云机场 T2";
  if (live.phase === "transfer")
    return "已抵达机场 · 前往" + (leg?.entry ?? "") + "入口";
  if (live.phase === "arrived") return "已到达登机口";
  if (live.blocked && live.stationId) return "已到取还点 · 点击确认";
  if (live.blocked) return "请先归还行李车";
  if (!active) return "准备出发";
  // A stage includes the walk to its destination. Reaching the named
  // counter or checkpoint is a different event from starting that walk.
  const floor = active.floor + " · ";
  if (live.progress < 1) {
    const target = active.kind === "walk" ? "" : "前往 " + active.name + " · ";
    return floor + target + (live.holding ? "途中停留" : "步行中");
  }
  const here = floor + active.name;
  if (!active.service_s) return here;
  if (active.stop_id || active.kind === "shop") return here + " · 停留中";
  if (active.next_floor) return here + " · 换层中";
  if (active.kind === "wait") return here + " · 等候中";
  return here + " · 办理中";
}

// Keep liveStage() stable for the advisor's current-stage matching.
function displayLiveStage(
  live: Live,
  leg: AccessLeg | null,
  active: Timed | undefined,
) {
  if (live.phase === "outdoor" && leg)
    return travel(leg.travel) + " to Baiyun T2";
  if (live.phase === "transfer")
    return "At airport · Head to " + (leg?.entry ?? "") + " entrance";
  if (live.phase === "arrived") return "At the gate";
  if (live.blocked && live.stationId) return "At station · Tap to confirm";
  if (live.blocked) return "Return your trolley first";
  if (!active) return "Ready to leave";
  const floor = active.floor + " · ";
  const name = translated(active.name);
  if (live.progress < 1)
    return (
      floor +
      (live.holding ? "Stopped" : "Walking") +
      (active.kind === "walk" ? "" : " · " + name)
    );
  if (!active.service_s) return floor + name;
  const action =
    active.stop_id || active.kind === "shop"
      ? "On a break"
      : active.next_floor
        ? "Changing floors"
        : active.kind === "wait"
          ? "Waiting"
          : "In progress";
  return floor + name + " · " + action;
}

const clock = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function LiveBar({
  events,
  finish,
  busy,
  live,
  leg,
  start,
  stages,
  settings,
  follow,
  openStation,
  replay,
  restart,
  close,
  ask,
}: {
  events: React.ReactNode;
  finish: () => void;
  replay: () => void;
  restart?: () => void;
  busy: boolean;
  live: Live;
  leg: AccessLeg | null;
  start: number;
  stages: Timed[];
  settings: Settings;
  follow: () => void;
  openStation: (id: string) => void;
  close: () => void;
  ask: () => void;
}) {
  const done = live.phase === "arrived";
  const level = gateFloor(settings.gate);
  const current = stages[live.stageIndex];
  const margin = china(settings.cutoff_at) - live.eta;
  const late = margin <= 0,
    tight =
      late || (!done && margin <= Math.max(5, settings.buffer_min) * 60000);
  const label = english()
    ? displayLiveStage(live, leg, current)
    : liveStage(live, leg, current);
  const atStop =
    live.phase === "indoor" &&
    live.progress >= 1 &&
    current?.service_s > 0 &&
    (!!current.stop_id || current.kind === "shop");
  const remaining = atStop
    ? Math.ceil(current.end - (live.spent - live.indoor))
    : 0;
  const depart = leg ? Date.parse(leg.departure_at) : start;
  function seek(value: number) {
    if (busy) return;
    live.seek(value);
    follow();
  }
  return (
    <footer
      className="journey-live"
      aria-label={tr("Live 行程", "Live trip")}
      aria-busy={busy}
    >
      {restart && (
        <div className="live-break" role="alert">
          <span>{tr("原路线已失效", "Route expired")}</span>
          <button onClick={restart}>
            {tr("保留机票，从起点重新规划", "Replan with this ticket")}
          </button>
        </div>
      )}
      {atStop && (
        <div className="live-break">
          <b>{translated(current.name)}</b>
          <span>
            {live.holding
              ? tr("停留计时已暂停", "Break paused")
              : tr("剩余", "Remaining")}{" "}
            {Math.floor(remaining / 60)}:
            {String(remaining % 60).padStart(2, "0")}
          </span>
          <button disabled={busy} onClick={finish}>
            {tr("结束停留", "Finish break")}
          </button>
        </div>
      )}
      <div className="live-readout">
        <span className="live-label">
          <Radio />
          {tr("Live · 模拟", "Live · Demo")}
        </span>
        <time>{clock.format(live.clock)}</time>
        {events}
        <button
          className="live-locate"
          onClick={() =>
            live.blocked && live.stationId
              ? openStation(live.stationId)
              : follow()
          }
          title={
            live.blocked && live.stationId
              ? tr("确认借还", "Confirm pickup or return")
              : tr("定位当前行程", "Find my position")
          }
        >
          <MapPin />
          {done && level + " · "}
          {label}
        </button>
        <span className="live-eta">
          {done ? tr("到达", "Arrived") : tr("预计", "ETA")}{" "}
          {time(live.eta, depart)} · {settings.gate}
        </span>
        <button
          className="live-close"
          onClick={close}
          aria-label={tr("结束 Live", "End Live")}
        >
          <X />
        </button>
      </div>
      <div className="live-lower">
        <div className="live-controls">
          <button
            disabled={busy}
            className="run"
            onClick={done ? replay : live.togglePause}
          >
            {done ? <RotateCcw /> : live.running ? <Pause /> : <Play />}
            {done
              ? tr("重播", "Replay")
              : live.running
                ? tr("暂停时间", "Pause clock")
                : tr("继续时间", "Run clock")}
          </button>
          <button
            disabled={busy || done || live.blocked}
            onClick={live.toggleHold}
            aria-pressed={live.holding}
            title={tr("时间继续流动", "The clock keeps running")}
          >
            {live.holding ? <Play /> : <Footprints />}
            {live.blocked && live.stationId
              ? tr("等待确认", "At station")
              : live.holding
                ? tr("继续赶路", "Resume walk")
                : tr("停留", "Stay here")}
          </button>
          <select
            aria-label={tr("时间倍速", "Clock speed")}
            value={live.speed}
            onChange={(e) => live.setSpeed(+e.target.value)}
          >
            {[1, 5, 10, 30, 60, 120, 300].map((n) => (
              <option key={n} value={n}>
                {n}×
              </option>
            ))}
          </select>
        </div>
        <div className="live-seek">
          <input
            disabled={busy}
            type="range"
            aria-label={tr("全程进度", "Trip progress")}
            min="0"
            step="any"
            max={live.duration}
            value={live.spent}
            onChange={(e) => seek(+e.target.value)}
          />
          <div>
            {leg && (
              <button onClick={() => seek(0)}>
                {time(depart)} {tr("出发", "Depart")}
              </button>
            )}
            <button onClick={() => seek((start - depart) / 1000)}>
              {time(start, depart)} {tr("进入 T2", "Enter T2")}
            </button>
            <button
              onClick={() => seek(live.duration)}
              aria-label={settings.gate + tr(" 登机口", " gate")}
              title={tr("登机口所在楼层 ", "Gate floor ") + level}
            >
              {settings.gate} {tr("登机口 · ", "Gate · ")}
              {level}
            </button>
          </div>
        </div>
        <button className="live-risk" data-tight={tight} onClick={ask}>
          {tight ? <AlertTriangle /> : <Check />}
          {margin === 0
            ? tr("已截止 · 咨询改签", "Closed · Rebook")
            : late
              ? tr("晚 ", "Late by ") +
                mins(-margin / 1000) +
                tr(" · 咨询改签", " · Rebook")
              : tight
                ? settings.stops?.some((stop) => stop.urgent)
                  ? tr("时间紧张 · 联系航司", "Tight · Ask airline")
                  : tr("时间紧张 · 优先登机", "Tight · Go to gate")
                : (live.holding ? tr("停留中 · ", "Stopped · ") : "") +
                  tr("余 ", "") +
                  Math.floor(margin / 60000) +
                  tr(" 分钟", " min left")}
        </button>
      </div>
    </footer>
  );
}
