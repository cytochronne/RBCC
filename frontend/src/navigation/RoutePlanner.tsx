import { useEffect, useRef, useState } from "react";
import { Car, Footprints, ArrowRight, X, MapPin, Box } from "lucide-react";
import { createPortal } from "react-dom";
import { request } from "../model";
import { Scene, Overlay } from "./Scene";

type Choice = { id: string; name: string; driving: boolean };
type Catalog = {
  status: "not_configured" | "invalid" | "training" | "surveyed";
  amap_ready: boolean;
  airport?: string;
  terminal?: string;
  map_version?: string;
  entries: Choice[];
  gates: Choice[];
  floors: Choice[];
};
type Move = {
  edge_id: string;
  kind: string;
  from_floor: string;
  to_floor: string;
  points_m: number[][];
};
type Result = {
  outdoor?: {
    duration_s: number;
    distance_m: number;
    polyline: { lng: number; lat: number }[];
  };
  indoor?: { duration_s: number; distance_m: number; segments: Move[] };
  handoff?: { floor_id: string; transfer_s: number; indoor_start: string };
  movement_end: string;
};
const mins = (n: number) => Math.ceil(n / 60) + " min";
const localTime = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
function coordinates(label: string, value: string) {
  const pair = value.trim().split(/[,，]/);
  if (
    pair.length !== 2 ||
    pair.some((x) => !x.trim() || !Number.isFinite(Number(x))) ||
    Math.abs(+pair[0]) > 180 ||
    Math.abs(+pair[1]) > 90
  )
    throw Error("Check the " + label + " longitude and latitude.");
  return { lng: +pair[0], lat: +pair[1] };
}
function DriveLine({ drive }: { drive: NonNullable<Result["outdoor"]> }) {
  const points = drive.polyline;
  const factor = Math.cos((points[0].lat * Math.PI) / 180);
  const coords = points.map((p) => [p.lng * factor, -p.lat]);
  const [x, y, right, bottom] = coords.reduce(
    ([a, b, c, d], [x, y]) => [
      Math.min(x, a),
      Math.min(y, b),
      Math.max(x, c),
      Math.max(y, d),
    ],
    [Infinity, Infinity, -Infinity, -Infinity],
  );
  const scale = Math.min(430 / (right - x || 1e-8), 188 / (bottom - y || 1e-8));
  const line = coords.map(([u, v]) => [
    250 + (u - (x + right) / 2) * scale,
    120 + (v - (y + bottom) / 2) * scale,
  ]);
  return (
    <svg
      viewBox="0 0 500 240"
      role="img"
      aria-label="Amap driving route outline"
      className="outdoor-path"
    >
      <polyline
        points={line.join(" ")}
        stroke="#235fae"
        strokeWidth={4}
        strokeLinejoin="round"
        fill="none"
      />
      {[line[0], line.at(-1)!].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" fill={i ? "#205897" : "#262930"} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize={12} fill="white">
            {i ? "B" : "A"}
          </text>
        </g>
      ))}
    </svg>
  );
}
function floorRoute(segments: Move[], floor: string, gate: string): Overlay {
  const overlay: Overlay = { pins: [], lines: [] };
  for (const [i, seg] of segments.entries()) {
    const first = seg.points_m[0],
      end = seg.points_m.at(-1)!;
    if (seg.from_floor === floor && i === 0)
      overlay.pins.push({ point: first, name: "Entrance", priority: 1 });
    if (seg.to_floor === floor && i === segments.length - 1)
      overlay.pins.push({ point: end, name: gate, priority: 2 });
    if (seg.from_floor === floor && seg.to_floor === floor)
      overlay.lines.push(seg.points_m);
    else if (seg.from_floor === floor)
      overlay.pins.push({
        point: first,
        name: seg.kind + " → " + seg.to_floor,
        priority: 1,
      });
    else if (seg.to_floor === floor)
      overlay.pins.push({
        point: end,
        name: seg.kind + " from " + seg.from_floor,
        priority: 1,
      });
  }
  return overlay;
}

export function RoutePlanner({ close }: { close: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [catalog, setCatalog] = useState<Catalog>();
  const [from, origin] = useState(""),
    [to, destination] = useState(""),
    [entry, chooseEntry] = useState(""),
    [gate, chooseGate] = useState("");
  const [indoors, inside] = useState(false),
    [free, stepFree] = useState(false),
    [share, consent] = useState(false);
  const [busy, pending] = useState(false),
    [error, warn] = useState(""),
    [result, show] = useState<Result>(),
    [floor, level] = useState("");
  useEffect(() => {
    modal.current?.showModal();
    request("v2/navigation")
      .then((c: Catalog) => {
        setCatalog(c);
        chooseEntry(
          c.entries.find((e) => e.driving)?.id || c.entries[0]?.id || "",
        );
        chooseGate(c.gates[0]?.id || "");
        inside(
          !!c.entries.length &&
            (!c.amap_ready || !c.entries.some((e) => e.driving)),
        );
      })
      .catch((e) => warn(e.message));
  }, []);
  const connected = catalog?.entries.find((e) => e.id === entry)?.driving;
  const needsDestination = !indoors && !connected;
  const gateName = catalog?.gates.find((g) => g.id === gate)?.name || "Gate";
  const clear = () => {
    show(undefined);
    warn("");
  };
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!catalog || busy) return;
    pending(true);
    clear();
    try {
      const terminal = {
        map_version: catalog.map_version,
        entry_id: entry,
        gate_id: gate,
        step_free: free,
      };
      const drive = indoors
        ? {}
        : {
            origin: coordinates("start", from),
            crs: "GCJ-02",
            share_with_amap: share,
          };
      const data = await request(
        "v2/routes",
        indoors
          ? { kind: "indoor", ...terminal }
          : needsDestination
            ? {
                kind: "driving",
                ...drive,
                destination: coordinates("drop-off", to),
              }
            : { kind: "door_to_gate", ...drive, ...terminal },
      );
      show(data);
      level(data.outdoor ? "@road" : data.handoff.floor_id);
    } catch (e) {
      warn((e as Error).message);
    } finally {
      pending(false);
    }
  }
  const floors =
    catalog?.floors.filter((f) =>
      result?.indoor?.segments.some(
        (s) => s.from_floor === f.id || s.to_floor === f.id,
      ),
    ) || [];
  return createPortal(
    <dialog
      ref={modal}
      className="from-home-dialog"
      aria-label="Route planner"
      onCancel={close}
    >
      <div className="planner-heading">
        <h2>
          <MapPin />
          Route planner
        </h2>
        <button
          className="plain"
          aria-label="Close route planner"
          onClick={close}
        >
          <X />
        </button>
      </div>
      <div className="planner-content">
        <form onSubmit={submit} onChange={clear}>
          <fieldset disabled={busy}>
            <div className="planner-modes">
              <button
                type="button"
                aria-pressed={!indoors}
                onClick={() => {
                  if (!connected)
                    chooseEntry(
                      catalog?.entries.find((e) => e.driving)?.id || entry,
                    );
                  inside(false);
                  clear();
                }}
              >
                <Car />
                From home
              </button>
              <button
                type="button"
                disabled={!catalog?.entries.length}
                aria-pressed={indoors}
                onClick={() => {
                  inside(true);
                  clear();
                }}
              >
                <Footprints />
                At airport
              </button>
            </div>
            {!indoors && (
              <>
                <label>
                  Start · GCJ-02
                  <input
                    required
                    autoComplete="off"
                    placeholder="Longitude, latitude"
                    value={from}
                    onChange={(e) => origin(e.target.value)}
                  />
                </label>
                {needsDestination && (
                  <label>
                    Airport drop-off · GCJ-02
                    <input
                      required
                      autoComplete="off"
                      placeholder="Longitude, latitude"
                      value={to}
                      onChange={(e) => destination(e.target.value)}
                    />
                  </label>
                )}
              </>
            )}
            {catalog && !needsDestination && (
              <>
                <strong>
                  {catalog.airport} · {catalog.terminal}
                  {catalog.status === "training" ? " · Training model" : ""}
                </strong>
                <label>
                  Entrance
                  <select
                    value={entry}
                    onChange={(e) => chooseEntry(e.target.value)}
                  >
                    {catalog.entries
                      .filter((x) => indoors || x.driving)
                      .map((x) => (
                        <option value={x.id} key={x.id}>
                          {x.name}
                        </option>
                      ))}
                  </select>
                </label>
                <label>
                  Destination
                  <select
                    value={gate}
                    onChange={(e) => chooseGate(e.target.value)}
                  >
                    {catalog.gates.map((x) => (
                      <option value={x.id} key={x.id}>
                        {x.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="planner-check">
                  <input
                    type="checkbox"
                    checked={free}
                    onChange={(e) => stepFree(e.target.checked)}
                  />
                  Step-free route
                </label>
              </>
            )}
            {!indoors && (
              <label className="planner-check">
                <input
                  type="checkbox"
                  required
                  checked={share}
                  onChange={(e) => consent(e.target.checked)}
                />
                Share these two coordinates with Amap for this driving estimate.
              </label>
            )}
            <button
              className="primary"
              disabled={
                !catalog || (!indoors && (!share || !catalog.amap_ready))
              }
            >
              {busy ? "Planning…" : "Plan route"}
              <ArrowRight />
            </button>
          </fieldset>
          {error && <p role="alert">{error}</p>}
          {!indoors && catalog && !catalog.amap_ready && (
            <p role="status">
              Driving is unavailable. Set AMAP_WEB_SERVICE_KEY in .env and
              restart with offline mode off.
            </p>
          )}
        </form>
        <section className="planner-preview">
          {!result ? (
            <div className="planner-intro">
              <Box size={36} />
              <h3>
                {indoors
                  ? "Entrance to gate"
                  : needsDestination
                    ? "Home to drop-off"
                    : "Home to gate"}
              </h3>
              <p>
                {catalog?.status === "invalid"
                  ? "Terminal data failed validation. Check the manifest and GLB files."
                  : needsDestination
                    ? "Only the driving leg is available. No verified airport entrance is connected."
                    : "Choose an entrance and gate to view your route across floors."}
              </p>
              <small>This preview won’t change your trip.</small>
            </div>
          ) : (
            <>
              <div className="planner-tabs">
                {result.outdoor && (
                  <button
                    aria-pressed={floor === "@road"}
                    onClick={() => level("@road")}
                  >
                    Drive · {mins(result.outdoor.duration_s)}
                  </button>
                )}
                {floors.map((f) => (
                  <button
                    key={f.id}
                    aria-pressed={floor === f.id}
                    onClick={() => level(f.id)}
                  >
                    {f.id} · {f.name}
                  </button>
                ))}
              </div>
              <div className="planner-model">
                {floor === "@road" && result.outdoor ? (
                  <DriveLine drive={result.outdoor} />
                ) : (
                  result.indoor && (
                    <Scene
                      view={{
                        floor,
                        url:
                          "/api/v2/maps/" +
                          catalog?.map_version +
                          "/" +
                          floor +
                          ".glb",
                      }}
                      overlay={floorRoute(
                        result.indoor.segments,
                        floor,
                        gateName,
                      )}
                    />
                  )
                )}
              </div>
              <div className="planner-summary">
                {result.outdoor && (
                  <p>
                    Amap · {(result.outdoor.distance_m / 1000).toFixed(1)} km ·{" "}
                    {mins(result.outdoor.duration_s)} driving
                  </p>
                )}
                {result.handoff && result.outdoor && (
                  <p>
                    Transfer · {mins(result.handoff.transfer_s)} · Enter at{" "}
                    {localTime(result.handoff.indoor_start)}
                  </p>
                )}
                {result.indoor && (
                  <p>
                    {catalog?.status === "training" ? "Training model · " : ""}
                    {gateName} · {Math.round(result.indoor.distance_m)} m ·{" "}
                    {mins(result.indoor.duration_s)} indoors
                  </p>
                )}
                {result.outdoor && !result.indoor && (
                  <p>
                    Drop-off · {localTime(result.movement_end)} (China time)
                  </p>
                )}
                <small>
                  Movement only · Excludes queues, service and boarding time.
                </small>
              </div>
            </>
          )}
        </section>
      </div>
    </dialog>,
    document.body,
  );
}
