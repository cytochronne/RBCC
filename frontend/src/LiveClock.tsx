import React, { useState, useEffect, useRef } from "react";
import {
  AlarmClock,
  Clock3,
  FastForward,
  Navigation,
  RotateCcw,
  X,
} from "lucide-react";
import { State, clock, seconds, speeds } from "./model";
import "./live-clock.css";

export function ClockBar({
  s,
  t,
  speed,
  rate,
  edit,
}: {
  s: State;
  t: number;
  speed: number;
  rate: (speed: number) => void;
  edit: () => void;
}) {
  const risk = s.timing;
  const elapsed = t - seconds(s.profile.start);
  const remaining = risk ? Math.max(0, Math.ceil(risk.cutoff - t)) : 0;
  const total = Math.max(1, elapsed + remaining);
  return (
    <div
      className={"live-clock " + (s.missed ? "missed" : (risk?.level ?? ""))}
    >
      <button
        aria-label="Set live time"
        title="Set live time or start over"
        onClick={edit}
      >
        <Clock3 />
        {clock(t, true)}
      </button>
      <div className="deadline-bar">
        {risk ? (
          <>
            <div>
              <span>
                {risk.label} · {clock(risk.cutoff)}
              </span>
              <b>
                {Math.floor(remaining / 60)}m{" "}
                {String(remaining % 60).padStart(2, "0")}s left
              </b>
            </div>
            <progress
              aria-label="Time to deadline"
              max={total}
              value={Math.max(0, elapsed)}
            />
          </>
        ) : (
          <b>
            {s.missed
              ? s.missed.label + " closed · " + clock(s.missed.at)
              : s.boarded
                ? "On board"
                : s.alert
                  ? "Route blocked"
                  : "Boarding"}
          </b>
        )}
      </div>
      {!s.boarded && (
        <select
          aria-label="Live speed"
          value={speed}
          onChange={(e) => rate(+e.target.value)}
        >
          {speeds.map((v) => (
            <option key={v} value={v}>
              {v}×
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

export function TimeDialog({
  s,
  speed,
  close,
  submit,
}: {
  s: State;
  speed: number;
  close: () => void;
  submit: (action: string, args: object, speed: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);
  const running = s.mode === "live";
  const [restart, reset] = useState(!!s.boarded || !!s.missed);
  const jump = running && !restart;
  const [value, change] = useState(
    running && !restart
      ? clock(Math.min(s.now + 300, seconds(s.catalog.end)))
      : s.profile.start,
  );
  const [rate, setRate] = useState(running ? speed : 30);
  const [after, fromDesk] = useState(false);
  const canStartAtDesk =
    !s.profile.online && (!s.profile.bag || s.profile.counter_bag);
  const desk = after && canStartAtDesk;
  const first =
    desk || (s.profile.online && !s.profile.bag)
      ? s.flight.scan
      : s.profile.online
        ? s.flight.bag
        : s.flight.checkin;
  const examples = desk ? [45, 35] : [40, 30, -1];
  return (
    <dialog
      className="time-dialog"
      aria-label="Live simulation time"
      ref={ref}
      onCancel={close}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (jump && seconds(value) <= s.now) return;
          submit(
            jump ? "jump" : running ? "restart_live" : "live",
            jump ? { time: value } : { start: value, after_counter: desk },
            rate,
          );
        }}
      >
        <div className="row">
          <h2>
            <AlarmClock /> {running ? "Live clock" : "Start live guidance"}
          </h2>
          <button
            className="plain"
            type="button"
            onClick={close}
            aria-label="Close clock"
          >
            <X />
          </button>
        </div>
        {running && !s.boarded && (
          <div className="clock-tabs">
            <button
              type="button"
              aria-pressed={jump}
              onClick={() => {
                reset(false);
                change(clock(Math.min(s.now + 300, seconds(s.catalog.end))));
              }}
            >
              Jump forward
            </button>
            <button
              type="button"
              aria-pressed={!jump}
              onClick={() => {
                reset(true);
                change(s.profile.start);
              }}
            >
              Start over
            </button>
          </div>
        )}
        <p>
          {jump
            ? (s.stationary
                ? "Stay here and advance the clock from "
                : "Advance along the route from ") +
              clock(s.now, true) +
              ". Airport updates and deadlines still apply."
            : running
              ? "This starts a new simulation and clears the current Live progress."
              : "Choose your starting time at the simulated airport."}
        </p>
        {!jump && canStartAtDesk && (
          <div className="clock-start">
            <label>
              Start from
              <select
                value={desk ? "desk" : "entry"}
                onChange={(e) => {
                  const late = e.target.value === "desk";
                  fromDesk(late);
                  change(
                    late
                      ? clock(seconds(s.flight.scan) - 45 * 60)
                      : s.profile.start,
                  );
                }}
              >
                <option value="entry">Airport entrance</option>
                <option value="desk">After late check-in · demo</option>
              </select>
            </label>
            {desk && (
              <p>
                Assume the airline has already accepted you and any checked bag.
                Start at the counter and race the gate cutoff.
              </p>
            )}
          </div>
        )}
        <div className="clock-inputs">
          <label>
            {jump ? "Jump to" : "Start time"}
            <input
              type="time"
              value={value}
              onChange={(e) => change(e.target.value)}
              required
              min={s.catalog.start}
              max={s.catalog.end}
            />
          </label>
          <label>
            Clock speed
            <select value={rate} onChange={(e) => setRate(+e.target.value)}>
              {speeds.map((v) => (
                <option key={v} value={v}>
                  {v}×
                </option>
              ))}
            </select>
          </label>
        </div>
        {!jump && (
          <div className="time-examples">
            {examples
              .map((n) => clock(seconds(first) - n * 60))
              .filter((t) => t >= s.catalog.start && t <= s.catalog.end)
              .map((time) => (
                <button
                  type="button"
                  key={time}
                  aria-pressed={value === time}
                  onClick={() => change(time)}
                >
                  {time}
                </button>
              ))}
          </div>
        )}
        <div className="time-limits">
          {!s.profile.online && !desk && (
            <span>
              Check-in <b>{s.flight.checkin}</b>
            </span>
          )}
          {s.profile.bag && !desk && (
            <span>
              Bag drop <b>{s.flight.bag}</b>
            </span>
          )}
          <span>
            Gate closes <b>{s.flight.scan}</b>
          </span>
        </div>
        {jump && seconds(value) <= s.now && (
          <p role="alert">Choose a later time or use Start over.</p>
        )}
        <button
          disabled={!value || (jump && seconds(value) <= s.now)}
          className="primary entry-action"
        >
          {jump ? (
            <>
              <FastForward />
              Jump to time
            </>
          ) : running ? (
            <>
              <RotateCcw />
              Restart Live
            </>
          ) : (
            <>
              <Navigation />
              Start Live
            </>
          )}
        </button>
      </form>
    </dialog>
  );
}
