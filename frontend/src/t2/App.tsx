import { useEffect, useMemo, useRef, useState } from "react";
import {
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  BusFront,
  ChevronRight,
  Footprints,
  Info,
  Luggage,
  MapPinned,
  Navigation,
  PanelLeftClose,
  PanelLeftOpen,
  Pause,
  PlaneTakeoff,
  Play,
  RotateCcw,
  Route,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  SkipBack,
  SkipForward,
  TrainFront,
  X,
} from "lucide-react";
import {
  plan,
  defaults,
  floors,
  titles,
  osm,
  type Floor,
} from "../indoor/plan";
import { Scene, type Overlay, type Pin } from "../navigation/Scene";
import { request } from "../model";
import { Access, AccessMap, type AccessLeg } from "./Access";
import { FloorMap } from "./FloorMap";
import { Ticket, Shops } from "./Ticket";
import {
  type Result,
  type Catalog,
  type Selection,
  type Settings,
  type Timed,
  fetchTrip,
  initial,
  china,
  entrances,
  local,
  mins,
  point,
  time,
  timed,
  traveler,
} from "./trip";
import { Advisor } from "./Advisor";
import "./t2.css";

const tabs = [
  ["out", "到机场", BusFront],
  ["in", "航站楼", Route],
  ["shops", "免税店", ShoppingBag],
] as const;
type Tab = (typeof tabs)[number][0];
const icons: Record<string, typeof Navigation> = {
  checkin: Luggage,
  bag: Luggage,
  security: ShieldCheck,
  border: ShieldCheck,
  customs: ShieldCheck,
  lift: ArrowUpDown,
  escalator: ArrowUpDown,
  duty: ShoppingBag,
  shop: ShoppingBag,
  gate: PlaneTakeoff,
};
const dataUrl =
  "data:application/json;charset=utf-8," +
  encodeURIComponent(JSON.stringify(osm));

function useClock(total: number) {
  const [at, seek] = useState(0),
    [playing, play] = useState(false),
    [speed, rate] = useState(30);
  useEffect(() => {
    if (!playing) return;
    let then = performance.now(),
      frame: number;
    function tick(now: number) {
      const dt = Math.min(300, now - then);
      if (dt >= 33) {
        seek((t) => Math.min(total, t + (dt * speed) / 1000));
        then = now;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed, total]);
  useEffect(() => {
    if (at >= total) play(false);
  }, [at, total]);
  return { at, seek, playing, play, speed, rate };
}

function stagesOnFloor(
  floor: Floor,
  stages: Timed[],
  active: number,
  catalog: Catalog | undefined,
  intl: boolean,
  tab: Tab,
): Overlay {
  const pins: Pin[] = [],
    lines: number[][][] = [];
  stages.forEach((s, i) => {
    if (s.floor !== floor) return;
    if (s.path_xz.length > 1) lines.push(s.path_xz.map(point));
    if (i === 0 || stages[i - 1].floor !== floor)
      pins.push({
        name: i === 0 ? "起点" : "换层出口",
        point: point(s.path_xz[0]),
        priority: 1,
        id: "start-" + i,
      });
    if (s.kind !== "shop" && s.kind !== "duty")
      pins.push({
        name: s.name,
        id: String(i),
        point: point(s.path_xz.at(-1)!),
        priority: active === i ? 10 : s.kind === "gate" ? 5 : 1,
      });
  });
  if (catalog && floor === "3F" && (intl || tab === "shops"))
    pins.push({
      name: "免税集中区",
      id: "shops",
      point: point(catalog.zone_xz),
      priority: tab === "shops" ? 15 : 2,
    });
  return { pins, lines };
}

export function T2App() {
  const [advisor, ask] = useState(false),
    [delay, postpone] = useState(0);
  const [catalog, loaded] = useState<Catalog>(),
    [retry, again] = useState(0),
    [error, warn] = useState("");
  const [settings, set] = useState(initial),
    [leg, changeLeg] = useState<AccessLeg | null>(null),
    [shops, choose] = useState<Selection[]>([]);
  const [tab, select] = useState<Tab>("in"),
    [closed, collapse] = useState(false),
    [fold, toggle] = useState(false),
    [edit, showEdit] = useState(false),
    [info, explain] = useState(false);
  const [view, show] = useState<Floor>(),
    [focus, aim] = useState<number[]>(),
    [flat, project] = useState(false);
  const [result, receive] = useState<Result>(),
    [custom, edited] = useState(false);
  const {
    gate,
    origin,
    step_free,
    online,
    bag,
    cutoff_at,
    start_at,
    transfer,
    buffer_min,
  } = settings;
  const intl = gate.startsWith("A"),
    out = tab === "out" && !!leg;
  const start =
    (leg ? Date.parse(leg.arrival_at) + transfer * 60000 : china(start_at)) +
    delay * 60000;
  const schedule = result?.schedule,
    total = schedule?.elapsed_s || 0;
  const stages = useMemo(() => timed(result?.stages ?? []), [result]);
  const { at, seek, playing, play, speed, rate } = useClock(total);
  const index = stages.reduce((last, s, i) => (s.start <= at ? i : last), 0);
  const active = stages[index],
    floor = view ?? active?.floor ?? origin;
  const accessible = result?.step_free ?? step_free;
  const model = useMemo(() => {
    const original = plan({
      ...defaults,
      gate,
      origin,
      bag,
      online,
      accessible,
    });
    // Keep the old shell and footprints. Its illustrative 4F duty-free sign
    // must not compete with the sourced, post-control 3F catalog.
    original.areas = original.areas.map((a) =>
      a.kind === "duty" ? { ...a, kind: "shop", name: "商店" } : a,
    );
    return original;
  }, [gate, origin, bag, online, accessible]);
  const overlay = useMemo(
    () => stagesOnFloor(floor, stages, index, catalog, intl, tab),
    [floor, stages, index, catalog, intl, tab],
  );
  const now: Overlay =
    active?.floor === floor
      ? { ...overlay, traveler: traveler(active, at) }
      : overlay;
  const panel = useRef<HTMLDivElement>(null),
    strip = useRef<HTMLDivElement>(null);
  const badges = schedule
    ? schedule.margin_s < 0
      ? "晚 " + mins(-schedule.margin_s)
      : "余 " + Math.floor(schedule.margin_s / 60) + " 分钟"
    : "";
  useEffect(() => {
    document.title = "GateMate · 广州白云 T2";
    document.documentElement.lang = "zh-CN";
    let cancelled = false;
    async function init() {
      warn("");
      if (!(await request("account"))) await request("auth/guest", {});
      const data: Catalog = await request("v2/t2/catalog");
      if (!cancelled) loaded(data);
    }
    init().catch(() => {
      if (!cancelled) warn("暂时无法连接行程服务，请检查后端。");
    });
    return () => {
      cancelled = true;
    };
  }, [retry]);
  useEffect(() => {
    if (!catalog) return;
    const controller = new AbortController();
    receive(undefined);
    play(false);
    seek(0);
    warn("");
    const timer = setTimeout(async () => {
      try {
        const data = await fetchTrip(settings, start, shops, controller.signal);
        if (data.map_version !== catalog.map_version)
          throw Error("地图已更新，请刷新页面。");
        if (!controller.signal.aborted) receive(data);
      } catch (e) {
        if (!controller.signal.aborted)
          warn(
            e instanceof Error && !(e instanceof TypeError)
              ? e.message
              : "连接中断，请重试。",
          );
      } finally {
        clearTimeout(timeout);
      }
    }, 80);
    const timeout = setTimeout(() => {
      controller.abort();
      warn("规划等待时间过长，请重试。");
    }, 20000);
    return () => {
      clearTimeout(timer);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [catalog, settings, shops, start]);
  useEffect(() => {
    const target = strip.current?.children[index] as HTMLElement | undefined;
    if (target && strip.current)
      strip.current.scrollLeft =
        target.offsetLeft -
        strip.current.clientWidth / 2 +
        target.offsetWidth / 2;
    if (playing && tab === "in") {
      const row = panel.current?.querySelector('[aria-current="step"]');
      row?.scrollIntoView({ block: "nearest" });
    }
  }, [index, stages, playing, tab]);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        ask(false);
        explain(false);
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  function pickTab(next: Tab) {
    ask(false);
    explain(false);
    collapse(false);
    select(next);
    play(false);
    aim(undefined);
    show(next === "shops" ? "3F" : undefined);
    if (panel.current) panel.current.scrollTop = 0;
  }
  function jump(t: number, stage?: Timed) {
    select("in");
    play(false);
    seek(Math.min(total, Math.max(0, t)));
    show(undefined);
    aim(stage ? point(stage.path_xz.at(-1)!) : undefined);
  }
  function pick(id: string) {
    if (id === "shops") {
      pickTab("shops");
      return;
    }
    const startPin = id.startsWith("start-");
    const stage = stages[Number(id.replace("start-", ""))];
    if (stage) {
      jump(stage.start, stage);
      if (startPin) aim(point(stage.path_xz[0]));
    }
  }
  function update(next: Settings) {
    if (next.gate[0] !== gate[0] && leg?.mode !== "transit") changeLeg(null);
    if (next.gate.startsWith("B")) choose([]);
    set(next);
    if (
      next.start_at !== start_at ||
      next.transfer !== transfer ||
      next.origin !== origin ||
      next.gate[0] !== gate[0]
    )
      postpone(0);
    if (next.cutoff_at !== cutoff_at) edited(true);
    showEdit(false);
    pickTab("in");
  }
  function route(next: AccessLeg | null) {
    changeLeg(next);
    postpone(0);
    ask(false);
    show(undefined);
    aim(undefined);
    if (next) {
      const arrival = Date.parse(next.arrival_at);
      const validCutoff =
        custom &&
        Math.abs(china(cutoff_at) - arrival - transfer * 60000) < 86400_000;
      set({
        ...settings,
        origin: next.mode === "transit" ? "B1" : "3F",
        start_at: local(arrival + transfer * 60000),
        cutoff_at: validCutoff ? cutoff_at : local(arrival + 90 * 60000),
      });
      if (!validCutoff) edited(false);
    }
  }
  const map3d = (
    <Scene
      view={{ floor, t2: model, gate }}
      overlay={now}
      onPick={pick}
      focusPoint={focus}
      back={() => project(true)}
    />
  );
  return (
    <div className="t2-shell" data-closed={closed}>
      <header className="t2-top">
        <a href="/" className="t2-brand" aria-label="返回工作台">
          <span>
            <PlaneTakeoff />
          </span>{" "}
          GateMate
        </a>
        <div className="t2-airport">
          <strong>广州白云</strong>
          <b>T2</b>
          <span>出发</span>
        </div>
        <button
          className="t2-source"
          onClick={() => {
            explain(!info);
            ask(false);
          }}
          aria-expanded={info}
        >
          <Info /> 模型预演
        </button>
        <button
          className="t2-ask"
          aria-label="行程助手"
          aria-expanded={advisor}
          disabled={!result}
          onClick={() => {
            ask(!advisor);
            explain(false);
            play(false);
          }}
        >
          <MessageCircle />
          <span>行程助手</span>
        </button>
        <a href={`/t2?gate=${encodeURIComponent(gate)}`} className="t2-exit">
          <ArrowLeft /> 进入漫游
        </a>
      </header>
      <div className="t2-body">
        <aside className="t2-panel" hidden={closed}>
          <nav className="t2-tabs" aria-label="行程分段">
            {tabs.map(([key, label, Icon]) => (
              <button
                key={key}
                onClick={() => pickTab(key)}
                aria-pressed={key === tab}
              >
                <Icon />
                {label}
                {key === "shops" && !!shops.length && <b>{shops.length}</b>}
              </button>
            ))}
          </nav>
          <div className="t2-scroll" ref={panel}>
            {error && (
              <div className="t2-warn" role="alert">
                {error}{" "}
                <button
                  onClick={() => {
                    loaded(undefined);
                    again((n) => n + 1);
                  }}
                >
                  重试
                </button>
              </div>
            )}
            <div hidden={tab !== "out"}>
              {catalog && (
                <Access
                  ready={catalog.amap_ready}
                  international={intl}
                  leg={leg}
                  onChange={route}
                  onContinue={() => pickTab("in")}
                />
              )}
            </div>
            {tab === "shops" && catalog && (
              <Shops
                catalog={catalog}
                international={intl}
                selected={shops}
                change={choose}
                result={result}
                edit={() => showEdit(true)}
                locate={() => {
                  show("3F");
                  aim(point(catalog.zone_xz));
                }}
              />
            )}
            {tab === "in" && (
              <>
                <section className="t2-pass">
                  <div className="t2-row">
                    <button
                      className="t2-gate"
                      onClick={() => toggle(!fold)}
                      aria-expanded={!fold}
                    >
                      <b>{gate}</b> {intl ? "国际" : "国内"}出发{" "}
                      <ChevronRight />
                    </button>
                    <button
                      onClick={() => showEdit(true)}
                      className="t2-edit"
                      aria-label="行程设置"
                    >
                      <Settings2 /> 调整
                    </button>
                  </div>
                  {!fold && (
                    <>
                      <div className="t2-ticketline">
                        <div>
                          <span>{leg ? "接驳后" : "进入 T2"}</span>
                          <strong>{time(start)}</strong>
                        </div>
                        <div>
                          <span>预计到登机口</span>
                          <strong>
                            {schedule
                              ? time(Date.parse(schedule.arrival_at), start)
                              : "–"}
                          </strong>
                        </div>
                        <div>
                          <span>
                            {cutoff_at.slice(0, 10) ===
                            local(start).slice(0, 10)
                              ? ""
                              : cutoff_at.slice(5, 10) + " "}
                            登机截止
                          </span>
                          <strong>{cutoff_at.slice(11)}</strong>
                        </div>
                      </div>
                      <div className="t2-ticketnote">
                        {!custom ? "示例时间 · " : ""}
                        {bag ? "有托运" : "无托运"} ·{" "}
                        {accessible ? "无台阶" : "常规路线"} · 提前 {buffer_min}{" "}
                        分钟
                      </div>
                    </>
                  )}
                </section>
                {delay > 0 && (
                  <button className="t2-linkout" onClick={() => postpone(0)}>
                    已模拟晚到 {delay} 分钟 · 恢复原时间 <RotateCcw />
                  </button>
                )}
                {leg && (
                  <button className="t2-linkout" onClick={() => pickTab("out")}>
                    <MapPinned /> 高德 {time(Date.parse(leg.arrival_at))} 到达 ·
                    换乘 {transfer} 分钟 <ChevronRight />
                  </button>
                )}
                {result && schedule ? (
                  <>
                    <div className="t2-summary t2-row">
                      <h2>室内行程</h2>
                      <span>
                        <Footprints />
                        {Math.round(result.distance_m)} 米 · {mins(total)}
                      </span>
                    </div>
                    {schedule.status !== "ok" && (
                      <p className="t2-warn">
                        {schedule.status === "late"
                          ? "预计晚到，请立即联系航司。"
                          : "剩余时间不足预留目标，请优先前往登机口。"}
                      </p>
                    )}
                    {(schedule.excluded.length > 0 ||
                      schedule.search_limited) && (
                      <button
                        className="t2-linkout"
                        onClick={() => pickTab("shops")}
                      >
                        {schedule.excluded.length} 家未排入
                        {schedule.search_limited ? " · 规划达到搜索上限" : ""} ·
                        查看详情 <ArrowRight />
                      </button>
                    )}
                    <ol className="t2-stages">
                      <li>
                        <button onClick={() => pick("start-0")}>
                          <i>
                            {origin === "B1" ? <TrainFront /> : <MapPinned />}
                          </i>
                          <span>{entrances[origin]}</span>
                          <small>{time(start)}</small>
                        </button>
                      </li>
                      {stages.map((s, i) => {
                        const Icon = icons[s.kind] || Footprints;
                        return (
                          <li key={i}>
                            <button
                              aria-current={i === index ? "step" : undefined}
                              onClick={() => jump(s.start, s)}
                            >
                              <i>
                                <Icon />
                              </i>
                              <span>
                                {s.name}
                                <small>
                                  {s.floor}
                                  {s.walk_s > 0
                                    ? " · 步行 " +
                                      Math.round(s.distance_m) +
                                      " 米"
                                    : ""}
                                  {s.service_s > 0
                                    ? " · " +
                                      (s.kind === "shop"
                                        ? s.service_s >
                                          (schedule.visits.find(
                                            (v) => v.name === s.name,
                                          )?.duration_s ?? 0)
                                          ? "含等候 "
                                          : "停留 "
                                        : "用时 ") +
                                      mins(s.service_s)
                                    : ""}
                                </small>
                              </span>
                              <small>
                                {time(
                                  start + (s.start + s.walk_s) * 1000,
                                  start,
                                )}
                              </small>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </>
                ) : (
                  !error && <p role="status">正在计算室内行程…</p>
                )}
              </>
            )}
          </div>
        </aside>
        <section className="t2-map" aria-label="行程地图">
          {out ? (
            <AccessMap leg={leg} />
          ) : (
            <>
              {flat ? (
                <FloorMap
                  model={model}
                  floor={floor}
                  overlay={now}
                  onPick={pick}
                  focusPoint={focus}
                />
              ) : (
                map3d
              )}
              <div className="t2-floors" role="group" aria-label="选择楼层">
                {floors.map((f) => (
                  <button
                    key={f}
                    title={titles[f]}
                    aria-pressed={f === floor}
                    data-route={stages.some((s) => s.floor === f)}
                    onClick={() => {
                      show(f);
                      aim(undefined);
                      play(false);
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="t2-views">
                {[false, true].map((p) => (
                  <button
                    key={String(p)}
                    onClick={() => project(p)}
                    aria-pressed={flat === p}
                  >
                    {p ? "2D" : "3D"}
                  </button>
                ))}
              </div>
              <div className="t2-credit">
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.openstreetmap.org/copyright"
                >
                  © OpenStreetMap contributors
                </a>
              </div>
            </>
          )}
          <button
            className="t2-collapse"
            onClick={() => collapse(!closed)}
            aria-label={closed ? "展开行程" : "收起行程"}
          >
            {closed ? <PanelLeftOpen /> : <PanelLeftClose />}
          </button>
          {advisor && result && (
            <Advisor
              settings={settings}
              leg={leg}
              shops={shops}
              result={result}
              start={start}
              delay={delay}
              close={() => ask(false)}
              openShops={() => pickTab("shops")}
              apply={(n) => {
                postpone(n);
                pickTab("in");
              }}
            />
          )}
          {info && (
            <section className="t2-info">
              <div className="t2-row">
                <h2>数据与适用范围</h2>
                <button
                  className="t2-quiet"
                  onClick={() => explain(false)}
                  aria-label="关闭说明"
                >
                  <X />
                </button>
              </div>
              <p>
                沿用原白云 T2 模型。A 区按国际 4F、B 区按国内 2F
                预演。实际国际出发还包括东五、东六和东连廊
                3F。请以机场标识和登机牌为准。
              </p>
              <p>
                高德仅用于室外，换乘时间由你预留。室内采用 PAJP
                规划，位置、排队和通行时间均为估算。免税店共用 3F
                查验后区域，无逐店定位与实时库存。
              </p>
              <p>© OpenStreetMap contributors · ODbL 1.0</p>
              <a href={dataUrl} download="osm.json">
                下载原始点位
              </a>{" "}
              ·{" "}
              <a href="/api/v2/t2/graph" download>
                下载路径数据
              </a>
            </section>
          )}
        </section>
      </div>
      <footer className="t2-timeline">
        {active && schedule ? (
          <>
            <div className="t2-commands">
              <button
                className="t2-back"
                aria-label="上一步"
                disabled={index === 0 && at === 0}
                onClick={() => jump(stages[Math.max(index - 1, 0)].start)}
              >
                <SkipBack />
              </button>
              <button
                className="t2-play"
                aria-label={
                  playing ? "暂停预演" : at >= total ? "重新预演" : "播放预演"
                }
                onClick={() => {
                  if (at >= total) seek(0);
                  aim(undefined);
                  show(undefined);
                  select("in");
                  play(!playing);
                }}
              >
                {playing ? (
                  <Pause />
                ) : at >= total ? (
                  <RotateCcw />
                ) : (
                  <Play fill="currentColor" />
                )}
              </button>
              <button
                aria-label="下一步"
                disabled={at >= total}
                onClick={() => jump(active.end)}
              >
                <SkipForward />
              </button>
              <select
                aria-label="预演速度"
                value={speed}
                onChange={(e) => rate(+e.target.value)}
              >
                {[1, 10, 30, 60, 120].map((x) => (
                  <option value={x} key={x}>
                    {x}×
                  </option>
                ))}
              </select>
              <div className="t2-guide">
                <b>
                  {time(start + at * 1000, start)} <ChevronRight />{" "}
                  {at >= total ? "已到达 " + gate : active.name}
                </b>
                <span title={active.desc}>{active.desc}</span>
              </div>
              <strong className="t2-margin" data-status={schedule.status}>
                {badges}
              </strong>
            </div>
            <input
              className="t2-range"
              type="range"
              aria-label="室内预演进度"
              min="0"
              max={total}
              value={Math.floor(at)}
              onChange={(e) => jump(+e.target.value)}
              style={{
                background:
                  "linear-gradient(to right,#225de2 " +
                  (100 * at) / total +
                  "%,#dce3ed 0)",
              }}
            />
            <div className="t2-strip" ref={strip}>
              {stages.map((s, i) => (
                <button
                  key={i}
                  onClick={() => jump(s.start, s)}
                  aria-pressed={index === i}
                >
                  {s.name.replace(/ · .*/, "")}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="t2-pending">{error || "正在规划路线…"}</div>
        )}
      </footer>
      {edit && (
        <Ticket
          settings={settings}
          submit={update}
          close={() => showEdit(false)}
          leg={leg}
          locked={accessible && !step_free}
        />
      )}
    </div>
  );
}
