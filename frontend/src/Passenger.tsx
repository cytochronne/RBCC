import { RoutePlanner } from "./navigation/RoutePlanner";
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
  Luggage,
  PlaneTakeoff,
  ShieldCheck,
  TicketCheck,
  X,
} from "lucide-react";
import { request } from "./model";
import { TerminalScene } from "./TerminalScene";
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
interface Passenger extends Preferences {
  user_id: string | null;
  guest: boolean;
  completed_trips: number;
  journey_id: string | null;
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

function Entry({ done }: { done: (p: Passenger) => void }) {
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
          : "Sign in to pick up where you left off."}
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
      {!signup && (
        <>
          <div className="entry-divider">or</div>
          <button
            type="button"
            disabled={busy}
            className="guest-action"
            onClick={() => authenticate("guest", {})}
          >
            <PlaneTakeoff />
            Try the demo as a guest
          </button>
        </>
      )}
    </form>
  );
}

function Departure({
  passenger,
  done,
  back,
}: {
  passenger: Passenger;
  done: (p: Passenger) => void;
  back: () => void;
}) {
  const [planner, showPlanner] = useState(false);
  const [online, checkedIn] = useState(false),
    [bag, checkBag] = useState(true),
    [counter, atDesk] = useState(true);
  const [error, warn] = useState(""),
    [busy, wait] = useState(false);
  function choices(
    title: string,
    options: [string, string],
    value: boolean,
    set: (b: boolean) => void,
  ) {
    return (
      <fieldset>
        <legend>{title}</legend>
        <div>
          {options.map((name, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={value === !!i}
              onClick={() => set(!!i)}
            >
              {value === !!i && <Check />}
              {name}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <form
      className="entry-form departure-form"
      onSubmit={async (e) => {
        e.preventDefault();
        wait(true);
        warn("");
        try {
          const trip = await request("journeys", {
            online,
            bag,
            counter_bag: counter,
          });
          done({ ...passenger, journey_id: trip.id });
        } catch (e) {
          warn(errText(e));
        } finally {
          wait(false);
        }
      }}
    >
      <div className="entry-label">
        <span /> Departure setup
      </div>
      <h1>Before you go</h1>
      <p>Choose what you need for this flight.</p>
      {choices(
        "Have you checked in?",
        ["Not yet", "Checked in online"],
        online,
        checkedIn,
      )}
      {choices(
        "What are you bringing?",
        ["Carry-on only", "Checked baggage"],
        bag,
        checkBag,
      )}
      {!online && bag && (
        <label className="counter-option">
          <input
            type="checkbox"
            checked={counter}
            onChange={(e) => atDesk(e.target.checked)}
          />
          Drop bags at the check-in counter
        </label>
      )}
      <div className="departure-preview">
        {bag ? <Luggage /> : <TicketCheck />}
        <div>
          <small>First stop</small>
          <strong>
            {online
              ? bag
                ? "Bag drop"
                : "Security"
              : bag && counter
                ? "Check-in + bag drop"
                : "Check-in"}
          </strong>
          <p>
            {online
              ? bag
                ? "Go straight to the bag drop counter."
                : "Skip the counters and go to security."
              : !bag
                ? "Check in, then go straight to security."
                : counter
                  ? "One queue for both services."
                  : "Visit a separate bag drop counter after check-in."}
          </p>
        </div>
      </div>
      {error && (
        <p className="passenger-error" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        disabled={busy}
        className="guest-action"
        onClick={() => showPlanner(true)}
      >
        <PlaneTakeoff />
        Plan a route from home
      </button>
      {planner && <RoutePlanner close={() => showPlanner(false)} />}
      <button disabled={busy} className="primary entry-action">
        Open my trip
        <ArrowRight />
      </button>
      <button
        type="button"
        disabled={busy}
        className="plain entry-back"
        onClick={back}
      >
        <ArrowLeft />
        {passenger.journey_id ? "Back to current trip" : "Back to sign in"}
      </button>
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
        {!staff && (
          <div>
            <small>Completed demo trips</small>
            <strong>{passenger.completed_trips}</strong>
          </div>
        )}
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
                Your default route applies to new trips. Use Edit trip to change
                this journey.
              </p>
              <button
                className="primary entry-action"
                onClick={async () => {
                  try {
                    const next = await request("account/preferences", prefs);
                    setPassenger({ ...next, journey_id: passenger.journey_id });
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

export function SessionGate({
  children,
}: {
  children: (props: SessionProps) => React.ReactNode;
}) {
  const [passenger, setPassenger] = useState<Passenger | null>();
  const [setup, enter] = useState(false),
    [error, warn] = useState("");
  useEffect(() => {
    const reset = () => {
      setPassenger(null);
      enter(false);
    };
    request("account")
      .then(setPassenger)
      .catch((e) => warn(errText(e)));
    window.addEventListener("session-expired", reset);
    const channel =
      typeof BroadcastChannel === "undefined"
        ? null
        : new BroadcastChannel("gatemate-login");
    if (channel) channel.onmessage = () => window.location.reload();
    const changed = () => channel?.postMessage("changed");
    window.addEventListener("passenger-changed", changed);
    return () => {
      window.removeEventListener("session-expired", reset);
      window.removeEventListener("passenger-changed", changed);
      channel?.close();
    };
  }, []);
  if (passenger === undefined)
    return <div className="loading">{error || "Opening GateMate…"}</div>;
  if (passenger && passenger.journey_id && !setup)
    return children({ passenger, setPassenger, startNew: () => enter(true) });
  return (
    <main className="entry-layout">
      <TerminalScene />
      <section className="entry-content">
        {passenger ? (
          <Departure
            passenger={passenger}
            done={(p) => {
              setPassenger(p);
              enter(false);
            }}
            back={async () => {
              if (!passenger.journey_id) {
                try {
                  await request("auth/logout", {});
                  setPassenger(null);
                } catch (e) {
                  warn(errText(e));
                }
              }
              enter(false);
            }}
          />
        ) : (
          <Entry done={setPassenger} />
        )}
        {error && (
          <p role="alert" className="passenger-error">
            {error}
          </p>
        )}
        <a className="t2-entry" href="/t2"><PlaneTakeoff size={17}/> Baiyun T2 · 3D trip planner</a>
        <small className="entry-note">
          Yungang airport simulation · Use sample data only
        </small>
      </section>
    </main>
  );
}
