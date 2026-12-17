import { useState, useMemo, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Play,
  Pause,
  Plane,
  ChevronRight,
  ArrowDownUp,
  MapPin,
  SlidersHorizontal,
  Accessibility,
  FlaskConical,
  Info,
  Search,
  MessageCircle,
  ArrowRight,
  X,
  ArrowUpDown,
  ArrowUpRight,
  Footprints,
  BusFront,
  TrainFront,
  Car,
  ShieldCheck,
  Ticket,
  Map as MapIcon,
  TriangleAlert,
  RotateCcw,
  ChevronDown,
} from "lucide-react";
import {
  places,
  node,
  terminalOf,
  scene,
  sceneName,
  layers,
  groups,
  terminals,
  search,
  type Place,
  type T,
  type Layer,
  type Scene,
  type Mode,
} from "./network";
import { route, sample, getBank, windows, localAnswer, exported, type Options } from "./planner";
import { AtlasMap, icons, colors } from "./draw";
import { Lab, Sources } from "./lab";
import "./style.css";

const templates: [string, Partial<Options>][] = [
  ["跨楼出发", {}],
  ["城际进场", { from: "huadu", to: "T3-gate-W10", transfer: "train", accessible: true }],
  ["到达打车", { from: "T2-landing1", to: "T2taxi" }],
  ["无障碍", { from: "T2stop", to: "T3-gate-W01", accessible: true, closed: ["T3-L2"] }],
];
const common = [
  "metro",
  "T2stop",
  "T3stop",
  "north",
  "east",
  "highway",
  "T2-entrance",
  "T3-entrance",
  "T2-landing1",
  "T3-landing1",
  "T2-gate-W02",
  "T3-gate-E02",
  "T3taxi",
  "T2parking",
];
const symbol = (mode: Mode) =>
  ({
    metro: TrainFront,
    train: TrainFront,
    shuttle: BusFront,
    bus: BusFront,
    walk: Footprints,
    lift: ArrowUpDown,
    escalator: ArrowUpRight,
    belt: ArrowRight,
    car: Car,
    taxi: Car,
    security: ShieldCheck,
    border: ShieldCheck,
    check: Ticket,
    claim: Ticket,
  })[mode];
type Popup =
  | "设置"
  | "数据说明"
  | "联调台"
  | "问云途"
  | "T1 航站楼"
  | "搜索设施"
  | "选择起点"
  | "选择终点"
  | "添加途经点";
const fields: Partial<Record<Popup, "from" | "to" | "via">> = {
  选择起点: "from",
  选择终点: "to",
  添加途经点: "via",
};
function Finder({ s, pick }: { s: Scene; pick: (p: Place) => void }) {
  const [q, type] = useState(""),
    [filter, group] = useState(""),
    [where, scope] = useState("");
  const list = useMemo(
    () =>
      !q && !filter && !where
        ? common.map((k) => node[k])
        : search(q, filter).filter(
            (p) =>
              !where ||
              (where === "当前图" && p.s === s) ||
              (where !== "当前图" && (p.s.startsWith(where) || p.tag.includes(where))),
          ),
    [q, filter, where, s],
  );
  return (
    <div className="finder">
      <label className="search">
        <Search />
        <input
          type="search"
          autoFocus
          placeholder="搜索机场北、T3 安检、直梯、免税店…"
          value={q}
          onChange={(e) => type(e.target.value)}
        />
      </label>
      <div className="chips">
        {["", ...Object.keys(groups)].map((k) => (
          <button key={k} className={filter === k ? "tinted" : ""} onClick={() => group(k)}>
            {k || "全部"}
          </button>
        ))}
      </div>
      <div className="finderTitle">
        <h4>{!q && !filter && !where ? "常用地点" : list.length + " 个结果"}</h4>
        <select aria-label="筛选区域" value={where} onChange={(e) => scope(e.target.value)}>
          {["", "T2", "T3", "当前图"].map((a) => (
            <option key={a} value={a}>
              {a || "全部区域"}
            </option>
          ))}
        </select>
      </div>
      <div className="results">
        {list.map((p) => {
          const Icon = icons[p.k];
          return (
            <button className="row" key={p.id} onClick={() => pick(p)}>
              <Icon color={colors[p.k]} />
              {p.name}
              <small>{sceneName(p.s)}</small>
              <ChevronRight />
            </button>
          );
        })}
        {!list.length && (
          <p>
            {/T1|机场南/i.test(q)
              ? "T1 暂停运营，已从可规划站点中移除。"
              : "当前范围未找到匹配点位。试试切换到全部区域。"}
          </p>
        )}
      </div>
    </div>
  );
}
function Prefs({ o, save }: { o: Options; save: (p: Options) => void }) {
  const [v, set] = useState(o);
  const bank = getBank(v);
  return (
    <>
      <h3>跨楼交通偏好</h3>
      <div className="segment">
        {(["fast", "shuttle", "train"] as const).map((k, i) => (
          <button
            key={k}
            className={k === v.transfer ? "on" : ""}
            onClick={() => set({ ...v, transfer: k })}
          >
            {["用时优先", "接驳巴士", "城际列车"][i]}
          </button>
        ))}
      </div>
      {(
        [
          ["accessible", "无台阶路线"],
          ["checked", "已线上值机"],
          ["bag", "需要托运行李"],
        ] as const
      ).map(([key, title]) => (
        <label className="setting" key={key}>
          {title}
          <input
            type="checkbox"
            checked={v[key]}
            onChange={() => set({ ...v, [key]: !v[key], window: 1 })}
          />
        </label>
      ))}
      <p>
        无台阶路线避开扶梯和自动步道。使用接驳前需确认车辆支持轮椅。模拟国际出发需在柜台核验证件。
      </p>
      {bank && (
        <>
          <h3>出发柜台</h3>
          <div className="buttons">
            <select
              value={v.counter}
              aria-label="选择值机岛"
              onChange={(e) => set({ ...v, counter: e.target.value })}
            >
              <option value="">推荐 · {bank.bank} 岛</option>
              {places
                .filter((p) => p.k === "counter" && p.s === bank.s && p.intl === bank.intl)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
            </select>
            <select
              aria-label="选择值机窗口"
              value={windows(v).includes(v.window) ? v.window : windows(v)[0]}
              onChange={(e) => set({ ...v, window: Number(e.target.value) })}
            >
              {windows(v).map((w) => (
                <option value={w} key={w}>
                  {bank.bank}
                  {String(w).padStart(2, "0")} 窗口
                </option>
              ))}
            </select>
          </div>
        </>
      )}
      <button className="action wide" onClick={() => save(v)}>
        更新路线 <ArrowRight />
      </button>
    </>
  );
}
function Bank({ p, o, save }: { p: Place; o: Options; save: (p: Options) => void }) {
  const b = getBank(o);
  const available = b && p.s === b.s && p.intl === b.intl ? windows(o) : [];
  const [id, set] = useState(available[0]);
  return (
    <>
      <div className="windows">
        {Array.from({ length: 16 }, (_, i) => (
          <button
            key={i}
            className={id === i + 1 ? "tinted" : ""}
            onClick={() => set(i + 1)}
            disabled={!available.includes(i + 1)}
          >
            {p.bank}
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
      {available.length ? (
        <button className="action wide" onClick={() => save({ ...o, counter: p.id, window: id })}>
          选用 {p.bank}
          {String(id).padStart(2, "0")} 号窗口
        </button>
      ) : (
        <p>当前行程不需要在此岛办理。可选作地图终点。</p>
      )}
    </>
  );
}
function App() {
  const [o, set] = useState<Options>(sample),
    [s, draw] = useState<Scene>("CAN"),
    [popup, show] = useState<Popup>(),
    [selected, pick] = useState<Place>(),
    [filter, group] = useState(""),
    [focus, locate] = useState<{ id: string; step?: number }>(),
    [active, highlight] = useState(-1),
    [panel, expand] = useState(false);
  const [playing, play] = useState(false);
  const trip = useMemo(() => route(o), [o]),
    t = terminalOf(s);
  const setScene = (next: Scene) => {
    play(false);
    draw(next);
    group("");
    pick(undefined);
    highlight(-1);
    locate(undefined);
    expand(false);
  };
  const configure = (next: Options) => {
    set(next);
    show(undefined);
    pick(undefined);
    setScene(node[next.from].s);
  };
  function endpoint(key: "from" | "to" | "via", p: Place) {
    const next = { ...o, [key]: p.id, ...(key === "to" ? { counter: "", window: 1 } : {}) };
    if (next.from === next.via || next.to === next.via) next.via = "";
    configure(next);
  }
  function inspect(p: Place) {
    play(false);
    show(undefined);
    if (p.s !== s || popup) {
      setScene(p.s);
      locate({ id: p.id });
    }
    highlight(-1);
    pick(p);
    expand(false);
  }
  function open(p: Popup) {
    play(false);
    pick(undefined);
    show(p);
  }
  function jump(i: number, auto = false) {
    const step = trip.steps[i];
    if (!step) {
      play(false);
      return;
    }
    setScene(step.s);
    highlight(i);
    locate({ id: step.point, step: i });
    play(auto);
  }
  useEffect(() => {
    if (active >= 0)
      document.querySelector(".timeline .step.active")?.scrollIntoView({ block: "nearest" });
    if (!playing) return;
    const timer = setTimeout(() => jump(active + 1, true), 2300);
    return () => clearTimeout(timer);
  }, [playing, active, trip]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        show(undefined);
        pick(undefined);
      }
      if (e.key === "/" && !popup && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        open("搜索设施");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popup]);
  useEffect(() => {
    const clone = <A,>(value: A): A => JSON.parse(JSON.stringify(value));
    const api = Object.freeze({
      graph: () => clone(exported()),
      state: () => clone({ scene: s, options: o, trip }),
      search: (q: string) => clone(search(q)),
      plan: (params: Partial<Options>) => clone(route({ ...o, ...params })),
      ask: (q: string) => clone(localAnswer(q, o, trip)),
    });
    Object.assign(window, { GateMateAtlas: api });
  }, [o, s, trip]);
  const SelectedIcon = selected ? icons[selected.k] : MapPin;
  return (
    <main>
      <header>
        <button className="logo" onClick={() => setScene("CAN")} title="返回全场交通">
          <i>
            <Plane fill="white" size={23} />
          </i>
          云途<span>GateMate</span>
        </button>
        <div className="airportName">
          <b>CAN</b> 广州白云国际机场
        </div>
        <button className="globalSearch" onClick={() => open("搜索设施")}>
          <Search />
          搜索航站楼、车站和设施 <kbd>/</kbd>
        </button>
        <div className="headActions">
          <button onClick={() => open("数据说明")}>
            <Info />
            数据说明
          </button>
          <button onClick={() => open("联调台")}>
            <FlaskConical />
            联调台
          </button>
          <button className="ask" onClick={() => open("问云途")}>
            <MessageCircle />
            问云途
          </button>
        </div>
      </header>
      <div className={"desk " + (panel ? "expanded" : "")}>
        <aside>
          <div className="planner">
            <div className="line">
              <h2>路线规划</h2>
              <button className="light" aria-label="行程设置" onClick={() => open("设置")}>
                <SlidersHorizontal />
                偏好设置
              </button>
              <button
                className="small toggleMobile"
                aria-label="展开行程"
                onClick={() => expand(!panel)}
              >
                <ChevronDown />
              </button>
            </div>
            <div className="fields">
              <div>
                <button onClick={() => open("选择起点")}>
                  <i className="startDot" />
                  <span>{node[o.from].name}</span>
                </button>
                {o.via && (
                  <button onClick={() => open("添加途经点")}>
                    <i className="viaDot" />
                    <span>{node[o.via].name}</span>
                  </button>
                )}
                <button onClick={() => open("选择终点")}>
                  <i className="endDot" />
                  <span>{node[o.to].name}</span>
                </button>
              </div>
              <button
                className="swap"
                aria-label="交换起终点"
                onClick={() => configure({ ...o, from: o.to, to: o.from, counter: "" })}
              >
                <ArrowDownUp />
              </button>
            </div>
            <div className="choices">
              <button
                className={o.accessible ? "enabled" : ""}
                aria-pressed={o.accessible}
                onClick={() => configure({ ...o, accessible: !o.accessible })}
              >
                <Accessibility />
                无台阶
              </button>
              <button
                aria-label={o.via ? "移除途经点" : "添加途经点"}
                onClick={() => (o.via ? configure({ ...o, via: "" }) : open("添加途经点"))}
              >
                {o.via ? "移除途经点" : "＋ 途经点"}
              </button>
              <button className="reset" onClick={() => configure(sample)} title="重置示例">
                <RotateCcw />
                重置
              </button>
            </div>
          </div>
          <div className="quick">
            {templates.map(([name, patch]) => (
              <button
                key={name}
                className={
                  (sample.from === (patch.from || sample.from) &&
                    o.from === sample.from &&
                    o.to === sample.to) ||
                  (patch.from === o.from && patch.to === o.to)
                    ? "quickOn"
                    : ""
                }
                onClick={() => configure({ ...sample, ...patch })}
              >
                {name}
              </button>
            ))}
          </div>
          {trip.error ? (
            <div className="blocked">
              <TriangleAlert />
              <strong>暂无可行路线</strong>
              <p>{trip.error}</p>
              <button className="secondary" onClick={() => open("联调台")}>
                检查设备状态
              </button>
            </div>
          ) : (
            <>
              <div className="routeTop">
                <div>
                  <small>预计</small> <strong>{Math.ceil(trip.time)}</strong> 分钟
                </div>
                <span>
                  {active !== -1 ? active + 1 + " / " : ""}
                  {trip.steps.length} 步
                </span>
                <button
                  className="play"
                  onClick={() =>
                    playing
                      ? play(false)
                      : jump(active < 0 || active >= trip.steps.length - 1 ? 0 : active, true)
                  }
                >
                  {playing ? (
                    <>
                      <Pause />
                      暂停
                    </>
                  ) : (
                    <>
                      <Play />
                      预演
                    </>
                  )}
                </button>
              </div>
              <div className="timeline">
                {trip.steps.map((step, i) => {
                  const Icon = symbol(step.mode);
                  return (
                    <button
                      key={i}
                      className={
                        "step " +
                        (active === i ? "active " : "") +
                        (step.mode !== "walk" ? "key" : "")
                      }
                      onClick={() => jump(i)}
                    >
                      <i>
                        <Icon />
                      </i>
                      <span>
                        {step.name}
                        <small>{step.detail}</small>
                      </span>
                      <time>{Math.max(1, Math.round(step.minutes))} 分</time>
                    </button>
                  );
                })}
                <button
                  className="step"
                  onClick={() => {
                    setScene(node[o.to].s);
                    locate({ id: o.to });
                  }}
                >
                  <i className="finish">
                    <MapPin />
                  </i>
                  <span>
                    {node[o.to].name}
                    <small>到达目的地</small>
                  </span>
                </button>
              </div>
            </>
          )}
          <div className="sideBottom">
            <button onClick={() => open("数据说明")}>
              <Info />
              模拟路线与用时，仅供开发测试
            </button>
          </div>
        </aside>
        <section className="chart">
          <div className="chartHead">
            <nav>
              {(["CAN", "T2", "T3", "T1"] as const).map((k) => (
                <button
                  key={k}
                  onClick={() =>
                    k === "T1"
                      ? open("T1 航站楼")
                      : setScene(k === "CAN" ? "CAN" : scene(k, "hall"))
                  }
                  className={k === (t || "CAN") ? "on" : ""}
                >
                  {k === "CAN" ? (
                    <>
                      <MapIcon />
                      全场总览
                    </>
                  ) : (
                    k
                  )}
                  {k === "T1" && <small>停用</small>}
                </button>
              ))}
            </nav>
            {t ? (
              <div className="levels">
                {(Object.keys(layers) as Layer[]).map((l) => (
                  <button
                    key={l}
                    className={scene(t, l) === s ? "current" : ""}
                    onClick={() => setScene(scene(t, l))}
                  >
                    {layers[l]}
                  </button>
                ))}
              </div>
            ) : (
              <div className="subtitle">
                <span />
                机场交通示意图
              </div>
            )}
          </div>
          <AtlasMap
            s={s}
            o={o}
            trip={trip}
            filter={filter}
            setFilter={group}
            selected={selected}
            onPick={inspect}
            onClosed={() => open("T1 航站楼")}
            focus={focus}
          />
          {active >= 0 && trip.steps[active] && (
            <div className="banner">
              <b>
                {active + 1} / {trip.steps.length}
              </b>
              <span>{trip.steps[active].name}</span>
              <button aria-label="关闭步骤" onClick={() => setScene(s)}>
                <X />
              </button>
            </div>
          )}
          <div className="legend">
            <span>
              <i />
              规划路线
            </span>
            {(s === "CAN"
              ? [
                  ["#dc8631", "地铁 3 号线"],
                  ["#8968bd", "城际铁路"],
                  ["#158579", "接驳巴士"],
                  ["#437bb0", "公交 / 大巴"],
                ]
              : s.endsWith("hall")
                ? [
                    ["#37669a", "国内值机"],
                    ["#765aae", "国际值机"],
                    ["#ad5d17", "安检"],
                    ["#087968", "无障碍窗口"],
                  ]
                : s.endsWith("air")
                  ? [
                      ["#295988", "登机口"],
                      ["#087968", "自动步道"],
                      ["#a65416", "餐饮购物"],
                    ]
                  : [
                      ["#087968", "直梯"],
                      ["#4467c0", "扶梯"],
                    ]
            ).map(([c, label]) => (
              <span key={label}>
                <i style={{ background: c }} />
                {label}
              </span>
            ))}
            <small>非等比例 · 模拟点位</small>
          </div>
          {selected && (
            <div className="placePane" key={selected.id}>
              <div className="line">
                <i className="spot">
                  <SelectedIcon />
                </i>
                <div>
                  <strong>{selected.name}</strong>
                  <small>
                    {sceneName(selected.s)} · {selected.id}
                  </small>
                </div>
                <button className="small" title="关闭点位" onClick={() => pick(undefined)}>
                  <X />
                </button>
              </div>
              <p>{selected.note}</p>
              {selected.k === "terminal" && s === "CAN" && (
                <button
                  className="action wide"
                  onClick={() => setScene(scene(selected.id.slice(0, 2) as T, "hall"))}
                >
                  进入值机大厅 <ArrowRight />
                </button>
              )}
              {selected.k === "counter" && <Bank p={selected} o={o} save={configure} />}
              <div className="buttons">
                {(["from", "via", "to"] as const).map((key, i) => (
                  <button
                    key={key}
                    className={i === 2 ? "action" : "secondary"}
                    onClick={() => endpoint(key, selected)}
                  >
                    {["设为起点", "途经这里", "设为终点"][i]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
      {popup && (
        <div
          className="veil"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) show(undefined);
          }}
        >
          <article role="dialog" aria-modal="true" aria-label={popup}>
            <div className="line">
              <h2>{popup === "设置" ? "行程偏好" : popup}</h2>
              <button className="small" title="关闭" onClick={() => show(undefined)}>
                <X />
              </button>
            </div>
            {popup === "数据说明" ? (
              <Sources />
            ) : popup === "T1 航站楼" ? (
              <>
                <p>
                  按当前测试场景，T1
                  暂停旅客服务。机场南和白云机场南均不作为换乘节点。请核对机票上的航站楼。
                </p>
                <div className="buttons">
                  {terminals.map((t) => (
                    <button
                      className="action"
                      key={t}
                      onClick={() => {
                        show(undefined);
                        setScene(scene(t, "hall"));
                      }}
                    >
                      查看 {t} <ArrowRight />
                    </button>
                  ))}
                </div>
              </>
            ) : popup === "设置" ? (
              <Prefs o={o} save={configure} />
            ) : popup === "联调台" || popup === "问云途" ? (
              <Lab
                o={o}
                set={(v) => {
                  set(v);
                  highlight(-1);
                  locate(undefined);
                }}
                agent={popup === "问云途"}
                trip={trip}
                inspect={inspect}
              />
            ) : (
              <Finder
                s={s}
                pick={(p) => (fields[popup] ? endpoint(fields[popup]!, p) : inspect(p))}
              />
            )}
          </article>
        </div>
      )}
    </main>
  );
}
if (
  ["legacy", "flight"].includes(new URLSearchParams(location.search).get("demo") || "") &&
  location.protocol !== "file:"
)
  location.replace("/assets/flight.html" + location.search);
else createRoot(document.getElementById("root")!).render(<App />);
