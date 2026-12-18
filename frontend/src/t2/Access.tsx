import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CarFront,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Footprints,
  MapPin,
  Navigation2,
  Search,
  TrainFront,
  Clock3,
  X,
} from "lucide-react";
import {
  china,
  entrances,
  mins,
  time,
  type Settings,
  type Result,
} from "./trip";
import "./access.css";

type Point = { lng: number; lat: number };
type Place = { id: string; name: string; address: string; location: Point };
const modes = {
  driving: { title: "打车 / 驾车", Icon: CarFront },
  transit: { title: "地铁 / 公交", Icon: TrainFront },
  walking: { title: "步行", Icon: Footprints },
};
type Mode = keyof typeof modes;
type RoadStep = {
  mode: Mode;
  instruction: string;
  distance_m: number | null;
  duration_s: number | null;
  polyline: Point[];
};
export type AccessLeg = {
  provider: "amap";
  crs: "GCJ-02";
  mode: Mode;
  origin: Place;
  destination: Place;
  departure_at: string;
  arrival_at: string;
  distance_m: number;
  duration_s: number;
  steps: RoadStep[];
  polyline: Point[];
};

const distance = (m: number) =>
  m < 1000 ? m + " 米" : (m / 1000).toFixed(1) + " 公里";
const clock = new Intl.DateTimeFormat("zh-CN", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Shanghai",
});
const errors: Record<number, string> = {
  401: "登录已失效，请刷新页面后重试。",
  422: "请更换起终点或出行方式后重试。",
  429: "查询过于频繁，请稍后再试。",
  502: "高德未返回可用结果，请检查服务权限、配额或更换路线。",
  503: "高德地图尚未启用，请检查后端配置。",
  504: "高德响应超时，请重试。",
};
async function post<T>(
  path: string,
  data: object,
  signal: AbortSignal,
): Promise<T> {
  const response = await fetch("/api/v2/access/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, share_with_amap: true }),
    signal,
  });
  if (response.status === 401)
    window.dispatchEvent(new Event("session-expired"));
  if (!response.ok)
    throw new Error(errors[response.status] || "暂时无法查询，请重试。");
  return response.json();
}

function PlaceList({
  items,
  choose,
}: {
  items: Place[];
  choose: (place: Place) => void;
}) {
  return (
    <div className="access-places">
      {items.map((place) => (
        <button type="button" key={place.id} onClick={() => choose(place)}>
          <MapPin />
          <span>
            {place.name}
            {place.address && <small>{place.address}</small>}
          </span>
          <ChevronRight />
        </button>
      ))}
    </div>
  );
}

// Use provider-supplied GCJ-02 endpoints only. No user-entered address,
// server key or airport session is included in an external map URL.
function amapUrl(leg: AccessLeg, embed = false) {
  const mode = { driving: "car", transit: "bus", walking: "walk" }[leg.mode];
  const pair = (p: Place, label: string) =>
    [p.location.lng, p.location.lat, label].join(",");
  const params = new URLSearchParams({
    from: pair(leg.origin, "起点"),
    to: pair(
      leg.destination,
      leg.mode === "transit" ? "机场北站" : "白云机场 T2",
    ),
    src: "GateMate",
  });
  if (embed) {
    params.set("type", mode);
    params.set("platform", "pc");
    return "https://www.amap.com/ssr/embed/dir?" + params;
  }
  params.set("mode", mode);
  params.set("callnative", "1");
  return "https://uri.amap.com/navigation?" + params;
}

export function Access({
  ready,
  settings,
  result,
  start,
  onArrival,
  international,
  leg,
  onChange,
  onContinue,
}: {
  ready: boolean;
  settings: Settings;
  result?: Result;
  start: number;
  onArrival: (values: Settings) => void;
  international: boolean;
  leg: AccessLeg | null;
  onChange: (leg: AccessLeg | null) => void;
  onContinue: () => void;
}) {
  const [departure, setDeparture] = useState("");
  const [manual, setManual] = useState(!ready);
  const [entry, setEntry] = useState(settings.origin);
  const [arrival, setArrival] = useState(settings.start_at);
  useEffect(() => {
    setArrival(settings.start_at);
    setEntry(settings.origin);
  }, [settings.start_at, settings.origin]);
  const [mode, setMode] = useState<Mode>(leg?.mode ?? "driving");
  const [consent, setConsent] = useState(false);
  const [query, setQuery] = useState("");
  const [origin, setOrigin] = useState<Place | null>(null);
  const [destination, setDestination] = useState<Place | null>(null);
  const [results, setResults] = useState<Place[]>([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const current = useRef<AbortController>();
  const metro = mode === "transit";
  const cutoff = china(settings.cutoff_at);
  const withinDay = (ms: number) =>
    Number.isFinite(ms) && Math.abs(ms - cutoff) <= 86400_000;
  const canApply = withinDay(china(arrival));

  function cancel() {
    current.current?.abort();
    setBusy("");
    setError("");
    setResults([]);
  }
  useEffect(() => {
    // A switch of flight area invalidates any previously selected drop-off.
    cancel();
    setDestination(null);
    return () => current.current?.abort();
  }, [international, ready, settings.cutoff_at]);

  async function run(
    label: string,
    task: (signal: AbortSignal) => Promise<void>,
  ) {
    if (!consent || !ready) return;
    cancel();
    const controller = new AbortController();
    current.current = controller;
    const timer = window.setTimeout(() => {
      if (controller.signal.aborted) return;
      controller.abort();
      setError(errors[504]);
      setBusy("");
    }, 22000);
    setBusy(label);
    try {
      await task(controller.signal);
    } catch (e) {
      if (!controller.signal.aborted) {
        setError(
          e instanceof Error && Object.values(errors).includes(e.message)
            ? e.message
            : "查询失败，请检查网络后重试。",
        );
      }
    } finally {
      window.clearTimeout(timer);
      if (!controller.signal.aborted) setBusy("");
    }
  }
  function search(target: boolean) {
    run(target ? "正在查找下车点…" : "正在搜索起点…", async (signal) => {
      const scope = target ? (metro ? "metro" : "t2") : "origin";
      const terms = !target
        ? [query.trim()]
        : metro
          ? ["机场北地铁站"]
          : ["广州白云国际机场T2航站楼出发层", "广州白云国际机场T2航站楼"];
      for (const term of terms) {
        let { places } = await post<{ places: Place[] }>(
          "places",
          { scope, query: term },
          signal,
        );
        if (signal.aborted) return;
        if (scope === "t2") {
          const wrongArea = international ? /国内/ : /国际出发|国际及|港澳台/;
          places = places.filter((place) => !wrongArea.test(place.name));
        }
        if (places.length) {
          setResults(places);
          return;
        }
      }
      setError(
        target
          ? "没有找到匹配的下车点，请重试或更换方式。"
          : "未找到该地点，请尝试附近的广州地标。",
      );
    });
  }
  function plan() {
    if (!origin || !destination) return;
    run("正在计算路线…", async (signal) => {
      const route = await post<Omit<AccessLeg, "origin" | "destination">>(
        "route",
        {
          mode,
          origin: origin.location,
          destination: destination.location,
          crs: "GCJ-02",
          ...(departure ? { departure_at: departure + "+08:00" } : {}),
        },
        signal,
      );
      if (signal.aborted) return;
      if (
        route.mode !== mode ||
        route.crs !== "GCJ-02" ||
        route.provider !== "amap" ||
        !Array.isArray(route.steps) ||
        !route.steps.length ||
        !Array.isArray(route.polyline) ||
        route.polyline.length < 2 ||
        !Number.isFinite(route.duration_s) ||
        !Number.isFinite(route.distance_m) ||
        !Number.isFinite(Date.parse(route.departure_at)) ||
        !Number.isFinite(Date.parse(route.arrival_at))
      ) {
        throw new Error(errors[502]);
      }
      if (
        !withinDay(Date.parse(route.arrival_at) + settings.transfer * 60000)
      ) {
        setError(
          "预计进楼与登机截止相差超过 24 小时，请核对出发日期或修改登机截止时间。",
        );
        return;
      }
      onChange({ ...route, origin, destination });
    });
  }

  if (leg) {
    const arrival = new Date(leg.arrival_at);
    const summary = [
      clock.format(new Date(leg.departure_at)) + " 出发",
      distance(leg.distance_m),
      Math.ceil(leg.duration_s / 60) + " 分钟",
    ];
    return (
      <section className="t2-access">
        <div className="access-heading">
          <strong>高德 · {modes[leg.mode].title}</strong>
          <button
            type="button"
            onClick={() => {
              cancel();
              setConsent(false);
              setQuery("");
              setOrigin(null);
              setDestination(null);
              onChange(null);
            }}
          >
            清除路线
          </button>
        </div>
        <div className="access-estimate">
          <strong>{clock.format(arrival)}</strong> 预计到达
          {leg.departure_at.slice(0, 10) !== leg.arrival_at.slice(0, 10) &&
            " · " + leg.arrival_at.slice(5, 10)}
          <small>{summary.join(" · ")}</small>
        </div>
        <div className="access-pair">
          <span>
            <CircleDot />
            {leg.origin.name}
          </span>
          <span>
            <MapPin />
            {leg.destination.name}
          </span>
        </div>
        <div className="access-linkup">
          <span>
            换乘 {settings.transfer} 分钟 · {entrances[settings.origin]}
            <b>{time(start, Date.parse(leg.departure_at))}</b>
          </span>
          <span>
            预计到达 {settings.gate}
            <b>
              {result
                ? time(
                    Date.parse(result.schedule.arrival_at),
                    Date.parse(leg.departure_at),
                  )
                : "…"}{" "}
            </b>
          </span>
          {result && (
            <small data-status={result.schedule.status}>
              {result.schedule.margin_s < 0
                ? "预计晚到 " + mins(-result.schedule.margin_s)
                : "距登机截止还剩 " +
                  Math.floor(result.schedule.margin_s / 60) +
                  " 分钟"}
            </small>
          )}
        </div>
        <button
          type="button"
          className="access-go"
          disabled={!result}
          onClick={onContinue}
        >
          查看航站楼路线 <ArrowRight />
        </button>
        <a
          href={amapUrl(leg)}
          className="access-external"
          target="_blank"
          rel="noreferrer"
        >
          在高德打开导航 ↗
        </a>
        <p>
          高德打开导航时会重新算路。驾车、步行按查询时的路程耗时估算，未预测未来路况。
        </p>
        <p>
          请按现场指引前往 T2{" "}
          {leg.mode === "transit" ? "B1 交通中心" : "3F 出发大厅"}
          。室内起点为估算位置，请预留衔接时间。
        </p>
        <details>
          <summary>查看沿途指引 · {leg.steps.length} 步</summary>
          <ol>
            {leg.steps.map((step, i) => (
              <li key={i}>
                {step.instruction}
                {step.distance_m != null && (
                  <small>{distance(step.distance_m)}</small>
                )}
              </li>
            ))}
          </ol>
        </details>
      </section>
    );
  }
  return (
    <section className="t2-access">
      {ready && (
        <div className="access-choice">
          {[false, true].map((m) => (
            <button
              type="button"
              key={String(m)}
              aria-pressed={manual === m}
              onClick={() => {
                cancel();
                setManual(m);
                if (m) {
                  setConsent(false);
                  setQuery("");
                  setDestination(null);
                  setOrigin(null);
                }
              }}
            >
              {m ? "自行填写到达时间" : "高德规划"}
            </button>
          ))}
        </div>
      )}
      {manual || !ready ? (
        <>
          <h3>
            <Clock3 /> {ready ? "从机场开始" : "什么时候到机场？"}
          </h3>
          {!ready && (
            <details className="access-offline">
              <summary>高德路线查询未启用 · 如何开启</summary>
              <p>
                在服务端 .env 配置
                AMAP_WEB_SERVICE_KEY，关闭离线模式并重启服务。也可以填入自己预计到达室内起点的时间。
              </p>
            </details>
          )}
          <label>
            室内起点
            <select
              value={entry}
              onChange={(e) => setEntry(e.target.value as Settings["origin"])}
            >
              {Object.entries(entrances).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            到达室内起点
            <input
              type="datetime-local"
              required
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
            />
          </label>
          <p>
            {entry === "3F"
              ? "从" +
                (international ? "48" : "42") +
                " 号门外开始，包含下车、进门和初检。"
              : entry === "B2"
                ? "从" +
                  (international ? "东" : "西") +
                  "侧停车区步行至交通中心。停车层和车位为示意。"
                : entry === "B1"
                  ? "从机场北地铁出站口开始，经过连廊初检后上楼。"
                  : "从巴士下客点开始，经过入口初检后上楼。"}
          </p>
          {!canApply && (
            <p role="alert">请核对到达日期，与登机截止的间隔需在 24 小时内。</p>
          )}
          <button
            className="access-go"
            disabled={!canApply}
            onClick={() =>
              onArrival({ ...settings, origin: entry, start_at: arrival })
            }
          >
            规划至登机口 <ArrowRight />
          </button>
          {entry === "3F" && (
            <a
              className="access-external"
              href={
                "https://ditu.amap.com/place/" +
                (international ? "B0FFJH93X7" : "B0FFJH93X0")
              }
              target="_blank"
              rel="noreferrer"
            >
              高德查看 T2{" "}
              {international ? "国际出发 48 号门" : "国内出发 42 号门"} ↗
            </a>
          )}
        </>
      ) : (
        <>
          <div className="access-modes" role="group" aria-label="到机场的方式">
            {(Object.keys(modes) as Mode[]).map((m) => {
              const { title, Icon } = modes[m];
              return (
                <button
                  type="button"
                  key={m}
                  aria-pressed={mode === m}
                  onClick={() => {
                    if (m === mode) return;
                    cancel();
                    setMode(m);
                    if (metro !== (m === "transit")) setDestination(null);
                  }}
                >
                  <Icon />
                  {title}
                </button>
              );
            })}
          </div>
          <p>广州市内至{metro ? "机场北地铁站" : "白云机场 T2 出发层"}</p>
          <label>
            计划出发时间（留空为现在）
            <input
              type="datetime-local"
              value={departure}
              onChange={(e) => {
                cancel();
                setDeparture(e.target.value);
              }}
            />
          </label>
          {departure && (
            <p>
              {metro
                ? "按所选日期和时间查询公交方案，请另行核对班次。"
                : "按当前路程耗时推算，不含未来堵车或等车时间。"}
            </p>
          )}
          <label className="access-consent">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (!e.target.checked) {
                  cancel();
                  setOrigin(null);
                  setDestination(null);
                }
              }}
            />
            同意将搜索词和起终点坐标发送至高德地图
            {metro ? "，并提供出发时间查询公交" : ""}
          </label>
          {!origin ? (
            <>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (query.trim() && !busy) search(false);
                }}
              >
                <input
                  aria-label="出发地点"
                  autoComplete="off"
                  value={query}
                  maxLength={80}
                  onChange={(e) => {
                    cancel();
                    setQuery(e.target.value);
                  }}
                  placeholder="学校、地址或广州地标"
                />
                <button
                  className="access-go"
                  disabled={!query.trim() || !consent || !!busy}
                >
                  <Search />
                  搜索起点
                </button>
              </form>
              {results.length > 0 && (
                <PlaceList
                  items={results}
                  choose={(place) => {
                    setOrigin(place);
                    search(true);
                  }}
                />
              )}
            </>
          ) : (
            <>
              <div className="access-pair">
                <span>
                  <CircleDot />
                  {origin.name}
                  <button
                    type="button"
                    aria-label="更换起点"
                    onClick={() => {
                      cancel();
                      setOrigin(null);
                      setDestination(null);
                    }}
                  >
                    <X />
                  </button>
                </span>
                {destination && (
                  <span>
                    <MapPin />
                    {destination.name}
                    <button
                      type="button"
                      aria-label="更换终点"
                      onClick={() => {
                        setDestination(null);
                        search(true);
                      }}
                    >
                      <X />
                    </button>
                  </span>
                )}
              </div>
              {destination ? (
                <button
                  type="button"
                  className="access-go"
                  disabled={!!busy}
                  onClick={plan}
                >
                  规划到机场路线 <ArrowRight />
                </button>
              ) : results.length ? (
                <>
                  <strong>
                    确认
                    {metro
                      ? "下车站"
                      : international
                        ? "国际及地区出发下车点"
                        : "国内出发下车点"}
                  </strong>
                  <PlaceList
                    items={results}
                    choose={(place) => {
                      cancel();
                      setDestination(place);
                    }}
                  />
                </>
              ) : (
                !busy && (
                  <button
                    type="button"
                    className="access-go"
                    onClick={() => search(true)}
                  >
                    查找下车点
                  </button>
                )
              )}
            </>
          )}
        </>
      )}
      {busy && <p role="status">{busy}</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

// Local north-up projection. Preserve each supplied step rather than inventing
// straight connectors between disjoint transit stops.
function project(points: Point[], w: number, h: number) {
  let west = Infinity,
    east = -Infinity,
    south = Infinity,
    north = -Infinity;
  for (const { lng, lat } of points) {
    west = Math.min(west, lng);
    east = Math.max(east, lng);
    south = Math.min(south, lat);
    north = Math.max(north, lat);
  }
  const midLng = (west + east) / 2,
    midLat = (south + north) / 2;
  const ratio = Math.cos((midLat * Math.PI) / 180);
  const scale = Math.min(
    Math.max(1, w - 100) / Math.max(0.00001, (east - west) * ratio),
    Math.max(1, h - 152) / Math.max(0.00001, north - south),
  );
  return (p: Point) => [
    w / 2 + (p.lng - midLng) * ratio * scale,
    h / 2 - 18 + (midLat - p.lat) * scale,
  ];
}

export function AccessMap({ leg }: { leg: AccessLeg }) {
  const host = useRef<HTMLDivElement>(null);
  const [embedded, embed] = useState(false);
  const [[w, h], resize] = useState([720, 480]);
  const [index, setIndex] = useState(-1);
  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) =>
      resize([contentRect.width, contentRect.height]),
    );
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => setIndex(-1), [leg]);
  const step = leg.steps[index];
  const points = step?.polyline.length ? step.polyline : leg.polyline;
  const transform = useMemo(() => project(points, w, h), [points, w, h]);
  const segments = useMemo(
    () =>
      (step ? [step] : leg.steps).map(({ polyline, mode }) => ({
        mode,
        coordinates: polyline.map((p) => transform(p).join(",")).join(" "),
      })),
    [leg, step, transform],
  );
  return (
    <div className="t2-access-map" ref={host}>
      {embedded ? (
        <iframe
          title="高德地图路网"
          src={amapUrl(leg, true)}
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      ) : (
        <>
          <svg
            role="img"
            aria-label="高德地图路线示意"
            viewBox={"0 0 " + w + " " + h}
          >
            {segments.map(({ coordinates, mode }, i) => (
              <polyline
                key={i}
                points={coordinates}
                fill="none"
                stroke={mode === "walking" ? "#a45412" : "#225de2"}
                strokeDasharray={mode === "walking" ? "4 7" : undefined}
                strokeWidth="5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ))}
            {[points[0], points[points.length - 1]].map((p, i) => (
              <g key={i} transform={"translate(" + transform(p) + ")"}>
                <circle
                  r="14"
                  fill={i ? "#182238" : "#225de2"}
                  stroke="white"
                  strokeWidth="3"
                />
                <text
                  fill="white"
                  textAnchor="middle"
                  y="4"
                  fontSize="12"
                  fontWeight="700"
                >
                  {points.length === 1 ? "停" : i ? "终" : "起"}
                </text>
              </g>
            ))}
          </svg>
          <div className="access-credit">高德地图 · 路线示意</div>
          <div className="access-north">
            <Navigation2 size={16} fill="currentColor" />北
          </div>
          <div className="access-controls">
            <div aria-live="polite" key={index}>
              {step ? (
                <>
                  <b>
                    {index + 1}/{leg.steps.length} · {modes[step.mode].title}
                  </b>{" "}
                  {step.instruction}
                  {step.distance_m != null && " · " + distance(step.distance_m)}
                </>
              ) : (
                <>
                  {leg.origin.name} → {leg.destination.name}
                </>
              )}
            </div>
            <button type="button" disabled={!step} onClick={() => setIndex(-1)}>
              全程
            </button>
            <button
              type="button"
              aria-label="上一段"
              disabled={index < 1}
              onClick={() => setIndex((i) => i - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              aria-label="下一段"
              disabled={index >= leg.steps.length - 1}
              onClick={() => setIndex((i) => i + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </>
      )}
      <button
        type="button"
        className="access-switch"
        aria-pressed={embedded}
        onClick={() => embed(!embedded)}
      >
        {embedded ? "返回路线示意" : "加载高德地图"}
      </button>
    </div>
  );
}
