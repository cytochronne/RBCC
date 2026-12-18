import { useEffect, useState } from "react";
import { request } from "../model";
import { Clock3, ArrowRight, X, PlaneTakeoff, ShoppingBag } from "lucide-react";
import type { AccessLeg } from "./Access";
import {
  type Result,
  type Settings,
  type Selection,
  fetchTrip,
  tripInput,
  time,
  mins,
} from "./trip";

import type { Position } from "./equipment";

type Props = {
  position: Position;
  carrying: boolean;
  locate(id: string): void;
  settings: Settings;
  leg: AccessLeg | null;
  shops: Selection[];
  result: Result;
  enabled: boolean;
  start: number;
  delay: number;
  apply: (minutes: number) => void;
  close: () => void;
  openShops: () => void;
};

// Compare using the same server-side PAJP request. Do not send the outdoor
// address, coordinates or provider credentials to a chat model.
export function Advisor({
  position,
  carrying,
  locate,
  settings,
  leg,
  shops,
  result,
  enabled,
  start,
  delay,
  apply,
  close,
  openShops,
}: Props) {
  const [question, write] = useState("");
  const [answer, reply] = useState("");
  const [waiting, wait] = useState(false);
  const [station, setStation] = useState<string>();
  async function send(text: string) {
    if (!text.trim() || waiting) return;
    wait(true);
    reply("");
    setStation(undefined);
    try {
      const response = await request("v2/t2/ask", {
        trip: tripInput(settings, start, shops),
        question: text.trim(),
        position: { floor: position.floor, x: position.x, z: position.z },
        share_with_model: enabled,
      });
      reply(response.answer);
      setStation(response.station_id);
    } catch (e) {
      reply(
        e instanceof Error && !(e instanceof TypeError)
          ? e.message
          : "问答暂时不可用，请稍后重试。",
      );
    } finally {
      wait(false);
    }
  }
  const [test, setTest] = useState(delay || 15);
  const [preview, show] = useState<Result>();
  const [error, warn] = useState("");
  useEffect(() => {
    if (test === delay) {
      show(result);
      return;
    }
    const abort = new AbortController();
    show(undefined);
    warn("");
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
        if (!abort.signal.aborted) warn("暂时无法试算，请检查登机时间。");
      } finally {
        clearTimeout(timeout);
      }
    }, 120);
    const timeout = setTimeout(() => {
      abort.abort();
      warn("等待超时，请重新试算。");
    }, 20000);
    return () => {
      clearTimeout(id);
      clearTimeout(timeout);
      abort.abort();
    };
  }, [test, settings, start, delay, shops, result]);
  const s = result.schedule,
    trial = preview?.schedule;
  const available = Math.floor(s.margin_s / 60) - settings.buffer_min;
  const lost = s.visits.filter((v) =>
    trial?.excluded.some((e) => e.id === v.id),
  );
  return (
    <section className="t2-info t2-advisor" aria-label="行程助手">
      <div className="t2-row">
        <h2>行程助手</h2>
        <button className="t2-quiet" aria-label="关闭助手" onClick={close}>
          <X />
        </button>
      </div>
      <p>基于当前行程估算 · 不含实时排队</p>
      <div className="equipment-prompts">
        {(carrying ? ["最近归还点"] : ["最近的行李车", "最近的轮椅"]).map(
          (q) => (
            <button
              key={q}
              disabled={waiting}
              onClick={() => {
                write(q);
                send(q);
              }}
            >
              {q}
            </button>
          ),
        )}
      </div>
      <form
        className="t2-question"
        onSubmit={(e) => {
          e.preventDefault();
          send(question);
        }}
      >
        <input
          maxLength={600}
          aria-label="询问行程"
          placeholder={enabled ? "还有时间买杯咖啡吗？" : "哪里能借行李车？"}
          value={question}
          disabled={waiting}
          onChange={(e) => {
            write(e.target.value);
            setStation(undefined);
            reply("");
          }}
        />
        <button disabled={waiting || !question.trim()}>
          {waiting ? "回答中…" : "发送"}
        </button>
        <small>
          设备取还查询使用本地演示库存。
          {enabled
            ? "其他问题和室内行程摘要会提供给 AI 服务，请勿输入隐私信息。"
            : "当前可离线查询行李车和轮椅。"}
        </small>
        {answer && <p role="status">{answer}</p>}
        {station && (
          <button
            className="equipment-locate"
            type="button"
            onClick={() => locate(station)}
          >
            在地图上查看 <ArrowRight />
          </button>
        )}
      </form>
      <h3>
        <PlaneTakeoff />
        还能赶上登机吗？
      </h3>
      <p>
        {leg &&
          "从出发到登机口共约 " +
            mins(
              leg.duration_s + (settings.transfer + delay) * 60 + s.elapsed_s,
            ) +
            "。"}
        预计 {time(Date.parse(s.arrival_at), start)} 到达 {settings.gate}。
        {s.status === "late"
          ? "按计划将晚于登机截止时间，请尽快联系航司确认能否登机或改签。"
          : available < 0
            ? "未达到预留目标，请直接前往登机口。"
            : "扣除提前 " +
              settings.buffer_min +
              " 分钟的要求，还可用 " +
              available +
              " 分钟。"}
      </p>
      <h3>
        <ShoppingBag />
        免税店怎么安排？
      </h3>
      <p>
        {settings.gate.startsWith("B")
          ? "这条国内出发路线无法进入国际免税区。"
          : s.visits.length
            ? "国际查验后前往 3F 集中区，已安排 " +
              s.visits.map((v) => v.name).join("、") +
              "，共停留 " +
              mins(s.dwell_s) +
              "。"
            : "国际查验后可到 3F 集中区。系统会按营业时间和登机预留安排购物。"}
        {s.excluded.length > 0 && "有 " + s.excluded.length + " 家未能排入。"}
        {settings.gate.startsWith("A") && (
          <button onClick={openShops} className="t2-quiet">
            查看商店 <ArrowRight />
          </button>
        )}
      </p>
      <h3>
        <Clock3 />
        如果晚到机场呢？
      </h3>
      <div className="t2-tests">
        {[0, 15, 30, 60].map((n) => (
          <button
            key={n}
            onClick={() => {
              warn("");
              show(undefined);
              setTest(n);
            }}
            disabled={test === n}
            aria-pressed={test === n}
          >
            {n ? "+" + n + " 分" : "准时"}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {error ||
          (trial
            ? "改为 " +
              time(start + (test - delay) * 60000, start - delay * 60000) +
              " 进航站楼，" +
              time(Date.parse(trial.arrival_at), start - delay * 60000) +
              " 到登机口。" +
              (trial.margin_s < 0
                ? "预计晚到 " + mins(-trial.margin_s) + "。"
                : "距截止还有 " + Math.floor(trial.margin_s / 60) + " 分钟。") +
              (lost.length
                ? "将跳过 " + lost.map((v) => v.name).join("、") + "。"
                : "")
            : "正在重新计算…")}
      </p>
      <button
        className="t2-submit"
        disabled={!preview || delay === test}
        onClick={() => apply(test)}
      >
        {delay === test
          ? "已使用此方案"
          : test
            ? "将到达时间延后 " + test + " 分钟"
            : "恢复原到达时间"}
      </button>
    </section>
  );
}
