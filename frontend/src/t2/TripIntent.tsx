import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Send, Sparkles } from "lucide-react";
import { ApiError, request } from "../model";
import { english, tr } from "../language";
import type { Catalog, Selection, Stop } from "./trip";
import { TripInterests } from "./TripInterests";
import "./trip-intent.css";

type Visits = { stops: Stop[]; shops: Selection[] };
type Reply = Visits & {
  message: string;
  source: "ai" | "local";
  needs_clarification: boolean;
};

// The endpoint returns fixed notices only. Preserve the reason for a rejected
// request in the selected language, including when limits are reached.
const messages: Record<string, string> = {
  "请给每个停留点填写一个整数分钟数。":
    "Use a whole number of minutes for each stop.",
  "请说明要修改哪个停留点的时长。": "Which stop should I change?",
  "请给每个停留点填写一个时长。": "Give one duration per stop.",
  "普通停留可选 0–120 分钟，0 表示只途经。":
    "Choose 0–120 minutes for a stop. Zero means pass by.",
  "每家免税店可停留 1–60 分钟。": "Allow 1–60 minutes per duty-free shop.",
  "请说明要调整哪家免税店的时长。": "Which duty-free shop should I change?",
  "最多安排 6 个普通停留点和 5 家免税店。":
    "Choose up to six optional stops and five duty-free shops.",
  "国内出发无法进入免税区，已略过免税店。":
    "Duty-free is unavailable on this domestic route and was left out.",
  "请说出想去的地点，例如“喝咖啡 10 分钟”。":
    "Name a stop and a duration, such as “Coffee for 10 minutes”.",
  "免税店仅限国际出发。":
    "Duty-free is only available on international departures.",
  "停留安排未变。": "Your stops have not changed.",
  "已更新停留安排。": "Review the updated stops below.",
  "校园试用额度暂不可用，已用本地助手处理。":
    "The demo quota is unavailable. I used the local assistant.",
  "已用本地助手处理。": "I used the local assistant.",
  "请等待行程服务连接，或清空需求后继续。":
    "Wait for the service or clear your request to continue.",
  "请求较多，稍后再试或关闭 AI 使用本地助手。":
    "Try again shortly or switch off AI to use the local assistant.",
  "暂时连不上行程助手。可重试或清空需求后继续。":
    "The assistant is unavailable. Retry or clear your request.",
};
function explain(text: string) {
  if (!english() || !text || !/[\u3400-\u9fff]/.test(text)) return text;
  return text
    .split(/(?<=。)/u)
    .map((note) => messages[note] ?? "Please review your request.")
    .join(" ");
}

// Only structured visits persist in the draft. Keep already scheduled urgent
// needs separate from the editable list offered to the pre-trip endpoint.
export function useTripIntent(
  catalog: Catalog | undefined,
  gate: string,
  visits: Visits,
  scanning: boolean,
  change: (next: Visits) => void,
) {
  const [text, write] = useState("");
  const [local, localOnly] = useState(false);
  const [busy, wait] = useState(false);
  const [notice, say] = useState("");
  const [error, warn] = useState("");
  const field = useRef<HTMLElement>(null);
  const active = useRef(false);
  const ai = !!catalog?.assistant_ready && !local;
  const { stops, shops } = visits;
  const optional = stops.filter((s) => !s.urgent);
  const urgent = stops.filter((s) => s.urgent);
  const selected = !!(optional.length || shops.length);
  const message = text.trim();
  const domestic = gate.startsWith("B");

  useEffect(
    () => () => {
      active.current = false;
    },
    [],
  );
  useEffect(() => {
    say("");
    warn("");
    if (domestic && shops.length) {
      change({ stops, shops: [] });
      say("国内出发无法进入免税区，已略过免税店。");
    }
  }, [gate]);
  useEffect(() => {
    if (error) field.current?.scrollIntoView({ block: "nearest" });
  }, [error]);

  async function resolve() {
    if (active.current || scanning || !message) return;
    if (!catalog) {
      warn("请等待行程服务连接，或清空需求后继续。");
      return;
    }
    active.current = true;
    wait(true);
    warn("");
    say("");
    try {
      const reply: Reply = await request("v2/t2/intent", {
        message,
        locale: english() ? "en" : "zh",
        gate,
        ai,
        stops: optional,
        shops,
      });
      if (!active.current) return;
      if (reply.needs_clarification) {
        warn(reply.message);
        return;
      }
      edit(
        [
          ...urgent,
          ...reply.stops.filter((s) => !urgent.some((u) => u.kind === s.kind)),
        ],
        reply.shops,
      );
      write("");
      say(reply.message);
    } catch (e) {
      if (active.current)
        warn(
          e instanceof ApiError && e.status === 429
            ? "请求较多，稍后再试或关闭 AI 使用本地助手。"
            : "暂时连不上行程助手。可重试或清空需求后继续。",
        );
    } finally {
      if (active.current) wait(false);
      active.current = false;
    }
  }

  function edit(nextStops: Stop[], nextShops: Selection[]) {
    change({ stops: nextStops, shops: nextShops });
    say("");
    warn("");
  }

  const section = (
    <section
      className="trip-intent"
      ref={field}
      aria-label={tr("行程需求", "Trip requests")}
      aria-busy={busy}
    >
      <div className="intent-heading">
        <Sparkles size={17} aria-hidden />
        <strong>{tr("告诉行程助手", "Ask your assistant")}</strong>
        <small>{tr("选填", "Optional")}</small>
        {(text || selected || notice || error) && (
          <button
            type="button"
            onClick={() => {
              write("");
              edit(urgent, []);
            }}
          >
            {tr("清空需求", "Clear")}
          </button>
        )}
      </div>
      <div className="intent-compose">
        <textarea
          rows={3}
          maxLength={600}
          aria-label={tr(
            "告诉行程助手你的需求",
            "Tell the assistant what you need",
          )}
          aria-describedby="intent-sharing"
          placeholder={
            selected
              ? tr(
                  "继续补充，或告诉我想怎么改…",
                  "Add a stop or tell me what to change…",
                )
              : tr(
                  "比如，安检后想喝杯咖啡，休息 10 分钟。",
                  "I'd like a coffee for 10 minutes after security.",
                )
          }
          value={text}
          disabled={scanning}
          enterKeyHint="send"
          onChange={(e) => {
            write(e.target.value);
            warn("");
            say("");
          }}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing &&
              e.keyCode !== 229
            ) {
              e.preventDefault();
              void resolve();
            }
          }}
        />
        <button
          type="button"
          aria-label={tr("发送需求", "Send request")}
          disabled={!message || scanning || !catalog}
          onClick={() => void resolve()}
        >
          {busy ? (
            <LoaderCircle className="ticket-spinner" size={19} />
          ) : (
            <Send size={18} />
          )}
        </button>
      </div>
      <div className="intent-mode">
        {catalog?.assistant_ready && (
          <label>
            <input
              type="checkbox"
              checked={ai}
              onChange={(e) => localOnly(!e.target.checked)}
            />
            AI
          </label>
        )}
        <small id="intent-sharing">
          {ai
            ? tr(
                "发送时仅将本句交给模型，请勿填写隐私。",
                "Only this request goes to the model. Leave out personal details.",
              )
            : tr(
                "由本地助手处理，可随时补充或修改。",
                "The local assistant handles your request. You can still make changes.",
              )}
        </small>
      </div>
      <div role="status">
        {busy
          ? tr("正在整理你的安排…", "Preparing your stops…")
          : explain(notice)}
      </div>
      {error && <div role="alert">{explain(error)}</div>}
      <TripInterests
        stops={stops}
        shops={shops}
        catalog={catalog}
        onChange={edit}
      />
    </section>
  );
  return { section, busy, resolve, pending: !!message };
}
