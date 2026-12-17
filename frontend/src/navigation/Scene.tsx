import { useEffect, useRef, useState } from "react";
import { LocateFixed, Minus, Plus } from "lucide-react";
import type { Geometry } from "../model";

export type Pin = {
  point: number[];
  name: string;
  id?: string;
  priority?: number;
};
export type Overlay = { lines: number[][][]; pins: Pin[]; traveler?: number[] };
export type View = { g?: Geometry; floor: string; url?: string };
export type Engine = {
  update: (data: Overlay) => void;
  dispose: () => void;
  zoom: (factor: number) => void;
};

export function Scene({
  view,
  overlay,
  onPick,
  back,
}: {
  view: View;
  overlay: Overlay;
  onPick?: (id: string) => void;
  back?: () => void;
}) {
  const host = useRef<HTMLDivElement>(null),
    engine = useRef<Engine>();
  const latest = useRef({ overlay, onPick });
  latest.current = { overlay, onPick };
  const [status, set] = useState("Opening 3D model…");
  const { floor, url, g } = view;
  useEffect(() => {
    const abort = new AbortController();
    const start = async () => {
      set("Opening 3D model…");
      const { mount } = await import("./terminal-engine");
      if (abort.signal.aborted) return;
      const instance = await mount(
        host.current!,
        { floor, url, g },
        abort.signal,
        (id) => latest.current.onPick?.(id),
      );
      if (abort.signal.aborted) {
        instance.dispose();
        return;
      }
      engine.current = instance;
      instance.update(latest.current.overlay);
      set("");
    };
    start().catch(() => {
      if (!abort.signal.aborted)
        set("3D unavailable. Check the floor model and WebGL support.");
    });
    return () => {
      abort.abort();
      engine.current?.dispose();
      engine.current = undefined;
    };
  }, [floor, url, g]);
  useEffect(() => engine.current?.update(overlay), [overlay]);
  return (
    <>
      <div ref={host} className="scene-host" aria-label="3D terminal model" />
      {status ? (
        <div className="scene-status" role="status">
          {status}
          {back && status.includes("unavailable") && (
            <button onClick={back}>Return to 2D</button>
          )}
        </div>
      ) : (
        <div className="magnify tools">
          <button
            type="button"
            title="Zoom in"
            onClick={() => engine.current?.zoom(1.3)}
          >
            <Plus />
          </button>
          <button
            type="button"
            title="Zoom out"
            onClick={() => engine.current?.zoom(1 / 1.3)}
          >
            <Minus />
          </button>
          <button
            type="button"
            title="Reset 3D view"
            onClick={() => engine.current?.zoom(0)}
          >
            <LocateFixed />
          </button>
        </div>
      )}
    </>
  );
}
