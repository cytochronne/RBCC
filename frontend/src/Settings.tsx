import React, { useEffect, useRef, useState } from "react";
import { X, Check, SlidersHorizontal } from "lucide-react";
import { State, Profile, Send, scenarios } from "./model";

export function Settings({ s, send, close }: { s: State; send: Send; close: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [p, edit] = useState(s.profile);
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
          {!s.t2 && select("flight", "航班", { YG206: "YG206 · 上海虹桥", FL001: "FL001 · 东京" })}
          {select(
            "scenario",
            "模拟客流",
            s.t2 ? { NORMAL_DAY: "正常", PEAK_HOUR: "高峰" } : scenarios,
          )}
          {select(
            "origin",
            "出发位置",
            s.t2
              ? { M1: "B1 机场北站", BUS: "1F 航站楼接驳", D1: "3F 西落客区", D2: "3F 东落客区" }
              : { M1: "B1 机场地铁站", D1: "L1 下客点 A", D2: "L1 下客点 B" },
          )}
          <label>
            抵达时间
            <input
              type="time"
              min={s.t2 ? "00:00" : "05:00"}
              max={s.t2 ? s.t2.departure : "20:59"}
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
          {number("coffee", "咖啡停留（分钟，可缩短）", 30)}
          {number("rest", "至少休息（分钟）", 30)}
          {number("buffer", "期望检票余量（分钟）", 45)}
          {check("strict_buffer", "严格保留检票余量")}
          {check("bag", "需要托运行李")}
          {check("online", "已线上值机")}
          {check("step_free", "只走无台阶路线")}
          {check("wc", "途中去卫生间")}
        </div>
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
