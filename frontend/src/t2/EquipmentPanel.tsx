import { tr, label, english } from "../language";
import { useEffect, useState } from "react";
import {
  Accessibility,
  ArrowRight,
  MapPin,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { request } from "../model";
import {
  equipmentName,
  type Device,
  type Equipment,
  type Position,
} from "./equipment";

export function equipmentMessage(text: string) {
  if (!english()) return text;
  const messages: Record<string, string> = {
    "无法同步库存，请刷新重试。": "Stock is out of sync. Refresh to try again.",
    "已领取，随行时将优先走直梯。":
      "Picked up. Your route will prioritise lifts.",
    "已归还，本站库存已更新。": "Returned. Station stock updated.",
    "请核对最新库存后重试。": "Refresh stock and try again.",
    "请先归还正在使用的设备。": "Return your current equipment first.",
    "此处暂时没有可借设备，请选择其他取还点。":
      "Nothing available here. Choose another station.",
    "请在同类设备的取还点归还。":
      "Use a return point for the same type of equipment.",
    "行李车不能进入安检后区域，请在安检前归还。":
      "Return trolleys before security.",
    "当前借用已失效，请刷新设备状态。":
      "This loan has expired. Refresh your equipment status.",
    "未找到该取还点，请刷新地图。": "Station not found. Refresh the map.",
    "请刷新页面，重新进入行程。": "Reload the page to resume your trip.",
    "请先步行到所选取还点，再确认借还。":
      "Walk to the selected station before confirming.",
    "请先在同类设备取还点归还借用的设备。":
      "Return your current equipment at a matching station first.",
    "该取还点不在剩余行程可达的区域，请选择沿途的取还点。":
      "This station is outside the reachable area. Choose one along your route.",
    "调整次数过多，请重新开始行程。":
      "Too many changes. Please restart the trip.",
  };
  return (
    messages[text] ??
    (/[㐀-鿿]/.test(text) ? "Check your equipment status and refresh." : text)
  );
}
type Recommendation = { answer: string; station_id?: string };
type Props = {
  equipment: Equipment;
  position: Position;
  reference: string;
  close(): void;
  locate(id: string): void;
  browse(): void;
  blocked: boolean;
  syncFailed: boolean;
};

export function EquipmentPanel({
  equipment,
  position,
  reference,
  close,
  locate,
  browse,
  blocked,
  syncFailed,
}: Props) {
  const { counts, held, error } = equipment;
  const [matches, setMatches] = useState<
    Partial<Record<Device, Recommendation>>
  >({});
  const { floor, x, z } = position;
  const kind = held?.kind;
  const locale = english() ? "en" : "zh";
  const devices: Device[] = kind ? [kind] : ["trolley", "wheelchair"];
  useEffect(() => {
    let stale = false;
    setMatches({});
    const types: Device[] = kind ? [kind] : ["trolley", "wheelchair"];
    for (const type of types) {
      request("v2/t2/equipment/nearest", {
        kind: type,
        locale,
        position: { floor, x, z },
      })
        .catch(() => ({
          answer: tr(
            "暂时无法推荐，可查看全部站点。",
            "Recommendations unavailable. Browse all stations.",
          ),
        }))
        .then((data) => {
          if (!stale) setMatches((old) => ({ ...old, [type]: data }));
        });
    }
    return () => {
      stale = true;
    };
  }, [counts, kind, floor, x, z, locale]);

  return (
    <section
      className="t2-info equipment-panel"
      aria-label={tr("设备服务", "Equipment services")}
    >
      <div className="t2-row">
        <h2>
          {held
            ? tr("归还随行设备", "Return equipment")
            : tr("附近可借设备", "Equipment nearby")}
        </h2>
        <button
          className="t2-quiet"
          aria-label={tr("关闭设备服务", "Close equipment services")}
          onClick={close}
        >
          <X />
        </button>
      </div>
      <p className="equipment-reference">
        <MapPin />
        {floor} · {label(reference)}
        {equipment.indoor &&
          !blocked &&
          !equipment.target &&
          tr(" · 已停步", " · Walking paused")}
      </p>
      {blocked && (
        <p role="alert">
          {tr(
            "已停在安检前。请先归还行李车，再继续前往登机口。",
            "Stopped before security. Return your trolley to continue to the gate.",
          )}
        </p>
      )}
      {equipment.target && (
        <button
          className="equipment-all"
          onClick={() => locate(equipment.target!)}
        >
          <MapPin />
          {equipment.arrived
            ? tr("已到站 · 确认取还", "At station · Confirm pickup or return")
            : tr("查看本次取还点", "Show current station")}
        </button>
      )}
      {syncFailed && (
        <p role="alert">
          {tr(
            "设备位置未同步，请检查网络。",
            "Equipment location is out of sync. Check your connection.",
          )}
        </p>
      )}
      {error && (
        <p role="alert">
          {equipmentMessage(error)}{" "}
          <button onClick={equipment.refresh}>
            {tr("刷新库存", "Refresh stock")}
          </button>
        </p>
      )}
      {devices.map((type) => {
        const Icon = type === "trolley" ? ShoppingCart : Accessibility;
        const match = matches[type],
          id = match?.station_id;
        return (
          <div className="equipment-option" data-kind={type} key={type}>
            <strong>
              <Icon />
              {label(equipmentName[type])}
              {held && " · " + held.id}
            </strong>
            <p>
              {match?.answer ??
                tr("正在查找附近站点…", "Finding nearby stations…")}
            </p>
            {id && (
              <button onClick={() => locate(id)}>
                {held
                  ? tr("查看归还点", "Show return point")
                  : tr("查看领取点", "Show pickup point")}{" "}
                <ArrowRight />
              </button>
            )}
          </div>
        );
      })}
      <button className="equipment-all" onClick={browse}>
        <Search />
        {tr("全部取还点", "All equipment stations")}
      </button>
      <small>
        {tr(
          "演示库存与模拟位置。进入 Live 室内行程后，选择站点并导航，到站停步后确认取还。行李车需在安检前归还。",
          "Demo stock and location. In Live inside T2, choose a station and walk there to confirm. Return trolleys before security.",
        )}
      </small>
    </section>
  );
}
