import { tr, label } from "../language";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  CircleDot,
  Clock3,
  MapPin,
  PlaneTakeoff,
  Search,
  X,
} from "lucide-react";
import { china, entrances, local, type Settings } from "./trip";
import { demoRoutes, landmarks } from "./accessDemo";
import { campus } from "../model";
import "./access.css";

export type Point = { lng: number; lat: number };
export type Place = {
  id: string;
  name: string;
  address: string;
  location: Point;
};
type Mode = "driving" | "transit" | "walking";
export type RoadStep = {
  mode: Mode;
  instruction: string;
  distance_m: number | null;
  duration_s: number | null;
  polyline: Point[];
};
export type AccessLeg = {
  provider: "amap" | "demo";
  travel: Mode | "taxi";
  entry: Settings["origin"];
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

type Source = AccessLeg["provider"] | "manual";
type Comparison = {
  options: Omit<AccessLeg, "origin">[];
  unavailable: string[];
};
function accessErrors(): Record<number, string> {
  return {
    401: tr(
      "登录已失效，请刷新页面后重试。",
      "Your session expired. Reload the page.",
    ),
    422: tr(
      "未找到路线，请更换地点或出发时间后重试。",
      "No route found. Change the starting point or departure time.",
    ),
    429: tr(
      "查询过于频繁，请稍后再试。",
      "Too many requests. Please try again later.",
    ),
    502: tr(
      "高德未返回可用结果，请检查服务权限、配额或更换路线。",
      "No route from Amap. Check service access and quota, or try another route.",
    ),
    503: tr(
      "高德地图尚未启用，请检查后端配置。",
      "Amap is unavailable. Check server settings.",
    ),
    504: tr("高德响应超时，请重试。", "Amap timed out. Try again."),
  };
}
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
  if (!response.ok) {
    const errors = accessErrors();
    throw new Error(errors[response.status] || errors[502]);
  }
  return response.json();
}

export function Access({
  ready,
  settings,
  onArrival,
  international,
  leg,
  onChange,
  onOrigin,
}: {
  ready: boolean;
  settings: Settings;
  onArrival: (values: Settings) => void;
  international: boolean;
  leg: AccessLeg | null;
  onChange: (
    leg: AccessLeg,
    options: AccessLeg[],
    unavailable?: string[],
  ) => void;
  onOrigin?: (origin: Place | null) => void;
}) {
  const errors = accessErrors();
  const englishEntrances: Record<Settings["origin"], string> = {
    "3F": "3F Taxi · Departures drop-off",
    "1F": "1F Shuttle · Arrivals",
    B1: "B1 Metro · Airport North",
    B2: "B2 Drive · Car park (demo)",
  };
  const cutoff = china(settings.cutoff_at);
  const suggested = Number.isFinite(cutoff) ? local(cutoff - 180 * 60000) : "";
  const [departure, setDeparture] = useState(
    leg ? local(Date.parse(leg.departure_at)) : suggested,
  );
  const [source, setSource] = useState<Source>(
    ready && leg?.provider !== "demo" ? "amap" : "demo",
  );
  const [entry, setEntry] = useState(settings.origin);
  const [arrival, setArrival] = useState(settings.start_at);
  const [consent, setConsent] = useState(false);
  const [query, setQuery] = useState("");
  const [place, setPlace] = useState<Place | null>(
    leg?.provider === "amap" ? leg.origin : null,
  );
  const [landmark, setLandmark] = useState(
    landmarks.find((d) => d.place.id === leg?.origin.id) ?? landmarks[0],
  );
  const [results, setResults] = useState<Place[]>([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const current = useRef<AbortController>();
  const origin =
    source === "manual" ? null : source === "demo" ? landmark.place : place;
  const withinDay = (ms: number) =>
    Number.isFinite(ms) && Math.abs(ms - cutoff) <= 86400_000;
  const canApply = withinDay(china(arrival));
  const validDeparture = withinDay(china(departure));

  function cancel() {
    current.current?.abort();
    setBusy("");
    setError("");
    setResults([]);
  }
  useEffect(() => {
    onOrigin?.(origin);
  }, [origin, onOrigin]);
  useEffect(() => {
    setEntry(settings.origin);
    setArrival(settings.start_at);
  }, [settings.start_at, settings.origin]);
  const lastCutoff = useRef(cutoff);
  useEffect(() => {
    if (lastCutoff.current !== cutoff) setDeparture(suggested);
    lastCutoff.current = cutoff;
    if (!ready && source === "amap") setSource("demo");
    cancel();
    return () => current.current?.abort();
  }, [international, ready, cutoff]);

  function choose(next: Source) {
    if (source === next) return;
    cancel();
    setConsent(false);
    setQuery("");
    setPlace(null);
    setSource(next);
  }
  async function run(
    label: string,
    task: (signal: AbortSignal) => Promise<void>,
  ) {
    if (!ready || source !== "amap" || !consent) return;
    cancel();
    const controller = new AbortController();
    current.current = controller;
    const timer = window.setTimeout(() => {
      if (controller.signal.aborted) return;
      controller.abort();
      setError(errors[504]);
      setBusy("");
    }, 40000);
    setBusy(label);
    try {
      await task(controller.signal);
    } catch (e) {
      if (!controller.signal.aborted)
        setError(
          e instanceof Error && Object.values(errors).includes(e.message)
            ? e.message
            : tr(
                "查询失败，请检查网络后重试。",
                "Check your connection and try again.",
              ),
        );
    } finally {
      window.clearTimeout(timer);
      if (!controller.signal.aborted) setBusy("");
    }
  }
  function search() {
    if (!query.trim() || busy) return;
    run(tr("正在搜索广州地点…", "Searching Guangzhou…"), async (signal) => {
      const { places } = await post<{ places: Place[] }>(
        "places",
        { query: query.trim(), scope: "origin" },
        signal,
      );
      if (signal.aborted) return;
      if (!places.length)
        setError(
          tr(
            "未找到该地点，请尝试附近的广州地标。",
            "No matches. Try a nearby landmark in Guangzhou.",
          ),
        );
      setResults(places);
    });
  }

  function applyRoutes(routes: AccessLeg[], unavailable: string[]) {
    const options = routes
      .filter(
        (route) =>
          route.provider === source &&
          route.crs === "GCJ-02" &&
          route.destination &&
          route.steps?.length &&
          route.polyline?.length >= 2 &&
          Number.isFinite(route.duration_s) &&
          route.duration_s > 0 &&
          Number.isFinite(route.distance_m) &&
          route.distance_m > 0 &&
          (route.travel !== "walking" || route.distance_m <= 2000) &&
          Number.isFinite(Date.parse(route.departure_at)) &&
          Number.isFinite(Date.parse(route.arrival_at)),
      )
      .sort((a, b) => a.duration_s - b.duration_s);
    if (!options.length) {
      setError(errors[502]);
      return;
    }
    const usable = options.filter((option) =>
      withinDay(Date.parse(option.arrival_at) + settings.transfer * 60000),
    );
    if (!usable.length) {
      setError(
        tr(
          "预计进楼时间与登机截止相差超过 24 小时，请核对日期。",
          "Terminal arrival and boarding deadline are more than a day apart. Check your dates.",
        ),
      );
      return;
    }
    onChange(usable[0], usable, unavailable);
  }
  function plan() {
    if (!origin || !validDeparture || busy) return;
    if (source === "demo") {
      applyRoutes(demoRoutes(landmark, departure, international), []);
      return;
    }
    run(
      tr("正在比较出行方式…", "Comparing travel options…"),
      async (signal) => {
        const { options, unavailable } = await post<Comparison>(
          "compare",
          {
            origin: origin.location,
            crs: "GCJ-02",
            departure_at: departure + "+08:00",
            international,
          },
          signal,
        );
        if (!signal.aborted)
          applyRoutes(
            options.map((item) => ({ ...item, origin })),
            unavailable,
          );
      },
    );
  }
  return (
    <section className="t2-access" aria-label={tr("到机场路线", "Route to T2")}>
      <div
        className="access-choice"
        role="group"
        aria-label={tr("路线来源", "Route source")}
      >
        {ready && (
          <button
            type="button"
            aria-pressed={source === "amap"}
            onClick={() => choose("amap")}
          >
            {tr("高德规划", "Amap")}
          </button>
        )}
        <button
          type="button"
          aria-pressed={source === "demo"}
          onClick={() => choose("demo")}
        >
          {tr("本地演示", "Demo")}
        </button>
        <button
          type="button"
          aria-pressed={source === "manual"}
          onClick={() => choose("manual")}
        >
          {tr("自行填写到达时间", "Set arrival")}
        </button>
      </div>
      {source === "manual" ? (
        <>
          <label>
            {tr("室内起点", "Terminal entry point")}
            <select
              value={entry}
              onChange={(event) =>
                setEntry(event.target.value as Settings["origin"])
              }
            >
              {Object.entries(entrances).map(([key, name]) => (
                <option key={key} value={key}>
                  {tr(name, englishEntrances[key as Settings["origin"]])}
                </option>
              ))}
            </select>
          </label>
          <label>
            {tr("到达室内起点", "Terminal arrival time")}
            <input
              type="datetime-local"
              required
              value={arrival}
              onChange={(event) => setArrival(event.target.value)}
            />
          </label>
          <p>
            {entry === "3F"
              ? tr(
                  "从" +
                    (international ? "48" : "42") +
                    " 号门外开始，包含下车、进门和初检。",
                  "Start outside Door " +
                    (international ? "48" : "42") +
                    ". Includes drop-off, entry and screening.",
                )
              : entry === "B2"
                ? tr(
                    "从" +
                      (international ? "东" : "西") +
                      "侧停车区步行至交通中心。停车层和车位为示意。",
                    "Walk from the " +
                      (international ? "east" : "west") +
                      " car park to the transport hub. Parking is simulated.",
                  )
                : entry === "B1"
                  ? tr(
                      "从机场北地铁出站口开始，经过连廊初检后上楼。",
                      "Start at Airport North metro exit. Pass through the entry check, then go upstairs.",
                    )
                  : tr(
                      "从巴士下客点开始，经过入口初检后上楼。",
                      "Start at the bus drop-off. Pass through entry screening, then go upstairs.",
                    )}
          </p>
          {!canApply && (
            <p role="alert">
              {tr(
                "请核对到达日期，与登机截止的间隔需在 24 小时内。",
                "Set an arrival within 24 hours of the boarding deadline.",
              )}
            </p>
          )}
          <button
            className="access-go"
            type="button"
            disabled={!canApply}
            onClick={() =>
              onArrival({ ...settings, origin: entry, start_at: arrival })
            }
          >
            {tr("规划至登机口", "Plan to gate")} <ArrowRight />
          </button>
        </>
      ) : (
        <>
          <div className="access-pair">
            <div className="access-stop">
              <CircleDot />
              {source === "demo" ? (
                <label>
                  {tr("出发地点", "Starting point")}
                  <select
                    aria-label={tr("出发地点", "Starting point")}
                    value={landmark.place.id}
                    onChange={(event) => {
                      cancel();
                      setLandmark(
                        landmarks.find(
                          (d) => d.place.id === event.target.value,
                        )!,
                      );
                    }}
                  >
                    {landmarks.map(({ place }) => (
                      <option key={place.id} value={place.id}>
                        {label(place.name)}
                      </option>
                    ))}
                  </select>
                </label>
              ) : origin ? (
                <div>
                  <small>{tr("出发地点", "Starting point")}</small>
                  <strong>{origin.name}</strong>
                </div>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    search();
                  }}
                >
                  <label>
                    {tr("出发地点", "Starting point")}
                    <input
                      aria-label={tr("出发地点", "Starting point")}
                      autoComplete="off"
                      value={query}
                      maxLength={80}
                      placeholder={tr(
                        "学校、地址或广州地标",
                        "School, address or landmark",
                      )}
                      onChange={(event) => {
                        cancel();
                        setQuery(event.target.value);
                      }}
                    />
                  </label>
                  <button
                    type="submit"
                    aria-label={tr("搜索起点", "Search starting point")}
                    title={tr("搜索起点", "Search starting point")}
                    disabled={!consent || !query.trim() || !!busy}
                  >
                    <Search />
                  </button>
                </form>
              )}
              {source === "amap" && origin && (
                <button
                  type="button"
                  aria-label={tr("更换起点", "Change starting point")}
                  onClick={() => {
                    cancel();
                    setPlace(null);
                  }}
                >
                  <X />
                </button>
              )}
            </div>
            <div className="access-stop">
              <PlaneTakeoff />
              <div>
                <small>{tr("目的地", "Destination")}</small>
                <strong>
                  {tr("广州白云机场 T2", "Baiyun T2")} ·{" "}
                  {international
                    ? tr("国际出发", "International departures")
                    : tr("国内出发", "Domestic departures")}
                </strong>
              </div>
            </div>
          </div>
          {source === "amap" && (
            <label className="access-consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  if (!event.target.checked) {
                    cancel();
                    setPlace(null);
                  }
                }}
              />
              {tr(
                "同意将搜索词和起终点坐标发送至高德地图，并提供出发时间查询公交",
                "Share my search and route coordinates with Amap, plus my departure time for transit.",
              )}
            </label>
          )}
          {!!results.length && (
            <div className="access-places">
              {results.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    cancel();
                    setPlace(item);
                  }}
                >
                  <MapPin />
                  <span>
                    {item.name}
                    {item.address && <small>{item.address}</small>}
                  </span>
                  <ChevronRight />
                </button>
              ))}
            </div>
          )}
          <label className="access-time">
            <span>
              <Clock3 />
              {tr("计划出发时间", "Departure time")}
              <small>
                {tr("北京时间", "China time")}
                {departure === suggested &&
                  tr(" · 截止前 3 小时", " · 3 hours before boarding closes")}
              </small>
            </span>
            <input
              type="datetime-local"
              aria-label={tr("计划出发时间", "Departure time")}
              required
              value={departure}
              onChange={(event) => {
                cancel();
                setDeparture(event.target.value);
              }}
            />
          </label>
          {!validDeparture ? (
            <p role="alert">
              {tr(
                "请填写出发时间，与登机截止的间隔需在 24 小时内。",
                "Set a departure within 24 hours of the boarding deadline.",
              )}
            </p>
          ) : (
            <p>
              {tr(
                "自动选择用时最短的路线，步行限 2 公里内。",
                "The fastest route is selected. Walking routes are limited to 2 km.",
              )}
            </p>
          )}
          <button
            type="button"
            className="access-go"
            disabled={
              !origin ||
              !validDeparture ||
              !!busy ||
              (source === "amap" && !consent)
            }
            onClick={plan}
          >
            {tr("规划到机场路线", "Plan to airport")} <ArrowRight />
          </button>
          {busy && <p role="status">{busy}</p>}
          {error && <p role="alert">{error}</p>}
          {source === "demo" ? (
            <p className="access-note">
              {tr(
                "本地演示使用预设路线，不查询实时路况或班次。",
                "Demo routes use preset times and schedules.",
              )}
            </p>
          ) : (
            <p className="access-note">
              {tr(
                "高德按所选时间查询公交。驾车耗时以查询时的路况估算。",
                "Amap uses your departure time for transit and current traffic for driving.",
              )}
            </p>
          )}
          {!ready && !campus && (
            <details className="access-offline">
              <summary>
                {tr("高德路线查询未启用 · 如何开启", "How to enable Amap")}
              </summary>
              <p>
                {tr(
                  "在服务端 .env 配置 AMAP_WEB_SERVICE_KEY，关闭离线模式后重启服务并刷新页面。",
                  "Set AMAP_WEB_SERVICE_KEY in the server .env, disable offline mode, restart the service and reload this page.",
                )}
              </p>
            </details>
          )}
        </>
      )}
    </section>
  );
}
