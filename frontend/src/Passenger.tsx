import React, { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  ArrowUpRight,
  Footprints,
  Luggage,
  TicketCheck,
  Clock3,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  CircleUserRound,
  Eye,
  EyeOff,
  LockKeyhole,
  LogOut,
  PlaneTakeoff,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Settings } from "./t2/trip";
import { campus, lan, request } from "./model";
import { tr } from "./language";
import "./passenger.css";

interface Preferences {
  gender: string;
  prefer: string;
  frequency: string;
}
interface Support {
  age_group: string | null;
  disability: boolean | null;
  pregnant: boolean | null;
  wheelchair: boolean | null;
}
export interface Passenger extends Preferences {
  user_id: string | null;
  guest: boolean;
}
export interface SessionProps {
  passenger: Passenger;
  setPassenger: (p: Passenger | null) => void;
  startNew: () => void;
}
const initialPrefs = {
  gender: "unspecified",
  prefer: "time",
  frequency: "unspecified",
};
const ageLabels = (): Record<string, string> => ({
  under16: tr("16 岁以下", "Under 16"),
  young: "16–24",
  adult: "25–59",
  senior: "60+",
});
const supportLabels = () => ({
  disability: tr("行动或其他障碍", "Mobility or other disability"),
  pregnant: tr("孕期", "Pregnant"),
  wheelchair: tr("需要轮椅协助", "Wheelchair assistance"),
});
const supportKeys = ["disability", "pregnant", "wheelchair"] as const;
function errText(e: unknown) {
  const message = e instanceof Error ? e.message : "";
  const errors: Record<string, string> = {
    "Local account key unavailable.": "无法读取本机账号密钥。",
    "Configure a staff key of at least 12 characters.":
      "请配置至少 12 个字符的工作人员密钥。",
    "Cannot read private settings. Check the local account key.":
      "无法读取隐私设置，请检查本机账号密钥。",
    "Cannot save private settings.": "无法保存隐私设置。",
    "Too many attempts. Try again in a minute.":
      "操作过于频繁，请一分钟后再试。",
    "Choose a different passenger ID.": "该旅客 ID 已被使用，请换一个。",
    "Passenger ID or password is incorrect.": "旅客 ID 或密码错误。",
    "Sign in with a passenger account.": "请先登录旅客账号。",
    "Staff access denied.": "工作人员验证失败。",
  };
  if (Object.hasOwn(errors, message)) return tr(errors[message], message);
  if (message === "会话已过期，请刷新后再试。")
    return tr(message, "Your session expired. Reload the page.");
  if (message === "请从局域网体验入口访问。")
    return tr(message, "Use the campus demo link.");
  return tr(
    "操作未完成，请重试。",
    "Could not complete this request. Try again.",
  );
}

function PreferencesForm({
  value,
  change,
}: {
  value: Preferences;
  change: (p: Preferences) => void;
}) {
  const field = (
    k: keyof Preferences,
    title: string,
    options: Record<string, string>,
  ) => (
    <label>
      {title}
      <select
        value={value[k]}
        onChange={(e) => change({ ...value, [k]: e.target.value })}
      >
        {Object.entries(options).map(([id, label]) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="passenger-fields">
      {field("gender", tr("性别", "Gender"), {
        unspecified: tr("不透露", "Prefer not to say"),
        female: tr("女", "Female"),
        male: tr("男", "Male"),
        other: tr("其他", "Other"),
      })}
      {field("frequency", tr("乘机经验", "Flying experience"), {
        unspecified: tr("不填写", "Unspecified"),
        first: tr("首次乘机", "First flight"),
        occasional: tr("偶尔乘机", "Occasional flyer"),
        frequent: tr("经常乘机", "Frequent flyer"),
      })}
      {field("prefer", tr("路线偏好记录", "Route preference"), {
        time: tr("时间更短", "Shorter trip"),
        walk: tr("少走路", "Less walking"),
        wait: tr("少排队", "Less queuing"),
      })}
    </div>
  );
}

function SupportForm({
  data,
  update,
}: {
  data: Support;
  update: (p: Support) => void;
}) {
  return (
    <details className="support-form">
      <summary>
        <ShieldCheck />
        {tr("出行协助（选填）", "Travel assistance (optional)")}
        <ChevronDown />
      </summary>
      <p>
        {tr("仅填写演示数据。", "Use fictional details only. ")}
        {campus
          ? tr(
              "校内试用期间不提供档案查看入口。",
              "Staff access is disabled in the campus demo. ",
            )
          : tr(
              "提交后需工作人员密钥才能查看。",
              "A staff key is required to view this information. ",
            )}
        {tr(
          "选择需要轮椅协助后，系统会安排无台阶路线。",
          "Requesting wheelchair assistance enables step-free routing.",
        )}
      </p>
      <div className="support-fields">
        <label>
          {tr("年龄段", "Age group")}
          <select
            value={data.age_group || ""}
            onChange={(e) =>
              update({ ...data, age_group: e.target.value || null })
            }
          >
            <option value="">{tr("未填写", "Unspecified")}</option>
            {Object.entries(ageLabels()).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {supportKeys.map((k) => (
          <label key={k}>
            {supportLabels()[k]}
            <select
              value={data[k] === null ? "" : String(data[k])}
              onChange={(e) =>
                update({
                  ...data,
                  [k]: e.target.value === "" ? null : e.target.value === "true",
                })
              }
            >
              <option value="">{tr("未填写", "Unspecified")}</option>
              <option value="true">{tr("是", "Yes")}</option>
              <option value="false">{tr("否", "No")}</option>
            </select>
          </label>
        ))}
      </div>
    </details>
  );
}

export function Entry({ done }: { done: (p: Passenger) => void }) {
  const [signup, register] = useState(false),
    [visible, reveal] = useState(false);
  const [prefs, update] = useState<Preferences>(initialPrefs);
  const [support, setSupport] = useState<Support>({
    age_group: null,
    pregnant: null,
    disability: null,
    wheelchair: null,
  });
  const [error, warn] = useState(""),
    [busy, wait] = useState(false);
  async function authenticate(action: string, body: object) {
    wait(true);
    warn("");
    try {
      done(await request("auth/" + action, body));
    } catch (e) {
      warn(errText(e));
    } finally {
      wait(false);
    }
  }
  return (
    <form
      key={String(signup)}
      className="entry-form"
      onSubmit={(e) => {
        e.preventDefault();
        const fields = new FormData(e.currentTarget);
        const credentials = {
          user_id: fields.get("user_id"),
          password: fields.get("password"),
        };
        authenticate(
          signup ? "register" : "login",
          signup
            ? { ...credentials, preferences: prefs, support }
            : credentials,
        );
      }}
    >
      <div className="entry-label">
        <span /> {tr("旅客账户", "Passenger account")}
      </div>
      <h1>
        {signup ? tr("注册账号", "Create account") : tr("登录账号", "Sign in")}
      </h1>
      <p>
        {signup
          ? tr(
              "设置登录 ID 和旅客档案。",
              "Create a passenger ID and a profile.",
            )
          : tr("登录后可管理旅客档案。", "Sign in to manage your profile.")}
      </p>
      <label>
        {tr("旅客 ID", "Passenger ID")}
        <div className="input-icon">
          <CircleUserRound />
          <input
            name="user_id"
            autoComplete="username"
            placeholder={
              signup
                ? tr("设置旅客 ID", "Choose a passenger ID")
                : tr("输入旅客 ID", "Enter your passenger ID")
            }
            required
            pattern="[a-zA-Z0-9_\-]{3,32}"
            title={tr(
              "请输入 3 至 32 位字母、数字、下划线或连字符。",
              "Use 3–32 letters, digits, underscores or hyphens.",
            )}
            maxLength={32}
          />
        </div>
      </label>
      <label>
        {tr("密码", "Password")}
        <div className="input-icon">
          <LockKeyhole />
          <input
            name="password"
            required
            type={visible ? "text" : "password"}
            minLength={8}
            maxLength={128}
            placeholder={
              signup
                ? tr("至少 8 个字符", "At least 8 characters")
                : tr("输入密码", "Enter your password")
            }
            autoComplete={signup ? "new-password" : "current-password"}
          />
          <button
            className="plain"
            aria-label={
              visible
                ? tr("隐藏密码", "Hide password")
                : tr("显示密码", "Show password")
            }
            type="button"
            onClick={() => reveal(!visible)}
          >
            {visible ? <EyeOff /> : <Eye />}
          </button>
        </div>
      </label>
      {signup && (
        <>
          <PreferencesForm value={prefs} change={update} />
          <SupportForm data={support} update={setSupport} />
        </>
      )}
      {error && (
        <p className="passenger-error" role="alert">
          {error}
        </p>
      )}
      <button className="primary entry-action" disabled={busy}>
        {signup ? tr("注册账号", "Create account") : tr("登录", "Sign in")}
        <ArrowRight />
      </button>
      <div className="entry-switch">
        {signup
          ? tr("已有账号？", "Already have an account?")
          : tr("没有账号？", "New to Yuntu?")}{" "}
        <button
          type="button"
          disabled={busy}
          className="plain"
          onClick={() => {
            register(!signup);
            reveal(false);
            warn("");
            setSupport({
              age_group: null,
              pregnant: null,
              disability: null,
              wheelchair: null,
            });
          }}
        >
          {signup ? tr("登录", "Sign in") : tr("注册账号", "Create account")}
        </button>
      </div>
    </form>
  );
}

function StaffReview({ back }: { back: () => void }) {
  const [data, show] = useState<Support | null>(null),
    [error, warn] = useState("");
  useEffect(() => {
    if (!data) return;
    const timer = setTimeout(back, 45000);
    const hide = () => {
      if (document.hidden) back();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [data, back]);
  return (
    <div className="staff-review">
      {data ? (
        <>
          <p>
            {tr(
              "以下为旅客自愿提供的出行协助信息。45 秒后将自动锁定。",
              "These preferences will lock automatically after 45 seconds.",
            )}
          </p>
          <dl>
            <dt>{tr("年龄段", "Age group")}</dt>
            <dd>
              {data.age_group
                ? ageLabels()[data.age_group]
                : tr("未填写", "Unspecified")}
            </dd>
            {supportKeys.map((k) => (
              <React.Fragment key={k}>
                <dt>{supportLabels()[k]}</dt>
                <dd>
                  {data[k] === null
                    ? tr("未填写", "Unspecified")
                    : data[k]
                      ? tr("是", "Yes")
                      : tr("否", "No")}
                </dd>
              </React.Fragment>
            ))}
          </dl>
        </>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            warn("");
            const key = new FormData(e.currentTarget).get("key");
            e.currentTarget.reset();
            try {
              show(await request("account/staff", { key }));
            } catch (e) {
              warn(errText(e));
            }
          }}
        >
          <p>
            {tr(
              "输入本地工作人员密钥，查看该旅客自愿提供的出行协助信息。",
              "Enter the local staff key to view information shared by this passenger.",
            )}
          </p>
          <label>
            {tr("工作人员密钥", "Staff key")}
            <input
              name="key"
              autoComplete="off"
              type="password"
              required
              maxLength={256}
            />
          </label>
          {error && (
            <p role="alert" className="passenger-error">
              {error}
            </p>
          )}
          <button className="primary entry-action">
            <LockKeyhole />
            {tr("解锁并查看", "Unlock and view")}
          </button>
        </form>
      )}
      <button onClick={back} className="plain entry-back">
        {data ? <LockKeyhole /> : <ArrowLeft />}
        {data ? tr("立即锁定", "Lock now") : tr("返回档案", "Back to profile")}
      </button>
    </div>
  );
}

function Profile({ passenger, setPassenger, startNew }: SessionProps) {
  const [prefs, update] = useState<Preferences>({
    gender: passenger.gender,
    prefer: passenger.prefer,
    frequency: passenger.frequency,
  });
  const [staff, review] = useState(false);
  const [error, warn] = useState("");
  const [saved, notify] = useState(false);
  return (
    <>
      <div className="passenger-id">
        <CircleUserRound />
        <div>
          <small>{tr("旅客 ID", "Passenger ID")}</small>
          <strong>{passenger.user_id}</strong>
        </div>
      </div>
      {staff ? (
        <StaffReview back={() => review(false)} />
      ) : (
        <>
          <PreferencesForm
            value={prefs}
            change={(p) => {
              notify(false);
              update(p);
            }}
          />
          <p>
            {tr(
              "此处仅记录偏好。要更改本次行程，请打开「个人需求」。",
              "Saved preferences only. To change this journey, open Trip needs.",
            )}
          </p>
          <button
            className="primary entry-action"
            onClick={async () => {
              try {
                setPassenger(await request("account/preferences", prefs));
                notify(true);
                warn("");
              } catch (e) {
                warn(errText(e));
              }
            }}
          >
            {saved ? (
              <>
                <Check />
                {tr("已保存", "Saved")}
              </>
            ) : (
              tr("保存档案", "Save profile")
            )}
          </button>
          <div className="profile-actions">
            <button onClick={startNew}>
              <PlaneTakeoff />
              {tr("新行程", "New trip")}
            </button>
            {!campus && (
              <button onClick={() => review(true)}>
                <ShieldCheck />
                {tr("工作人员", "Staff")}
              </button>
            )}
            <button
              onClick={async () => {
                try {
                  await request("auth/logout", {});
                  setPassenger(null);
                } catch (e) {
                  warn(errText(e));
                }
              }}
            >
              <LogOut />
              {campus
                ? tr("退出校内试用", "Leave campus demo")
                : tr("退出登录", "Sign out")}
            </button>
          </div>
        </>
      )}
      {error && (
        <p className="passenger-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}

type AccountProps = SessionProps & {
  profileEntry: React.ReactNode;
  settings: Settings;
  locked: boolean;
  apply: (next: Settings) => void;
  close: () => void;
};

export function AccountDialog(props: AccountProps) {
  const modes = [
    { id: "auto", title: tr("扶梯优先", "Escalators"), Icon: ArrowUpRight },
    { id: "lift", title: tr("无台阶直梯", "Lifts"), Icon: Accessibility },
    { id: "stairs", title: tr("步行楼梯", "Stairs"), Icon: Footprints },
  ];
  const checklist = [
    {
      key: "online",
      title: tr("已线上值机", "Checked in online"),
      Icon: TicketCheck,
    },
    { key: "bag", title: tr("有托运行李", "Bags to check"), Icon: Luggage },
  ] as const;

  const { settings, locked, apply, passenger, close } = props;
  const dialog = useRef<HTMLDialogElement>(null);
  const [account, openAccount] = useState(false);
  const [exitError, setExitError] = useState("");
  const [patch, change] = useState<Partial<Settings>>({});
  const draft = { ...settings, ...patch };
  const mode =
    locked || draft.step_free ? "lift" : draft.stairs ? "stairs" : "auto";
  const accountName = passenger.guest
    ? tr("登录 / 注册", "Sign in / Join")
    : tr("旅客档案", "Profile");
  useEffect(() => dialog.current?.showModal(), []);
  return (
    <dialog
      className="profile-dialog"
      ref={dialog}
      aria-label={
        lan
          ? tr("模拟旅客", "Demo passenger")
          : account
            ? accountName
            : tr("个人需求", "Trip needs")
      }
      onCancel={close}
    >
      <header className="profile-heading">
        {lan ? (
          <h2>{tr("模拟旅客", "Demo passenger")}</h2>
        ) : (
          <div role="group" aria-label={tr("旅客设置", "Passenger settings")}>
            <button aria-pressed={!account} onClick={() => openAccount(false)}>
              {tr("个人需求", "Trip needs")}
            </button>
            <button aria-pressed={account} onClick={() => openAccount(true)}>
              {accountName}
            </button>
          </div>
        )}
        <button
          className="plain account-close"
          aria-label={tr("关闭旅客设置", "Close passenger settings")}
          onClick={close}
        >
          <X />
        </button>
      </header>
      {!lan && account ? (
        passenger.guest ? (
          <Entry done={props.setPassenger} />
        ) : (
          <Profile {...props} />
        )
      ) : (
        <form
          className="journey-needs"
          onSubmit={(e) => {
            e.preventDefault();
            if (
              Object.keys(patch).some(
                (k) =>
                  draft[k as keyof Settings] !== settings[k as keyof Settings],
              )
            )
              apply(draft);
            close();
          }}
        >
          {props.profileEntry}
          <div className="needs-intro">
            <span>{lan ? <Footprints /> : <LockKeyhole />}</span>
            <div>
              <h2>{tr("本次出行需求", "This trip")}</h2>
              <p>
                {lan
                  ? tr(
                      "请用虚构信息设置本次行程。",
                      "Use fictional details for this trip.",
                    )
                  : tr(
                      "无需登录，以下设置只用于本次行程。",
                      "For this trip only. No sign-in required.",
                    )}
              </p>
            </div>
          </div>
          <fieldset>
            <legend>{tr("值机与行李", "Check-in and bags")}</legend>
            {checklist.map(({ key, title, Icon }) => (
              <label className="needs-toggle" key={key}>
                <Icon />
                {title}
                <input
                  type="checkbox"
                  checked={draft[key]}
                  onChange={(e) =>
                    change({ ...patch, [key]: e.target.checked })
                  }
                />
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>{tr("换层方式", "Between floors")}</legend>
            <div className="needs-modes">
              {modes.map(({ id, title, Icon }) => (
                <label key={id}>
                  <input
                    type="radio"
                    name="transfer-mode"
                    value={id}
                    checked={mode === id}
                    disabled={locked}
                    onChange={() =>
                      change({
                        ...patch,
                        step_free: id === "lift",
                        stairs: id === "stairs",
                      })
                    }
                  />
                  <Icon />
                  {title}
                </label>
              ))}
            </div>
            <p>
              {locked
                ? tr(
                    "当前行程已安排直梯，暂时不能改为扶梯或楼梯。",
                    "Your route requires lifts. Stairs and escalators are unavailable.",
                  )
                : mode === "lift"
                  ? tr(
                      "优先安排直梯和低位柜台。轮椅服务请提前联系航司。",
                      "Prioritise lifts and low counters. Request wheelchair service from your airline in advance.",
                    )
                  : tr(
                      "携带行李车或使用轮椅时，系统会自动改走直梯。",
                      "Routes use lifts automatically with a trolley or wheelchair.",
                    )}
            </p>
          </fieldset>
          <label className="needs-time">
            <Clock3 />
            {tr("提前到登机口", "Gate buffer")}
            <input
              type="number"
              aria-label={tr("提前到登机口（分钟）", "Gate buffer in minutes")}
              min="0"
              max="120"
              required
              defaultValue={draft.buffer_min}
              onChange={(e) =>
                change({ ...patch, buffer_min: Number(e.target.value) })
              }
            />
            {tr("分钟", "min")}
          </label>
          <button type="submit" className="primary entry-action">
            {tr("应用到本次行程", "Apply to this trip")}
            <ArrowRight />
          </button>
        </form>
      )}
      {campus && passenger.guest && (
        <>
          <button
            className="plain entry-back"
            type="button"
            onClick={async () => {
              try {
                await request("auth/logout", {});
                props.setPassenger(null);
              } catch (e) {
                setExitError(errText(e));
              }
            }}
          >
            <LogOut />
            {lan
              ? tr("清空本次演示", "Clear demo")
              : tr("退出校内试用", "Leave campus demo")}
          </button>
          {exitError && <p role="alert">{exitError}</p>}
        </>
      )}
    </dialog>
  );
}
