import { useEffect, useRef, useState } from "react";
import { ApiError, request } from "../model";
import type { Proposal, Reply } from "./Advisor";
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

class UnverifiedRoute extends Error {}

type Live = ReturnType<typeof useLive>;
type Change = {
  drop?: [number, number];
  proposal?: string;
  finish_stop?: boolean;
};
type Replacement = {
  trip: ReturnType<typeof tripInput>;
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
  journeyId: number,
  accept: (settings: Settings, shops: Selection[], result: Result) => void,
) {
  const [busy, wait] = useState(false);
  const [notice, announce] = useState("");
  const initialHold = useRef(false);
  const [dragging, dragActive] = useState(false);
  const [stale, setStale] = useState<Result>();
  const recovered = useRef<{ source: Result; verified: Replacement }>();
  const key = [
    journeyId,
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
    recovered.current = undefined;
    setStale(undefined);
  }, [result, journeyId]);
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
  // Ask and move with the exact route the server signed. Recovery is limited
  // to a verified copy of this route, never a fresh plan from the entrance.
  async function submit(action: "ask" | "recalculate", body: object) {
    const path = "v2/t2/" + action;
    if (!result) return request(path, body);
    const original = {
      trip: result.signedInput ?? tripInput(settings, start, shops),
      result,
    };
    const signed =
      recovered.current?.source === result
        ? recovered.current.verified
        : original;
    const transmit = (route: Replacement) =>
      request(path, {
        ...body,
        trip: route.trip,
        progress: progress && {
          ...progress,
          stages: route.result.stages,
          route_sig: route.result.route_sig,
        },
      });
    try {
      return await transmit(signed);
    } catch (error) {
      if (
        !(error instanceof ApiError) ||
        error.status !== 409 ||
        !progress ||
        key !== latest.current ||
        (!error.routeStale &&
          (action !== "ask" || !error.message.includes("行程已变化")))
      ) {
        throw error;
      }
    }
    const cannotResume = () => {
      if (key === latest.current) {
        setStale(result);
        live.setHolding(true);
      }
      return new UnverifiedRoute(
        "当前路线无法安全恢复，已停在原位。请重新规划本次行程。",
      );
    };
    if (!signed.result.recovery_token) throw cannotResume();
    let verified: Replacement;
    try {
      verified = await request("v2/t2/recover", {
        trip: signed.trip,
        progress: {
          ...progress,
          stages: signed.result.stages,
          route_sig: signed.result.route_sig,
        },
        recovery_token: signed.result.recovery_token,
      });
    } catch (e) {
      if (e instanceof ApiError && (e.status === 409 || e.status === 422))
        throw cannotResume();
      throw e;
    }
    if (key !== latest.current) throw Error("行程已切换，已取消上次操作。");
    recovered.current = { source: result, verified };
    try {
      return await transmit(verified);
    } catch (e) {
      if (e instanceof ApiError && e.status === 409 && e.routeStale)
        throw cannotResume();
      throw e;
    }
  }

  async function replace(change: Change) {
    if (lock.current || !result) throw Error("正在更新行程，请稍候。");
    if (live.active && live.phase === "arrived")
      throw Error("已经到达登机口，请结束 Live 后重新规划。");
    lock.current = true;
    wait(true);
    if (live.active) live.setHolding(true);
    try {
      const reply: Replacement = await submit("recalculate", change);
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
      accept(nextSettings, trip.shops, { ...next, signedInput: trip });
      announce(
        change.drop
          ? "已从新位置重新规划，点「继续赶路」出发"
          : change.finish_stop
            ? "已结束停留，继续赶路"
            : "已更新路线 · " + trip.gate,
      );
    } catch (e) {
      if (
        key === latest.current &&
        live.active &&
        !change.drop &&
        !(e instanceof UnverifiedRoute)
      )
        live.setHolding(live.holding);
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
            dragActive(true);
            initialHold.current = live.holding;
            live.setHolding(true);
            announce("");
          },
          onDragCancel: () => {
            dragActive(false);
            live.setHolding(initialHold.current);
          },
          onDrop: (x, z) => {
            dragActive(false);
            direct({ drop: [x, z] });
          },
        }
      : {};
  return {
    busy: busy || dragging,
    dragging,
    notice,
    expired: !!result && stale === result,
    askRequest: (body: object): Promise<Reply> => submit("ask", body),
    progress,
    key,
    drag,
    confirm,
    finish: () => direct({ finish_stop: true }),
  };
}
