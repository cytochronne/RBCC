export interface Profile {
  flight: string;
  scenario: string;
  start: string;
  origin: string;
  step_free: boolean;
  online: boolean;
  bag: boolean;
  wc: boolean;
  speed: number;
  coffee: number;
  rest: number;
  prefer: string;
  buffer: number;
  strict_buffer: boolean;
}
export interface Step {
  task: string;
  label: string;
  dst: string;
  start: number;
  end: number;
  arrival: number;
  wait: number;
  service: number;
}
export interface Segment {
  task: string;
  label: string;
  dst: string;
  src: string;
  start: number;
  end: number;
  kind: string;
  edge_id?: string;
}
export interface Plan {
  status: string;
  plan_version: string;
  events: Segment[];
  steps: Step[];
  security: string;
  margins_s: Record<string, number>;
  times: Record<string, string>;
  leave_by: string;
  alternatives: { security: string; end: number; wait: number; move: number; status: string }[];
  first_late?: string;
  walk_m: number;
  coffee_s: number;
  reason_codes: string[];
}
export interface State {
  t2?: { gate: string; departure: string };
  id: string;
  revision: number;
  gate: string;
  profile: Profile;
  preview?: Profile;
  plan: Plan;
  proposal?: Plan;
  messages: { role: string; text: string }[];
  now: number;
  date: string;
  mode: "plan" | "preview" | "live";
  flight: {
    id: string;
    destination: string;
    code: string;
    departure: string;
    scan: string;
    bag: string;
    checkin: string;
  };
  waits: Record<string, number | null>;
  closed: string[];
  alert?: string;
  agent?: string;
  provider?: string;
  tool?: string;
  reminder: boolean;
  boarded: boolean;
  done: string[];
}
export interface Geometry {
  terminal?: string;
  gates?: string[];
  floors: { floor_id: string; name: string }[];
  nodes: Record<string, { floor_id: string; x_m: number; y_m: number; name: string }>;
  facilities: Record<
    string,
    {
      floor_id: string;
      name: string;
      type: string;
      open_at: string;
      close_at: string;
      processing_min: number;
      eligibility: string;
      description: string;
    }
  >;
  edges: {
    from_node: string;
    to_node: string;
    edge_id: string;
    polyline_m: number[][];
    connector_id?: string;
  }[];
  metres_per_unit: number;
}
export type Send = (action: string, args?: object) => Promise<void>;
export const clock = (n: number, full = false) =>
  [Math.floor(n / 3600), Math.floor(n / 60) % 60, ...(full ? [Math.floor(n) % 60] : [])]
    .map((i) => String(i).padStart(2, "0"))
    .join(":");
export const minutes = (n: number) => Number((n / 60).toFixed(1));
export const scenarios: Record<string, string> = {
  NORMAL_DAY: "正常",
  PEAK_HOUR: "高峰",
  DISRUPTION: "异常",
};
export const stages = { plan: "行程规划", preview: "地图预演", live: "现场引导" };
export const activeAt = (plan: Plan, t: number) =>
  plan.events.find((e) => e.start <= t && t < e.end);
export const duration = (a: number, b: number) => minutes(b - a);
export const stageName: Record<string, string> = {
  move: "前往",
  rest: "休息",
  queue: "排队",
  service: "办理",
  opening: "等待开放",
};
export async function request(path: string, body?: object) {
  const res = await fetch(
    "/api/" + path,
    body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {},
  );
  if (!res.ok) throw new Error((await res.json()).detail || "请求失败");
  return res.json();
}
