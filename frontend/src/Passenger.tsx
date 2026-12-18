import React, { useEffect, useRef, useState } from "react";
import {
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
import { request } from "./model";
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
const ages: Record<string, string> = {
  under16: "Under 16",
  young: "16–24",
  adult: "25–59",
  senior: "60+",
};
const supportLabels = {
  disability: "Disability",
  pregnant: "Pregnancy",
  wheelchair: "Wheelchair needed",
};
const supportKeys = Object.keys(
  supportLabels,
) as (keyof typeof supportLabels)[];
const errText = (e: unknown) =>
  e instanceof Error ? e.message : "Please try again.";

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
      {field("gender", "Gender", {
        unspecified: "Prefer not to say",
        female: "Female",
        male: "Male",
        other: "Other",
      })}
      {field("frequency", "Flying experience", {
        unspecified: "Not specified",
        first: "First flight",
        occasional: "Occasional flyer",
        frequent: "Frequent flyer",
      })}
      {field("prefer", "Default route", {
        time: "Fastest route",
        walk: "Less walking",
        wait: "Shorter lines",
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
        Optional travel support
        <ChevronDown />
      </summary>
      <p>
        Use sample data only. Only staff with a key can view these answers
        later. A request for a wheelchair enables accessible lift routing.
      </p>
      <div className="support-fields">
        <label>
          Age group
          <select
            value={data.age_group || ""}
            onChange={(e) =>
              update({ ...data, age_group: e.target.value || null })
            }
          >
            <option value="">Not provided</option>
            {Object.entries(ages).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {supportKeys.map((k) => (
          <label key={k}>
            {supportLabels[k]}
            <select
              value={data[k] === null ? "" : String(data[k])}
              onChange={(e) =>
                update({
                  ...data,
                  [k]: e.target.value === "" ? null : e.target.value === "true",
                })
              }
            >
              <option value="">Not provided</option>
              <option value="true">Yes</option>
              <option value="false">No</option>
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
        <span /> Passenger access
      </div>
      <h1>{signup ? "Create account" : "Welcome back"}</h1>
      <p>
        {signup
          ? "Choose your passenger ID and travel preferences."
          : "Sign in to use your travel preferences."}
      </p>
      <label>
        Passenger ID
        <div className="input-icon">
          <CircleUserRound />
          <input
            name="user_id"
            autoComplete="username"
            placeholder={signup ? "Choose an ID" : "Enter passenger ID"}
            required
            pattern="[a-zA-Z0-9_\-]{3,32}"
            title="Use 3–32 letters, numbers, underscores or hyphens."
            maxLength={32}
          />
        </div>
      </label>
      <label>
        Password
        <div className="input-icon">
          <LockKeyhole />
          <input
            name="password"
            required
            type={visible ? "text" : "password"}
            minLength={8}
            maxLength={128}
            placeholder={signup ? "At least 8 characters" : "Enter password"}
            autoComplete={signup ? "new-password" : "current-password"}
          />
          <button
            className="plain"
            aria-label={visible ? "Hide password" : "Show password"}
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
        {signup ? "Create account" : "Sign in"}
        <ArrowRight />
      </button>
      <div className="entry-switch">
        {signup ? "Already have an account?" : "New to GateMate?"}{" "}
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
          {signup ? "Sign in" : "Create account"}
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
            Self-reported at registration. This view locks after 45 seconds.
          </p>
          <dl>
            <dt>Age group</dt>
            <dd>{data.age_group ? ages[data.age_group] : "Not provided"}</dd>
            {supportKeys.map((k) => (
              <React.Fragment key={k}>
                <dt>{supportLabels[k]}</dt>
                <dd>
                  {data[k] === null ? "Not provided" : data[k] ? "Yes" : "No"}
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
            Enter the local staff key to review this passenger’s optional travel
            support details.
          </p>
          <label>
            Staff key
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
            Unlock staff view
          </button>
        </form>
      )}
      <button onClick={back} className="plain entry-back">
        {data ? <LockKeyhole /> : <ArrowLeft />}
        {data ? "Lock staff view" : "Back to profile"}
      </button>
    </div>
  );
}

export function ProfileDialog({
  passenger,
  setPassenger,
  startNew,
  close,
}: SessionProps & { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [prefs, update] = useState<Preferences>({
    gender: passenger.gender,
    prefer: passenger.prefer,
    frequency: passenger.frequency,
  });
  const [staff, review] = useState(false),
    [error, warn] = useState(""),
    [saved, notify] = useState(false);
  useEffect(() => ref.current?.showModal(), []);
  return (
    <dialog
      className="profile-dialog"
      ref={ref}
      aria-label="Passenger profile"
      onCancel={close}
    >
      <div className="row">
        <h2>
          {staff ? <ShieldCheck /> : <CircleUserRound />}
          {staff ? "Staff view" : "Passenger profile"}
        </h2>
        <button className="plain" aria-label="Close profile" onClick={close}>
          <X />
        </button>
      </div>
      <div className="passenger-id">
        <div>
          <small>Passenger ID</small>
          <strong>{passenger.user_id || "Guest"}</strong>
        </div>
      </div>
      {staff ? (
        <StaffReview back={() => review(false)} />
      ) : (
        <>
          {passenger.guest ? (
            <p>Guests can try the journey without a saved passenger profile.</p>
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
                GateMate uses your travel support settings to plan the route
                inside T2.
              </p>
              <button
                className="primary entry-action"
                onClick={async () => {
                  try {
                    const next = await request("account/preferences", prefs);
                    setPassenger(next);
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
                    Saved
                  </>
                ) : (
                  "Save preferences"
                )}
              </button>
            </>
          )}
          <div className="profile-actions">
            <button onClick={startNew}>
              <PlaneTakeoff />
              New trip
            </button>
            {!passenger.guest && (
              <button onClick={() => review(true)}>
                <ShieldCheck />
                Staff view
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
              Sign out
            </button>
          </div>
        </>
      )}
      {error && (
        <p className="passenger-error" role="alert">
          {error}
        </p>
      )}
    </dialog>
  );
}

export function AccountDialog(props: SessionProps & { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (props.passenger.guest) dialog.current?.showModal();
  }, [props.passenger.guest]);
  if (!props.passenger.guest) return <ProfileDialog {...props} />;
  return (
    <dialog
      className="profile-dialog"
      ref={dialog}
      aria-label="旅客登录"
      onCancel={props.close}
    >
      <button
        className="plain account-close"
        aria-label="关闭登录"
        onClick={props.close}
      >
        <X />
      </button>
      <Entry done={props.setPassenger} />
    </dialog>
  );
}
