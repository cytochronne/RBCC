import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  X,
  PlaneTakeoff,
  ArrowRight,
  ShoppingBag,
  MapPinned,
  Check,
  Plus,
} from "lucide-react";
import { useTripIntent } from "./TripIntent";
import { TravelProfile, type Traveler } from "./TravelProfile";
import { tr } from "../language";
import { TicketScan } from "./TicketScan";
import { lan } from "../model";
import { gates } from "../indoor/plan";
import {
  type Settings,
  type Catalog,
  type Selection,
  type Result,
  availableIslands,
  assignedIsland,
  china,
  entrances,
  time,
} from "./trip";
import type { AccessLeg } from "./Access";

export function Ticket({
  settings,
  leg,
  submit,
  close,
  locked,
  profileEntry,
  traveler,
  catalog,
  shops,
  setup = false,
  recordDraft,
  example,
  visionReady,
}: {
  settings: Settings;
  leg: AccessLeg | null;
  submit: (s: Settings, visits: Selection[]) => void;
  profileEntry?: ReactNode;
  traveler?: Traveler;
  catalog?: Catalog;
  shops: Selection[];
  close: () => void;
  locked: boolean;
  setup?: boolean;
  recordDraft?: (settings: Settings) => void;
  example?: (settings: Settings, visits: Selection[]) => void;
  visionReady: boolean | undefined;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<1 | 2 | 3>(setup && !settings.gate ? 1 : 2);
  const [trial, setExample] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [draft, set] = useState(settings);
  const [visits, changeVisits] = useState(shops);
  useEffect(() => {
    if (setup) changeVisits(shops);
  }, [shops, setup]);
  useEffect(() => {
    if (setup) set(settings);
  }, [settings, setup]);
  useEffect(() => {
    recordDraft?.(draft);
  }, [draft, recordDraft]);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  function go(next: 1 | 2 | 3) {
    setStep(next);
    requestAnimationFrame(() => {
      header.current?.focus({ preventScroll: true });
      header.current?.closest(".t2-scroll")?.scrollTo(0, 0);
    });
  }
  const update = (fields: Partial<Settings>) =>
    set((s) => ({ ...s, ...fields }));
  const banks = availableIslands(draft);
  const island =
    draft.island && banks.includes(draft.island) ? draft.island : "";
  const assigned = assignedIsland(draft);
  const useStairs = !locked && !draft.step_free && !!draft.stairs;
  const willReset = leg && draft.gate[0] !== settings.gate[0];
  const start =
    leg && !willReset
      ? Date.parse(leg.arrival_at) + draft.transfer * 60000
      : china(draft.start_at);
  const horizon = china(draft.cutoff_at) - start;
  const valid =
    !scanning &&
    !!draft.gate &&
    Number.isFinite(horizon) &&
    (setup || Math.abs(horizon) <= 86400_000);
  const intent = useTripIntent(
    catalog,
    draft.gate,
    { stops: draft.stops ?? [], shops: visits },
    scanning,
    ({ stops, shops }) => {
      update({ stops });
      changeVisits(shops);
    },
  );
  const lounge = draft.stops?.find(
    (s) => s.kind === "lounge" && !s.urgent && s.after_security,
  );
  const title = [
    tr("出行偏好", "Preferences"),
    tr("航班信息", "Flight details"),
    tr("告诉云途你的安排", "Your plans at T2"),
  ];
  const heading = setup && (
    <div className="new-trip">
      <small>CAN &nbsp; / &nbsp; TERMINAL 2</small>
      <div className="new-progress">
        {title.map((part, i) => (
          <span
            key={i}
            data-reached={i + 1 <= step}
            aria-current={i + 1 === step ? "step" : undefined}
          >
            {i + 1} · {i === 2 ? tr("需求", "Requests") : part}
          </span>
        ))}
      </div>
      <h1 ref={header} tabIndex={-1}>
        {title[step - 1]}
      </h1>
      {step === 2 && (
        <p>
          {lan
            ? tr(
                "仅供演示，请勿输入个人信息",
                "Use fictional details in this demo.",
              )
            : tr(
                "上传机票或手动输入。时间均为北京时间。",
                "Upload a ticket or enter details. All times use China standard time.",
              )}
        </p>
      )}
      {step === 3 && (
        <p>
          {tr(
            "用一句话说说你的计划，也可以直接前往登机口。",
            "Describe any stops in one sentence, or go straight to your gate.",
          )}
        </p>
      )}
    </div>
  );
  if (setup && step === 1) {
    const skip = () => go(2);
    return (
      <section className="t2-dialog t2-new">
        {heading}
        {traveler ? (
          <TravelProfile
            {...traveler}
            key={traveler.guest ? "guest" : "account"}
            close={skip}
            intro={{
              initialRest: lounge?.minutes,
              restLimit:
                (draft.stops ?? []).filter(
                  (s) => !s.urgent && s.kind !== "lounge",
                ).length >= 6,
              next: (minutes) => {
                if (minutes != null) {
                  const others = (draft.stops ?? []).filter(
                    (s) => s !== lounge && (!minutes || s.kind !== "lounge"),
                  );
                  if (minutes)
                    others.push({
                      kind: "lounge",
                      minutes,
                      after_security: true,
                    });
                  update({ stops: others });
                }
                skip();
              },
            }}
          />
        ) : (
          <>
            <p role="status">
              {tr("正在连接偏好服务…", "Connecting to your preferences…")}
            </p>
            <button type="button" onClick={skip}>
              {tr("跳过", "Skip")}
            </button>
          </>
        )}
      </section>
    );
  }
  function proceed() {
    if (intent.busy || scanning) return;
    if (setup && step === 2) {
      if (valid) {
        setExample(false);
        go(3);
      }
      return;
    }
    // The first submit prepares stops for review. Only a second, explicit
    // confirmation can start a journey with the proposed visits.
    if (intent.pending) {
      void intent.resolve();
      return;
    }
    const next = { ...draft, island, stairs: useStairs };
    if (setup && trial) example?.(next, visits);
    else if (valid) submit(next, draft.gate.startsWith("B") ? [] : visits);
  }
  const details = (
    <>
      {!setup && (
        <>
          <div className="t2-row">
            <h2>
              <PlaneTakeoff /> {tr("行程设置", "Trip settings")}
            </h2>
            <button
              type="button"
              className="t2-quiet"
              onClick={close}
              aria-label={tr("关闭设置", "Close settings")}
            >
              <X />
            </button>
          </div>
          <p>
            {lan
              ? tr(
                  "请用虚构的航班和时间演示行程。",
                  "Use a fictional flight and time for this demo.",
                )
              : tr(
                  "北京时间 · 使用登机牌上的截止时间，请以现场航班屏为准。",
                  "China time. Enter the boarding cutoff and check airport displays for updates.",
                )}
          </p>
        </>
      )}
      {profileEntry}
      {setup &&
        example &&
        !draft.gate &&
        !draft.flight_number &&
        !draft.cutoff_at &&
        !scanning && (
          <button
            className="sample-ticket"
            type="button"
            onClick={() => {
              setExample(true);
              go(3);
            }}
          >
            <PlaneTakeoff size={17} />
            {tr("使用示例航班", "Use a sample flight")} <ArrowRight size={16} />
          </button>
        )}
      {!lan && (
        <TicketScan
          ready={visionReady}
          busy={scanning}
          setBusy={setScanning}
          draft={draft}
          update={update}
        />
      )}
      <div className="t2-pair">
        <label>
          {tr("航班号（选填）", "Flight (optional)")}
          <input
            type="text"
            autoComplete="off"
            maxLength={8}
            placeholder={tr("如 CZ3101", "e.g. CZ3101")}
            disabled={scanning}
            value={draft.flight_number || ""}
            onChange={(e) =>
              update({
                flight_number: e.target.value
                  .toUpperCase()
                  .replace(/[^A-Z0-9]/g, ""),
              })
            }
          />
        </label>
        <label>
          {tr("登机口", "Gate")}
          <select
            required
            disabled={scanning}
            value={draft.gate}
            onChange={(e) => update({ gate: e.target.value, island: "" })}
          >
            <option value="" disabled>
              {tr("选择 T2 登机口", "Select a T2 gate")}
            </option>
            {["A", "B"].map((prefix) => (
              <optgroup
                key={prefix}
                label={
                  prefix === "A"
                    ? tr("国际出发 · A", "International · A")
                    : tr("国内出发 · B", "Domestic · B")
                }
              >
                {gates
                  .filter((g) => g.ref.startsWith(prefix))
                  .map((g) => (
                    <option key={g.ref} value={g.ref}>
                      {g.ref} · {g.floor}
                      {g.floor === "1F" && tr(" 摆渡", " · Bus")}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>
      {!setup && (
        <label>
          {tr("室内起点", "Terminal entrance")}
          <select
            disabled={!!leg && !willReset}
            value={draft.origin}
            onChange={(e) =>
              update({ origin: e.target.value as Settings["origin"] })
            }
          >
            {Object.entries(entrances).map(([k, v]) => (
              <option key={k} value={k}>
                {tr(
                  v,
                  {
                    "3F": "3F Taxi drop-off",
                    B1: "B1 Airport North metro",
                    B2: "B2 Car park",
                    "1F": "1F Bus stop",
                  }[k as Settings["origin"]],
                )}
              </option>
            ))}
          </select>
        </label>
      )}
      {!setup && (
        <>
          {willReset && (
            <p className="t2-warn">
              {tr(
                "出发区已更换，请重新确认抵达点。保存后会清除原室外路线。",
                "Your departure area changed. Confirm your entrance again. Saving clears the old city route.",
              )}
            </p>
          )}
          {leg && !willReset ? (
            <label>
              {tr("下车至室内起点预留（分钟）", "Transfer to entrance (min)")}
              <input
                type="number"
                required
                min={0}
                max={120}
                value={draft.transfer}
                onChange={(e) => update({ transfer: +e.target.value })}
              />
            </label>
          ) : (
            <label>
              {tr("到达室内起点", "Terminal entry time")}
              <input
                required
                type="datetime-local"
                value={draft.start_at}
                onChange={(e) => update({ start_at: e.target.value })}
              />
            </label>
          )}
        </>
      )}
      <label>
        {tr("登机截止", "Boarding closes")}
        {lan && tr("（北京时间）", " (China time)")}
        <input
          required
          type="datetime-local"
          disabled={scanning}
          aria-label={tr("登机截止", "Boarding closes")}
          value={draft.cutoff_at}
          onChange={(e) =>
            update({
              cutoff_at: e.target.value,
              cutoff_estimate_min: undefined,
            })
          }
        />
        {draft.cutoff_estimate_min && (
          <small className="ticket-estimate" role="status">
            {tr(
              "按起飞前 " +
                draft.cutoff_estimate_min +
                " 分钟估算，可修改。请以航司通知为准。",
              "Estimate based on " +
                draft.cutoff_estimate_min +
                " minutes before departure. Confirm the cutoff with your airline.",
            )}
          </small>
        )}
      </label>
      <label>
        {tr("提前到登机口（分钟）", "Gate buffer (min)")}
        <input
          type="number"
          required
          min={0}
          max={120}
          value={draft.buffer_min}
          onChange={(e) => update({ buffer_min: +e.target.value })}
        />
      </label>
      <div className="t2-checks">
        <label>
          <input
            type="checkbox"
            checked={draft.bag}
            onChange={(e) => update({ bag: e.target.checked })}
          />
          {tr("有托运", "Check bags")}
        </label>
        <label>
          <input
            type="checkbox"
            checked={draft.online}
            onChange={(e) => update({ online: e.target.checked })}
          />
          {tr("已线上值机", "Checked in online")}
        </label>
        <label>
          <input
            type="checkbox"
            disabled={locked}
            checked={draft.step_free || locked}
            onChange={(e) => update({ step_free: e.target.checked })}
          />
          {tr("无台阶", "Step-free")}
        </label>
      </div>
      <details className="trip-preferences" open={!setup}>
        <summary>
          {tr("值机岛与换层方式", "Check-in and transfers")}{" "}
          <span>
            {island
              ? tr(island + " 岛", "Island " + island)
              : assigned
                ? tr(
                    "演示分配 · " + assigned + " 岛",
                    "Demo · Island " + assigned,
                  )
                : ""}
            {useStairs && tr(" · 楼梯", " · Stairs")}
          </span>
        </summary>
        {banks.length > 0 ? (
          <label>
            {tr("值机岛", "Check-in island")}
            <select
              disabled={scanning}
              value={island}
              onChange={(e) => update({ island: e.target.value })}
            >
              <option value="">
                {tr("按登机口自动分配", "Assign by gate")}
                {!island && " · " + assigned + tr(" 岛", "")}
              </option>
              {banks.map((bank) => (
                <option key={bank} value={bank}>
                  {tr(bank + " 岛", "Island " + bank)} · 01–24
                </option>
              ))}
            </select>
          </label>
        ) : (
          <p>
            {draft.gate
              ? tr(
                  "已线上值机且无托运，可直接前往安检。",
                  "Checked in online with no bags to drop. Go straight to security.",
                )
              : tr(
                  "选择登机口后可指定值机岛。",
                  "Choose a gate before selecting a check-in island.",
                )}
          </p>
        )}
        <label>
          {tr("换层偏好", "Between floors")}
          <select
            value={
              locked || draft.step_free ? "lift" : useStairs ? "stairs" : "auto"
            }
            disabled={locked}
            onChange={(e) =>
              update({
                stairs: e.target.value === "stairs",
                step_free: e.target.value === "lift",
              })
            }
          >
            <option value="auto">{tr("扶梯优先", "Prefer escalators")}</option>
            <option value="lift">
              {tr("直梯 · 全程无台阶", "Lift · Step-free")}
            </option>
            <option value="stairs">{tr("步行楼梯", "Stairs")}</option>
          </select>
        </label>
        <p>
          {tr(
            "值机岛与柜台分配为示意，请以航司信息为准。",
            "Demo assignments only. Check your airline’s desk information.",
          )}
        </p>
      </details>
      {!setup &&
        !scanning &&
        (!valid ? (
          <p className="t2-warn" role="alert">
            {tr(
              "请填写完整时间，起点与截止时间需在 24 小时内。",
              "Enter a gate and times within 24 hours of each other.",
            )}
          </p>
        ) : (
          horizon <= 0 && (
            <p className="t2-warn">
              {tr(
                "到达时已超过登机截止时间。",
                "Boarding will be closed when you arrive.",
              )}
            </p>
          )
        ))}
    </>
  );
  const reviewing = setup && step === 3;
  const sampleGate = visits.length ? "A145" : "B268";
  const form = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        proceed();
      }}
    >
      <fieldset className="trip-fields" disabled={intent.busy}>
        {heading}
        {reviewing ? (
          <div className="flight-review">
            <PlaneTakeoff size={18} aria-hidden />
            <div>
              <strong>
                {trial
                  ? tr("示例航班", "Sample flight")
                  : draft.flight_number || tr("白云机场 T2", "Baiyun T2")}{" "}
                · {trial ? sampleGate : draft.gate}
              </strong>
              <span>
                {tr("登机截止 ", "Boarding closes ")}
                {trial
                  ? tr("明天 14:45", "tomorrow at 14:45")
                  : draft.cutoff_at.replace("T", " ")}
              </span>
            </div>
          </div>
        ) : (
          details
        )}
        {(!setup || reviewing) && intent.section}
        <div className="ticket-nav">
          {setup && (
            <button
              type="button"
              disabled={scanning}
              onClick={() => go(reviewing ? 2 : 1)}
            >
              {tr("上一步", "Back")}
            </button>
          )}
          <button
            type="submit"
            className="t2-submit"
            disabled={scanning || (!valid && !(reviewing && trial))}
          >
            {setup && !reviewing
              ? tr("下一步 · 行程需求", "Next · Requests")
              : intent.pending
                ? tr("预览停留安排", "Preview stops")
                : setup
                  ? trial
                    ? tr("确认并试跑全程", "Confirm sample trip")
                    : tr("确认 · 前往机场", "Confirm · To airport")
                  : tr("更新行程", "Update trip")}{" "}
            <ArrowRight />
          </button>
        </div>
      </fieldset>
    </form>
  );
  if (setup) return <section className="t2-dialog t2-new">{form}</section>;
  return (
    <dialog
      ref={dialog}
      className="t2-dialog"
      aria-label={tr("行程设置", "Trip settings")}
      onCancel={close}
    >
      {form}
    </dialog>
  );
}

export function Shops({
  catalog,
  international,
  selected,
  change,
  result,
  locate,
  edit,
}: {
  catalog: Catalog;
  international: boolean;
  selected: Selection[];
  change: (s: Selection[]) => void;
  result?: Result;
  locate: () => void;
  edit: () => void;
}) {
  return (
    <div className="t2-stores">
      <div className="t2-row">
        <h2>{tr("出发免税店", "Departure duty-free")}</h2>
        <button onClick={locate} className="t2-quiet">
          <MapPinned />
          {tr("定位区域", "Locate")}
        </button>
      </div>
      <p>
        {tr(
          "3F 国际查验后 · 各店共用集中区示意点。营业时间来自",
          "3F past international checks. Stores share a map marker. Hours from the ",
        )}
        <a href={catalog.directory} target="_blank" rel="noreferrer">
          {tr("机场目录", "airport directory")}
        </a>
        {tr("，以现场为准。", ". Check on arrival.")}
      </p>
      {!international ? (
        <p className="t2-warn">
          {tr(
            "国内出发无法进入国际免税区。",
            "Duty-free is available only for international departures.",
          )}
          <button onClick={edit} className="t2-quiet">
            {tr("查看行程", "View trip")}
          </button>
        </p>
      ) : (
        <p>
          {tr(
            "最多选 5 家。时间紧张或闭店时，系统会跳过可选停留。",
            "Choose up to five shops. Stops may be skipped if shops are closed or time is short.",
          )}
        </p>
      )}
      {catalog.shops.map((shop) => {
        const shopName = tr(
          shop.name,
          shop.id === "beauty"
            ? "Beauty"
            : shop.id === "general"
              ? "Duty-free"
              : shop.name,
        );
        const pick = selected.find((s) => s.id === shop.id);
        const visit = result?.schedule.visits.find((v) => v.id === shop.id);
        const excluded = result?.schedule.excluded.find(
          (v) => v.id === shop.id,
        );
        return (
          <div className="t2-store" data-selected={!!pick} key={shop.id}>
            <div className="t2-row">
              <ShoppingBag />
              <div>
                <strong>{shopName}</strong>
                <small>
                  {tr(
                    shop.category,
                    shop.id === "beauty"
                      ? "Beauty"
                      : shop.id === "general"
                        ? "Duty-free"
                        : shop.id === "marc" ||
                            shop.id === "coach" ||
                            shop.id === "mcm" ||
                            shop.id === "ferragamo"
                          ? "Leather goods"
                          : shop.id === "boutique" || shop.id === "chloe"
                            ? "Fashion"
                            : "Luggage",
                  )}{" "}
                  ·{" "}
                  {shop.closes === "24:00"
                    ? tr("全天", "Open all day")
                    : shop.opens + "–" + shop.closes}
                </small>
              </div>
              <button
                className="t2-add"
                aria-pressed={!!pick}
                aria-label={
                  (pick ? tr("移除", "Remove ") : tr("加入", "Add ")) + shopName
                }
                disabled={!international || (!pick && selected.length >= 5)}
                onClick={() =>
                  change(
                    pick
                      ? selected.filter((v) => v !== pick)
                      : [...selected, { id: shop.id, minutes: 10 }],
                  )
                }
              >
                {pick ? <Check /> : <Plus />}
              </button>
            </div>
            {pick && (
              <div className="t2-row t2-dwell">
                <span>
                  {visit
                    ? time(Date.parse(visit.start_at)) + tr(" 到店", " arrival")
                    : excluded
                      ? tr(
                          "已跳过 · 营业或时间限制",
                          "Skipped due to opening hours or time limits",
                        )
                      : tr("计算中…", "Planning…")}
                </span>
                <select
                  aria-label={shopName + tr("停留时间", " duration")}
                  value={pick.minutes}
                  onChange={(e) =>
                    change(
                      selected.map((v) =>
                        v === pick ? { ...v, minutes: +e.target.value } : v,
                      ),
                    )
                  }
                >
                  {[5, 10, 15, 20, 30, 45, 60].map((m) => (
                    <option key={m} value={m}>
                      {m}
                      {tr(" 分钟", " min")}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
