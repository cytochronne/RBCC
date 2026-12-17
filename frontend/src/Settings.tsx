import React, { useEffect, useRef, useState } from "react";
import { X, Check, SlidersHorizontal } from "lucide-react";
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
          disabled={live && ["bag", "online"].includes(k)}
          checked={!!p[k]}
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
    a.facility_id ? place(a.facility_id) : automatic[a.type || ""] || "待选择";
  function replace(index: number, patch: Partial<Activity>) {
    edit({ ...p, activities: p.activities.map((a, i) => (i === index ? { ...a, ...patch } : a)) });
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
  if (!p.online) tasks.checkin = "值机";
  if (p.bag) tasks.bag = "托运";
  tasks.security = "安检";
  if (catalog.flights[p.flight].requires_border) tasks.border = "出境检查";
  p.activities.forEach((a, i) => (tasks[a.id] = i + 1 + " · " + activityName(a)));
  return (
    <dialog ref={modal} onCancel={close} aria-label="调整行程">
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
            调整行程
          </h2>
          <button className="plain" type="button" aria-label="关闭" onClick={close}>
            <X />
          </button>
        </div>
        <p>
          {live
            ? "仅重新规划剩余路程，已办理的手续会保留。"
            : "根据航班、时段和出行需求重新计算正式计划。"}
        </p>
        <div className="fields">
          {select(
            "flight",
            "航班",
            Object.fromEntries(
              Object.values(catalog.flights).map((f) => [
                f.id,
                f.number + " · " + f.destination + " " + f.departure,
              ]),
            ),
          )}
          {select("scenario", "模拟客流", catalog.scenarios)}
          {select(
            "origin",
            "出发位置",
            Object.fromEntries(catalog.origins.map((k) => [k, place(k)])),
          )}
          <label>
            抵达时间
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
          {number("speed", "步行速度（米/秒）", 2, 0.5, 0.05)}
          {select("prefer", "个人偏好", {
            time: "优先节省时间",
            walk: "尽量少走路",
            wait: "尽量少排队",
          })}
          {number("buffer", "期望检票余量（分钟）", 120)}
          {check("strict_buffer", "严格保留检票余量")}
          {check("bag", "需要托运行李")}
          {check("online", "已线上值机")}
          {check("step_free", "只走无台阶路线")}
        </div>
        <div className="row activity-header">
          <h3>途中活动</h3>
          <button
            type="button"
            className="blue"
            onClick={() => {
              let n = p.activities.length + 1;
              while (p.activities.some((a) => a.id === "visit" + n)) n++;
              edit({
                ...p,
                activities: [
                  ...p.activities,
                  {
                    id: "visit" + n,
                    facility_id: "",
                    duration_min: 10,
                    required: true,
                    priority: 5,
                    after: [],
                    before: [],
                  },
                ],
              });
            }}
          >
            ＋ 添加活动
          </button>
        </div>
        <p>停留时间另计，系统会自动安排步行、排队和办理。可在更多条件中指定先后顺序。</p>
        {p.activities.map((a, i) => {
          const fixed =
            live &&
            (s.done.includes(a.id) ||
              s.plan.steps.some((st) => st.activity_ids.includes(a.id) && st.arrival <= s.now));
          const duration = a.duration_min;
          return (
            <fieldset className="activity" key={a.id} disabled={fixed}>
              <div className="row">
                <b>活动 {i + 1}</b>
                <button type="button" className="plain blue" onClick={() => remove(a.id)}>
                  移除
                </button>
              </div>
              <div className="fields">
                <label>
                  服务点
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
                      选择服务点
                    </option>
                    <optgroup label="按类别自动选点">
                      {Object.entries(automatic).map(([type, name]) => (
                        <option value={type} key={type}>
                          {name} · 自动选点
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="指定服务点">
                      {catalog.stops.map((k) => (
                        <option key={k} value={k}>
                          {place(k)}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </label>
                <label>
                  停留（分钟）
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
                  必须安排
                </label>
              </div>
              <details>
                <summary>更多条件</summary>
                <div className="fields">
                  {(["after", "before"] as const).map((order) => (
                    <label key={order}>
                      {order === "after" ? "安排在此任务之后" : "安排在此任务之前"}
                      <select
                        value={a[order][0] || ""}
                        onChange={(e) =>
                          replace(i, { [order]: e.target.value ? [e.target.value] : [] })
                        }
                      >
                        <option value="">自动安排</option>
                        {Object.entries(tasks)
                          .filter(([id]) => id !== a.id)
                          .map(([id, label]) => (
                            <option key={id} value={id}>
                              {label}
                            </option>
                          ))}
                      </select>
                      {a[order].length > 1 && (
                        <small>另含 {a[order].slice(1).join("、")}，修改将替换此组条件</small>
                      )}
                    </label>
                  ))}
                  <label>
                    最短停留（分钟）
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
                    优先级（1 至 10）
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
                            ? { start: p.start, end: catalog.flights[p.flight].scan }
                            : null,
                        })
                      }
                    />
                    限定时间段
                  </label>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={!!a.can_overlap}
                      onChange={(e) => replace(i, { can_overlap: e.target.checked })}
                    />
                    可与同处活动同时进行
                  </label>
                  {a.time_window &&
                    (["start", "end"] as const).map((k) => (
                      <label key={k}>
                        {k === "start" ? "最早开始" : "最晚结束"}
                        <input
                          required
                          type="time"
                          value={a.time_window![k]}
                          onChange={(e) =>
                            replace(i, { time_window: { ...a.time_window!, [k]: e.target.value } })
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
            取消
          </button>
          <button className="primary">
            <Check />
            更新计划
          </button>
        </div>
      </form>
    </dialog>
  );
}
