import { useEffect, useRef, useState } from "react";
import {
  Crosshair,
  Hand,
  Layers,
  LoaderCircle,
  Maximize,
  Minus,
  Plus,
  Route,
} from "lucide-react";
import type { Geometry } from "../model";
import "./camera.css";

export type Pin = {
  point: number[];
  name: string;
  id?: string;
  priority?: number;
};
export type Overlay = { lines: number[][][]; pins: Pin[]; traveler?: number[] };
export type View = {
  g?: Geometry;
  floor: string;
  url?: string;
  t2?: import("../indoor/plan").Plan;
  gate?: string;
  closed?: string[];
};
type Mode = "free" | "route" | "follow";
export type Engine = {
  update: (data: Overlay) => void;
  dispose: () => void;
  zoom: (factor: number) => void;
  pan: (enabled: boolean) => void;
  top: (enabled: boolean) => void;
  mode: (value: Mode) => void;
  focus: (point: number[]) => void;
};

export function Scene({
  view,
  overlay,
  onPick,
  back,
  focusPoint,
}: {
  view: View;
  overlay: Overlay;
  onPick?: (id: string) => void;
  back?: () => void;
  focusPoint?: number[];
}) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine>();
  const opening = view.t2 ? "正在打开白云 T2 楼层…" : "Opening 3D model…";
  const [status, setStatus] = useState(opening);
  const [error, setError] = useState("");
  const [attempt, retry] = useState(0);
  const [pan, setPan] = useState(false);
  const [top, setTop] = useState(false);
  const [mode, setMode] = useState<Mode>("free");
  const latest = useRef({ overlay, onPick, focusPoint, pan, top, mode });
  latest.current = { overlay, onPick, focusPoint, pan, top, mode };
  const { floor, url, g, t2, gate } = view;
  const closures = JSON.stringify(view.closed ?? []);
  const [x, y, z] = focusPoint ?? [];
  const hasRoute = overlay.lines.some((path) => path.length >= 2);
  const hasTraveler = !!overlay.traveler;

  useEffect(() => {
    const abort = new AbortController();
    const fail = (reason: string) => {
      if (abort.signal.aborted) return;
      engine.current?.dispose();
      engine.current = undefined;
      setError(reason);
    };
    const start = async () => {
      setError("");
      setStatus(opening);
      const { mount } = await import("./terminal-engine");
      if (abort.signal.aborted) return;
      const instance = await mount(
        host.current!,
        { floor, url, g, t2, gate, closed: JSON.parse(closures) },
        abort.signal,
        (id) => latest.current.onPick?.(id),
        setStatus,
        () => setMode("free"),
        fail,
      );
      if (abort.signal.aborted) {
        instance.dispose();
        return;
      }
      engine.current = instance;
      const state = latest.current;
      instance.update(state.overlay);
      instance.pan(state.pan);
      if (state.top) instance.top(true);
      if (state.focusPoint) instance.focus(state.focusPoint);
      else instance.mode(state.mode);
      setStatus("");
    };
    start().catch(() =>
      fail(
        t2
          ? "三维地图未能打开。请重试，或切至二维地图。"
          : "3D unavailable. Check the floor model and WebGL support.",
      ),
    );
    return () => {
      abort.abort();
      engine.current?.dispose();
      engine.current = undefined;
    };
  }, [floor, url, g, t2, gate, closures, attempt]);

  useEffect(() => engine.current?.update(overlay), [overlay]);
  useEffect(() => {
    if (x == null || y == null || z == null) return;
    setMode("free");
    engine.current?.focus([x, y, z]);
  }, [x, y, z, floor, url, g, t2, gate, closures]);
  useEffect(() => {
    if (
      (mode === "follow" && !hasTraveler) ||
      (mode === "route" && !hasRoute)
    ) {
      setMode("free");
      engine.current?.mode("free");
    }
  }, [hasTraveler, hasRoute, mode]);

  function changeMode(next: Mode) {
    setMode(next);
    engine.current?.mode(next);
  }
  return (
    <>
      <div ref={host} className="scene-host" aria-label="3D terminal model" />
      {error || status ? (
        <div className="scene-status" role="status">
          {!error && (
            <LoaderCircle className="camera-spinner" aria-hidden="true" />
          )}
          {error || status}
          {error && (
            <div className="camera-recovery">
              <button
                type="button"
                onClick={() => retry((n) => n + 1)}
                aria-label="Retry 3D"
              >
                {t2 ? "重新加载" : "Retry 3D"}
              </button>
              {back && (
                <button type="button" onClick={back} aria-label="Return to 2D">
                  {t2 ? "返回二维地图" : "Return to 2D"}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div
          className="camera-toolbar"
          role="group"
          aria-label="3D camera"
          lang={t2 ? "zh-CN" : "en"}
        >
          {hasTraveler && (
            <button
              type="button"
              title={t2 ? "跟随旅客" : "Follow traveler"}
              aria-label="Follow traveler"
              aria-pressed={mode === "follow"}
              onClick={() => changeMode(mode === "follow" ? "free" : "follow")}
            >
              <Crosshair /> <span>{t2 ? "跟随" : "Follow"}</span>
            </button>
          )}
          {hasRoute && (
            <button
              type="button"
              title={t2 ? "查看完整路线" : "Fit route"}
              aria-label="Fit route"
              onClick={() => changeMode("route")}
            >
              <Route /> <span>{t2 ? "全路线" : "Fit route"}</span>
            </button>
          )}
          <button
            type="button"
            title={t2 ? "俯视楼层" : "Top view"}
            aria-label="Top view"
            aria-pressed={top}
            onClick={() => {
              setTop(!top);
              engine.current?.top(!top);
            }}
          >
            <Layers /> <span>{t2 ? "俯视" : "Top"}</span>
          </button>
          <button
            type="button"
            title={t2 ? "平移地图" : "Pan map"}
            aria-label="Pan map"
            aria-pressed={pan || top}
            onClick={() => {
              if (top) {
                setTop(false);
                setPan(false);
                engine.current?.top(false);
                engine.current?.pan(false);
                return;
              }
              setPan(!pan);
              engine.current?.pan(!pan);
            }}
          >
            <Hand /> <span>{t2 ? "平移" : "Pan"}</span>
          </button>
          <button
            type="button"
            title={t2 ? "放大" : "Zoom in"}
            aria-label="Zoom in"
            onClick={() => engine.current?.zoom(1.3)}
          >
            <Plus />
          </button>
          <button
            type="button"
            title={t2 ? "缩小" : "Zoom out"}
            aria-label="Zoom out"
            onClick={() => engine.current?.zoom(1 / 1.3)}
          >
            <Minus />
          </button>
          <button
            type="button"
            title={t2 ? "恢复楼层全景" : "Reset 3D view"}
            aria-label="Reset 3D view"
            onClick={() => {
              setTop(false);
              setMode("free");
              setPan(false);
              engine.current?.zoom(0);
            }}
          >
            <Maximize />
          </button>
        </div>
      )}
    </>
  );
}
