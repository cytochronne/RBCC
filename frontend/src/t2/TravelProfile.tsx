import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronRight,
  Footprints,
  Info,
  LockKeyhole,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { lan, request } from "../model";
import { tr } from "../language";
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
      aria-label={tr("设置出行偏好", "Set travel preferences")}
      aria-haspopup="dialog"
      disabled={disabled}
      onClick={open}
    >
      <span className="travel-symbol">
        <SlidersHorizontal />
      </span>
      <span>
        <strong>
          {lan
            ? tr("模拟旅客 · 出行偏好", "Demo preferences")
            : tr("出行偏好", "Travel preferences")}
        </strong>
        <small>
          {configured ? tr("已应用偏好", "Applied") : tr("选填", "Optional")} ·{" "}
          {tr("自动估算步速", "Automatic pace estimate")}
        </small>
      </span>
      <b>
        {configured ? tr("修改", "Edit") : tr("设置", "Set up")}{" "}
        <ChevronRight />
      </b>
    </button>
  );
}

export type Traveler = {
  guest: boolean;
  configured: boolean;
  applied: (configured: boolean) => void;
};

type Intro = {
  initialRest?: number;
  restLimit: boolean;
  next: (rest?: number) => void;
};

export function TravelProfile({
  guest,
  configured,
  close,
  applied,
  intro,
}: Traveler & {
  close: () => void;
  intro?: Intro;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [band, setBand] = useState("");
  const [assistance, setAssistance] = useState<boolean>();
  const [rest, setRest] = useState<number>();
  const [clearing, clear] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, warn] = useState(false);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const changed = !!band || assistance != null;
  async function save() {
    if (busy) return;
    if (!clearing && !changed) {
      intro?.next(rest);
      return;
    }
    setBusy(true);
    warn(false);
    try {
      const result = await request("account/travel-profile", {
        age_band: clearing ? null : band || undefined,
        wheelchair: clearing ? null : assistance,
        walk_mps: null,
      });
      applied(result.configured);
      intro?.next(rest);
    } catch {
      warn(true);
    } finally {
      setBusy(false);
    }
  }
  const form = (
    <form
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      {clearing ? (
        <div className="travel-clear-note" role="alert">
          <strong>
            {tr("确定清除出行偏好？", "Clear travel preferences?")}
          </strong>
          <p>
            {tr(
              "将清除年龄、轮椅需求和旧步速设置，保留本次停留安排。",
              "This removes saved age, wheelchair and pace settings. Your planned stops stay in place.",
            )}
          </p>
        </div>
      ) : (
        <fieldset disabled={busy} className="travel-fields">
          <p className="travel-pace">
            <Footprints aria-hidden />
            <span>
              {configured
                ? tr(
                    "已有偏好已隐藏。不改动的项目将沿用原设置。",
                    "Your saved choices are hidden. Leave any field blank to keep its current setting.",
                  )
                : tr(
                    "云途会按年龄段和通行需求估算步速。你也可以跳过，使用默认步速。",
                    "Yuntu estimates your pace from age and mobility. Skip to use the default pace.",
                  )}
            </span>
          </p>
          <fieldset>
            <legend>{tr("年龄段", "Age group")}</legend>
            <div className="travel-options bands">
              {[
                ["under16", tr("16 岁以下", "Under 16")],
                ["young", "16–24"],
                ["adult", "25–59"],
                ["senior", "60+"],
              ].map(([key, name]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={band === key}
                  onClick={() => setBand(band === key ? "" : key)}
                >
                  {name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>
              {tr("需要轮椅协助吗？", "Do you need wheelchair assistance?")}
            </legend>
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
                  {value ? tr("需要轮椅", "Yes") : tr("不需要", "No")}
                </button>
              ))}
            </div>
            <p>
              {tr(
                "选择需要时，路线会优先安排直梯和无台阶通道。轮椅服务需另向航司申请。",
                "Select Yes for lifts and step-free access. Arrange wheelchair service separately with your airline.",
              )}
            </p>
          </fieldset>
          {intro && (
            <label className="travel-break">
              {tr("安检后需要休息吗？", "Allow a break after security?")}
              <select
                disabled={intro.restLimit}
                value={rest ?? intro.initialRest ?? 0}
                onChange={(event) => setRest(Number(event.target.value))}
              >
                <option value={0}>
                  {intro.restLimit
                    ? tr("停留已满，先删除一站", "Remove a stop to add a break")
                    : tr("暂不安排", "No planned break")}
                </option>
                {Array.from(
                  new Set([5, 10, 15, 20, 30, intro.initialRest]),
                ).map((n) =>
                  n ? (
                    <option key={n} value={n}>
                      {n}
                      {tr(" 分钟", " min")}
                    </option>
                  ) : null,
                )}
              </select>
            </label>
          )}
          <p className="travel-notice">
            {lan ? (
              <>
                <Info />
                <span>
                  {window.location.protocol === "https:"
                    ? tr(
                        "演示由第三方转发，请勿填写真实年龄或健康信息。",
                        "This demo uses a third-party relay. Use fictional age and mobility information.",
                      )
                    : tr(
                        "校内演示使用未加密连接，请勿填写真实年龄或健康信息。",
                        "This campus demo uses an unencrypted connection. Use fictional details.",
                      )}
                </span>
              </>
            ) : (
              <>
                <LockKeyhole />
                <span>
                  {guest
                    ? tr(
                        "访客偏好仅在本次会话内有效。",
                        "Guest preferences expire with this session. ",
                      )
                    : tr(
                        "偏好保存至当前账号。",
                        "Preferences are saved to your account. ",
                      )}
                  {tr(
                    "年龄段和轮椅需求加密保存，不发送给 AI。请使用演示数据。",
                    "Age and mobility settings are encrypted and kept out of AI requests. Use demo data.",
                  )}
                </span>
              </>
            )}
          </p>
        </fieldset>
      )}
      {error && (
        <p role="alert">
          {tr(
            "保存失败，请检查网络或登录状态后重试。",
            "Save failed. Check your connection and sign-in, then try again.",
          )}
        </p>
      )}
      <footer>
        {configured && !clearing && !intro && (
          <button
            type="button"
            className="plain"
            disabled={busy}
            onClick={() => {
              warn(false);
              clear(true);
            }}
          >
            {tr("清除偏好", "Clear")}
          </button>
        )}
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            warn(false);
            if (clearing) clear(false);
            else close();
          }}
        >
          {intro || !configured ? tr("跳过", "Skip") : tr("取消", "Cancel")}
        </button>
        <button
          type="submit"
          className="primary"
          disabled={busy || (!intro && !clearing && !changed)}
        >
          {clearing
            ? busy
              ? tr("清除中…", "Clearing…")
              : tr("确认清除", "Clear preferences")
            : busy
              ? tr("保存中…", "Saving…")
              : intro
                ? changed
                  ? tr("保存并继续", "Save and continue")
                  : tr("下一步 · 航班", "Next · Flight")
                : tr("保存偏好", "Save preferences")}
        </button>
      </footer>
    </form>
  );
  if (intro) return <div className="travel-profile travel-intro">{form}</div>;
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
          <h2 id="travel-title">{tr("出行偏好", "Travel preferences")}</h2>
          {!clearing && (
            <p>
              {lan
                ? tr(
                    "请为模拟旅客填写虚构信息。",
                    "Use fictional details for this demo.",
                  )
                : tr("以下项目均为选填。", "All fields are optional.")}
            </p>
          )}
        </div>
        <button
          type="button"
          className="plain"
          disabled={busy}
          onClick={close}
          aria-label={tr("关闭出行偏好", "Close preferences")}
        >
          <X />
        </button>
      </header>
      {form}
    </dialog>
  );
}
