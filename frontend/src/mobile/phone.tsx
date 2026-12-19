import { createRoot } from "react-dom/client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpDown,
  CarFront,
  CarTaxiFront,
  Check,
  ChevronDown,
  ChevronRight,
  Footprints,
  MapPin,
  Navigation,
  Pause,
  Pencil,
  Plane,
  PlaneTakeoff,
  Play,
  RotateCcw,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Route,
  Armchair,
  ShoppingCart,
  TriangleAlert,
  CheckCircle2,
} from "lucide-react";
import {
  floors,
  gates,
  gateFloor,
  lookup,
  titles,
  type Kind,
  type Floor,
  type Location,
} from "../indoor/plan";
import { icons } from "../navigation/MapSymbols";
import { Scene, type Overlay } from "../navigation/Scene";
import { FloorMap } from "../t2/FloorMap";
import { CityMap } from "../t2/CityMap";
import { FacilityPreview, FacilitySearch } from "../t2/Facilities";
import { landmarks } from "../t2/accessDemo";
import type { Equipment } from "../t2/equipment";
import { useLive } from "../t2/live";
import { china, time as cnTime, point, type Timed } from "../t2/trip";
import {
  connect,
  defaultTrip,
  divert,
  end,
  journey,
  location,
  model,
  modes,
  nearest,
  points,
  scheduledStop,
  type Stop,
  type Trip,
} from "./journey";
import "../navigation/navigation.css";
import "./phone.css";

import { english, tr, label, describe, type Language } from "../language";
import { host, native, call } from "./bridge";
import { Connect, connectionError } from "./Connect";

type Live = ReturnType<typeof useLive>;
const time = (n: number, base = n) =>
  cnTime(n, base).replace("次日", tr("次日", "Next day"));
const mins = (s: number) => Math.ceil(s / 60) + tr(" 分钟", " min");
const transport = {
  taxi: CarTaxiFront,
  transit: TrainFront,
  driving: CarFront,
  walking: Footprints,
};
type Message = {
  by: "me" | "guide";
  text: string;
  source?: "ai" | "local";
  place?: Location;
  proposal?: { kind: Kind; minutes: number; delta: number };
};
const clock = (n: number) =>
  time(n) + ":" + String(new Date(n).getSeconds()).padStart(2, "0");
const allowance = (n: number) =>
  n < 0
    ? tr("预计晚 " + mins(-n / 1000), mins(-n / 1000) + " late")
    : tr(
        "余 " + Math.floor(n / 60000) + " 分钟",
        Math.floor(n / 60000) + " min left",
      );
const node = (t: Timed) => points.get(t.stop_id ?? "");
const category = (q: string): Kind | undefined => {
  if (
    /受伤|流血|医疗|急救|医务|摔伤|first aid|injur|medical|bleeding|hurt|emergency|\bAED\b/i.test(
      q,
    )
  )
    return "pharmacy";
  if (
    /厕所|洗手间|卫生间|如厕|\bwc\b|restroom|toilet|bathroom|washroom/i.test(q)
  )
    return "wc";
  if (/咖啡|coffee|拿铁|latte|caf[eé]/i.test(q)) return "cafe";
  if (/轮椅|wheelchair/i.test(q)) return "wheelchair";
  if (/推车|行李车|trolley|luggage cart|baggage cart/i.test(q))
    return "trolley";
  if (
    /吃|餐|面馆|food|\beat\b|lunch|dinner|meal|restaurant|breakfast|hungry/i.test(
      q,
    )
  )
    return "food";
  if (/充电|charg(e|ing)/i.test(q)) return "charge";
  if (/水|water/i.test(q)) return "water";
  if (/休息|lounge/i.test(q)) return "lounge";
  if (/商店|购物|买东西|shop|duty[ -]?free/i.test(q)) return "shop";
};
function stopMinutes(q: string, kind: Kind) {
  const match = q.match(/(\d+)\s*(分|min)/i);
  return match
    ? Math.min(90, Math.max(1, Number(match[1])))
    : kind === "food"
      ? 25
      : kind === "wc"
        ? 5
        : 10;
}

function Edit({
  trip,
  close,
  apply,
}: {
  trip: Trip;
  close: () => void;
  apply: (t: Trip) => void;
}) {
  const [draft, set] = useState(trip);
  const patch = (part: Partial<Trip>) => set({ ...draft, ...part });
  const valid =
    draft.leave && draft.cutoff && china(draft.cutoff) > china(draft.leave);
  const ageValid =
    !draft.age ||
    (+draft.age >= 1 && +draft.age <= 110 && Number.isInteger(+draft.age));
  return (
    <section className="scroll edit">
      <header>
        <button className="ghost" onClick={close}>
          {tr("取消", "Cancel")}
        </button>
        <b>{tr("调整行程", "Edit trip")}</b>
        <button
          className="ghost"
          disabled={!valid || !ageValid}
          onClick={() => apply(draft)}
        >
          {tr("保存", "Save")}
        </button>
      </header>
      <div className="eyebrow">
        {tr("白云机场 T2 · 北京时间", "Baiyun T2 · China time")}
      </div>
      <div className="sheet rows">
        <label>
          {tr("航班号", "Flight")}
          <input
            value={draft.flight}
            maxLength={10}
            placeholder={tr("选填", "Optional")}
            onChange={(e) => patch({ flight: e.target.value.toUpperCase() })}
          />
        </label>
        <label>
          {tr("登机口", "Gate")}
          <select
            value={draft.gate}
            onChange={(e) => patch({ gate: e.target.value })}
          >
            {gates.map((g) => (
              <option value={g.ref} key={g.ref}>
                {g.ref} · {g.floor}
              </option>
            ))}
          </select>
        </label>
        <label>
          {tr("出发地点", "From")}
          <select
            value={draft.from}
            onChange={(e) => patch({ from: +e.target.value, travel: "taxi" })}
          >
            {landmarks.map((p, i) => (
              <option value={i} key={p.place.id}>
                {label(p.place.name)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {tr("出发时间", "Leave at")}
          <input
            type="datetime-local"
            value={draft.leave}
            onChange={(e) => patch({ leave: e.target.value })}
          />
        </label>
        <label>
          {tr(tr("登机截止", "Gate closes"), "Gate closes")}
          <input
            type="datetime-local"
            value={draft.cutoff}
            onChange={(e) => patch({ cutoff: e.target.value })}
          />
        </label>
        <label>
          {tr("预留时间", "Buffer")}
          <select
            value={draft.buffer}
            onChange={(e) => patch({ buffer: +e.target.value })}
          >
            {[5, 10, 15, 20, 30, 45].map((n) => (
              <option key={n} value={n}>
                {mins(n * 60)}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!valid && (
        <p className="warning">
          {tr(
            "登机截止应晚于出发时间。",
            "Boarding must close after you leave.",
          )}
        </p>
      )}
      <div className="eyebrow">
        {tr("通行需求 · 仅本次使用", "Travel preferences · This trip only")}
      </div>
      <div className="sheet rows">
        <label>
          {tr("年龄", "Age")}
          <input
            inputMode="numeric"
            type="number"
            min="1"
            max="110"
            placeholder={tr("选填 · 用于估算步速", "Optional · Pace estimate")}
            value={draft.age}
            onChange={(e) => patch({ age: e.target.value })}
          />
        </label>
        {(
          [
            ["online", tr("已在线值机", "Checked in online")],
            ["bag", tr("有行李托运", "Bags to check")],
            [
              "chair",
              tr("轮椅协助和无台阶路线", "Wheelchair & step-free route"),
            ],
          ] as const
        ).map(([key, title]) => (
          <label key={key}>
            {title}
            <input
              type="checkbox"
              checked={draft[key]}
              onChange={(e) => patch({ [key]: e.target.checked })}
            />
          </label>
        ))}
      </div>
      {!ageValid && (
        <p className="warning">
          {tr(
            "请填写 1 到 110 之间的整数年龄或留空。",
            "Enter a whole number from 1 to 110 or leave it blank.",
          )}
        </p>
      )}
      <p className="hint">
        {tr(
          "使用示例信息即可。请以航司通知为准，轮椅服务需另行预约。更换登机口后会清除选加的停留。",
          "Use sample details. Confirm with your airline and request wheelchair assistance separately. Changing the gate clears optional stops.",
        )}
      </p>
      <button
        className="primary"
        disabled={!valid || !ageValid}
        onClick={() => apply(draft)}
      >
        {tr("保存并重新规划", "Save and replan")} <ArrowRight />
      </button>
    </section>
  );
}

function Player({ live, jump }: { live: Live; jump: () => void }) {
  const arrived = live.phase === "arrived";
  return (
    <div className="player">
      <div className="line">
        <b className="clock">{clock(live.clock)}</b>
        <input
          aria-label={tr("行程进度", "Trip progress")}
          type="range"
          min={0}
          max={Math.ceil(live.duration)}
          value={live.spent}
          onChange={(e) => {
            live.seek(+e.target.value);
            jump();
          }}
        />
        <select
          aria-label={tr("模拟倍速", "Clock speed")}
          value={live.speed}
          onChange={(e) => live.setSpeed(+e.target.value)}
        >
          {[1, 5, 15, 30, 60, 120].map((n) => (
            <option key={n} value={n}>
              {n}×
            </option>
          ))}
        </select>
      </div>
      <div className="actions">
        {!arrived && (
          <>
            <button onClick={live.togglePause}>
              {live.running ? <Pause /> : <Play />}
              {live.running
                ? tr("暂停时间", "Pause clock")
                : tr("继续时间", "Run clock")}
            </button>
            {live.phase === "indoor" ? (
              <button
                disabled={live.blocked}
                className="main"
                onClick={live.toggleHold}
              >
                {live.holding ? <Play /> : <Armchair />}
                {live.holding
                  ? tr("继续赶路", "Resume")
                  : tr("停留", "Stay here")}
              </button>
            ) : (
              <button
                className="main"
                onClick={() => {
                  live.seek(live.indoor);
                  jump();
                }}
              >
                {tr("进入 T2", "Enter T2")} <ChevronRight />
              </button>
            )}
          </>
        )}
        <button
          onClick={() => {
            live.end();
            jump();
          }}
        >
          {arrived ? tr("返回行程", "Back to trip") : tr("结束", "End")}
        </button>
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState<Language>(() =>
    english() ? "en" : "zh",
  );
  const [online, enable] = useState(false),
    [pair, pairing] = useState(false);
  const [waiting, wait] = useState(false);
  const revision = useRef(0);
  const history = useRef<{ question: string; answer: string }[]>([]);
  function invalidate() {
    revision.current++;
    wait(false);
    history.current = [];
  }
  function switchLanguage() {
    const next = language === "en" ? "zh" : "en";
    document.documentElement.lang = next === "en" ? "en" : "zh-CN";
    setLanguage(next);
    native("language", next);
    notify("");
    if (waiting) {
      revision.current++;
      wait(false);
      notify(
        tr(
          "语言已切换，请重新发送问题。",
          "Language changed. Please resend your question.",
        ),
      );
    }
  }
  const toggle = (
    <button
      className="lang"
      aria-label={tr("Switch to English", "切换到中文")}
      onClick={switchLanguage}
    >
      {tr("EN", "中文")}
    </button>
  );
  const connectButton = (
    <button
      className={"tag" + (online ? " connected" : "")}
      onClick={() => pairing(true)}
    >
      {online ? tr("在线 AI", "AI on") : tr("连接 AI", "Connect AI")}
    </button>
  );

  const [trip, setTrip] = useState(defaultTrip);
  const [stops, setStops] = useState<Stop[]>([]);
  const [tab, setTab] = useState(0),
    [edit, editing] = useState(false);
  const [manual, override] = useState<Timed[]>();
  const [stock, setStock] = useState<Record<string, number>>(initialStock);
  const [held, hold] = useState<Equipment["held"]>(null);
  const info = useMemo(
    () => journey(trip, stops, held?.kind),
    [trip, stops, held?.kind],
  );
  const { list, leg, start, cutoff } = info;
  const stages = manual ?? info.stages;
  const live = useLive(leg, start, stages, held?.kind === "trolley");
  const spent = live.spent - live.indoor;
  const step = stages[live.stageIndex] ?? stages[0];
  const indoor = live.active && live.phase === "indoor",
    arrived = live.active && live.phase === "arrived";
  const here = location(step, spent);
  const eta = live.active ? live.eta : start + end(stages) * 1000;
  const margin = cutoff - eta;
  const leaveBy = china(trip.leave) + margin - trip.buffer * 60000;
  const late = margin < trip.buffer * 60000;
  const [selected, select] = useState<Location>();
  const [level, levelTo] = useState<Floor>();
  const [flat, flatTo] = useState(false),
    [search, find] = useState(false);
  const [area, setArea] = useState<"follow" | "city" | "inside">("follow");
  const [note, notify] = useState("");
  const [messages, say] = useState<Message[]>([]);
  const [query, write] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const wasHolding = useRef(false);
  const askRef = useRef<HTMLInputElement>(null);
  const floor = level ?? step.floor;
  const city =
    area === "city" ||
    (area === "follow" && live.active && !indoor && !arrived);
  function navigate(n: number) {
    editing(false);
    find(false);
    setTab(n);
    native("tab", String(n));
  }
  function follow() {
    select(undefined);
    levelTo(undefined);
    setArea("follow");
  }
  function openPoint(p: Location) {
    navigate(1);
    levelTo(p.f);
    select(p);
    setArea("inside");
  }
  const focus = useMemo(
    () => (selected ? [selected.x, 0, selected.z] : undefined),
    [selected],
  );
  function back() {
    if (pair) pairing(false);
    else if (search) find(false);
    else if (edit) editing(false);
    else if (tab === 1 && selected) follow();
    else if (tab !== 0) navigate(0);
    else return false;
    return true;
  }
  useEffect(() => {
    host.yuntuTab = (n) => {
      pairing(false);
      if (n === tab) follow();
      navigate(n);
    };
    host.yuntuBack = back;
    return () => {
      delete host.yuntuTab;
      delete host.yuntuBack;
    };
  });
  useEffect(() => {
    native("ready");
    live.setSpeed(30);
  }, []);
  useEffect(() => {
    if (!document.hidden && live.active && live.running && late)
      notify(
        margin < 0
          ? tr(
              "预计晚到，请联系航司确认改签。",
              "You may miss boarding. Ask your airline about rebooking.",
            )
          : tr(
              "时间紧，请优先前往登机口。",
              "Time is tight. Go straight to the gate.",
            ),
      );
  }, [late, margin < 0, live.active]);
  useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => notify(""), 3300);
    return () => clearTimeout(timer);
  }, [note]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [tab, messages]);
  useEffect(() => {
    if (!live.active) {
      override(undefined);
      follow();
    }
  }, [live.active]);
  function reset(next: Trip) {
    invalidate();
    live.end();
    override(undefined);
    setTrip(next);
    say([]);
    write("");
    follow();
    navigate(0);
    if (next.gate !== trip.gate) setStops([]);
  }
  function startTrip(inside = false) {
    if (!live.active) live.begin();
    if (inside) live.seek(live.indoor);
    follow();
    navigate(1);
  }
  const origin = label(leg.origin.name);
  const current = arrived
    ? tr("已到达 ", "At gate ") + trip.gate
    : live.blocked
      ? tr("安检前归还行李车", "Return your trolley before security")
      : indoor
        ? (live.holding
            ? tr("已停留 · ", "Paused · ")
            : spent < step.start + step.walk_s
              ? tr("前往 ", "Head to ")
              : "") + label(step.name)
        : live.active
          ? live.phase === "transfer"
            ? tr("换乘至 ", "Transfer to ") + label(leg.destination.name)
            : tr(
                modes[leg.travel] + "前往白云机场 T2",
                label(modes[leg.travel]) + " to Baiyun T2",
              )
          : tr(origin + "出发", "Leave from " + origin);
  const suggestion = arrived
    ? tr("请核对现场航显和登机通知", "Check the displays for boarding updates.")
    : live.blocked
      ? tr(
          "打开取还点并确认归还，再继续前进",
          "Select a trolley station and confirm your return to continue.",
        )
      : indoor
        ? step.floor + " · " + describe(step)
        : live.active
          ? time(start) +
            tr(" 进入航站楼 · ", " at the terminal · ") +
            label(leg.destination.name)
          : tr(
              "为预留 " +
                trip.buffer +
                " 分钟，建议最晚 " +
                time(leaveBy, china(trip.leave)) +
                " 出发",
              "Leave by " +
                time(leaveBy, china(trip.leave)) +
                " to keep a " +
                trip.buffer +
                "-minute buffer.",
            );
  function applyRoute(next: Timed[], holdHere = false) {
    invalidate();
    live.anchor(next, live.spent, holdHere);
    override(next);
    follow();
  }
  function drag(x: number, z: number) {
    const path = connect(step.floor, here, [x, z]);
    if (
      !path ||
      live.blocked ||
      (["security", "customs", "border", "screen"].includes(step.kind) &&
        spent >= step.start + step.walk_s)
    ) {
      live.setHolding(wasHolding.current);
      notify(
        tr(
          "请在当前可通行区域内移动，不能跳过查验。",
          "Stay in the current area. Checkpoints cannot be skipped.",
        ),
      );
      return;
    }
    applyRoute(divert(stages, live.stageIndex, spent, path, info.mps), true);
    notify(
      tr(
        "已停在新位置，点「继续赶路」出发。",
        "Stopped at the new location. Tap Resume to continue.",
      ),
    );
  }
  const markers = stages.filter(
    (s) => s.floor === floor && s.kind !== "relocate",
  );
  const overlay: Overlay = {
    pins: markers
      .filter((s) => s.stop_id)
      .map((s) => ({
        name: s.name,
        id: "poi:" + s.stop_id,
        point: point(s.path_xz.at(-1)!),
        priority: s === step ? 9 : 2,
      })),
    lines: markers
      .filter((s) => s.path_xz.length > 1)
      .map((s) => s.path_xz.map(point)),
    highlighted: step.floor === floor ? step.path_xz.map(point) : [],
    equipment: { counts: stock, carrying: held?.kind },
    traveler:
      (indoor || arrived) && floor === step.floor ? point(here) : undefined,
    ...(indoor && floor === step.floor && !live.blocked
      ? {
          onDragStart: () => {
            wasHolding.current = live.holding;
            live.setHolding(true);
          },
          onDragCancel: () => live.setHolding(wasHolding.current),
          onDrop: drag,
        }
      : {}),
  };
  if (selected)
    overlay.pins.unshift({
      name: selected.name,
      id: "poi:" + selected.id,
      priority: 20,
      point: [selected.x, 0, selected.z],
    });
  function pick(id: string) {
    const p = points.get(id.replace(/^poi:/, ""));
    if (p) openPoint(p);
  }
  const equipment: Equipment = {
    counts: stock,
    held,
    busy: false,
    error: "",
    notice: tr("本机模拟库存", "Demo inventory on this phone"),
    refresh: () => notify(tr("库存已更新", "Inventory refreshed")),
    pickup(p) {
      if (
        held ||
        !stock[p.id] ||
        (p.kind !== "wheelchair" && p.kind !== "trolley")
      )
        return;
      if (live.active) {
        notify(
          tr(
            "请先结束 Live，再选择随行设备。",
            "End Live before picking up equipment.",
          ),
        );
        return;
      }
      setStock({ ...stock, [p.id]: stock[p.id] - 1 });
      hold({
        id: "01",
        loan_id: "demo",
        station_id: p.id,
        kind: p.kind,
        floor: p.f,
        x: p.x,
        z: p.z,
      });
      notify(
        tr(
          "已领取，换层优先使用直梯。",
          "Picked up. Lifts will be used between floors.",
        ),
      );
    },
    giveBack(p) {
      if (!held || p.kind !== held.kind) return;
      setStock({ ...stock, [p.id]: stock[p.id] + 1 });
      hold(null);
      notify(tr("已归还设备", "Equipment returned"));
      follow();
    },
  };
  function closest(kind: Kind) {
    if (
      indoor &&
      ["security", "screen", "customs", "border"].includes(step.kind) &&
      spent >= step.start + step.walk_s
    )
      return;
    return nearest(kind, step.floor, here, stock);
  }
  function candidate(kind: Kind, minutes: number) {
    if (indoor) {
      const hit = closest(kind);
      if (hit && !live.blocked)
        return {
          p: hit.place,
          delta: 2 * Math.ceil(hit.meters / info.mps) + minutes * 60,
          apply: () =>
            applyRoute(
              divert(stages, live.stageIndex, spent, hit.path, info.mps, {
                id: hit.place.id,
                minutes,
              }),
            ),
        };
    } else if (!arrived) {
      const stop = scheduledStop(kind, trip, minutes);
      if (stop) {
        const next = [...stops.filter((v) => v.id !== stop.id), stop];
        const path = journey(trip, next, held?.kind).stages;
        if (path.some((s) => s.stop_id === stop.id))
          return {
            p: points.get(stop.id)!,
            delta: end(path) - end(stages),
            apply: () => {
              setStops(next);
              override(undefined);
            },
          };
      }
    }
  }
  async function speak(raw: string) {
    const text = raw.trim();
    if (!text) return;
    const prev = messages.at(-1)?.proposal;
    const extend = /不够|不完|更久|not enough|longer|more time/i.test(text);
    const kind =
      category(text) ??
      (extend || /分钟|\d+\s*min/i.test(text) ? prev?.kind : undefined);
    if (waiting && !kind) return;
    const request = ++revision.current;
    const ref = text
      .match(/[ab]\s*\d{2,3}/i)?.[0]
      .replace(/\s/g, "")
      .toUpperCase();
    const gate = ref && lookup(ref);
    const thread: Message[] = [...messages.slice(-38), { by: "me", text }];
    say(thread);
    write("");
    askRef.current?.blur();
    const answer = (
      message: string,
      place?: Location,
      proposal?: Message["proposal"],
      source: "ai" | "local" = "local",
    ) => {
      if (revision.current !== request) return;
      wait(false);
      say([...thread, { by: "guide", text: message, place, proposal, source }]);
    };
    if (kind === "wheelchair" || kind === "trolley") {
      const p =
        closest(kind)?.place ??
        (!indoor
          ? model.points.find(
              (p) => p.kind === kind && stock[p.id] && p.f === step.floor,
            )
          : undefined);
      return answer(
        p
          ? p.f +
              " · " +
              label(p.name) +
              tr(
                "，示例库存 " + stock[p.id] + " 件。请到站后确认领取。",
                " · " +
                  stock[p.id] +
                  " available in the demo. Confirm pickup at the station.",
              )
          : tr(
              "本区暂无可用设备，请搜索其他楼层。",
              "No equipment available in this area. Try another floor.",
            ),
        p,
      );
    }
    if (kind) {
      const minutes =
        prev && prev.kind === kind && extend
          ? Math.min(90, prev.minutes + 5)
          : stopMinutes(text, kind);
      const notice =
        kind === "pharmacy"
          ? tr(
              "紧急情况请立即拨打 120 或向工作人员求助，不要等待导航。以下为示意点。",
              "For emergencies in China, call 120 or get help from staff now. Do not wait for directions. This is a demo. ",
            )
          : "";
      const option = candidate(kind, minutes);
      if (!option)
        return answer(
          notice +
            tr(
              "当前没有合适的同区停留点，请就近咨询工作人员。也可在地图中搜索其他楼层。",
              "No suitable stop is reachable in this area. Ask nearby staff or search the map for other floors.",
            ),
        );
      const { p, delta } = option;
      return answer(
        notice +
          p.f +
          " · " +
          label(p.name) +
          tr("，停留 " + minutes + " 分钟。", " · " + minutes + " min stop. ") +
          (margin - delta * 1000 < trip.buffer * 60000
            ? tr(
                "时间紧张，建议优先处理必要事项。",
                "Time is tight. Prioritise essential stops. ",
              )
            : "") +
          tr("确认后才会更改行程。", "Confirm to change your trip."),
        p,
        { kind, minutes, delta },
      );
    }
    if (
      gate &&
      (!online ||
        /哪里|在哪|哪层|几楼|几层|位置|^\s*[ab]\s*\d{2,3}\s*$|where|floor|level|locate/i.test(
          text,
        ))
    )
      return answer(
        tr(gate.ref + " 位于 ", "Gate " + gate.ref + " is on ") +
          gate.floor +
          " · " +
          label(titles[gate.floor]) +
          tr("。", "."),
        points.get("gate" + gate.ref),
      );
    let failure = "";
    if (online) {
      wait(true);
      const result = await call("ask", {
        language,
        question: text,
        history: history.current,
        gate: trip.gate,
        floor: step.floor,
        stage: indoor ? step.kind : live.active ? live.phase : "planned",
        live: live.active,
        mode: leg.travel,
        checked_in:
          trip.online ||
          (live.active &&
            stages.some((s) => s.kind === "checkin" && spent >= s.end)),
        bag_drop: trip.bag,
        clock: time(live.clock),
        eta: time(eta),
        cutoff: time(cutoff),
        margin_min: Math.floor(margin / 60000),
        buffer_min: trip.buffer,
      });
      if (request !== revision.current) return;
      if (result.status === 200) {
        history.current = [
          ...history.current.slice(-3),
          { question: text, answer: result.answer },
        ];
        return answer(result.answer, undefined, undefined, "ai");
      }
      if (result.status === 403) {
        enable(false);
        native("disconnect");
        history.current = [];
      }
      failure = connectionError(result.status) + " ";
    }
    if (
      /来得及|多久|时间|赶|晚|剩|还要|改签|mak(e|ing) (it|my|the)|enough|late|time|how long|miss|rebook/i.test(
        text,
      )
    ) {
      const estimate = time(eta, china(trip.leave));
      return answer(
        failure +
          tr(
            "预计 " +
              estimate +
              " 到 " +
              trip.gate +
              "，" +
              allowance(margin) +
              "。",
            "Gate " +
              trip.gate +
              " ETA " +
              estimate +
              " · " +
              allowance(margin) +
              ". ",
          ) +
          (margin < 0
            ? tr(
                "请联系航司确认能否改签。",
                "Ask your airline about rebooking.",
              )
            : late
              ? tr(
                  "建议减少停留，优先前往登机口。",
                  "Skip optional stops and head to your gate.",
                )
              : tr(
                  "已留出 " + trip.buffer + " 分钟缓冲。",
                  "Your " + trip.buffer + " min buffer is covered.",
                )),
      );
    }
    if (/下一步|去哪|怎么走|路线|next|where|route|directions/i.test(text))
      return answer(
        failure + current + tr("。", ". ") + suggestion,
        indoor ? node(step) : undefined,
      );
    answer(
      failure +
        tr(
          "本机助手支持查登机口、下一步、时间余量和加一站。试试“安检后喝咖啡 10 分钟”或“B155 在几楼”。",
          "I can check gates, the next step or your time left. Try “Add coffee for 10 min” or “Which floor is B155?”",
        ),
    );
  }

  function confirm(msg: Message) {
    const { kind, minutes } = msg.proposal!;
    const option = candidate(kind, minutes);
    if (!option || option.p.id !== msg.place?.id) {
      notify(
        tr(
          "位置已变化，请重新询问。",
          "Your position has changed. Please ask again.",
        ),
      );
      return;
    }
    option.apply();
    say([
      ...messages,
      {
        by: "guide",
        text: tr(
          "已将 " + option.p.name + " 加入路线。",
          "Added " + label(option.p.name) + " to your route.",
        ),
      },
    ]);
    navigate(live.active ? 1 : 0);
    notify(tr("已更新行程", "Trip updated"));
  }
  function share() {
    native(
      "share",
      [
        tr("云途 · 白云机场 T2", "Yuntu · Baiyun Airport T2"),
        trip.flight + "  " + trip.gate + " · " + gateFloor(trip.gate),
        time(china(trip.leave)) +
          tr(" 从" + origin + "出发  ", " from " + origin + " · ") +
          label(modes[leg.travel]),
        tr(
          "预计 " + time(eta, china(trip.leave)) + " 到登机口",
          "Gate ETA " + time(eta, china(trip.leave)),
        ) +
          "  ·  " +
          allowance(margin),
        tr(
          "示例行程，请以机场现场为准",
          "Sample trip. Check airport displays.",
        ),
      ].join("\n"),
    );
  }
  const guide = (
    <section className="now">
      <div className="line">
        <span className="eyebrow">
          {live.active
            ? tr("LIVE  ·  模拟随行", "LIVE  ·  DEMO")
            : tr("下一步", "NEXT STEP")}
        </span>
        <b className={late ? "risk" : "good"}>{allowance(margin)}</b>
      </div>
      <h2>{current}</h2>
      <p>{suggestion}</p>
      {late && (
        <div className="warning">
          <TriangleAlert />
          {margin < 0
            ? tr(
                "预计赶不上，请联系航司确认改签。",
                "You may miss your flight. Ask the airline about rebooking.",
              )
            : tr(
                "时间紧张，建议减少非必要停留。",
                "Time is tight. Skip optional stops.",
              )}
        </div>
      )}
    </section>
  );
  if (edit)
    return <Edit trip={trip} close={() => editing(false)} apply={reset} />;
  return (
    <main className="phone">
      {tab === 0 && (
        <section className="scroll">
          <header>
            <h1>
              <i>
                <PlaneTakeoff />
              </i>
              {english() ? (
                "Yuntu"
              ) : (
                <>
                  云途 <span>Yuntu</span>
                </>
              )}
            </h1>
            <div className="headtools">
              {toggle}
              <button
                aria-label={tr("分享行程", "Share trip")}
                className="round"
                onClick={share}
              >
                <Share2 />
              </button>
            </div>
          </header>
          <div className="ticket">
            <div className="line">
              <b>
                {trip.flight || tr("我的航班", "My flight")}{" "}
                <span>
                  ·{" "}
                  {tr(
                    trip.leave.slice(5, 10).replace("-", " 月 ") + " 日",
                    new Date(
                      trip.leave.slice(0, 10) + "T12:00:00Z",
                    ).toLocaleDateString("en-GB", {
                      month: "short",
                      day: "numeric",
                      timeZone: "UTC",
                    }),
                  )}
                </span>
              </b>
              <button disabled={live.active} onClick={() => editing(true)}>
                <Pencil />
                {tr("调整", "Edit")}
              </button>
            </div>
            <div className="flight">
              <div>
                <small>{tr("广州白云", "Guangzhou Baiyun")}</small>
                <strong>CAN</strong>
              </div>
              <div className="skyline">
                <Plane />
              </div>
              <div>
                <small>
                  {gateFloor(trip.gate)} {tr("登机口", "Gate")}
                </small>
                <strong>{trip.gate}</strong>
              </div>
            </div>
            <div className="times">
              {[
                [tr("出发", "Leave"), china(trip.leave)],
                [tr("预计到登机口", "Gate ETA"), eta],
                [tr("登机截止", "Gate closes"), cutoff],
              ].map(([n, t]) => (
                <div key={n}>
                  <small>{n}</small>
                  <b>{time(+t, china(trip.leave))}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="sheet next">
            {guide}
            <div className="actions">
              <button className="primary" onClick={() => startTrip()}>
                <Navigation />
                {live.active
                  ? tr("回到随行", "Back to Live")
                  : tr("开始 Live", "Start Live")}
              </button>
              {!indoor && !arrived && (
                <button onClick={() => startTrip(true)}>
                  {tr("从机场开始", "Start at T2")}
                </button>
              )}
            </div>
          </div>
          <button
            className="prompt"
            onClick={() => {
              navigate(2);
              speak(
                tr("现在还有时间喝杯咖啡吗？", "Do I have time for coffee?"),
              );
            }}
          >
            <Sparkles />
            {tr("现在还有时间喝杯咖啡吗？", "Do I have time for coffee?")}
            <ChevronRight />
          </button>
          <div className="section-heading">
            <h3>{tr("到机场", "Getting there")}</h3>
            <button disabled={live.active} onClick={() => editing(true)}>
              {origin}
              <ChevronDown />
            </button>
          </div>
          <div className="choices">
            {list.map((o) => {
              const Icon = transport[o.travel];
              return (
                <button
                  key={o.travel}
                  aria-pressed={leg.travel === o.travel}
                  disabled={live.active}
                  onClick={() => reset({ ...trip, travel: o.travel })}
                >
                  <Icon />
                  {label(modes[o.travel])}
                  <strong>{mins(o.duration_s)}</strong>
                </button>
              );
            })}
          </div>
          <button
            className="line row-button"
            onClick={() => {
              setArea("city");
              navigate(1);
            }}
          >
            <span>
              <Route />
              {tr("查看市区路线", "See city route")}
            </span>
            <ChevronRight />
          </button>
          <div className="section-heading">
            <h3>{tr("航站楼内", "Inside T2")}</h3>
            <span>
              {mins(end(stages))} ·{" "}
              {Math.round(stages.reduce((n, s) => n + s.distance_m, 0))}
              {tr(" 米", " m")}
            </span>
          </div>
          <div className="sheet timeline">
            {stages.map((s, i) => {
              if (!s.stop_id) return null;
              const Icon = icons[s.kind as Kind] ?? MapPin,
                elapsed = live.active && spent >= s.end;
              return (
                <button
                  className={elapsed ? "done" : ""}
                  key={i}
                  onClick={() => openPoint(node(s)!)}
                >
                  <span>
                    {time(
                      start +
                        s.start * 1000 +
                        (elapsed ? 0 : eta - start - end(stages) * 1000),
                      china(trip.leave),
                    )}
                  </span>
                  {elapsed ? <CheckCircle2 /> : <Icon />}
                  <div>
                    <b>{label(s.name)}</b>
                    <small>
                      {s.floor} ·{" "}
                      {s.next_floor
                        ? tr("前往 ", "To ") + s.next_floor
                        : mins(s.end - s.start)}
                    </small>
                  </div>
                  <ChevronRight />
                </button>
              );
            })}
          </div>
          {!!stops.length && !live.active && (
            <button
              className="row-button"
              onClick={() => {
                setStops([]);
                invalidate();
                say([]);
              }}
            >
              {tr(
                "取消可选停留并重新计算",
                "Remove extra stops and recalculate",
              )}
            </button>
          )}
          <p className="hint">
            {tr(
              "演示行程 · 路线、排队与耗时均为估算。请核对航司和机场通知。",
              "Demo trip. Routes, queues and times are estimates. Check airline and airport updates.",
            )}
          </p>
        </section>
      )}
      {tab === 1 && (
        <section className="map-page">
          <div className="map-head">
            <button
              className="map-scope"
              onClick={() => {
                select(undefined);
                setArea(city ? "inside" : "city");
              }}
            >
              <ArrowUpDown />
              {city ? tr("全程", "City") : tr("白云 T2", "Baiyun T2")}
            </button>
            {!city && (
              <div className="segments">
                {[false, true].map((v) => (
                  <button
                    key={String(v)}
                    aria-pressed={flat === v}
                    onClick={() => flatTo(v)}
                  >
                    {v ? "2D" : "3D"}
                  </button>
                ))}
              </div>
            )}
            {toggle}
            <button
              className="round"
              aria-label={tr("查找机场设施", "Find facilities")}
              onClick={() => find(true)}
            >
              <Search />
            </button>
          </div>
          {!city && (
            <div className="levels">
              {floors.map((f) => (
                <button
                  key={f}
                  data-route={stages.some((s) => s.floor === f)}
                  aria-pressed={f === floor}
                  onClick={() => {
                    levelTo(f);
                    select(undefined);
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
          <div className="stage" key={language}>
            {city ? (
              <CityMap
                leg={leg}
                gate={trip.gate}
                progress={live.active ? live.outdoorProgress : undefined}
                onEnter={() => setArea("inside")}
              />
            ) : flat ? (
              <FloorMap
                floor={floor}
                model={model}
                overlay={overlay}
                onPick={pick}
                focusPoint={focus}
                walking={indoor && live.running && !live.holding}
              />
            ) : (
              <Scene
                view={{
                  floor,
                  t2: model,
                  gate: floor === gateFloor(trip.gate) ? trip.gate : "",
                }}
                overlay={overlay}
                onPick={pick}
                focusPoint={focus}
                walking={indoor && live.running && !live.holding}
                back={() => flatTo(true)}
              />
            )}
            {!city && (
              <div className="caption">© OpenStreetMap contributors</div>
            )}
            {selected && (
              <FacilityPreview
                location={selected}
                equipment={equipment}
                close={() => select(undefined)}
              />
            )}
          </div>
          <div className="dock">
            <button className="next-action" onClick={follow}>
              <div>
                <strong>
                  {live.active
                    ? current
                    : city
                      ? origin + tr(" → 广州白云 T2", " → Baiyun T2")
                      : floor + " · " + label(titles[floor])}
                </strong>
                <small>
                  {trip.gate} · {time(eta, china(trip.leave))}
                  {tr(" 抵达 ", " ETA ")}·{" "}
                  <b className={late ? "risk" : "good"}>{allowance(margin)}</b>
                </small>
              </div>
              <Navigation />
            </button>
            {live.blocked && (
              <button className="warning" onClick={() => find(true)}>
                {tr("查找行李车归还点", "Find a trolley return station")}{" "}
                <ChevronRight />
              </button>
            )}
            {live.active ? (
              <Player live={live} jump={follow} />
            ) : (
              <button className="primary" onClick={() => startTrip(!city)}>
                <Play />
                {city
                  ? tr("开始 Live", "Start Live")
                  : tr("从机场开始 Live", "Start Live at T2")}
              </button>
            )}
          </div>
        </section>
      )}
      {tab === 2 && (
        <section className="assistant">
          <header>
            <h1>
              <i>
                <Sparkles />
              </i>
              {tr("行程助手", "Assistant")}
            </h1>
            <div className="headtools">
              {toggle}
              {connectButton}
            </div>
          </header>
          <button
            className="context"
            onClick={() => {
              follow();
              navigate(1);
            }}
          >
            {trip.gate} · {time(eta, china(trip.leave))}
            {tr(" 抵达 ", " ETA ")}
            <b className={late ? "risk" : "good"}>{allowance(margin)}</b>
            <ChevronRight />
          </button>
          <div ref={log} className="messages">
            <div className="bubble guide">
              {tr(
                "这趟行程有什么需要？我可以查附近设施、估算登机余量，或者帮你加一站。改路线前会先给你看预计到达时间。",
                "I can find facilities, check your time or add a stop. You’ll see the new arrival time before you confirm.",
              )}
            </div>
            {messages.map((m, i) => (
              <div key={i} className={"bubble " + m.by}>
                {m.source && (
                  <small className="author">
                    {m.source === "ai"
                      ? tr("在线 AI", "Online AI")
                      : tr("本机助手", "Local guide")}
                  </small>
                )}
                {m.text}
                {m.place && (
                  <button className="where" onClick={() => openPoint(m.place!)}>
                    <MapPin />
                    {tr("地图上查看", "View on map")} <ChevronRight />
                  </button>
                )}
                {i === messages.length - 1 && m.proposal && (
                  <div className="proposal">
                    {tr("预计到达", "Gate ETA")}{" "}
                    <strong>
                      {time(eta, china(trip.leave))} →{" "}
                      {time(eta + m.proposal.delta * 1000, china(trip.leave))}
                    </strong>
                    <b>{allowance(margin - m.proposal.delta * 1000)}</b>
                    <button className="primary" onClick={() => confirm(m)}>
                      {tr("确认更新", "Confirm change")} <Check />
                    </button>
                  </div>
                )}
              </div>
            ))}
            {waiting && (
              <div className="bubble guide" role="status">
                {tr("正在询问在线 AI…", "Asking AI…")}
              </div>
            )}
          </div>
          <div className="chips">
            {(english()
              ? [
                  "Add a 10 min coffee stop",
                  "I need a restroom now",
                  "Will I make my flight?",
                  "Find first aid",
                  "What’s next?",
                  "Nearest wheelchair",
                ]
              : [
                  "加一站咖啡 10 分钟",
                  "我现在想上厕所",
                  "来得及登机吗",
                  "找急救点",
                  "下一步去哪",
                  "附近的轮椅",
                ]
            ).map((q) => (
              <button key={q} onClick={() => speak(q)}>
                {q}
              </button>
            ))}
          </div>
          <form
            className="composer"
            onSubmit={(e) => {
              e.preventDefault();
              speak(query);
            }}
          >
            <input
              ref={askRef}
              maxLength={320}
              value={query}
              onChange={(e) => write(e.target.value)}
              placeholder={tr("问路线、时间或设施…", "Ask about your trip…")}
              enterKeyHint="send"
            />
            <button
              aria-label={tr("发送", "Send")}
              disabled={!query.trim() || (waiting && !category(query))}
            >
              <Send />
            </button>
          </form>
        </section>
      )}
      {tab === 3 && (
        <section className="scroll mine">
          <header>
            <h1>{tr("我的", "Profile")}</h1>
            {toggle}
          </header>
          <h3>{tr("出行设置", "Trip settings")}</h3>
          <div className="sheet menu">
            <button disabled={live.active} onClick={() => editing(true)}>
              <Footprints />
              <div>
                <b>{tr("航班与个人需求", "Flight & preferences")}</b>
                <small>
                  {live.active
                    ? tr("请先结束 Live 再调整", "End Live to edit your trip")
                    : tr(
                        "步速估算、值机、托运、通行偏好",
                        "Walking pace, check-in, bags and accessibility",
                      )}
                </small>
              </div>
              <ChevronRight />
            </button>
            <button onClick={() => find(true)}>
              <ShoppingCart />
              <div>
                <b>{tr("机场设施与设备", "Facilities & equipment")}</b>
                <small>
                  {held
                    ? tr("随行中 · ", "In use · ") +
                      label(held.kind === "trolley" ? "行李车" : "轮椅")
                    : tr(
                        "搜索服务点，模拟领取和归还",
                        "Find a station, pick up or return equipment",
                      )}
                </small>
              </div>
              <ChevronRight />
            </button>
            <button onClick={share}>
              <Share2 />
              <div>
                <b>{tr("分享行程摘要", "Share trip summary")}</b>
                <small>
                  {tr(
                    "通过手机系统分享，不含个人需求",
                    "Share without personal preferences",
                  )}
                </small>
              </div>
              <ChevronRight />
            </button>
          </div>
          <h3>{tr("云途服务", "Yuntu services")}</h3>
          <div className="sheet menu">
            <button onClick={() => pairing(true)}>
              <Sparkles />
              <div>
                <b>
                  {online
                    ? tr("在线 AI 已连接", "AI connected")
                    : tr("连接在线 AI", "Connect AI")}
                </b>
                <small>
                  {online
                    ? tr("管理本次连接", "Manage this connection")
                    : tr("使用 Mac 终端中的连接码", "Use the code on the Mac")}
                </small>
              </div>
              <ChevronRight />
            </button>
            <button
              onClick={() => {
                reset(defaultTrip());
                setStops([]);
                hold(null);
                setStock(initialStock());
                notify(tr("已恢复示例行程", "Sample trip restored"));
              }}
            >
              <RotateCcw />
              <div>
                <b>{tr("恢复示例行程", "Reset sample trip")}</b>
                <small>
                  {tr(
                    "清除本次偏好、对话和取还记录",
                    "Clear preferences, chats and equipment",
                  )}
                </small>
              </div>
              <ChevronRight />
            </button>
          </div>
          <div className="explain">
            <ShieldCheck />
            <p>
              {tr(
                "本机演示无需登录或联网。行程、年龄和通行偏好仅保留在本次运行中，未连接真实定位或机场设备。",
                "The demo uses a simulated position and equipment. Trip settings last for this session. Online AI is optional.",
              )}
            </p>
          </div>
          <p className="hint">
            {tr(
              "Yuntu 云途 · 广州白云机场 T2",
              "Yuntu · Guangzhou Baiyun Airport T2",
            )}
            <br />© OpenStreetMap contributors · ODbL
            <br />
            {tr("演示请使用虚构信息。", "Use sample details in this demo.")}
          </p>
        </section>
      )}
      {pair && (
        <Connect
          online={online}
          close={() => pairing(false)}
          save={(v) => {
            invalidate();
            enable(v);
            pairing(false);
            notify(
              v
                ? tr("已连接在线 AI", "AI connected")
                : tr("已断开，使用本机助手", "Using local help"),
            );
          }}
        />
      )}
      {search && (
        <FacilitySearch
          floor={floor}
          points={model.points}
          equipment={equipment}
          select={openPoint}
          close={() => find(false)}
        />
      )}
      {note && (
        <aside role="status" className="toast">
          {note}
        </aside>
      )}
    </main>
  );
}
function initialStock() {
  return Object.fromEntries(
    model.points
      .filter((p) => p.kind === "wheelchair" || p.kind === "trolley")
      .map((p) => [p.id, p.initiallyEmpty ? 0 : 3]),
  );
}
createRoot(document.getElementById("app")!).render(<App />);
