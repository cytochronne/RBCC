import { useEffect, useMemo, useRef, useState } from "react";
import {
  Coffee,
  Utensils,
  Bath,
  Sparkles,
  Radio,
  Map,
  ShoppingCart,
  Play,
  Pause,
  CircleUserRound,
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
  PlaneTakeoff,
  RotateCcw,
  Route,
  Settings2,
  Search,
  ScanLine,
  CarTaxiFront,
  CircleParking,
  ShieldCheck,
  ShoppingBag,
  TrainFront,
  X,
} from "lucide-react";
import {
  layout,
  departureDoor,
  gateFloor,
  floors,
  titles,
  osm,
  type Floor,
  type Location,
} from "../indoor/plan";
import { Scene, type Overlay, type Pin } from "../navigation/Scene";
import { lan, request } from "../model";
import { AccountDialog, type Passenger } from "../Passenger";
import { Access, type AccessLeg, type Place } from "./Access";
import { FacilitySearch, FacilityPreview } from "./Facilities";
import { FloorMap } from "./FloorMap";
import { InstallApp } from "./InstallApp";
import { ProfileEntry, TravelProfile } from "./TravelProfile";
import { Ticket, Shops } from "./Ticket";
import {
  availableIslands,
  assignedIsland,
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
} from "./trip";
import { Advisor } from "./Advisor";
import { EquipmentPanel } from "./EquipmentPanel";
import { useEquipment, useLoanPosition, type Position } from "./equipment";
import { useJourneyMotion, along } from "./motion";
import { CityMap } from "./CityMap";
import { demoRoutes, landmarks } from "./accessDemo";
import { LiveBar, Overview, liveStage } from "./Journey";
import { useLive } from "./live";
import { useRecalculate } from "./recalculate";
import "./t2.css";
import "./equipment.css";
import "./journey.css";

const tabs = [
  ["ticket", "行程", PlaneTakeoff],
  ["out", "到机场", BusFront],
  ["overview", "全程", Map],
  ["in", "航站楼", Route],
  ["shops", "免税店", ShoppingBag],
] as const;
type Tab = (typeof tabs)[number][0];
const icons: Record<string, typeof Navigation> = {
  cafe: Coffee,
  wc: Bath,
  food: Utensils,
  screen: ScanLine,
  stairs: Footprints,
  door: MapPinned,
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
    if (s.floor !== floor || s.kind === "relocate") return;
    if (s.path_xz.length > 1) lines.push(s.path_xz.map(point));
    if (i === 0 || stages[i - 1].floor !== floor)
      pins.push({
        name: i === 0 ? "起点" : "换层出口",
        point: point(s.path_xz[0]),
        priority: 1,
        id: "start-" + i,
      });
    if (
      (s.kind !== "shop" || s.stop_id) &&
      s.kind !== "duty" &&
      s.kind !== "walk"
    )
      pins.push({
        name: s.name,
        id: String(i),
        point: point(s.path_xz.at(-1)!),
        priority: active === i ? 10 : s.kind === "gate" ? 5 : 1,
      });
  });
  if (stages.length && catalog && floor === "3F" && (intl || tab === "shops"))
    pins.push({
      name: "免税集中区",
      id: "shops",
      point: point(catalog.zone_xz),
      priority: tab === "shops" ? 15 : 2,
    });
  const current = stages[active];
  const highlighted =
    current?.floor === floor ? current.path_xz.map(point) : [];
  return { pins, lines, highlighted };
}

export function T2App() {
  // A LAN demo is served at a per-launch path. Keep it on reset and new trips.
  const entryPath = lan ? window.location.pathname : "/";
  const passengerLabel = lan ? "模拟旅客" : "个人需求";
  const [advisor, ask] = useState(false),
    [delay, postpone] = useState(0);
  const [catalog, loaded] = useState<Catalog>(),
    [retry, again] = useState(0),
    [error, warn] = useState("");
  const visionReady = !catalog && !error ? undefined : !!catalog?.vision_ready;
  const [settings, set] = useState(initial),
    [leg, changeLeg] = useState<AccessLeg | null>(null),
    [shops, choose] = useState<Selection[]>([]);
  const ticketDraft = useRef(settings);
  const [options, setOptions] = useState<AccessLeg[]>([]);
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [originPreview, preview] = useState<Place | null>(null);
  const [roadStep, focusStep] = useState(-1);
  const [facilityQuery, setQuery] = useState("");
  const [peek, peekIndoor] = useState(false);
  const [passenger, setPassenger] = useState<Passenger>();
  const [account, openAccount] = useState(false);
  const [profileOpen, openProfile] = useState(false);
  const [profileConfigured, setProfileConfigured] = useState(false);
  const [planned, setPlanned] = useState(false);
  const [journeyId, setJourneyId] = useState(0);
  function newJourney() {
    setJourneyId((id) => id + 1);
  }
  const [tab, select] = useState<Tab>("ticket"),
    [closed, collapse] = useState(false),
    [fold, toggle] = useState(false),
    [edit, showEdit] = useState(false),
    [info, explain] = useState(false);
  const [finding, find] = useState(false);
  const [equipmentOnly, filterEquipment] = useState(false);
  const [gearOpen, openGear] = useState(false);
  const [atStation, confirmAt] = useState<Location>();
  const [onRoute, track] = useState(false);
  const equipment = useEquipment(
    passenger?.guest ? "guest" : (passenger?.user_id ?? undefined),
    (p) => {
      confirmAt(p);
      track(false);
      show(p.f);
    },
  );
  const { held } = equipment;
  const [facility, highlight] = useState<Location>();
  const [fromAdvisor, markAdvisor] = useState(false);
  const [view, show] = useState<Floor>(),
    [focus, aim] = useState<number[]>(),
    [flat, project] = useState(false);
  const [result, receive] = useState<Result>();
  const [gearPosition, setGearPosition] = useState<Position>();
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
  const island = assignedIsland(settings);
  const gateLevel = gate && gateFloor(gate);
  const intl = gate.startsWith("A"),
    city = (tab === "out" && !peek) || (tab === "overview" && !!leg);
  const start =
    (leg ? Date.parse(leg.arrival_at) + transfer * 60000 : china(start_at)) +
    delay * 60000;
  const schedule = result?.schedule,
    total = schedule?.elapsed_s || 0;
  const stages = useMemo(() => timed(result?.stages ?? []), [result]);
  const motion = useJourneyMotion(stages, held?.kind === "trolley");
  const live = useLive(leg, start, stages, held?.kind === "trolley");
  const liveLag = live.active ? live.eta - start - total * 1000 : 0;
  const margin = live.active
    ? (china(cutoff_at) - live.eta) / 1000
    : schedule?.margin_s;
  const inTerminal = live.phase === "indoor" || live.phase === "arrived";
  const index = live.active ? live.stageIndex : motion.index;
  const active = stages[index];
  const walking = live.active
    ? live.running && !live.holding && !live.blocked && inTerminal
    : motion.walking;
  const traveler = live.active
    ? inTerminal && active
      ? along(active, live.progress)
      : undefined
    : motion.position;
  const where: Position | undefined = live.active
    ? traveler
    : atStation
      ? { floor: atStation.f, x: atStation.x, z: atStation.z }
      : onRoute
        ? motion.position
        : (held ?? motion.position);
  const floor = view ?? where?.floor ?? active?.floor ?? origin;
  const syncFailed = useLoanPosition(
    held?.loan_id,
    onRoute || live.active ? traveler : undefined,
    walking,
  );
  const accessible = result?.step_free ?? step_free;
  // All gates share one layout. Only the boarding floor needs a different
  // 3D stand when a ticket changes. Keep the other scenes and camera intact.
  const model = useMemo(layout, []);
  const visibleGate = gateLevel === floor ? gate : "";
  const overlay = useMemo(() => {
    const data = stagesOnFloor(floor, stages, index, catalog, intl, tab);
    if (facility?.f === floor)
      data.pins.unshift({
        point: point([facility.x, facility.z]),
        id: "poi:" + facility.id,
        name: facility.name,
        priority: 20,
      });
    return data;
  }, [floor, stages, index, catalog, intl, tab, facility]);
  const referenceId = {
    B2: intl ? "parking东" : "parking西",
    B1: "metro",
    "1F": "bus",
    "2F": "L32F",
    "3F": "taxi" + departureDoor(intl),
    "4F": "L54F",
  }[floor];
  const reference = model.points.find((p) => p.id === referenceId)!;
  const position = where
    ? { floor: where.floor, x: where.x, z: where.z }
    : { floor, x: reference.x, z: reference.z };
  // A confirmed result is already anchored to the current Live frame.
  // Adopt it once without issuing a second entrance-based /plan request.
  const adopted = useRef<Settings>();
  const changedInLive = useRef(false);
  const replan = useRecalculate(
    settings,
    start,
    shops,
    result,
    live,
    traveler,
    held?.kind,
    journeyId,
    (next, visits, route) => {
      adopted.current = next;
      previousTrip.current = { settings: next, shops: visits, start };
      set(next);
      choose(visits);
      receive(route);
      ask(false);
      warn("");
      if (live.active) {
        changedInLive.current = true;
        followLive();
      } else {
        motion.goTo(0, 0, route.stages);
        pickTab("in");
      }
    },
  );
  const now: Overlay = {
    ...overlay,
    ...(where?.floor === floor && !city ? replan.drag : {}),
    traveler: where?.floor === floor ? point([where.x, where.z]) : undefined,
    equipment: {
      counts: equipment.counts,
      carrying: where?.floor === floor ? held?.kind : undefined,
    },
  };
  const panel = useRef<HTMLDivElement>(null),
    strip = useRef<HTMLDivElement>(null);
  const badges = schedule
    ? schedule.margin_s < 0
      ? "晚 " + mins(-schedule.margin_s)
      : "余 " + Math.floor(schedule.margin_s / 60) + " 分钟"
    : "";
  useEffect(() => {
    document.documentElement.lang = "zh-CN";
    let cancelled = false;
    async function init() {
      warn("");
      const person: Passenger =
        (await request("account")) || (await request("auth/guest", {}));
      const profile = await request("account/travel-profile").catch(() => null);
      if (!cancelled) {
        setProfileConfigured(!!profile?.configured);
        setPassenger(person);
      }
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
  const previousTrip = useRef<{
    settings: Settings;
    shops: Selection[];
    start: number;
  }>();
  useEffect(() => {
    if (!catalog || !planned || !gate) return;
    if (adopted.current === settings) {
      adopted.current = undefined;
      return;
    }
    const controller = new AbortController();
    const prev = previousTrip.current;
    const replan =
      active &&
      prev?.settings === settings &&
      prev.shops === shops &&
      prev.start === start;
    motion.pause();
    if (!replan) {
      receive(undefined);
      motion.goTo(0, 0);
      confirmAt(undefined);
      track(false);
    }
    warn("");
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const timer = setTimeout(async () => {
      // A busy WebGL frame can delay this callback. Only count time spent
      // waiting for the actual request, starting when it is dispatched.
      timeout = setTimeout(() => {
        controller.abort();
        warn("规划等待时间过长，请重试。");
      }, 20000);
      try {
        const data = await fetchTrip(settings, start, shops, controller.signal);
        if (data.map_version !== catalog.map_version)
          throw Error("地图已更新，请刷新页面。");
        if (controller.signal.aborted) return;
        previousTrip.current = { settings, shops, start };
        if (replan) {
          // A direct lift can replace two flights. Keep the same journey milestone.
          const same = data.stages.findIndex(
            (s) => s.floor === active.floor && s.name === active.name,
          );
          const target =
            same >= 0
              ? same
              : data.stages.findIndex(
                  (s) =>
                    s.floor === active.floor &&
                    (s.kind === active.kind ||
                      (!!s.next_floor && !!active.next_floor)),
                );
          const transfer = data.stages.findIndex(
            (s) => s.next_floor === active.next_floor && !!s.next_floor,
          );
          motion.goTo(
            Math.max(0, target >= 0 ? target : transfer),
            motion.progress,
            data.stages,
          );
        }
        receive(data);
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
    return () => {
      clearTimeout(timer);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [catalog, settings, shops, start, planned, held?.kind]);
  function followLive() {
    focusStep(-1);
    show(undefined);
    aim(undefined);
    highlight(undefined);
    confirmAt(undefined);
    peekIndoor(false);
    select(leg && !inTerminal ? "overview" : "in");
  }
  useEffect(() => {
    if (live.active) {
      followLive();
      if (panel.current) panel.current.scrollTop = 0;
    }
  }, [live.active, live.phase]);
  useEffect(() => {
    if (
      (live.active ? live.blocked : motion.blocked) &&
      held?.kind === "trolley"
    ) {
      if (traveler) aim(point([traveler.x, traveler.z]));
      showEquipment();
    }
  }, [motion.blocked, live.blocked, live.active, held?.kind]);
  useEffect(() => {
    if (edit || account) motion.pause();
  }, [edit, account]);
  useEffect(() => {
    confirmAt(undefined);
    track(false);
    openGear(false);
    highlight(undefined);
  }, [passenger?.guest, passenger?.user_id]);
  useEffect(() => {
    const target = strip.current?.querySelector<HTMLElement>(
      '[aria-pressed="true"]',
    );
    if (target && strip.current)
      strip.current.scrollLeft =
        target.offsetLeft -
        strip.current.clientWidth / 2 +
        target.offsetWidth / 2;
  }, [index, stages, tab]);
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel("yuntu-login");
    channel.onmessage = () => window.location.reload();
    const update = () => channel.postMessage("changed");
    window.addEventListener("passenger-changed", update);
    return () => {
      window.removeEventListener("passenger-changed", update);
      channel.close();
    };
  }, []);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        ask(false);
        explain(false);
        openGear(false);
        motion.dismiss();
        if (!document.querySelector("dialog[open]")) highlight(undefined);
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  function pickTab(next: Tab) {
    focusStep(-1);
    peekIndoor(false);
    motion.pause();
    closeGear();
    highlight(undefined);
    ask(false);
    explain(false);
    collapse(false);
    select(next);
    aim(undefined);
    show(next === "shops" ? "3F" : undefined);
    if (panel.current) panel.current.scrollTop = 0;
  }
  function closeGear() {
    openGear(false);
    motion.dismiss();
  }
  function showEquipment() {
    motion.pause();
    highlight(undefined);
    explain(false);
    ask(false);
    setGearPosition(position);
    openGear(true);
    if (window.matchMedia("(max-width:780px)").matches) collapse(true);
    equipment.refresh();
  }
  function openDirectory(only: boolean, query = "") {
    setQuery(query);
    closeGear();
    motion.pause();
    filterEquipment(only);
    find(true);
    explain(false);
    ask(false);
  }
  function backToRoute() {
    closeGear();
    highlight(undefined);
    explain(false);
    ask(false);
    select("in");
    show(undefined);
    aim(undefined);
    confirmAt(undefined);
    track(true);
  }
  function jump(stage: Timed, atStart = false) {
    if (replan.busy) return;
    backToRoute();
    if (live.active) {
      live.seek(
        (leg ? (start - Date.parse(leg.departure_at)) / 1000 : 0) +
          stage.start +
          (atStart ? 0 : stage.walk_s),
      );
      return;
    }
    if (motion.goTo(stages.indexOf(stage), atStart ? 0 : 1))
      aim(point(atStart ? stage.path_xz[0] : stage.path_xz.at(-1)!));
  }
  function inspect(p: Location, fromAssistant = false) {
    if (city) {
      if (planned) select("in");
      else peekIndoor(true);
    }
    motion.pause();
    closeGear();
    equipment.clearNotice();
    find(false);
    explain(false);
    ask(false);
    highlight(p);
    markAdvisor(fromAssistant);
    if (window.matchMedia("(max-width:780px)").matches) collapse(true);
    show(p.f);
    aim(point([p.x, p.z]));
  }
  function locateStation(id: string, fromAssistant = false) {
    const p = model.points.find((p) => p.id === id);
    if (p) inspect(p, fromAssistant);
  }
  function pick(id: string) {
    if (id.startsWith("poi:")) {
      const p = model.points.find((item) => item.id === id.slice(4));
      if (p) inspect(p);
      return;
    }
    if (id === "shops") {
      pickTab("shops");
      return;
    }
    const startPin = id.startsWith("start-");
    const stage = stages[Number(id.replace("start-", ""))];
    if (stage) {
      jump(stage, startPin);
    }
  }
  function freshItinerary(previous: Settings) {
    // An urgent detour and its repeat count belong to the completed run.
    return {
      ...previous,
      stops: previous.stops
        ?.filter((s) => !s.urgent)
        .map((s) => ({ ...s, occurrence: 1 })),
    };
  }
  function update(next: Settings, visits?: Selection[]) {
    if (
      !planned ||
      live.active ||
      next.flight_number !== settings.flight_number ||
      next.cutoff_at.slice(0, 10) !== cutoff_at.slice(0, 10) ||
      next.gate !== gate ||
      next.origin !== origin
    ) {
      newJourney();
      if (planned) next = freshItinerary(next);
    }
    live.end();
    const resetAccess = next.gate[0] !== gate[0] && leg;
    if (resetAccess) {
      setOptions([]);
      changeLeg(null);
      setPlanned(false);
      receive(undefined);
    }
    if (next.gate.startsWith("B")) choose([]);
    else if (visits) choose(visits);
    if (leg && !resetAccess)
      next = {
        ...next,
        start_at: local(Date.parse(leg.arrival_at) + next.transfer * 60000),
      };
    set(next);
    postpone(0);
    showEdit(false);
    pickTab(
      resetAccess || !planned
        ? "out"
        : leg && tab === "overview"
          ? "overview"
          : "in",
    );
  }

  function example(draft: Settings, visits: Selection[]) {
    const international = visits.length > 0;
    choose(visits);
    const tomorrow = local(Date.now() + 86400_000).slice(0, 10);
    const campus = landmarks.find((item) => item.place.name === "中山大学")!;
    // The international sample includes border checks and a separate dining floor.
    const departure = tomorrow + (international ? "T10:45" : "T11:45");
    const options = demoRoutes(campus, departure, international).sort(
      (a, b) => a.duration_s - b.duration_s,
    );
    route(options[0], options, [], {
      ...draft,
      gate: international ? "A145" : "B268",
      flight_number: international ? "GM8307" : "GM8306",
      cutoff_at: tomorrow + "T14:45",
      cutoff_estimate_min: 15,
    });
  }
  function route(
    next: AccessLeg,
    routes: AccessLeg[],
    failed: string[] = [],
    flight: Settings = settings,
  ) {
    if (
      !planned ||
      live.active ||
      leg?.origin.id !== next.origin.id ||
      leg?.departure_at !== next.departure_at
    )
      newJourney();
    live.end();
    motion.pause();
    setOptions(routes);
    setUnavailable(failed);
    changeLeg(next);
    postpone(0);
    receive(undefined);
    setPlanned(true);
    pickTab("overview");
    set({
      ...flight,
      origin: next.entry,
      start_at: local(Date.parse(next.arrival_at) + flight.transfer * 60000),
    });
  }
  function beginLive() {
    if (!result) return;
    changedInLive.current = false;
    motion.pause();
    closeGear();
    ask(false);
    explain(false);
    collapse(false);
    live.begin();
    followLive();
  }
  function endLive() {
    newJourney();
    live.end();
    // Preserve confirmed preferences for a new trip, not the previous
    // passenger trace, queue progress or time already spent in a cafe.
    if (changedInLive.current || settings.stops?.some((s) => s.urgent))
      set(freshItinerary(settings));
    pickTab(leg ? "overview" : "in");
    motion.goTo(0, 0);
    track(true);
  }
  function toggleAdvisor() {
    highlight(undefined);
    closeGear();
    motion.pause();
    ask(!advisor);
    explain(false);
  }
  function enterTerminal() {
    if (planned) pickTab("in");
    else peekIndoor(true);
    show(origin);
    if (leg) project(true);
  }
  const map3d = (
    <Scene
      view={{ floor, t2: model, gate: visibleGate }}
      overlay={now}
      onPick={pick}
      focusPoint={focus}
      walking={walking && !facility}
      back={() => project(true)}
    />
  );
  return (
    <div
      className="t2-shell"
      data-closed={closed}
      data-planned={planned}
      data-city={city}
      data-live={live.active}
    >
      <header className="t2-top">
        <a
          href={entryPath}
          className="t2-brand"
          aria-label="Yuntu 云途，开始新行程"
        >
          <span>
            <PlaneTakeoff />
          </span>{" "}
          Yuntu 云途
        </a>
        <div className="t2-airport">
          <strong>广州白云</strong>
          <b>T2</b>
          <span>出发</span>
        </div>
        <button
          className="t2-source"
          aria-label="地图说明"
          onClick={() => {
            highlight(undefined);
            closeGear();
            motion.pause();
            explain(!info);
            ask(false);
          }}
          aria-expanded={info}
        >
          <Info /> <span>地图说明</span>
        </button>
        <button
          className="t2-ask top-directory"
          aria-label="查找机场设施"
          title="查找机场设施"
          onClick={() => openDirectory(false)}
        >
          <Search />
          <span>机场设施</span>
        </button>
        <button
          className="t2-ask equipment-toggle"
          aria-label="取还设备"
          title="取还设备"
          data-held={!!held}
          aria-expanded={gearOpen}
          disabled={!passenger}
          onClick={() => (gearOpen ? closeGear() : showEquipment())}
        >
          <ShoppingCart />
          <span>{held ? held.id + " · 使用中" : "取还设备"}</span>
        </button>
        <button
          className="t2-ask agent-toggle"
          aria-label="行程助手"
          title="随时问 AI 行程助手"
          aria-expanded={advisor}
          onClick={toggleAdvisor}
        >
          <Sparkles />
          <b>AI</b>
          <span>行程助手</span>
        </button>
        <button
          className="t2-account"
          disabled={!passenger}
          onClick={() => openAccount(true)}
          aria-label={passengerLabel}
          title={lan ? passengerLabel : "个人需求与账号"}
        >
          <CircleUserRound />
          <span>{passengerLabel}</span>
        </button>
      </header>
      <div className="t2-body">
        <aside className="t2-panel" hidden={closed}>
          <nav className="t2-tabs" aria-label="行程分段">
            {tabs.map(([key, label, Icon]) => (
              <button
                disabled={
                  key === "out"
                    ? !gate || tab === "ticket"
                    : key === "overview"
                      ? !leg
                      : key !== "ticket" && !planned
                }
                key={key}
                onClick={() =>
                  key === "ticket" && planned ? showEdit(true) : pickTab(key)
                }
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
            {tab === "ticket" && (
              <Ticket
                setup
                example={example}
                shops={shops}
                catalog={catalog}
                profileEntry={
                  <ProfileEntry
                    configured={profileConfigured}
                    disabled={!passenger}
                    open={() => openProfile(true)}
                  />
                }
                recordDraft={(s) => {
                  ticketDraft.current = s;
                }}
                visionReady={visionReady}
                settings={settings}
                submit={update}
                leg={null}
                close={() => {}}
                locked={false}
              />
            )}
            {!lan && <InstallApp visible={tab === "ticket"} />}
            <div hidden={tab !== "out"}>
              {tab === "out" && !catalog && !error && (
                <p role="status">正在连接行程服务…</p>
              )}
              {gate && (
                <div className="t2-pass t2-access-pass">
                  <div className="t2-row">
                    <div>
                      <strong>
                        {settings.flight_number &&
                          settings.flight_number + " · "}
                        {gate} · {gateLevel} · {intl ? "国际" : "国内"}出发
                      </strong>
                      <small>
                        {cutoff_at.replace("T", " ")} 截止登机
                        {settings.cutoff_estimate_min && "（估算）"}
                      </small>
                      {island && (
                        <small>
                          3F {online && !intl ? "托运" : "值机"} · {island} 岛
                          {!settings.island && "（演示分配）"}
                        </small>
                      )}
                    </div>
                    <button
                      onClick={() =>
                        planned ? showEdit(true) : pickTab("ticket")
                      }
                    >
                      <Settings2 /> 修改
                    </button>
                  </div>
                </div>
              )}
              {catalog && gate && (
                <Access
                  ready={catalog.amap_ready}
                  settings={settings}
                  onArrival={(next) => {
                    newJourney();
                    live.end();
                    changeLeg(null);
                    setOptions([]);
                    set(next);
                    postpone(0);
                    setPlanned(true);
                    pickTab("in");
                  }}
                  international={intl}
                  leg={leg}
                  onOrigin={preview}
                  onChange={route}
                />
              )}
            </div>
            {tab === "overview" && leg && (
              <Overview
                leg={leg}
                settings={settings}
                start={start}
                result={result}
                options={options}
                unavailable={unavailable}
                edit={() => showEdit(true)}
                skipExtras={() =>
                  update(
                    {
                      ...settings,
                      stops: settings.stops?.filter(
                        (stop) =>
                          stop.urgent || !["cafe", "food"].includes(stop.kind),
                      ),
                    },
                    [],
                  )
                }
                select={(option) => route(option, options, unavailable)}
                indoor={enterTerminal}
                step={roadStep}
                focus={focusStep}
                changeOrigin={() => pickTab("out")}
                begin={beginLive}
                live={live.active ? live : undefined}
                follow={followLive}
              />
            )}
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
                      <b>{gate}</b>
                      <span className="gate-level">{gateLevel}</span>
                      {intl ? "国际" : "国内"}出发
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
                              ? time(
                                  live.active
                                    ? live.eta
                                    : Date.parse(schedule.arrival_at),
                                  start,
                                )
                              : "–"}
                          </strong>
                        </div>
                        <div>
                          <span>
                            {cutoff_at.slice(0, 10) ===
                            local(start).slice(0, 10)
                              ? ""
                              : cutoff_at.slice(5, 10) + " "}
                            {settings.cutoff_estimate_min
                              ? "截止（估算）"
                              : "登机截止"}
                          </span>
                          <strong>{cutoff_at.slice(11)}</strong>
                        </div>
                      </div>
                      <div className="t2-ticketnote">
                        {settings.flight_number &&
                          settings.flight_number + " · "}
                        {island && "3F " + island + " 岛 · "}
                        {online ? "已线上值机" : "需值机"} ·{" "}
                        {bag ? "有托运" : "无托运"} · 提前 {buffer_min} 分钟
                      </div>
                    </>
                  )}
                </section>
                {delay > 0 && (
                  <button className="t2-linkout" onClick={() => postpone(0)}>
                    到达延后 {delay} 分钟 · 恢复原时间 <RotateCcw />
                  </button>
                )}
                {leg && (
                  <button
                    className="t2-linkout"
                    onClick={() => pickTab("overview")}
                  >
                    <MapPinned /> 全程总览 · {time(Date.parse(leg.arrival_at))}{" "}
                    到达 · 换乘 {transfer} 分钟 <ChevronRight />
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
                    {margin !== undefined && margin < buffer_min * 60 && (
                      <p className="t2-warn" role="status">
                        {margin < 0
                          ? "预计晚到，请立即联系航司。"
                          : settings.stops?.some((stop) => stop.urgent)
                            ? "剩余时间不足预留目标，请联系航司说明情况。"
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
                            {leg?.travel === "walking" ? (
                              <Footprints />
                            ) : origin === "B1" ? (
                              <TrainFront />
                            ) : origin === "B2" ? (
                              <CircleParking />
                            ) : origin === "3F" ? (
                              <CarTaxiFront />
                            ) : (
                              <BusFront />
                            )}
                          </i>
                          <span>
                            {leg?.travel === "walking"
                              ? "3F 步行 · 出发层入口"
                              : entrances[origin]}
                          </span>
                          <small>{time(start)}</small>
                        </button>
                      </li>
                      {stages.map((s, i) => {
                        if (s.kind === "walk" || s.kind === "relocate")
                          return null;
                        const Icon = icons[s.kind] || Footprints;
                        return (
                          <li key={i}>
                            <button
                              aria-current={i === index ? "step" : undefined}
                              onClick={() => jump(s)}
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
                                      (s.stop_id
                                        ? "停留 "
                                        : s.kind === "shop"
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
                                  start +
                                    (s.start + s.walk_s) * 1000 +
                                    (i >= index ? liveLag : 0),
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
          {city ? (
            <CityMap
              leg={tab === "out" ? null : leg}
              origin={originPreview}
              gate={gate}
              step={roadStep}
              onEnter={enterTerminal}
              progress={
                live.active && tab === "overview"
                  ? live.outdoorProgress
                  : undefined
              }
            />
          ) : (
            <>
              {flat ? (
                <FloorMap
                  model={model}
                  floor={floor}
                  overlay={now}
                  onPick={pick}
                  focusPoint={focus}
                  walking={walking && !facility}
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
                      highlight(undefined);
                      closeGear();
                      motion.pause();
                      show(f);
                      aim(undefined);
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
              {tab === "out" && (
                <button
                  className="open-directory"
                  onClick={() => peekIndoor(false)}
                >
                  <Map />
                  返回广州
                </button>
              )}
              {facility && facility.f === floor ? (
                <FacilityPreview
                  equipment={equipment}
                  location={facility}
                  returnToAdvisor={fromAdvisor ? toggleAdvisor : undefined}
                  close={() => {
                    highlight(undefined);
                    aim(undefined);
                  }}
                  chooseIsland={
                    planned &&
                    facility.group &&
                    availableIslands(settings).includes(facility.group)
                      ? (island) => update({ ...settings, island })
                      : undefined
                  }
                />
              ) : (
                <div className="map-floor-name">
                  <strong>{floor}</strong>
                  {titles[floor]}
                </div>
              )}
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
          {finding && (
            <FacilitySearch
              initialQuery={facilityQuery}
              equipment={equipment}
              equipmentOnly={equipmentOnly}
              points={model.points}
              floor={floor}
              select={inspect}
              close={() => find(false)}
            />
          )}
          {gearOpen && (
            <EquipmentPanel
              equipment={equipment}
              position={gearPosition ?? position}
              reference={
                atStation?.name ??
                (where ? "旅客当前位置" : "以" + reference.name + "为起点")
              }
              blocked={live.active ? live.blocked : motion.blocked}
              syncFailed={syncFailed}
              close={closeGear}
              browse={() => openDirectory(true)}
              locate={locateStation}
            />
          )}
          {!replan.dragging && (replan.busy || replan.notice) && !advisor && (
            <div className="live-message" role="status">
              {replan.busy ? "正在重算剩余路线…" : replan.notice}
            </div>
          )}
          <div hidden={!advisor}>
            <Advisor
              key={
                passenger?.guest ? "guest" : (passenger?.user_id ?? "anonymous")
              }
              open={advisor}
              busy={replan.busy}
              journeyKey={journeyId}
              askRequest={replan.askRequest}
              progress={replan.progress}
              routeKey={replan.key}
              onConfirm={replan.confirm}
              findFacility={(query) => openDirectory(false, query)}
              live={
                live.active
                  ? {
                      clock: live.clock,
                      eta: live.eta,
                      stage: liveStage(live, leg, active),
                    }
                  : undefined
              }
              position={position}
              carrying={!!held}
              locate={locateStation}
              enabled={!!catalog?.assistant_ready}
              settings={settings}
              leg={leg}
              shops={shops}
              result={result}
              start={start}
              delay={delay}
              close={() => ask(false)}
              openShops={() => pickTab("shops")}
              apply={(n) => {
                if (live.active) newJourney();
                live.end();
                postpone(n);
                pickTab("in");
              }}
            />
          </div>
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
                本图为出发流程示意，B2
                停车区、入口初检和无障碍设施位置均未实测。3F 的 13
                个值机岛采用演示编号，实际分配请看现场航班屏。
              </p>
              <p>
                登机口楼层参考 T2 Walk，另有部分演示点位。1F
                登机口需乘摆渡车，3F 登机口在安检后同层可达。
                请按完整编号查找，实际安排以航显和现场导视为准。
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
      {live.active && (
        <LiveBar
          live={live}
          leg={leg}
          start={start}
          settings={settings}
          stages={stages}
          follow={followLive}
          close={endLive}
          replay={() => {
            newJourney();
            live.begin();
            followLive();
          }}
          busy={replan.busy}
          finish={replan.finish}
          restart={
            replan.expired
              ? () => {
                  newJourney();
                  live.end();
                  ask(false);
                  receive(undefined);
                  set({ ...settings });
                  pickTab(leg ? "overview" : "in");
                }
              : undefined
          }
          ask={() => {
            if (!advisor) toggleAdvisor();
          }}
        />
      )}
      {!live.active &&
        planned &&
        schedule &&
        active &&
        (tab === "in" || tab === "shops") && (
          <footer className="t2-timeline">
            <div className="t2-commands">
              <div className="t2-guide">
                <b>
                  {time(start + (active.start + active.walk_s) * 1000, start)}{" "}
                  <ChevronRight /> {active.floor} · {active.name}
                </b>
                <span>{active.desc}</span>
              </div>
              <button
                className="t2-play"
                aria-label={
                  walking
                    ? "暂停前进"
                    : motion.finished
                      ? "从头前进"
                      : "沿路线前进"
                }
                title="加速预览室内路线，不改变行程时间"
                onClick={() => {
                  if (walking) motion.pause();
                  else {
                    backToRoute();
                    motion.resume();
                  }
                }}
              >
                {walking ? <Pause /> : <Play />}
                <span>
                  {walking
                    ? "暂停前进"
                    : motion.finished
                      ? "从头前进"
                      : "沿路线前进"}
                </span>
              </button>
              <button
                className="start-live"
                onClick={beginLive}
                aria-label="开始 Live"
              >
                <Radio /> Live
              </button>
              <strong className="t2-margin" data-status={schedule.status}>
                {badges}
              </strong>
            </div>
            <div className="t2-strip" ref={strip} aria-label="行程时间线">
              {leg && (
                <>
                  <button onClick={() => pickTab("overview")}>
                    <small>{time(Date.parse(leg.departure_at))}</small>出发
                  </button>
                  <button onClick={() => pickTab("overview")}>
                    <small>
                      {time(
                        Date.parse(leg.arrival_at),
                        Date.parse(leg.departure_at),
                      )}
                    </small>
                    抵达机场
                  </button>
                </>
              )}
              <button onClick={() => pick("start-0")}>
                <small>{time(start)}</small>
                {origin === "B2"
                  ? "停车后出发"
                  : origin === "B1"
                    ? "地铁出站"
                    : origin === "3F"
                      ? leg?.travel === "walking"
                        ? "出发层入口"
                        : "出发层下车"
                      : "接驳下车"}
              </button>
              {stages.map((s, i) => (
                <button
                  key={i}
                  aria-pressed={index === i}
                  onClick={() => jump(s)}
                >
                  <small>
                    {time(start + (s.start + s.walk_s) * 1000, start)} ·{" "}
                    {s.floor}
                  </small>
                  {s.kind === "screen"
                    ? "入楼初检"
                    : s.name.replace(/ · .*/, "")}
                </button>
              ))}
            </div>
          </footer>
        )}
      {account && passenger && (
        <AccountDialog
          passenger={passenger}
          profileEntry={
            live.active ? (
              <p>结束 Live 后可修改出行偏好。</p>
            ) : (
              <ProfileEntry
                configured={profileConfigured}
                open={() => openProfile(true)}
              />
            )
          }
          settings={tab === "ticket" ? ticketDraft.current : settings}
          locked={accessible && !step_free}
          apply={(next) => {
            if (planned) update(next);
            else set(next);
          }}
          close={() => openAccount(false)}
          startNew={() => window.location.assign(entryPath)}
          setPassenger={(next) => {
            if (!next) {
              window.location.replace(entryPath);
              return;
            }
            setPassenger(next);
            if (passenger.guest) {
              openAccount(false);
              loaded(undefined);
              receive(undefined);
              again((n) => n + 1);
            }
          }}
        />
      )}
      {profileOpen && passenger && (
        <TravelProfile
          guest={passenger.guest}
          configured={profileConfigured}
          close={() => openProfile(false)}
          applied={(configured) => {
            setProfileConfigured(configured);
            openProfile(false);
            if (planned) set((previous) => ({ ...previous }));
          }}
        />
      )}
      {edit && (
        <Ticket
          shops={shops}
          catalog={catalog}
          visionReady={visionReady}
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
