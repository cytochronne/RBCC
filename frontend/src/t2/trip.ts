import type { Floor, P, Prefs } from "../indoor/plan";
import { dist, mix } from "../indoor/terminal";

export type Shop = {
  id: string;
  name: string;
  category: string;
  opens: string;
  closes: string;
};
export type Catalog = {
  amap_ready: boolean;
  shops: Shop[];
  directory: string;
  zone_xz: P;
  map_version: string;
};
export type Selection = { id: string; minutes: number };
export type Origin = Prefs["origin"];
export const entrances: Record<Origin, string> = {
  "3F": "3F 出发大厅",
  B1: "B1 机场北站",
  "1F": "1F 接驳下客点",
};
export type Settings = {
  origin: Origin;
  gate: string;
  online: boolean;
  bag: boolean;
  step_free: boolean;
  buffer_min: number;
  start_at: string;
  cutoff_at: string;
  transfer: number;
};
export type Stage = {
  kind: string;
  name: string;
  desc: string;
  floor: Floor;
  next_floor?: Floor;
  path_xz: P[];
  distance_m: number;
  walk_s: number;
  service_s: number;
};
export type Timed = Stage & { start: number; end: number };
export type Result = {
  map_version: string;
  step_free: boolean;
  distance_m: number;
  stages: Stage[];
  schedule: {
    status: "ok" | "tight" | "late";
    elapsed_s: number;
    arrival_at: string;
    margin_s: number;
    search_limited: boolean;
    dwell_s: number;
    opening_wait_s: number;
    visits: {
      id: string;
      name: string;
      start_at: string;
      duration_s: number;
    }[];
    excluded: { id: string; reason: string }[];
  };
};

export const local = (ms: number) =>
  new Date(ms + 8 * 3600_000).toISOString().slice(0, 16);
export const china = (s: string) => Date.parse(s + "+08:00");
export const time = (ms: number, base = ms) =>
  (local(ms).slice(0, 10) === local(base).slice(0, 10) ? "" : "次日 ") +
  local(ms).slice(11);
export const mins = (s: number) => Math.ceil(s / 60) + " 分钟";
export function initial(): Settings {
  const today = local(Date.now()).slice(0, 10);
  return {
    gate: "A152",
    origin: "3F",
    online: false,
    bag: true,
    step_free: false,
    buffer_min: 10,
    start_at: today + "T10:00",
    cutoff_at: today + "T11:30",
    transfer: 5,
  };
}

export function timed(stages: Stage[]): Timed[] {
  let end = 0;
  return stages.map((s) => {
    const start = end;
    end += s.walk_s + s.service_s;
    return { ...s, start, end };
  });
}
export const point = ([x, z]: P) => [x, 0, z];
export function traveler(s: Timed, t: number) {
  const path = s.path_xz;
  if (t >= s.start + s.walk_s || !s.walk_s) return point(path.at(-1)!);
  let remain = (s.distance_m * 0.4 * Math.max(0, t - s.start)) / s.walk_s;
  for (let i = 1; i < path.length; i++) {
    const length = dist(path[i - 1], path[i]);
    if (length > 0 && remain < length)
      return point(mix(path[i - 1], path[i], remain / length));
    remain -= length;
  }
  return point(path.at(-1)!);
}

export async function fetchTrip(
  settings: Settings,
  start: number,
  shops: Selection[],
  signal: AbortSignal,
): Promise<Result> {
  const { gate, origin, online, bag, step_free, cutoff_at, buffer_min } =
    settings;
  const res = await fetch("/api/v2/t2/plan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      gate,
      origin,
      online,
      bag,
      step_free,
      cutoff_at: cutoff_at + "+08:00",
      start_at: new Date(start).toISOString(),
      buffer_min,
      shops,
    }),
  });
  if (!res.ok)
    throw Error(
      res.status === 401
        ? "登录已过期，请重试。"
        : res.status === 422
          ? "行程无法生成，请核对时间、登机口和停留安排。"
          : "行程服务暂不可用。",
    );
  return res.json();
}
