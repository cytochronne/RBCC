import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { Maximize, Minus, Plus } from "lucide-react";
import type { Floor, P, Plan } from "../indoor/plan";
import { corridors, floorOutline } from "../indoor/terminal";
import type { Overlay, Pin } from "../navigation/Scene";
import "./floor-map.css";

type Props = {
  floor: Floor;
  model: Pick<Plan, "points" | "areas">;
  overlay: Overlay;
  onPick: (id: string) => void;
  focusPoint?: number[];
};
type Camera = { x: number; z: number; zoom: number };
type Box = { x: number; y: number; w: number; h: number };

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));
const aisles = corridors.map(([a, b]) => `M${a}L${b}`).join("");
const top = 55,
  bottom = 32;
const maxZoom = 10;

function geometry(floor: Floor) {
  const points = floorOutline(floor);
  const xs = points.map((p) => p[0]),
    zs = points.map((p) => p[1]);
  const left = Math.min(...xs),
    right = Math.max(...xs);
  const near = Math.min(...zs),
    far = Math.max(...zs);
  return {
    outline: points.join(" "),
    left,
    right,
    near,
    far,
    fit: { x: (left + right) / 2, z: (near + far) / 2, zoom: 1 },
  };
}

// Bounds and label spacing are screen pixels, independent of world zoom.
function place(
  pin: Pin,
  x: number,
  y: number,
  width: number,
  height: number,
  occupied: Box[],
) {
  const primary = (pin.priority ?? 0) > 0;
  const w = Math.min(
    width * 0.53,
    184,
    Array.from(pin.name).reduce(
      (n, c) => n + (c.charCodeAt(0) < 128 ? 8 : 13),
      18,
    ),
  );
  const h = primary ? 27 : 23;
  const cx = clamp(x - w / 2, 6, width - w - 6);
  const candidates = [
    [cx, y - h - 11],
    [cx, y + 11],
    [x + 13, y - h / 2],
    [x - w - 13, y - h / 2],
  ];
  for (const [a, b] of candidates) {
    if (a < 5 || a + w > width - 5 || b < top || b + h > height - bottom)
      continue;
    if (
      occupied.some(
        (r) =>
          a < r.x + r.w + 4 &&
          a + w + 4 > r.x &&
          b < r.y + r.h + 3 &&
          b + h + 3 > r.y,
      )
    )
      continue;
    const rect = { x: a, y: b, w, h };
    occupied.push(rect);
    return rect;
  }
}

export function FloorMap({ floor, model, overlay, onPick, focusPoint }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const shape = useMemo(() => geometry(floor), [floor]);
  const [[width, height], resize] = useState<P>([0, 0]);
  const [camera, setCamera] = useState(shape.fit);
  const current = useRef(camera);
  const frame = useRef(0);
  const pointers = useRef(new Map<number, P>());
  const centerX = width / 2,
    centerY = (height + top - bottom) / 2;
  const fitScale = Math.max(
    0.01,
    Math.min(
      (width - 36) / (shape.right - shape.left),
      (height - top - bottom - 28) / (shape.far - shape.near),
    ),
  );
  const scale = camera.zoom * fitScale;
  const offsetX = centerX - camera.x * scale,
    offsetY = centerY - camera.z * scale;
  const [fx, , fz] = focusPoint ?? [];

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([{ contentRect: r }]) =>
      resize([r.width, r.height]),
    );
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);

  const move = useCallback(
    (target: Camera, smooth = false) => {
      cancelAnimationFrame(frame.current);
      const start = current.current;
      const end = {
        x: clamp(target.x, shape.left, shape.right),
        z: clamp(target.z, shape.near, shape.far),
        zoom: target.zoom,
      };
      function apply(next: Camera) {
        current.current = next;
        setCamera(next);
      }
      if (
        !smooth ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return apply(end);
      const begin = performance.now();
      function update(now: number) {
        const t = 1 - (1 - clamp((now - begin) / 230, 0, 1)) ** 3;
        apply({
          x: start.x + (end.x - start.x) * t,
          z: start.z + (end.z - start.z) * t,
          zoom: start.zoom + (end.zoom - start.zoom) * t,
        });
        if (t < 1) frame.current = requestAnimationFrame(update);
      }
      frame.current = requestAnimationFrame(update);
    },
    [shape],
  );

  useLayoutEffect(() => {
    pointers.current.clear();
    move(shape.fit);
    return () => cancelAnimationFrame(frame.current);
  }, [shape, move]);
  useLayoutEffect(() => {
    if (fx != null && fz != null)
      move({ x: fx, z: fz, zoom: Math.max(2.7, current.current.zoom) }, true);
  }, [fx, fz, move]);

  // Keep the world point under the pointer fixed while zooming or pinching.
  const adjust = useCallback(
    (
      factor: number,
      dx = 0,
      dy = 0,
      anchorX = 0,
      anchorY = 0,
      smooth = false,
    ) => {
      const start = current.current;
      const zoom = clamp(start.zoom * factor, 0.8, maxZoom);
      const oldScale = start.zoom * fitScale,
        newScale = zoom * fitScale;
      move(
        {
          x: start.x + anchorX / oldScale - (anchorX + dx) / newScale,
          z: start.z + anchorY / oldScale - (anchorY + dy) / newScale,
          zoom,
        },
        smooth,
      );
    },
    [fitScale, move],
  );

  useLayoutEffect(() => {
    const el = host.current!;
    function wheel(e: WheelEvent) {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      adjust(
        Math.exp(-clamp(delta, -160, 160) * 0.002),
        0,
        0,
        e.clientX - rect.left - centerX,
        e.clientY - rect.top - centerY,
      );
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [adjust, centerX, centerY]);

  function drag(e: PointerEvent<SVGSVGElement>) {
    const pts = pointers.current,
      old = pts.get(e.pointerId);
    if (!old) return;
    const next: P = [e.clientX, e.clientY];
    pts.set(e.pointerId, next);
    const dx = next[0] - old[0],
      dy = next[1] - old[1];
    if (pts.size === 1) return adjust(1, dx, dy);
    const other = [...pts.values()].find((p) => p !== next)!;
    const dist = (p: P) => Math.hypot(other[0] - p[0], other[1] - p[1]);
    const rect = e.currentTarget.getBoundingClientRect();
    if (dist(old) > 2)
      adjust(
        dist(next) / dist(old),
        dx / 2,
        dy / 2,
        (old[0] + other[0]) / 2 - rect.left - centerX,
        (old[1] + other[1]) / 2 - rect.top - centerY,
      );
  }

  const pins = useMemo(() => {
    const items: Pin[] = [...overlay.pins];
    // Allow the caller to replace a catalog label with an itinerary action.
    for (const p of model.points) {
      if (
        p.f !== floor ||
        p.kind === "duty" || // Only the current catalog locates duty-free shopping.
        (!p.label && !["door", "train", "bus"].includes(p.kind))
      )
        continue;
      if (
        items.some(
          (pin) =>
            pin.id === p.id ||
            Math.hypot(pin.point[0] - p.x, pin.point[2] - p.z) < 0.25,
        )
      )
        continue;
      items.push({
        point: [p.x, 0, p.z],
        name: p.label ?? p.name,
        priority: ["security", "gate", "door", "train", "bus"].includes(p.kind)
          ? -1
          : -2,
      });
    }
    return items.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  }, [floor, model.points, overlay.pins]);
  const route = overlay.lines
    .filter((line) => line.length > 1)
    .map((line) => "M" + line.map(([x, , z]) => x + "," + z).join("L"))
    .join("");
  const occupied: Box[] = [{ x: width - 141, y: height - 57, w: 141, h: 57 }];
  // On narrow screens the attribution moves up above the controls.
  if (width <= 630) occupied.push({ x: 6, y: height - 74, w: 160, h: 20 });
  const traveler = overlay.traveler;
  if (traveler)
    occupied.push({
      x: offsetX + traveler[0] * scale - 8,
      y: offsetY + traveler[2] * scale - 8,
      w: 16,
      h: 16,
    });
  // Keep the route itself readable, even through the check-in labels.
  for (const path of overlay.lines) {
    for (let i = 1; i < path.length; i++) {
      const [x, , z] = path[i - 1],
        [u, , v] = path[i];
      occupied.push({
        x: offsetX + Math.min(x, u) * scale - 4,
        y: offsetY + Math.min(z, v) * scale - 4,
        w: Math.abs(x - u) * scale + 8,
        h: Math.abs(z - v) * scale + 8,
      });
    }
  }
  const dots = [];
  const labels = [];
  let ambient = Math.max(
    4,
    Math.floor((width * (height - top - bottom)) / 20000),
  );
  for (const [i, pin] of pins.entries()) {
    const x = offsetX + pin.point[0] * scale,
      y = offsetY + pin.point[2] * scale;
    if (x < 0 || x > width || y < top || y > height - bottom) continue;
    const primary = (pin.priority ?? 0) > 0;
    const background = (pin.priority ?? 0) < 0;
    const key = pin.id ?? pin.name + i;
    const box =
      background && ambient <= 0
        ? null
        : place(pin, x, y, width, height, occupied);
    if (primary || box || !background)
      dots.push(
        <span
          key={key}
          className={primary ? "fm-dot fm-active" : "fm-dot"}
          style={{ left: x, top: y }}
        />,
      );
    if (!box) continue;
    if (background) ambient--;
    const style = { left: box.x, top: box.y, width: box.w, height: box.h };
    const className = primary
      ? "fm-caption fm-active"
      : background
        ? "fm-caption fm-ambient"
        : "fm-caption";
    labels.push(
      pin.id ? (
        <button
          type="button"
          key={key}
          className={className}
          style={style}
          title={pin.name}
          onClick={() => onPick(pin.id!)}
        >
          {pin.name}
        </button>
      ) : (
        <span key={key} className={className} style={style}>
          {pin.name}
        </span>
      ),
    );
  }

  return (
    <div className="t2-floor-map" ref={host}>
      <svg
        tabIndex={0}
        aria-label={`${floor} 平面图，可拖动或使用方向键平移，按加减号缩放，按 0 复位`}
        onKeyDown={(e) => {
          const keys: Record<string, () => void> = {
            ArrowRight: () => adjust(1, -50),
            ArrowLeft: () => adjust(1, 50),
            ArrowUp: () => adjust(1, 0, 50),
            ArrowDown: () => adjust(1, 0, -50),
            "+": () => adjust(1.4),
            "=": () => adjust(1.4),
            "-": () => adjust(1 / 1.4),
            "0": () => move(shape.fit, true),
            Home: () => move(shape.fit, true),
          };
          if (Object.hasOwn(keys, e.key)) {
            e.preventDefault();
            keys[e.key]();
          }
        }}
        onPointerDown={(e) => {
          if (e.button !== 0 || pointers.current.size >= 2) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          pointers.current.set(e.pointerId, [e.clientX, e.clientY]);
        }}
        onPointerMove={drag}
        onLostPointerCapture={(e) => pointers.current.delete(e.pointerId)}
      >
        <g
          transform={`translate(${offsetX} ${offsetY}) scale(${scale})`}
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <polygon
            points={shape.outline}
            fill="#eef2f6"
            stroke="#afc0d3"
            strokeWidth={1.6}
            vectorEffect="non-scaling-stroke"
          />
          {(floor === "2F" || floor === "4F") && (
            <path d={aisles} fill="none" stroke="white" strokeWidth={6} />
          )}
          {model.areas
            .filter((a) => a.f === floor)
            .map((a) => (
              <rect
                key={a.id}
                x={a.x - a.w / 2}
                y={a.z - a.d / 2}
                width={a.w}
                height={a.d}
                rx={0.9}
                fill={
                  ["shop", "duty", "food", "cafe"].includes(a.kind)
                    ? "#f7e7ce"
                    : "#d6e2ed"
                }
                stroke="#b9c9da"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          {route && (
            <g fill="none">
              <path
                d={route}
                stroke="white"
                strokeWidth={8}
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={route}
                stroke="#79a7db"
                strokeWidth={3.5}
                vectorEffect="non-scaling-stroke"
              />
              {overlay.highlighted.length > 1 && (
                <path
                  d={
                    "M" +
                    overlay.highlighted.map(([x, , z]) => x + "," + z).join("L")
                  }
                  stroke="#1657e8"
                  strokeWidth={5}
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </g>
          )}
        </g>
      </svg>
      {dots}
      {labels}
      {traveler && (
        <span
          className="fm-traveler"
          aria-label="所选路段起点"
          role="img"
          style={{
            left: offsetX + traveler[0] * scale,
            top: offsetY + traveler[2] * scale,
          }}
        />
      )}
      <div className="fm-tools" role="group" aria-label="平面图控制">
        <button
          type="button"
          title="缩小"
          aria-label="缩小"
          onClick={() => adjust(1 / 1.5, 0, 0, 0, 0, true)}
        >
          <Minus />
        </button>
        <button
          type="button"
          title="放大"
          aria-label="放大"
          onClick={() => adjust(1.5, 0, 0, 0, 0, true)}
        >
          <Plus />
        </button>
        <button
          type="button"
          title="全层视图"
          aria-label="全层视图"
          onClick={() => move(shape.fit, true)}
        >
          <Maximize />
        </button>
      </div>
    </div>
  );
}
