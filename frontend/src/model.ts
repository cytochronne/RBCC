export interface Activity {
  id: string;
  type?: string;
  facility_id?: string;
  duration_min: number;
  min_duration_min?: number;
  max_duration_min?: number;
  after: string[];
  before: string[];
  required: boolean;
  priority: number;
  time_window?: { start: string; end: string } | null;
  can_overlap?: boolean;
}
export interface Flight {
  id: string;
  number: string;
  destination: string;
  airline: string;
  departure: string;
  scan: string;
  bag: string;
  checkin: string;
  requires_border: boolean;
  bag_station: string;
}
export interface Profile {
  flight: string;
  scenario: string;
  start: string;
  origin: string;
  step_free: boolean;
  online: boolean;
  bag: boolean;
  counter_bag: boolean;
  activities: Activity[];
  speed: number;
  prefer: string;
  buffer: number;
  strict_buffer: boolean;
}
export interface Step {
  includes_bag?: boolean;
  task: string;
  label: string;
  dst: string;
  start: number;
  end: number;
  arrival: number;
  wait: number;
  service: number;
  move: number;
  activity_ids: string[];
  stay: number;
  leave_by?: string;
}
export interface Segment {
  task: string;
  label: string;
  dst: string;
  src: string;
  start: number;
  end: number;
  kind: string;
  type?: string;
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
  activities: {
    id: string;
    facility_id: string;
    duration_s: number;
    requested_min: number;
    start: string;
    end: string;
  }[];
  excluded_activities: { id: string; reason: string }[];
  search?: { limited: boolean };
  alternatives: {
    security: string;
    end: number;
    wait: number;
    move: number;
    status: string;
  }[];
  first_late?: string;
  walk_m: number;
  reason_codes: string[];
}
export type StopRecord = { since: number; node: string; label: string };
export interface State {
  id: string;
  revision: number;
  gate: string;
  profile: Profile;
  preview?: Profile;
  plan: Plan;
  proposal?: Plan;
  live_candidate?: Plan;
  reminded: string[];
  messages: { role: string; text: string }[];
  now: number;
  date: string;
  mode: "plan" | "preview" | "live";
  flight: Flight;
  catalog: {
    flights: Record<string, Flight>;
    origins: string[];
    gates: string[];
    stops: string[];
    scenarios: Record<string, string>;
    terminal: string;
    airport: string;
    start: string;
    end: string;
  };
  waits: Record<string, number | null>;
  closed: string[];
  unavailable: string[];
  alert?: string;
  agent?: string;
  provider?: string;
  tool?: string;
  reminder: boolean;
  boarded: boolean;
  live_nodes?: string[];
  stationary?: StopRecord;
  breaks?: (StopRecord & { until: number })[];
  lane?: string | null;
  urgency?: string;
  after_counter?: boolean;
  timing?: {
    task: string;
    label: string;
    cutoff: number;
    margin: number;
    level: "ok" | "tight" | "late";
  };
  missed?: { task: string; label: string; at: number; node: string };
  done: string[];
}
export interface Geometry {
  floors: {
    floor_id: string;
    name: string;
    width_m: number;
    height_m: number;
  }[];
  rooms: {
    facility_id: string;
    floor_id: string;
    center_m: number[];
    size_m: number[];
  }[];
  walls: { floor_id: string; points_m: number[][] }[];
  nodes: Record<
    string,
    { floor_id: string; x_m: number; y_m: number; name: string }
  >;
  facilities: Record<
    string,
    {
      floor_id: string;
      name: string;
      type: string;
      lift_id?: string;
      wheelchair_lift?: boolean;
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
    edge_type: string;
    polyline_m: number[][];
    connector_id?: string;
  }[];
  metres_per_unit: number;
}
export type Send = (action: string, args?: object) => Promise<void>;
export const clock = (n: number, full = false) =>
  [
    Math.floor(n / 3600),
    Math.floor(n / 60) % 60,
    ...(full ? [Math.floor(n) % 60] : []),
  ]
    .map((i) => String(i).padStart(2, "0"))
    .join(":");
export const minutes = (n: number) => Number((n / 60).toFixed(1));
export const stages = {
  plan: "Plan trip",
  preview: "Route preview",
  live: "Live guidance",
};
export const activeAt = (plan: Plan, t: number) =>
  plan.events.find((e) => e.start <= t && t < e.end);
export const duration = (a: number, b: number) => minutes(b - a);
export const stageName: Record<string, string> = {
  move: "To",
  stay: "Stop",
  queue: "Queue",
  service: "Service",
  opening: "Waiting for opening",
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
  if (res.status === 401 && !path.startsWith("auth/"))
    window.dispatchEvent(new Event("session-expired"));
  if (!res.ok) throw new Error((await res.json()).detail || "Request failed");
  if (path.startsWith("auth/"))
    window.dispatchEvent(new Event("passenger-changed"));
  return res.json();
}

export function seconds(value: string) {
  const [hours, minutes, secs = 0] = value.split(":").map(Number);
  return 3600 * hours + 60 * minutes + secs;
}
export const stopAt = (s: State) =>
  s.missed || s.stationary
    ? seconds(s.catalog.end)
    : (s.plan.steps.at(-1)?.end ?? s.now);
export const canRun = (s: State) =>
  !s.alert &&
  !s.boarded &&
  !s.live_candidate &&
  !s.proposal &&
  (["ok", "tight"].includes(s.plan.status) ||
    (s.mode === "live" && s.plan.status === "late"));
export const speeds = [1, 5, 15, 30, 60, 180, 300, 600];
