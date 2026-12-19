import { X } from "lucide-react";
import { tr } from "../language";
import type { Catalog, Selection, Stop } from "./trip";
import "./interests.css";

const names: Record<string, [string, string]> = {
  cafe: ["咖啡", "Coffee"],
  food: ["用餐", "Meal"],
  shop: ["购物", "Shopping"],
  lounge: ["休息", "Rest"],
  wc: ["洗手间", "Restroom"],
  water: ["饮水", "Water"],
  family: ["母婴室", "Family room"],
  charge: ["充电", "Charging"],
  pharmacy: ["药房", "Pharmacy"],
  info: ["问询", "Information"],
  access: ["旅客协助", "Passenger assistance"],
  bag: ["行李服务", "Baggage services"],
  kiosk: ["自助值机", "Self check-in"],
  medical: ["急救", "First aid"],
};

function Duration({
  name,
  minutes,
  shop,
  change,
}: {
  name: string;
  minutes: number;
  shop?: boolean;
  change: (minutes: number) => void;
}) {
  const values = [5, 10, 15, 20, 25, 30, 45, 60];
  if (!shop) values.push(0, 90, 120);
  if (!values.includes(minutes)) values.push(minutes);
  return (
    <select
      aria-label={name + tr("停留时间", " duration")}
      value={minutes}
      onChange={(event) => change(Number(event.target.value))}
    >
      {values
        .sort((a, b) => a - b)
        .map((n) => (
          <option key={n} value={n}>
            {n ? n + tr(" 分钟", " min") : tr("仅途经", "Pass by")}
          </option>
        ))}
    </select>
  );
}

export function TripInterests({
  stops,
  shops,
  catalog,
  onChange,
}: {
  stops: Stop[];
  shops: Selection[];
  catalog?: Catalog;
  onChange: (stops: Stop[], shops: Selection[]) => void;
}) {
  if (!stops.length && !shops.length) return null;
  const stores = catalog?.shops ?? [];
  const label = (kind: string) =>
    names[kind] ? tr(...names[kind]) : tr("停留", "Stop");
  const rows = stops.map((stop) => ({
    name:
      (stop.after_security ? tr("安检后 · ", "After security · ") : "") +
      label(stop.kind),
    minutes: stop.minutes,
    change: (minutes: number) =>
      onChange(
        stops.map((s) => (s === stop ? { ...s, minutes } : s)),
        shops,
      ),
    remove: () =>
      onChange(
        stops.filter((s) => s !== stop),
        shops,
      ),
    urgent: stop.urgent,
  }));
  return (
    <section
      className="trip-interests"
      aria-label={tr("核对停留", "Review stops")}
    >
      <div className="interest-heading">
        <strong>{tr("核对停留", "Review stops")}</strong>
        <small>
          {tr("合计 ", "Total ")}
          {[...rows, ...shops].reduce((n, s) => n + s.minutes, 0)}
          {tr(" 分钟，不含绕行", " min, excluding detours")}
        </small>
      </div>
      <div className="interest-details">
        {rows.map(({ name, minutes, change, remove, urgent }, i) => (
          <div key={i}>
            <span>{name}</span>
            {urgent ? (
              <small>{tr("优先安排", "Priority")}</small>
            ) : (
              <>
                <Duration name={name} minutes={minutes} change={change} />
                <button
                  type="button"
                  aria-label={tr("移除", "Remove ") + name}
                  onClick={remove}
                >
                  <X size={16} />
                </button>
              </>
            )}
          </div>
        ))}
        {shops.map((shop, i) => {
          const name = tr("免税店 ", "Duty-free shop ") + (i + 1);
          const update = (patch: Partial<Selection>) =>
            onChange(
              stops,
              shops.map((s) => (s === shop ? { ...s, ...patch } : s)),
            );
          return (
            <div key={shop.id}>
              <select
                aria-label={name}
                value={shop.id}
                onChange={(e) => update({ id: e.target.value })}
              >
                {!stores.some((store) => store.id === shop.id) && (
                  <option value={shop.id}>{name}</option>
                )}
                {stores.map((store) => (
                  <option
                    key={store.id}
                    value={store.id}
                    disabled={shops.some(
                      (s) => s !== shop && s.id === store.id,
                    )}
                  >
                    {store.id === "general"
                      ? tr(store.name, "Duty-free")
                      : store.id === "beauty"
                        ? tr(store.name, "Beauty")
                        : store.name}
                  </option>
                ))}
              </select>
              <Duration
                name={name}
                minutes={shop.minutes}
                shop
                change={(minutes) => update({ minutes })}
              />
              <button
                type="button"
                aria-label={tr("移除", "Remove ") + name}
                onClick={() =>
                  onChange(
                    stops,
                    shops.filter((s) => s !== shop),
                  )
                }
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
