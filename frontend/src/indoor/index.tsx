import { useState, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Plane,
  TrainFront,
  BusFront,
  DoorOpen,
  ArrowUpDown,
  MoveUpRight,
  Tickets,
  Luggage,
  ScanLine,
  BookOpenCheck,
  IdCard,
  Coffee,
  Utensils,
  Store,
  ShoppingBag,
  Armchair,
  Clock,
  PlaneTakeoff,
  Baby,
  GlassWater,
  Accessibility,
  Info,
  BatteryCharging,
  Cross,
  Monitor,
  ArrowRightLeft,
  SlidersHorizontal,
  Search,
  Route,
  MapPin,
  Box,
  Layers,
  Map as MapIcon,
  Plus,
  Minus,
  RotateCw,
  Scan,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  X,
  Focus,
  TriangleAlert,
  MousePointer2,
  Download,
  LocateFixed,
  type LucideIcon,
} from "lucide-react";
import {
  type Floor,
  type View,
  type Kind,
  type Location,
  type Prefs,
  type Plan,
  plan,
  addStop,
  defaults,
  titles,
  floors,
  gates,
  osm,
  lookup,
} from "./plan";
import { IndoorView, type CameraMode } from "./scene";
import "./indoor.css";
const icons: Record<Kind, LucideIcon> = {
  train: TrainFront,
  bus: BusFront,
  door: DoorOpen,
  lift: ArrowUpDown,
  escalator: MoveUpRight,
  checkin: Tickets,
  bag: Luggage,
  security: ScanLine,
  customs: BookOpenCheck,
  border: IdCard,
  cafe: Coffee,
  food: Utensils,
  shop: Store,
  duty: ShoppingBag,
  lounge: Armchair,
  wait: Clock,
  gate: PlaneTakeoff,
  board: Plane,
  family: Baby,
  water: GlassWater,
  wc: Accessibility,
  access: Accessibility,
  info: Info,
  charge: BatteryCharging,
  ticket: Tickets,
  pharmacy: Cross,
  kiosk: Monitor,
};
const categories: Record<string, Kind[]> = {
  沿途: [],
  全部: [],
  商业餐饮: ["cafe", "food", "shop", "duty", "pharmacy"],
  值机: ["checkin", "bag", "kiosk"],
  候机: ["lounge", "wait", "gate"],
  服务: ["family", "water", "wc", "access", "info", "charge"],
  换层: ["lift", "escalator"],
};
const opts = new URLSearchParams(location.hash.slice(1) || location.search);
const incoming = (opts.get("gate") || "").slice(0, 24);
const initial = lookup(incoming);
const starts = { B1: "地铁出站", "1F": "接驳车", "3F": "出发层" };
const isWindow = (p: Location) => /^[A-D]0[1-4]$/.test(p.id);
function Icon({ poi }: { poi: Location }) {
  const Sym = icons[poi.kind];
  return <Sym />;
}
function GatePicker({
  prefs,
  choose,
  warn,
}: {
  prefs: Prefs;
  choose: (v: string) => void;
  warn: boolean;
}) {
  const [query, search] = useState("");
  const [ref, preview] = useState(prefs.gate);
  const gate = lookup(ref)!;
  const results = gates.filter(
    (g) => g.ref.toLowerCase().includes(query.trim().toLowerCase()) || lookup(query) === g,
  );
  return (
    <>
      {warn && (
        <p className="warn">原行程的 {incoming} 不在当前点位表中。请选择一个登机口单独预演。</p>
      )}
      <div className="gatePicker">
        <div className="overview">
          <svg viewBox="-670 -745 1420 1450" aria-label="白云机场 T2 的 OSM 轮廓和登机口原始位置">
            <polygon
              points={osm.outline.map(([x, y]) => x + "," + -y).join(" ")}
              fill="#fff"
              stroke="#91b5ca"
              strokeWidth={7}
            />
            {gates.map((g) => (
              <circle
                key={g.ref}
                cx={g.xy[0]}
                cy={-g.xy[1]}
                r={18}
                fill={g.ref[0] === "A" ? "#8063dc" : "#047e8e"}
                onClick={() => preview(g.ref)}
              >
                <title>{g.ref}</title>
              </circle>
            ))}
            <circle
              cx={gate.xy[0]}
              cy={-gate.xy[1]}
              r={39}
              stroke="#fff"
              strokeWidth={10}
              fill="#ec6836"
              pointerEvents="none"
            />
          </svg>
          <b>
            {ref} · OSM level {gate.level}
          </b>
          <span>楼层名未标注 · 模拟 {ref[0] === "A" ? "国际 4F" : "国内 2F"}</span>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors · ODbL
          </a>
        </div>
        <div>
          <label className="search">
            <Search />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                search(e.target.value);
                const g = lookup(e.target.value);
                if (g) preview(g.ref);
              }}
              placeholder="输入登机口编号"
            />
          </label>
          <div className="gateList">
            {results.map((g) => (
              <button
                className={ref === g.ref ? "on" : ""}
                key={g.ref}
                onClick={() => preview(g.ref)}
              >
                {g.ref}
              </button>
            ))}
            {!results.length && <p>未找到匹配点位</p>}
          </div>
        </div>
      </div>
      <p>
        68 个点位来自 OSM。A、B
        分区和楼层分配仅用于测试。切换登机口会重新选择窗口，保留仍可到达的途经点。
      </p>
      <button
        className="primary wide"
        disabled={!results.some((g) => g.ref === ref)}
        onClick={() => choose(ref)}
      >
        预演前往 {ref} 的行程 <ChevronRight />
      </button>
    </>
  );
}
function Settings({ prefs, save }: { prefs: Prefs; save: (p: Prefs) => void }) {
  const [v, set] = useState(prefs);
  const r = plan(v);
  return (
    <>
      <h4>出发位置</h4>
      <div className="choices">
        {(Object.keys(starts) as Prefs["origin"][]).map((origin) => (
          <button
            key={origin}
            onClick={() => set({ ...v, origin })}
            className={v.origin === origin ? "on" : ""}
          >
            {origin} {starts[origin]}
          </button>
        ))}
      </div>
      {(
        [
          ["online", "已完成线上值机"],
          ["bag", "需要托运行李"],
          ["accessible", "无台阶路线 · 仅乘直梯"],
        ] as const
      ).map(([id, label]) => (
        <label className="toggle" key={id}>
          {label}
          <input
            type="checkbox"
            checked={v[id]}
            onChange={() =>
              set({ ...v, [id]: !v[id], counter: id === "accessible" ? v.counter : "auto" })
            }
          />
        </label>
      ))}
      <h4>值机窗口</h4>
      {r.hasCounter ? (
        <select value={v.counter} onChange={(e) => set({ ...v, counter: e.target.value })}>
          <option value="auto">自动选择 · {r.counter.id}</option>
          {r.counters.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} · 办理与排队共 {c.minutes} 分钟
            </option>
          ))}
        </select>
      ) : (
        <p>国内出发已值机且无托运，直接前往安检。</p>
      )}
      {r.intl && <p>模拟国际出发需在人工柜台核验证件，可同时托运。优先窗口只展示服务信息。</p>}
      <h4>模拟直梯停用</h4>
      <div className="choices liftOptions">
        {["L1", "L2", "L3", "L4", "L5", "L6"].map((g) => (
          <button
            className={v.closed.includes(g) ? "bad" : ""}
            key={g}
            onClick={() => set({ ...v, closed: toggleClosed(v, g) })}
          >
            {g}
          </button>
        ))}
      </div>
      <p>L1–2 公共区　L3–4 国内候机　L5–6 国际候机</p>
      {r.error && <p className="warn">{r.error}</p>}
      <button className="primary wide" onClick={() => save(v)}>
        更新路线
      </button>
    </>
  );
}
function toggleClosed(p: Prefs, g: string) {
  return p.closed.includes(g) ? p.closed.filter((t) => t !== g) : [...p.closed, g];
}
function Sources() {
  return (
    <>
      <p>
        白云机场 T2 的建筑外轮廓和 68 个登机口点位来自{" "}
        <a href={osm.source} target="_blank" rel="noreferrer">
          OSM 提取数据
        </a>
        ，可在「更换登机口」中对照原始位置。原始层级缺少机场楼层名，不能直接推定实际楼层。
      </p>
      <p>
        三维场景采用上述外轮廓和登机口坐标。室内布局、楼层、登机区分组、商户、窗口、通行条件、距离和用时均为模拟。候机层沿用建筑外轮廓，公共层按场景裁切，店铺和走廊依据模拟路网放置。未接入航班动态、室内定位及机场实时数据。
      </p>
      <p>仅供开发测试。出行请以机场标识、航司通知和现场工作人员指引为准。</p>
      <p>
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap contributors
        </a>{" "}
        ·{" "}
        <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noreferrer">
          ODbL 1.0
        </a>
      </p>
      <a
        className="download"
        download="CAN-T2-osm.json"
        href={
          "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(osm, null, 2))
        }
      >
        <Download />
        下载原始点位和局部坐标轮廓
      </a>
    </>
  );
}
function Directory({
  r,
  prefs,
  pick,
  focus,
}: {
  r: Plan;
  prefs: Prefs;
  pick: (p: Location) => void;
  focus?: Location;
}) {
  const [q, query] = useState(""),
    [tab, select] = useState("沿途");
  const detours = useMemo(() => {
    const result = new Map<string, number>();
    for (const p of r.points) {
      if (p.optional && r.possible(p) && !r.error) {
        const meters = prefs.stops.includes(p.id)
          ? 0
          : plan(addStop(prefs, p.id)).meters - r.meters;
        result.set(p.id, Math.max(0, Math.round(meters)));
      }
    }
    return result;
  }, [r, prefs]);
  const list = r.points.filter(
    (p) =>
      p.kind !== "board" &&
      (tab !== "沿途" || detours.has(p.id)) &&
      (!categories[tab].length || categories[tab].includes(p.kind)) &&
      (
        p.name +
        p.f +
        p.note +
        (["lift", "escalator"].includes(p.kind) ? "电梯" : "") +
        (p.kind === "wait" ? "候机室等待室" : "") +
        (p.kind === "shop" ? "商店" : "")
      )
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const groups: [string, Location[]][] =
    tab === "沿途"
      ? [["按新增步行距离排序", list.sort((a, b) => detours.get(a.id)! - detours.get(b.id)!)]]
      : groupByFloor(list);
  return (
    <div className="directory">
      <label className="search">
        <Search />
        <input
          type="search"
          placeholder="搜索咖啡、母婴室、C02、电梯…"
          value={q}
          onChange={(e) => {
            query(e.target.value);
            if (tab === "沿途" && e.target.value) select("全部");
          }}
        />
      </label>
      <div className="filters">
        {Object.keys(categories).map((t) => (
          <button key={t} className={tab === t ? "on" : ""} onClick={() => select(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="scroll">
        {groups.map(([f, pois]) => (
          <div key={f}>
            <h5>{tab === "沿途" ? f : f + " · " + titles[f as Floor]}</h5>
            {pois.map((p) => (
              <button
                className={"result " + (focus?.id === p.id ? "active" : "")}
                key={p.id}
                onClick={() => pick(p)}
              >
                <Icon poi={p} />
                {p.name}
                <small>
                  {prefs.closed.includes(p.group || "")
                    ? "已停用"
                    : prefs.stops.includes(p.id)
                      ? "已添加"
                      : detours.has(p.id)
                        ? p.f + " · +" + detours.get(p.id) + " 米"
                        : isWindow(p)
                          ? p.minutes + " 分钟"
                          : ""}
                </small>
                <ChevronRight />
              </button>
            ))}
          </div>
        ))}
        {!list.length && <p>当前分类中没有匹配的设施。</p>}
      </div>
    </div>
  );
}
function groupByFloor(list: Location[]): [Floor, Location[]][] {
  return (["4F", "3F", "2F", "1F", "B1"] as Floor[])
    .filter((f) => list.some((p) => p.f === f))
    .map((f) => [f, list.filter((p) => p.f === f)]);
}
function App() {
  const [prefs, setPrefs] = useState<Prefs>({
    ...defaults,
    gate: initial?.ref || defaults.gate,
    online: opts.get("online") === "1",
    bag: opts.get("bag") !== "0",
    accessible: opts.get("accessible") === "1",
    origin: opts.get("origin") === "1F" ? "1F" : opts.get("origin") === "3F" ? "3F" : "B1",
  });
  const r = useMemo(() => plan(prefs), [prefs]);
  const [floor, setFloor] = useState<View>(r.air),
    [mode, setMode] = useState<CameraMode>("3D");
  const [index, setIndex] = useState(() => r.steps.findIndex((s) => s.poi.kind === "wait"));
  const [playing, play] = useState(false),
    [find, search] = useState(false),
    [flat, setFlat] = useState(false);
  const [picked, pick] = useState<string>(),
    [modal, show] = useState<string>(incoming && !initial ? "选择登机口" : "");
  const [warn, warning] = useState(Boolean(incoming && !initial));
  const step = r.steps[index] || r.steps[0],
    selected = r.points.find((p) => p.id === picked);
  const host = useRef<HTMLDivElement>(null),
    scene = useRef<IndoorView>(),
    current = useRef<HTMLButtonElement>(null);
  const cb = useRef<(item: Location | Floor) => void>(() => {});
  function browse(f: View) {
    play(false);
    pick(undefined);
    setFloor(f);
    if (floor === f) scene.current?.home();
  }
  function inspect(p: Location) {
    play(false);
    setFloor(p.f);
    pick(p.id);
  }
  cb.current = (p) => (typeof p === "string" ? browse(p) : inspect(p));
  function go(i: number, auto = false) {
    const s = r.steps[i];
    if (!s) return;
    play(auto);
    pick(undefined);
    search(false);
    setIndex(i);
    setFloor(s.poi.f);
    if (!auto && !flat) requestAnimationFrame(() => scene.current?.focus(s.poi, 2.4));
    else scene.current?.home();
  }
  function update(p: Prefs, reveal?: string) {
    const route = plan(p);
    const clean = {
      ...p,
      stops: p.stops.filter((id) =>
        route.points.some((t) => t.id === id && t.optional && route.possible(t)),
      ),
    };
    setPrefs(clean);
    play(false);
    pick(undefined);
    show("");
    search(false);
    const i = route.error
      ? route.steps.length - 1
      : Math.max(
          0,
          route.steps.findIndex((s) => s.poi.id === reveal),
        );
    setIndex(i);
    setFloor(route.steps[i].poi.f);
    scene.current?.home();
  }
  function choose(gate: string) {
    warning(false);
    update({ ...prefs, gate, counter: "auto" }, "wait" + gate);
  }
  function open(name: string) {
    play(false);
    show(name);
  }
  useLayoutEffect(() => {
    const s = new IndoorView(host.current!, (p) => cb.current(p));
    scene.current = s;
    if (s.flat) {
      setFlat(true);
      setMode("俯视");
    }
    return () => s.destroy();
  }, []);
  useLayoutEffect(() => {
    const s = scene.current!;
    s.set(r, prefs.gate, prefs.closed, floor, s.flat ? "俯视" : mode, step, selected);
    s.mark(playing ? 0 : 1);
    if (selected && !s.flat) s.focus(selected, 3.1);
    else if (playing && !s.flat) s.follow(step);
  }, [r, floor, mode, step, selected, playing]);
  useEffect(() => {
    if (!find) current.current?.scrollIntoView({ block: "nearest" });
  }, [step, find]);
  useEffect(() => {
    if (!playing) return;
    let id = 0,
      start = 0;
    const tick = (time: number) => {
      if (!start) start = time;
      const t = (time - start) / Math.min(4200, 1350 + step.m * 23);
      scene.current?.mark(Math.min(1, t * 1.35));
      if (t < 1) id = requestAnimationFrame(tick);
      else if (index < r.steps.length - 1) go(index + 1, true);
      else play(false);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, index, r]);
  useEffect(() => {
    const quit = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (modal) show("");
        else pick(undefined);
      }
    };
    window.addEventListener("keydown", quit);
    return () => window.removeEventListener("keydown", quit);
  }, [modal]);
  const changeStop = selected && addStop(prefs, selected.id);
  const added = picked && prefs.stops.includes(picked);
  const withStop = changeStop ? plan(changeStop) : r;
  const delta = Math.round(withStop.elapsed) - Math.round(r.elapsed);
  const extra = Math.round(withStop.meters - r.meters);
  const here = floor === step.poi.f;
  const goal = r.steps.length - 1;
  return (
    <main>
      <header>
        <div className="brand">
          <span>
            <Plane />
          </span>
          云途 <b>GateMate</b>
        </div>
        <div className="airport">
          广州白云国际机场 <strong>T2</strong>
        </div>
        <button className="source" onClick={() => open("场景与数据来源")}>
          <Info /> 室内模拟 · 非现场导航
        </button>
      </header>
      <div className="workspace">
        <aside>
          <div className="ticket">
            <div>
              <small>{r.intl ? "国际" : "国内"}出发 · 登机口</small>
              <strong>{prefs.gate}</strong>
            </div>
            <button onClick={() => open("选择登机口")}>
              <ArrowRightLeft />
              更换登机口
            </button>
            <div className="stat">
              {r.error ? (
                "路线中断"
              ) : (
                <>
                  约 <b>{Math.round(r.elapsed)}</b> 分钟 <i /> 步行 <b>{Math.round(r.meters)}</b> 米{" "}
                  <i /> {r.steps.filter((s) => s.next).length} 次换层
                </>
              )}
            </div>
          </div>
          <button className="prefs" onClick={() => open("行程设置")}>
            <SlidersHorizontal />
            {starts[prefs.origin]} · {prefs.bag ? "有托运" : "无托运"} ·{" "}
            {prefs.accessible ? "无台阶" : "常规路线"}
            <ChevronRight />
          </button>
          <nav>
            {["登机流程", "找设施"].map((t, i) => (
              <button
                key={t}
                className={find === !!i ? "tab" : ""}
                onClick={() => {
                  search(!!i);
                  play(false);
                  pick(undefined);
                }}
              >
                {i ? <Search /> : <Route />}
                {t}
              </button>
            ))}
          </nav>
          {find ? (
            <Directory r={r} prefs={prefs} focus={selected} pick={inspect} />
          ) : (
            <div className="scroll steps">
              {r.steps.map((s, i) => (
                <button
                  key={s.poi.id}
                  ref={index === i ? current : null}
                  className={"step " + (index === i ? "active" : "")}
                  onClick={() => go(i)}
                >
                  <span className="stepIcon">
                    <Icon poi={s.poi} />
                  </span>
                  <span className="stepText">
                    {s.name}
                    <small>
                      {s.poi.f} · {s.next ? "换层至 " + s.next : titles[s.poi.f]}
                      {s.poi.optional ? " · 途经" : ""}
                    </small>
                  </span>
                  <time>{i ? "+" + Math.round(s.end) + " 分" : "起点"}</time>
                </button>
              ))}
            </div>
          )}
          {r.error ? (
            <button className="blocked" onClick={() => open("行程设置")}>
              <TriangleAlert />
              {r.error}
            </button>
          ) : (
            <div className="play">
              <button
                className="primary wide"
                onClick={() =>
                  playing
                    ? play(false)
                    : go(
                        index === goal || !here || find || picked || step.poi.kind === "wait"
                          ? 0
                          : index,
                        true,
                      )
                }
              >
                {playing ? (
                  <>
                    <Pause />
                    暂停预演
                  </>
                ) : (
                  <>
                    <Play fill="currentColor" />
                    {index === goal ||
                    !here ||
                    find ||
                    picked ||
                    step.poi.kind === "wait" ||
                    index === 0
                      ? "从起点预演"
                      : "从此处预演"}
                  </>
                )}
              </button>
            </div>
          )}
        </aside>
        <section className="stage">
          <div className="bar">
            <h2>
              {floor !== "stack" && <span>{floor}</span>}
              {titles[floor]}
            </h2>
            {flat ? (
              <small>WebGL 不可用 · 平面图</small>
            ) : (
              <div className="modes">
                {(["3D", "俯视", "分层"] as const).map((m, i) => {
                  const Symbol = [Box, MapIcon, Layers][i];
                  return (
                    <button
                      key={m}
                      className={(floor === "stack" ? i === 2 : mode === m) ? "on" : ""}
                      onClick={() => {
                        browse(i === 2 ? "stack" : floor === "stack" ? step.poi.f : floor);
                        setMode(i === 1 ? "俯视" : "3D");
                      }}
                    >
                      <Symbol />
                      {m}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div ref={host} className="host" />
          <div className="levels">
            {[...floors].reverse().map((f) => (
              <button
                key={f}
                title={titles[f]}
                aria-label={f + " " + titles[f]}
                className={floor === f ? "on" : ""}
                onClick={() => browse(f)}
              >
                {f}
                {r.steps.some((s) => s.poi.f === f) && <i />}
              </button>
            ))}
          </div>
          {!flat && (
            <div className="tools">
              <button
                title="定位到本步"
                onClick={() => {
                  go(index);
                  requestAnimationFrame(() => scene.current?.focus(step.poi, 3));
                }}
              >
                <LocateFixed />
              </button>
              <button title="放大" onClick={() => scene.current?.zoom(1.28)}>
                <Plus />
              </button>
              <button title="缩小" onClick={() => scene.current?.zoom(0.78)}>
                <Minus />
              </button>
              {mode === "3D" && (
                <button title="旋转" onClick={() => scene.current?.rotate()}>
                  <RotateCw />
                </button>
              )}
              <button title="复位" onClick={() => scene.current?.home()}>
                <Scan />
              </button>
            </div>
          )}
          <div className="legend">
            <span>
              <i />
              模拟路线
            </span>
            {!flat && (
              <span>
                <MousePointer2 />
                {mode === "3D" ? "左键旋转 · " : ""}右键平移 · 滚轮缩放
              </span>
            )}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              © OpenStreetMap contributors
            </a>
          </div>
          {selected ? (
            <div className="detail">
              <div className="summary">
                <span className="symbol">
                  <Icon poi={selected} />
                </span>
                <div>
                  <strong>{selected.name}</strong>
                  <small>
                    {selected.f} · {titles[selected.f]} · 模拟点位
                  </small>
                </div>
                {!flat && (
                  <button title="放大查看" onClick={() => scene.current?.focus(selected)}>
                    <Focus />
                  </button>
                )}
                <button
                  title="关闭详情"
                  onClick={() => {
                    pick(undefined);
                    scene.current?.home();
                  }}
                >
                  <X />
                </button>
              </div>
              <p>{selected.note}</p>
              {selected.optional && r.possible(selected) && !added && !r.error && (
                <p>
                  绕行约 {Math.max(0, extra)} 米，停留 {selected.minutes} 分钟。
                </p>
              )}
              {isWindow(selected) && (
                <div className="choices">
                  {r.points
                    .filter((p) => p.group === selected.group && isWindow(p))
                    .map((p) => (
                      <button
                        className={selected.id === p.id ? "on" : ""}
                        key={p.id}
                        onClick={() => inspect(p)}
                      >
                        {p.id}
                      </button>
                    ))}
                </div>
              )}
              {selected.optional &&
                (r.possible(selected) ? (
                  <button
                    className="primary wide"
                    onClick={() => update(changeStop!, added ? "wait" + prefs.gate : selected.id)}
                  >
                    {added ? "移除途经点" : "加入途经点"}
                    {!r.error ? " · " + (delta > 0 ? "+" : "") + delta + " 分钟" : ""}
                  </button>
                ) : (
                  <p className="warn">当前路线不经过此区域，无法添加。</p>
                ))}
              {isWindow(selected) &&
                (r.hasCounter && r.counters.includes(selected) ? (
                  <button
                    className="primary wide"
                    onClick={() => update({ ...prefs, counter: selected.id }, selected.id)}
                  >
                    选择窗口 {selected.id}
                  </button>
                ) : (
                  <p className="warn">此窗口不适用当前行程。</p>
                ))}
              {selected.kind === "lift" && (
                <button
                  className="primary wide"
                  onClick={() => update({ ...prefs, closed: toggleClosed(prefs, selected.group!) })}
                >
                  {prefs.closed.includes(selected.group!) ? "恢复直梯" : "模拟停用此直梯"}
                </button>
              )}
              {selected.ref && selected.ref !== prefs.gate && (
                <button className="primary wide" onClick={() => choose(selected.ref!)}>
                  改为前往 {selected.ref}
                </button>
              )}
            </div>
          ) : (
            <div className="progress">
              <span className="number">
                {index + 1}
                <small> / {r.steps.length}</small>
              </span>
              <div>
                <strong>{step.name}</strong>
                <p>{step.desc}</p>
              </div>
              {!here ? (
                <button className="locate" title="回到行程" onClick={() => go(index)}>
                  <LocateFixed />
                  {step.poi.f}
                </button>
              ) : (
                <>
                  <button title="上一步" disabled={!index} onClick={() => go(index - 1)}>
                    <ChevronLeft />
                  </button>
                  <button title="下一步" disabled={index === goal} onClick={() => go(index + 1)}>
                    <ChevronRight />
                  </button>
                </>
              )}
            </div>
          )}
        </section>
      </div>
      {modal && (
        <div
          className="backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) show("");
          }}
        >
          <article role="dialog" aria-modal="true" aria-label={modal}>
            <div className="modalHead">
              <h2>{modal}</h2>
              <button title="关闭" onClick={() => show("")}>
                <X />
              </button>
            </div>
            {modal === "行程设置" ? (
              <Settings prefs={prefs} save={update} />
            ) : modal === "选择登机口" ? (
              <GatePicker prefs={prefs} choose={choose} warn={warn} />
            ) : (
              <Sources />
            )}
          </article>
        </div>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
