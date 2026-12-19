import { tr, label, english } from "../language";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  ExternalLink,
  MapPin,
  Route,
} from "lucide-react";
import type { Priority, Proposal } from "./Advisor";
import type { SyntheticEvent } from "react";
import { time } from "./trip";

export type Source = { title: string; url?: string; excerpt: string };

function publicLink(raw?: string) {
  if (!raw) return;
  try {
    const url = new URL(raw);
    if (url.protocol === "https:" && !url.username && !url.password)
      return url.href;
  } catch {
    // The title and excerpt remain available even without a valid link.
  }
}

function reveal({ currentTarget }: SyntheticEvent<HTMLDetailsElement>) {
  if (!currentTarget.open) return;
  const card = currentTarget.closest(".chat-proposal");
  (card ?? currentTarget).scrollIntoView({ block: "nearest" });
}

export function Sources({ items }: { items: Source[] }) {
  return (
    <details className="chat-sources" onToggle={reveal}>
      <summary>
        <BookOpen size={14} />
        {tr("参考资料 ·", "Sources ·")} {items.length}
        <ChevronRight size={13} />
      </summary>
      <ol>
        {items.map(({ title, url, excerpt }, i) => {
          const href = publicLink(url);
          return (
            <li key={i}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                >
                  {title} <ExternalLink size={12} />
                </a>
              ) : (
                <b>{title}</b>
              )}
              <div>{excerpt}</div>
            </li>
          );
        })}
      </ol>
    </details>
  );
}

function duration(seconds: number) {
  const total = Math.round(Math.abs(seconds));
  const mins = Math.floor(total / 60);
  const rest = total % 60;
  if (english())
    return [mins && mins + " min", rest || !mins ? rest + " sec" : ""]
      .filter(Boolean)
      .join(" ");
  if (!mins) return rest + " 秒";
  return mins + (rest ? " 分 " + rest + " 秒" : " 分钟");
}

export function PriorityPlace({
  place,
  locate,
  disabled,
  proposed = false,
  live = false,
}: {
  place: Priority;
  locate: (id: string, fromAssistant: boolean) => void;
  disabled: boolean;
  proposed?: boolean;
  live?: boolean;
}) {
  return (
    <div className="priority-place" data-poi-id={place.id}>
      <div>
        <b>
          {place.floor} · {label(place.name)}
        </b>
        <button
          type="button"
          disabled={disabled}
          onClick={() => locate(place.id, true)}
        >
          <MapPin aria-hidden /> {tr("在地图上查看", "Show on map")}
        </button>
      </div>
      <span>
        {tr(
          "步行约 " + Math.round(place.distance_m) + " 米",
          Math.round(place.distance_m) + " m walk",
        )}{" "}
        · {duration(place.walk_s)}
        {proposed &&
          place.minutes > 0 &&
          tr(
            " · 停留 " + place.minutes + " 分钟",
            " · " + place.minutes + " min stop",
          )}
      </span>
      {place.kind === "pharmacy" && (
        <strong>
          {tr(
            "身体不适请先联系现场工作人员，紧急时请拨打 120。",
            "If you feel unwell, alert airport staff. For emergencies in China, call 120.",
          )}
        </strong>
      )}
      {proposed && live && (
        <small>
          {tr(
            "确认时按最新位置重算。",
            "We recalculate from your location when you confirm. ",
          )}
          {place.minutes > 0 && tr("停留可提前结束。", "You can leave early.")}
        </small>
      )}
    </div>
  );
}

function difference(delta: number) {
  if (!delta) return tr("用时不变", "No change");
  if (english()) return duration(delta) + (delta > 0 ? " later" : " earlier");
  return (delta > 0 ? "晚 " : "早 ") + duration(delta);
}

function arrival(value: string, start: number) {
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? time(ms, start) : value;
}

function steps(stages: string[], priority: boolean) {
  if (!stages.length) return null;
  const list = (
    <ol className="proposal-stages" aria-label={tr("沿途站点", "Stops")}>
      {stages.map((stage, i) => (
        <li key={i}>
          {i > 0 && <ChevronRight size={12} />}
          {label(stage)}
        </li>
      ))}
    </ol>
  );
  if (stages.length <= (priority ? 8 : 6)) return list;
  return (
    <details className="proposal-details" onToggle={reveal}>
      <summary>
        {tr(
          "沿途 " + stages.length + " 站 · 终点 ",
          stages.length + " stops · Ends at ",
        )}
        {label(stages.at(-1) ?? "")}
      </summary>
      {list}
    </details>
  );
}

export function RouteProposal({
  choices,
  selected,
  eta,
  start,
  buffer,
  disabled,
  confirming,
  highlight,
  compared,
  error,
  locate,
  live,
  select,
  dismiss,
  confirm,
}: {
  choices: Proposal[];
  selected: Proposal;
  eta: number;
  start: number;
  buffer: number;
  disabled: boolean;
  confirming: boolean;
  highlight: boolean;
  compared: boolean;
  error: string;
  locate: (id: string, fromAssistant: boolean) => void;
  live: boolean;
  select: (choice: Proposal) => void;
  dismiss: () => void;
  confirm: () => void;
}) {
  const {
    margin_s: margin,
    delta_s: delta,
    stages,
    needs_confirmation: actionable,
  } = selected;
  const tight = margin <= 0 || margin < buffer * 60;
  // Freeze both times at the same simulation instant while Live keeps moving.
  const baseline = Date.parse(selected.arrival) - delta * 1000;
  const comparing = compared && choices.length > 1;
  const title =
    selected.action === "hold"
      ? tr("停留试算", "Pause preview")
      : selected.action === "resume"
        ? tr("继续行程", "Resume trip")
        : tr("路线试算", "Route preview");
  return (
    <section
      className="chat-proposal"
      aria-label={tr("路线方案", "Route options")}
      aria-busy={confirming}
    >
      <div className="proposal-heading">
        <Route size={16} />
        {selected.priority
          ? tr("优先前往 · 最近可达", "Go here first · Nearest reachable")
          : title}
        <span>
          {actionable ? tr("待确认", "Review") : tr("仅预览", "Preview")}
        </span>
      </div>
      {choices.length > 1 && (
        <div
          className="proposal-choices"
          role="group"
          aria-label={tr("切换方案", "Choose an option")}
          data-compare={comparing}
        >
          {choices.map((choice, index) => (
            <button
              type="button"
              key={choice.candidate_id}
              disabled={disabled}
              aria-label={tr("方案 ", "Option ") + (index + 1)}
              aria-pressed={choice === selected}
              onClick={() => select(choice)}
            >
              <span>
                {tr("方案 ", "Option ")}
                {index + 1}
              </span>
              {comparing && <span>{choice.summary}</span>}
              <b>
                {arrival(choice.arrival, start)}
                {comparing && <small>{difference(choice.delta_s)}</small>}
              </b>
            </button>
          ))}
        </div>
      )}
      {selected.priority && (
        <PriorityPlace
          place={selected.priority}
          locate={locate}
          disabled={disabled}
          proposed
          live={live}
        />
      )}
      {!comparing && !selected.priority && (
        <strong className="proposal-title">{selected.summary}</strong>
      )}
      <div className="proposal-times">
        <span>
          {tr("原计划抵达", "Original ETA")}
          <b>{time(Number.isFinite(baseline) ? baseline : eta, start)}</b>
        </span>
        <span className="proposal-delta" data-later={delta > 0}>
          {difference(delta)}
          <ArrowRight size={16} />
        </span>
        <span>
          {tr("预计抵达", "New ETA")}
          <b>{arrival(selected.arrival, start)}</b>
        </span>
      </div>
      {steps(stages, !!selected.priority)}
      <div className="proposal-margin" data-tight={tight}>
        {tight ? <AlertTriangle size={14} /> : <Clock3 size={14} />}
        {margin === 0
          ? tr(
              "到达时已截止，请尽快联系航司。",
              "Boarding closes at arrival. Contact your airline now.",
            )
          : margin < 0
            ? tr(
                "预计晚到 " + duration(margin) + "，请尽快联系航司。",
                duration(margin) + " late. Contact your airline now.",
              )
            : tr(
                "距登机截止余 " + duration(margin),
                duration(margin) + " before boarding closes",
              ) +
              (tight
                ? tr(
                    "，不足预留的 " + buffer + " 分钟。",
                    " · Less than your " + buffer + " min buffer.",
                  )
                : "")}
      </div>
      {error && (
        <div className="proposal-error" role="alert">
          {error}
        </div>
      )}
      <div className="proposal-actions">
        <button type="button" disabled={disabled} onClick={dismiss}>
          {tr("保持原路线", "Keep route")}
        </button>
        {actionable && (
          <button
            type="button"
            disabled={disabled}
            onClick={confirm}
            data-highlight={highlight}
          >
            <Check size={15} />
            {confirming
              ? tr("正在更新…", "Updating…")
              : tr("确认更新", "Confirm change")}
          </button>
        )}
      </div>
    </section>
  );
}
