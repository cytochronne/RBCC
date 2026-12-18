import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronRight,
  Footprints,
  LockKeyhole,
  SlidersHorizontal,
  Timer,
  X,
} from "lucide-react";
import { request } from "../model";
import "./travel-profile.css";

export function ProfileEntry({
  configured,
  open,
  disabled,
}: {
  configured: boolean;
  open: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className="travel-entry"
      aria-label="设置出行偏好"
      aria-haspopup="dialog"
      disabled={disabled}
      onClick={open}
    >
      <span className="travel-symbol">
        <SlidersHorizontal />
      </span>
      <span>
        <strong>出行偏好</strong>
        <small>
          {configured
            ? "已应用个人设置 · 详情已隐藏"
            : "年龄、步速与通行协助 · 选填"}
        </small>
      </span>
      <b>
        {configured ? "修改" : "设置"} <ChevronRight />
      </b>
    </button>
  );
}

const presets = [
  { name: "慢行", speed: 0.8 },
  { name: "日常", speed: 1.1 },
  { name: "快走", speed: 1.4 },
];
type Patch = {
  age?: number | null;
  walk_mps?: number | null;
  wheelchair?: boolean | null;
};

export function TravelProfile({
  guest,
  configured,
  close,
  applied,
}: {
  guest: boolean;
  configured: boolean;
  close: () => void;
  applied: (configured: boolean) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [age, setAge] = useState("");
  const [pace, setPace] = useState<number | "estimate">();
  const [seconds, setSeconds] = useState("");
  const [assistance, setAssistance] = useState<boolean>();
  const [clearing, clear] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, warn] = useState("");
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const estimate = pace === "estimate";
  const speed = estimate
    ? +seconds >= 50 && +seconds <= 200
      ? Math.round(10000 / +seconds) / 100
      : undefined
    : pace;
  const fiveHundred = speed && Math.ceil(500 / speed / 60);
  const changed = !!age || pace != null || assistance != null;
  async function save() {
    if (busy || (!clearing && !changed)) return;
    const patch: Patch = clearing
      ? { age: null, walk_mps: null, wheelchair: null }
      : {
          ...(age && { age: +age }),
          ...(speed && { walk_mps: speed }),
          wheelchair: assistance,
        };
    setBusy(true);
    warn("");
    try {
      const result = await request("account/travel-profile", patch);
      applied(result.configured);
    } catch {
      warn("偏好没有保存。请检查网络或登录状态后重试。");
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      className="travel-profile"
      ref={ref}
      aria-labelledby="travel-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) close();
      }}
    >
      <header>
        <span className="travel-symbol">
          <SlidersHorizontal />
        </span>
        <div>
          <h2 id="travel-title">出行偏好</h2>
          <p>
            {configured
              ? "为保护隐私，原值不显示。只修改本次填写的项目。"
              : "全部选填，可在「个人需求」中修改。"}
          </p>
        </div>
        <button
          type="button"
          className="plain"
          disabled={busy}
          onClick={close}
          aria-label="关闭出行偏好"
        >
          <X />
        </button>
      </header>
      <form
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          void save();
        }}
      >
        {clearing ? (
          <div className="travel-clear-note" role="alert">
            <strong>确定清除这三项偏好？</strong>
            <p>
              年龄、步速与轮椅需求将清除。其他个人资料与这次选择的停留不变。
            </p>
          </div>
        ) : (
          <fieldset disabled={busy} className="travel-fields">
            <label className="travel-age">
              <span>
                年龄 <small>岁</small>
              </span>
              <input
                aria-label="年龄（岁）"
                type="number"
                min="1"
                max="120"
                step="1"
                inputMode="numeric"
                placeholder="选填"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </label>
            <fieldset>
              <legend>平时走得多快？</legend>
              <div className="travel-options">
                {presets.map(({ name, speed: value }) => (
                  <button
                    key={name}
                    type="button"
                    aria-label={name}
                    aria-pressed={pace === value}
                    onClick={() => setPace(pace === value ? undefined : value)}
                  >
                    {name}
                    <small>{value} 米/秒</small>
                  </button>
                ))}
              </div>
              <button
                className="travel-estimate"
                type="button"
                aria-expanded={estimate}
                onClick={() => setPace(estimate ? undefined : "estimate")}
              >
                <Timer />
                按百米用时估算
              </button>
              {estimate && (
                <label className="travel-seconds">
                  走 100 米约
                  <input
                    aria-label="走 100 米的秒数"
                    type="number"
                    min="50"
                    max="200"
                    required
                    inputMode="numeric"
                    placeholder="50–200"
                    value={seconds}
                    onChange={(e) => setSeconds(e.target.value)}
                  />
                  秒
                </label>
              )}
              {speed ? (
                <output>
                  <Footprints />按 {speed} 米/秒估算，走 500 米约 {fiveHundred}{" "}
                  分钟。
                </output>
              ) : (
                <p>
                  {estimate
                    ? "请填 50 至 200 秒，按平时在平地行走的速度估算。"
                    : "用于估算航站楼内步行时间。年龄只作记录，不决定步速。"}
                </p>
              )}
            </fieldset>
            <fieldset>
              <legend>需要轮椅协助吗？</legend>
              <div className="travel-options">
                {[true, false].map((value) => (
                  <button
                    key={String(value)}
                    type="button"
                    aria-pressed={assistance === value}
                    onClick={() =>
                      setAssistance(assistance === value ? undefined : value)
                    }
                  >
                    {assistance === value && <Check />}
                    {value ? "需要轮椅" : "不需要"}
                  </button>
                ))}
              </div>
              <p>
                选择需要时，规划会安排直梯和无台阶通道。实际轮椅服务需另向航司申请。
              </p>
            </fieldset>
            <p className="travel-notice">
              <LockKeyhole />
              <span>
                {guest
                  ? "访客偏好仅在本次会话内有效，切换账号后不保留。"
                  : "偏好会保存至当前账号，下次登录继续使用。"}
                这三项资料由服务端加密保存，不发送给 AI。请使用演示数据。
              </span>
            </p>
          </fieldset>
        )}
        {error && <p role="alert">{error}</p>}
        <footer>
          {configured && !clearing && (
            <button
              type="button"
              className="plain"
              disabled={busy}
              onClick={() => {
                warn("");
                clear(true);
              }}
            >
              清除偏好
            </button>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={() => (clearing ? clear(false) : close())}
          >
            {configured ? "取消" : "跳过"}
          </button>
          <button
            type="submit"
            className="primary"
            disabled={busy || (!clearing && !changed)}
          >
            {busy ? "保存中…" : clearing ? "确认清除" : "保存偏好"}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
