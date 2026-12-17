import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  CloudUpload,
  ExternalLink,
  LoaderCircle,
  MapPinned,
  Plane,
  ScanLine,
  ShieldCheck,
  Ticket,
  X,
} from "lucide-react";
import { Geometry, request, State } from "./model";
import "./entry.css";

const source = "https://location.seeklane.com/open/index.html?projectCode=byjc_all_t2";
export function Seeklane({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);
  return (
    <dialog className="seeklane" ref={ref} onCancel={close} aria-label="白云机场 T2 在线地图">
      <div className="row">
        <h2>Seeklane · 白云机场 T2</h2>
        <button aria-label="关闭在线地图" className="plain" onClick={close}>
          <X />
        </button>
      </div>
      <p>
        第三方在线地图独立运行，不同步模拟路线。若无法显示，请
        <a href={source} target="_blank" rel="noopener noreferrer">
          {" "}
          在新窗口打开原图 <ExternalLink size={14} />
        </a>
      </p>
      <iframe
        title="Seeklane 白云机场 T2"
        src={source}
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms"
        allow="geolocation 'none'; camera 'none'; microphone 'none'"
      />
    </dialog>
  );
}

export interface TicketData {
  number: string;
  date: string;
  destination: string;
  gate: string;
  departure: string;
  terminal: string;
}

const cities: Record<string, string> = {
  SHA: "上海虹桥",
  PEK: "北京首都",
  PKX: "北京大兴",
  PVG: "上海浦东",
  HND: "东京羽田",
  TFU: "成都天府",
  HGH: "杭州萧山",
  SZX: "深圳宝安",
  SIN: "新加坡",
  NRT: "东京成田",
};
const examples = [
  { number: "CZ3531", gate: "B211", departure: "14:00", destination: "SHA" },
  { number: "CZ385", gate: "A152", departure: "16:30", destination: "HND" },
];
const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai" }).format(new Date());
const blank = { number: "", date: today, destination: "", departure: "", gate: "", terminal: "T2" };
const normalize = (value: string) => value.toUpperCase().replace(/[\s-]/g, "");
const flightPattern = /^(?:[A-Z][A-Z0-9]|[0-9][A-Z])\d{1,4}[A-Z]?$/;

export function displayTicket(state: State, ticket: TicketData): State {
  return {
    ...state,
    date: ticket.date,
    flight: {
      ...state.flight,
      id: ticket.number,
      code: ticket.destination || "—",
      destination: cities[ticket.destination] || (ticket.destination ? "目的地" : "待确认"),
    },
  };
}

export function Entry({
  logo,
  start,
}: {
  logo: React.ReactNode;
  start: (ticket: TicketData, s: State, g: Geometry) => void;
}) {
  const [method, mode] = useState<"type" | "scan">("type");
  const [ticket, update] = useState<TicketData>(blank);
  const [review, confirm] = useState(false);
  const [busy, processing] = useState("");
  const [message, warn] = useState("");
  const [info, note] = useState("");
  const [viewer, view] = useState(false);
  const [map, setMap] = useState<Geometry>();
  const file = useRef<HTMLInputElement>(null);
  useEffect(() => {
    request("map?terminal=T2")
      .then(setMap)
      .catch(() => warn("无法读取 T2，请检查本地服务后刷新页面。"));
  }, []);
  const edit = (name: keyof TicketData, value: string) => {
    update({ ...ticket, [name]: value });
    warn("");
  };
  const gates = map?.gates || [];
  function prepare(data: TicketData, scanned = false) {
    const number = normalize(data.number);
    const sample = examples.find((item) => item.number === number);
    const missing: string[] = [];
    const supported = gates.includes(data.gate);
    const gate = supported ? data.gate : sample?.gate || gates[0];
    if (scanned && !data.terminal) missing.push("航站楼");
    if (!supported) missing.push("登机口");
    if (!data.departure) missing.push("起飞时间");
    if (!data.destination && sample) missing.push("目的地");
    update({
      ...data,
      number,
      gate,
      terminal: data.terminal || "T2",
      departure: data.departure || sample?.departure || "14:00",
      destination: data.destination || sample?.destination || "",
    });
    note(
      [
        scanned ? "请核对识别结果。" : "",
        data.gate && !supported ? "原登机口 " + data.gate + " 未收录。" : "",
        missing.length ? missing.join("、") + "已用模拟值填充。" : "",
        "仅预演广州白云 T2，未查询真实航班。",
      ].join(""),
    );
    confirm(true);
    warn("");
  }
  async function scan(image?: File) {
    if (!image || busy) return;
    if (!["image/png", "image/jpeg"].includes(image.type) || image.size > 8 * 1024 * 1024) {
      warn("请使用 8 MB 以内的 JPG 或 PNG 图片。");
      return;
    }
    processing("正在本地识别…");
    warn("");
    try {
      const res = await fetch("/api/tickets/recognize", {
        method: "POST",
        body: image,
        redirect: "error",
        mode: "same-origin",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "识别失败，请手动输入");
      prepare({ ...blank, date: "", terminal: "", ...data }, true);
    } catch (e) {
      warn(e instanceof Error ? e.message : "请检查本地识别服务");
    } finally {
      processing("");
    }
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!map || busy) return;
    if (!flightPattern.test(normalize(ticket.number))) {
      warn("请填写完整航班号，例如 CZ3531。");
      return;
    }
    if (!review) {
      prepare(ticket);
      return;
    }
    if (ticket.terminal !== "T2") {
      warn("识别到其他航站楼。请核对机票，本演示仅支持 T2。");
      return;
    }
    processing("正在规划…");
    try {
      const s = await request("journeys", { gate: ticket.gate, departure: ticket.departure });
      start({ ...ticket, number: normalize(ticket.number) }, s, map);
    } catch {
      warn("创建行程失败，请检查起飞时间与本地后端版本。");
    } finally {
      processing("");
    }
  }
  const numberInput = (
    <label className="entryField">
      航班号
      <div>
        <Plane />
        <input
          placeholder="例如 CZ3531"
          value={ticket.number}
          onChange={(e) => edit("number", e.target.value.toUpperCase())}
          required
          maxLength={10}
          autoComplete="off"
        />
      </div>
    </label>
  );
  const dateInput = (
    <label className="entryField">
      出发日期
      <div>
        <CalendarDays />
        <input
          type="date"
          value={ticket.date}
          required
          onChange={(e) => edit("date", e.target.value)}
        />
      </div>
    </label>
  );
  return (
    <div className="entrance">
      <header>
        <div className="wrap">
          <div className="brand">
            {logo}云途<span>GateMate</span>
          </div>
          <div className="entryActions">
            <a className="indoorLink" href="/assets/indoor.html" target="_blank" rel="noreferrer">
              3D 室内预演
            </a>
            <a href="?demo=legacy">原版调试</a>
            <button className="edit" onClick={() => view(true)}>
              <MapPinned />
              T2 在线地图
            </button>
          </div>
        </div>
      </header>
      <main className="welcome">
        <div className="postcard">
          <div className="airportCode">
            CAN <i /> TERMINAL 2
          </div>
          <h1>广州白云国际机场</h1>
          <p>Guangzhou Baiyun International Airport</p>
          <div className="jetArt" />
          <div className="skyline" />
          <div className="postCaption">
            <MapPinned />
            广州 · 白云机场 T2 <span>模拟出发</span>
          </div>
        </div>
        <form className="boarding" onSubmit={submit}>
          {review && (
            <button
              type="button"
              className="back plain"
              disabled={!!busy}
              onClick={() => {
                confirm(false);
                warn("");
                update({ ...blank, number: ticket.number, date: ticket.date || today });
              }}
            >
              <ArrowLeft />
              返回
            </button>
          )}
          <h2>{review ? "核对出行信息" : "添加航班"}</h2>
          {!review && <p>输入航班号或上传机票，预演从抵达机场到登机的路线。</p>}
          {!review && (
            <div className="entryTabs">
              <button
                type="button"
                aria-pressed={method === "type"}
                disabled={!!busy}
                onClick={() => {
                  mode("type");
                  warn("");
                }}
              >
                <Ticket />
                航班号
              </button>
              <button
                type="button"
                aria-pressed={method === "scan"}
                disabled={!!busy}
                onClick={() => {
                  mode("scan");
                  warn("");
                }}
              >
                <ScanLine />
                识别机票
              </button>
            </div>
          )}
          {review ? (
            <>
              <p className="reviewInfo">
                {info}
                {ticket.terminal !== "T2" && (
                  <strong> 请选择与机票相符的航站楼，当前不支持 {ticket.terminal}。</strong>
                )}
              </p>
              <div className="formGrid">
                {numberInput}
                {dateInput}
                <label className="entryField">
                  目的地三字码（选填）
                  <input
                    placeholder="SHA"
                    pattern="[A-Z]{3}"
                    value={ticket.destination}
                    maxLength={3}
                    onChange={(e) => edit("destination", e.target.value.toUpperCase())}
                  />
                </label>
                <label className="entryField">
                  起飞时间
                  <input
                    type="time"
                    required
                    min="02:00"
                    max="23:59"
                    value={ticket.departure}
                    onChange={(e) => edit("departure", e.target.value)}
                  />
                </label>
                <label className="entryField">
                  航站楼
                  <select
                    value={ticket.terminal}
                    onChange={(e) => edit("terminal", e.target.value)}
                  >
                    {["T1", "T2", "T3"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="entryField">
                  模拟登机口
                  <select value={ticket.gate} onChange={(e) => edit("gate", e.target.value)}>
                    {gates.map((v) => (
                      <option key={v} value={v}>
                        {v} · {v.startsWith("B") ? "国内" : "国际"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <small>默认提前 2 小时抵达，模拟起飞时段为 02:00–23:59。</small>
            </>
          ) : method === "type" ? (
            <div className="formGrid">
              {numberInput}
              {dateInput}
            </div>
          ) : (
            <>
              <input
                type="file"
                ref={file}
                accept="image/png,image/jpeg"
                hidden
                onChange={(e) => {
                  scan(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
              <button
                className="drop"
                type="button"
                disabled={!!busy || !map}
                onClick={() => file.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (map) scan(e.dataTransfer.files[0]);
                }}
              >
                {busy ? <LoaderCircle className="spin" /> : <CloudUpload />}
                {busy || "选择或拖入机票图片"}
                <small>JPG / PNG · 最大 8 MB</small>
              </button>
              <small className="privacy">
                <ShieldCheck />
                图片由本站后端离线识别，不保存原图。请先遮挡姓名、证件号、票号和条码。
              </small>
            </>
          )}
          {message && <p role="alert">{message}</p>}
          {(review || method === "type") && (
            <button className="primary begin" disabled={!!busy || !map}>
              {busy || (review ? "确认并规划路线" : "下一步")}
              <ArrowRight />
            </button>
          )}
          {!review && (
            <div className="examples">
              <small>体验示例航班 · 模拟时刻</small>
              {examples.map((item) => (
                <button
                  key={item.number}
                  type="button"
                  disabled={!!busy || !map}
                  onClick={() => prepare({ ...blank, ...item })}
                >
                  <b>{item.number}</b>广州 <ArrowRight />
                  {cities[item.destination]}
                  <span>{item.departure}</span>
                  <ChevronRight />
                </button>
              ))}
            </div>
          )}
        </form>
      </main>
      {viewer && <Seeklane close={() => view(false)} />}
    </div>
  );
}
