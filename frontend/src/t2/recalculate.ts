import { useEffect, useRef, useState } from "react";
import { request } from "../model";
import type { Proposal } from "./Advisor";
import type { Position } from "./equipment";
import type { useLive } from "./live";
import type { Overlay } from "../navigation/Scene";
import {
  timed,
  tripInput,
  type Settings,
  type Result,
  type Selection,
} from "./trip";

type Live = ReturnType<typeof useLive>;
type Change = {
  drop?: [number, number];
  proposal?: string;
  finish_stop?: boolean;
};
type Replacement = {
  trip: Pick<
    Settings,
    | "gate"
    | "island"
    | "step_free"
    | "stairs"
    | "bag"
    | "online"
    | "buffer_min"
    | "stops"
  > & { shops: Selection[] };
  result: Result;
};

export function useRecalculate(
  settings: Settings,
  start: number,
  shops: Selection[],
  result: Result | undefined,
  live: Live,
  traveler: Position | undefined,
  device: string | undefined,
  accept: (settings: Settings, shops: Selection[], result: Result) => void,
) {
  const [busy, wait] = useState(false);
  const [notice, announce] = useState("");
  const initialHold = useRef(false);
  const key = [
    result?.route_sig,
    live.active,
    live.seekRevision,
    live.phase === "arrived",
    device,
  ].join(":");
  const latest = useRef(key);
  latest.current = key;
  const lock = useRef(false);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => announce(""), 4400);
    return () => clearTimeout(id);
  }, [notice]);

  const progress =
    result && live.active && live.phase === "indoor" && traveler
      ? {
          spent_s: Math.max(0, Math.floor(live.spent - live.indoor)),
          delay_s: Math.max(
            0,
            Math.round((live.eta - start) / 1000 - result.schedule.elapsed_s),
          ),
          position: [traveler.x, traveler.z],
          stages: result.stages,
          route_sig: result.route_sig,
        }
      : undefined;
  async function replace(change: Change) {
    if (lock.current || !result) throw Error("正在更新行程，请稍候。");
    if (live.active && live.phase === "arrived")
      throw Error("已经到达登机口，请结束 Live 后重新规划。");
    lock.current = true;
    wait(true);
    if (live.active) live.setHolding(true);
    try {
      const reply: Replacement = await request("v2/t2/recalculate", {
        trip: tripInput(settings, start, shops),
        progress,
        ...change,
      });
      if (key !== latest.current) throw Error("行程已经变化，请重新试算。");
      const { trip, result: next } = reply;
      const nextSettings: Settings = {
        ...settings,
        gate: trip.gate,
        island: trip.island || undefined,
        step_free: trip.step_free,
        stairs: trip.stairs,
        bag: trip.bag,
        online: trip.online,
        buffer_min: trip.buffer_min,
        stops: trip.stops,
      };
      if (live.active)
        live.anchor(
          timed(next.stages),
          progress ? live.indoor + progress.spent_s : live.spent,
          !!change.drop,
        );
      accept(nextSettings, trip.shops, next);
      announce(
        change.drop
          ? "已从新位置重新规划，点「继续赶路」出发"
          : change.finish_stop
            ? "已结束停留，继续赶路"
            : "已更新路线 · " + trip.gate,
      );
    } catch (e) {
      if (key === latest.current && live.active)
        live.setHolding(change.drop ? initialHold.current : live.holding);
      throw e;
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  function direct(change: Change) {
    replace(change).catch((e) =>
      announce(e instanceof TypeError ? "暂时无法更新，请重试。" : e.message),
    );
  }
  async function confirm(proposal: Proposal) {
    if (proposal.action === "hold" || proposal.action === "resume") {
      live.setHolding(proposal.action === "hold");
      announce(
        proposal.action === "hold" ? "已停留 · 时间继续流动" : "已继续赶路",
      );
      return;
    }
    await replace({ proposal: proposal.token });
  }
  const drag: Partial<Overlay> =
    !busy && progress && !live.blocked
      ? {
          onDragStart: () => {
            initialHold.current = live.holding;
            live.setHolding(true);
            announce("");
          },
          onDragCancel: () => live.setHolding(initialHold.current),
          onDrop: (x, z) => direct({ drop: [x, z] }),
        }
      : {};
  return {
    busy,
    notice,
    progress,
    key,
    drag,
    confirm,
    finish: () => direct({ finish_stop: true }),
  };
}
