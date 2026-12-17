import React, { useEffect, useRef, useState } from "react";
import { Accessibility, X, Check, SlidersHorizontal } from "lucide-react";
import { State, Profile, Send, Geometry, Activity } from "./model";

export function Settings({
  s,
  g,
  send,
  close,
}: {
  s: State;
  g: Geometry;
  send: Send;
  close: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [p, edit] = useState(s.preview || s.profile);
  const { catalog } = s;
  const live = s.mode === "live";
  useEffect(() => modal.current?.showModal(), []);
  const set = (k: keyof Profile, v: string | number | boolean) => edit({ ...p, [k]: v });
  function select(k: keyof Profile, label: string, choices: Record<string, string>) {
    return (
      <label>
        {label}
        <select
          disabled={live && k !== "prefer"}
          value={String(p[k])}
          onChange={(e) => set(k, e.target.value)}
        >
          {Object.entries(choices).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
    );
  }
  function number(k: keyof Profile, label: string, max: number, min = 0, step = 1) {
    return (
      <label>
        {label}
        <input
          type="number"
          required
          min={min}
          max={max}
          step={step}
          value={String(p[k])}
          onChange={(e) => set(k, e.target.value === "" ? "" : +e.target.value)}
        />
      </label>
    );
  }
  function check(k: keyof Profile, label: string) {
    return (
      <label className="check">
        <input
          type="checkbox"
          disabled={(live && ["bag", "online"].includes(k)) || (k === "step_free" && p.wheelchair)}
          checked={!!p[k] || (k === "step_free" && p.wheelchair)}
          onChange={(e) => set(k, e.target.checked)}
        />
        {label}
      </label>
    );
  }
  const place = (id: string) =>
    g.facilities[id].floor_id + " · " + g.facilities[id].name + " " + id;
  const automatic: Record<string, string> = {};
  for (const k of catalog.stops) {
    const f = g.facilities[k];
    if (!automatic[f.type]) automatic[f.type] = f.name;
  }
  const activityName = (a: Activity) =>
    a.facility_id ? place(a.facility_id) : automatic[a.type || ""] || "Choose a stop";
  const assistance = catalog.stops.find((id) => g.facilities[id].type === "access");
  function addStop(facility = "") {
    let n = p.activities.length + 1;
    while (p.activities.some((a) => a.id === "visit" + n)) n++;
    edit({
      ...p,
      activities: [
        ...p.activities,
        {
          id: "visit" + n,
          facility_id: facility,
          duration_min: facility ? 0 : 10,
          required: true,
          priority: 5,
          after: [],
          before: [],
        },
      ],
    });
  }
  function replace(index: number, patch: Partial<Activity>) {
    edit({
      ...p,
      activities: p.activities.map((a, i) => (i === index ? { ...a, ...patch } : a)),
    });
  }
  function remove(id: string) {
    edit({
      ...p,
      activities: p.activities
        .filter((a) => a.id !== id)
        .map((a) => ({
          ...a,
          after: a.after.filter((x) => x !== id),
          before: a.before.filter((x) => x !== id),
        })),
    });
  }
  const tasks: Record<string, string> = {};
  if (!p.online) tasks.checkin = "Check-in";
  if (p.bag) tasks.bag = "Bag drop";
  tasks.security = "Security";
  if (catalog.flights[p.flight].requires_border) tasks.border = "Passport control";
  p.activities.forEach((a, i) => (tasks[a.id] = i + 1 + " · " + activityName(a)));
  return (
    <dialog ref={modal} onCancel={close} aria-label="Edit trip">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send("profile", p);
          close();
        }}
      >
        <div className="row">
          <h2>
            <SlidersHorizontal />
            Edit trip
          </h2>
          <button className="plain" type="button" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        <p>
          {live
            ? "Only the remaining route will change. Completed steps stay on record."
            : "Adjust your flight, arrival and preferences to recalculate the route."}
        </p>
        <div className="mobility">
          <label>
            <Accessibility aria-hidden="true" />
            <strong>Wheelchair</strong>
            <input
              type="checkbox"
              checked={p.wheelchair}
              onChange={(e) => set("wheelchair", e.target.checked)}
              aria-describedby="wheelchair-help"
            />
          </label>
          <small id="wheelchair-help">Use step-free paths and accessible lifts only.</small>
          {p.wheelchair &&
            assistance &&
            !s.done.includes("security") &&
            !p.activities.some((a) => a.type === "access" || a.facility_id === assistance) && (
              <button type="button" className="plain blue" onClick={() => addStop(assistance)}>
                + Add assistance stop · {g.facilities[assistance].floor_id} {assistance}
              </button>
            )}
        </div>
        <div className="fields">
          {select(
            "flight",
            "Flight",
            Object.fromEntries(
              Object.values(catalog.flights).map((f) => [
                f.id,
                f.number + " · " + f.destination + " " + f.departure,
              ]),
            ),
          )}
          {select("scenario", "Crowd levels", catalog.scenarios)}
          {select(
            "origin",
            "Starting point",
            Object.fromEntries(catalog.origins.map((k) => [k, place(k)])),
          )}
          <label>
            Airport arrival
            <input
              type="time"
              min={catalog.start}
              max={catalog.end}
              required
              value={p.start}
              disabled={live}
              onChange={(e) => set("start", e.target.value)}
            />
          </label>
          {number("speed", "Travel speed (m/s)", 2, 0.5, 0.05)}
          {select("prefer", "Route preference", {
            time: "Fastest route",
            walk: "Less walking",
            wait: "Shorter lines",
          })}
          {number("buffer", "Gate buffer (min)", 120)}
          {check("strict_buffer", "Require this buffer")}
          {check("bag", "Checking a bag")}
          {check("online", "Checked in online")}
          {check("step_free", "Step-free route")}
        </div>
        <div className="row activity-header">
          <h3>Stops along the way</h3>
          <button type="button" className="blue" onClick={() => addStop()}>
            + Add stop
          </button>
        </div>
        <p>Enter time at each stop. Walking, queues and service time are added automatically.</p>
        {p.activities.map((a, i) => {
          const fixed =
            live &&
            (s.done.includes(a.id) ||
              s.plan.steps.some((st) => st.activity_ids.includes(a.id) && st.arrival <= s.now));
          const duration = a.duration_min;
          return (
            <fieldset className="activity" key={a.id} disabled={fixed}>
              <div className="row">
                <b>Stop {i + 1}</b>
                <button type="button" className="plain blue" onClick={() => remove(a.id)}>
                  Remove
                </button>
              </div>
              <div className="fields">
                <label>
                  Location
                  <select
                    required
                    value={a.facility_id || a.type || ""}
                    onChange={(e) =>
                      replace(
                        i,
                        catalog.stops.includes(e.target.value)
                          ? { facility_id: e.target.value, type: undefined }
                          : { type: e.target.value, facility_id: undefined },
                      )
                    }
                  >
                    <option value="" disabled>
                      Choose a location
                    </option>
                    <optgroup label="Choose by category">
                      {Object.entries(automatic).map(([type, name]) => (
                        <option value={type} key={type}>
                          {name} · Any location
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Specific location">
                      {catalog.stops.map((k) => (
                        <option key={k} value={k}>
                          {place(k)}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </label>
                <label>
                  Stay (min)
                  <input
                    type="number"
                    required
                    min={0}
                    max={1440}
                    value={duration}
                    onChange={(e) =>
                      replace(i, {
                        duration_min: +e.target.value,
                        min_duration_min: undefined,
                        max_duration_min: undefined,
                      })
                    }
                  />
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={a.required}
                    onChange={(e) => replace(i, { required: e.target.checked })}
                  />
                  Required stop
                </label>
              </div>
              <details>
                <summary>Timing and order</summary>
                <div className="fields">
                  {(["after", "before"] as const).map((order) => (
                    <label key={order}>
                      {order === "after" ? "After" : "Before"}
                      <select
                        value={a[order][0] || ""}
                        onChange={(e) =>
                          replace(i, {
                            [order]: e.target.value ? [e.target.value] : [],
                          })
                        }
                      >
                        <option value="">Any time</option>
                        {Object.entries(tasks)
                          .filter(([id]) => id !== a.id)
                          .map(([id, label]) => (
                            <option key={id} value={id}>
                              {label}
                            </option>
                          ))}
                      </select>
                      {a[order].length > 1 && (
                        <small>
                          Also includes {a[order].slice(1).join(", ")}. Changes replace this group.
                        </small>
                      )}
                    </label>
                  ))}
                  <label>
                    Minimum stay (min)
                    <input
                      type="number"
                      required
                      min={0}
                      max={duration}
                      value={a.min_duration_min ?? duration}
                      onChange={(e) => replace(i, { min_duration_min: +e.target.value })}
                    />
                  </label>
                  <label>
                    Priority (1–10)
                    <input
                      type="number"
                      required
                      min={1}
                      max={10}
                      value={a.priority}
                      onChange={(e) => replace(i, { priority: +e.target.value })}
                    />
                  </label>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={!!a.time_window}
                      onChange={(e) =>
                        replace(i, {
                          time_window: e.target.checked
                            ? {
                                start: p.start,
                                end: catalog.flights[p.flight].scan,
                              }
                            : null,
                        })
                      }
                    />
                    Set a time window
                  </label>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={!!a.can_overlap}
                      onChange={(e) => replace(i, { can_overlap: e.target.checked })}
                    />
                    Allow overlap here
                  </label>
                  {a.time_window &&
                    (["start", "end"] as const).map((k) => (
                      <label key={k}>
                        {k === "start" ? "Earliest start" : "Latest finish"}
                        <input
                          required
                          type="time"
                          value={a.time_window![k]}
                          onChange={(e) =>
                            replace(i, {
                              time_window: {
                                ...a.time_window!,
                                [k]: e.target.value,
                              },
                            })
                          }
                        />
                      </label>
                    ))}
                </div>
              </details>
            </fieldset>
          );
        })}
        <div className="actions">
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button className="primary">
            <Check />
            Update plan
          </button>
        </div>
      </form>
    </dialog>
  );
}
