import { tr } from "../language";
import { useEffect, useRef, useState } from "react";
import { ApiError, request } from "../model";
import type { Proposal, Reply } from "./Advisor";
import type { Position, Stock } from "./equipment";
import type { useLive } from "./live";
import type { Overlay } from "../navigation/Scene";
import {
  china,
  local,
  timed,
  tripInput,
  type Settings,
  type Result,
  type Selection,
} from "./trip";

class UnverifiedRoute extends Error {}

type Live = ReturnType<typeof useLive>;
export type CoffeeOption =
  | { minutes: number; error: string }
  | {
      minutes: number;
      token: string;
      elapsed_s: number;
      approach_s: number;
      arrival_at: string;
      margin_s: number;
    };
type Change = {
  equipment_station?: string;
  gate_event?: string;
  flight_delay_min?: number;
  traffic_event?: "default" | "busy";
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
  accept: (
    settings: Settings,
    shops: Selection[],
    result: Result,
    flightUpdate: boolean,
  ) => void,
) {
  const [busy, wait] = useState(false);
  const [notice, announce] = useState("");
  const initialHold = useRef(false);
  const [dragging, dragActive] = useState(false);
  const [stale, setStale] = useState<Result>();
  const recovered = useRef<{ source: Result; verified: Replacement }>();
  const cutoff = china(settings.cutoff_at);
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
  const lock = useRef<string>();
  useEffect(() => {
    // A slow request or a drag from the previous run cannot lock a replay.
    lock.current = undefined;
    wait(false);
    dragActive(false);
    announce("");
  }, [journeyId]);
  function ensureCurrent() {
    if (key !== latest.current)
      throw Error(
        tr(
          "行程已经变化，请重新试算。",
          "Your route changed. Request a fresh estimate.",
        ),
      );
  }
  useEffect(() => {
    recovered.current = undefined;
    setStale(undefined);
  }, [result, journeyId]);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => announce(""), 4400);
    return () => clearTimeout(id);
  }, [notice]);

  const indoorCursor =
    result &&
    live.active &&
    (live.phase === "indoor" || live.phase === "arrived") &&
    traveler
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
  const progress = live.phase === "indoor" ? indoorCursor : undefined;
  // Ask and move with the exact route the server signed. Recovery is limited
  // to a verified copy of this route, never a fresh plan from the entrance.
  async function submit(
    action:
      | "ask"
      | "recalculate"
      | "coffee-options"
      | "equipment/pickup"
      | "equipment/return",
    body: object,
  ) {
    ensureCurrent();
    // Only flight updates may extend an already completed route.
    const progress =
      live.phase === "indoor" ||
      (action === "recalculate" &&
        ("gate_event" in body || "flight_delay_min" in body))
        ? indoorCursor
        : undefined;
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
        tr(
          "当前路线无法安全恢复，已停在原位。请重新规划本次行程。",
          "This route could not be restored. Plan again from here.",
        ),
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
    ensureCurrent();
    recovered.current = { source: result, verified };
    try {
      return await transmit(verified);
    } catch (e) {
      if (e instanceof ApiError && e.status === 409 && e.routeStale)
        throw cannotResume();
      throw e;
    }
  }

  async function replace(
    change: Change,
    holdAfter = !!change.drop,
    requireOnTime = false,
    transaction?: {
      station_id: string;
      loan_id?: string;
      committed: (stock: Stock) => void;
    },
  ) {
    ensureCurrent();
    if (lock.current || !result)
      throw Error(
        tr("正在更新行程，请稍候。", "Updating your trip. Please wait."),
      );
    if (
      live.active &&
      live.phase === "arrived" &&
      !change.gate_event &&
      !change.flight_delay_min
    )
      throw Error(
        tr(
          "已经到达登机口，请结束 Live 后重新规划。",
          "You have reached the gate. End Live to start a new plan.",
        ),
      );
    lock.current = key;
    wait(true);
    if (live.active) live.setHolding(true);
    try {
      // Keep the signed position locked across the stock update and the
      // subsequent lift-aware route. Never restart planning at the entrance.
      if (transaction) {
        const { station_id, loan_id, committed } = transaction;
        if (!progress || !live.blocked || station_id !== live.stationId)
          throw Error(tr("请到站后再确认。", "Reach the station first."));
        committed(
          await submit(loan_id ? "equipment/return" : "equipment/pickup", {
            station_id,
            loan_id,
          }),
        );
        ensureCurrent();
      }
      const reply: Replacement = await submit("recalculate", change);
      ensureCurrent();
      const { trip, result: next } = reply;
      if (
        requireOnTime &&
        progress &&
        live.readClock() +
          (next.schedule.elapsed_s - progress.spent_s) * 1000 >=
          cutoff
      )
        throw Error(
          tr(
            "时间已变化，这个安排无法在截止前到口。",
            "Time has moved on. This option misses boarding.",
          ),
        );
      const nextSettings: Settings = {
        ...settings,
        gate: trip.gate,
        ...(change.flight_delay_min
          ? {
              cutoff_at: local(Date.parse(trip.cutoff_at)),
              cutoff_estimate_min: undefined,
            }
          : {}),
        island: trip.island || undefined,
        step_free: trip.step_free,
        stairs: trip.stairs,
        bag: trip.bag,
        online: trip.online,
        buffer_min: trip.buffer_min,
        traffic: trip.traffic,
        pack_min: trip.pack_min,
        stops: trip.stops,
      };
      if (live.active)
        live.anchor(
          timed(next.stages),
          progress ? live.indoor + progress.spent_s : live.spent,
          holdAfter,
        );
      accept(
        nextSettings,
        trip.shops,
        { ...next, signedInput: trip },
        !!(change.gate_event || change.flight_delay_min),
      );
      if (transaction || change.equipment_station) {
        announce(
          transaction
            ? transaction.loan_id
              ? tr("已归还 · 已更新剩余路线", "Returned · Route updated")
              : tr("已领取 · 换层优先走直梯", "Picked up · Lifts prioritised")
            : live.running
              ? tr(
                  "前往取还点 · 到站自动停步",
                  "Heading to the station · Stops on arrival",
                )
              : tr(
                  "路线已更新 · 请继续时间以步行到站",
                  "Route updated · Run the clock to walk there",
                ),
        );
        return;
      }
      if (change.gate_event || change.flight_delay_min) {
        announce("");
        return;
      }
      announce(
        change.drop
          ? tr(
              "已从新位置重新规划，点「继续赶路」出发",
              "Route updated. Resume walking when ready.",
            )
          : change.finish_stop
            ? tr("已结束停留，继续赶路", "Stop complete. Walking resumed.")
            : tr("已更新路线 · ", "Route updated · ") + trip.gate,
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
      if (lock.current === key) {
        lock.current = undefined;
        wait(false);
      }
    }
  }
  function direct(change: Change) {
    replace(change).catch((e) => {
      if (key === latest.current)
        announce(
          e instanceof TypeError
            ? tr("暂时无法更新，请重试。", "Update failed. Try again.")
            : e.message,
        );
    });
  }
  async function confirm(proposal: Proposal) {
    ensureCurrent();
    if (proposal.action === "hold" || proposal.action === "resume") {
      live.setHolding(proposal.action === "hold");
      announce(
        proposal.action === "hold"
          ? tr("已停留 · 时间继续流动", "Staying here · Clock running")
          : tr("已继续赶路", "Walking resumed"),
      );
      return;
    }
    await replace({ proposal: proposal.token });
  }
  const drag: Partial<Overlay> =
    !busy && progress && !live.blocked
      ? {
          onDragStart: () => {
            if (key !== latest.current) return;
            dragActive(true);
            initialHold.current = live.holding;
            live.setHolding(true);
            announce("");
          },
          onDragCancel: () => {
            if (key !== latest.current) return;
            dragActive(false);
            live.setHolding(initialHold.current);
          },
          onDrop: (x, z) => {
            if (key !== latest.current) return;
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
    visitStation: (equipment_station?: string) =>
      replace({ equipment_station }),
    confirmStation: (
      station_id: string,
      loan_id: string | undefined,
      committed: (stock: Stock) => void,
    ) => replace({}, false, false, { station_id, loan_id, committed }),
    delayFlight: (minutes: number) =>
      replace({ flight_delay_min: minutes }, live.holding),
    changeGate: (gate: string, hold: boolean) =>
      replace({ gate_event: gate }, hold),
    changeTraffic: (traffic_event: "default" | "busy") =>
      replace({ traffic_event }, live.holding),
    compareCoffee: (
      pack_min: 0 | 3 = 0,
    ): Promise<{ options: CoffeeOption[] }> =>
      submit("coffee-options", { pack_min }),
    chooseCoffee: (token: string, hold: boolean) =>
      replace({ proposal: token }, hold, true),
    drag,
    confirm,
    finish: () => direct({ finish_stop: true }),
  };
}
