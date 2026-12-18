import { useEffect, useRef, useState } from "react";
import { LoaderCircle, ScanLine, Undo2, X } from "lucide-react";
import type { Settings } from "./trip";
import "./ticket-scan.css";

type TripFields = Pick<Settings, "gate" | "cutoff_at" | "flight_number">;
type Result = {
  status: "review" | "incompatible" | "ambiguous";
  fields: Record<
    | "flight_number"
    | "flight_date"
    | "origin"
    | "destination"
    | "terminal"
    | "gate"
    | "seat"
    | "boarding_time"
    | "cutoff_time"
    | "departure_time",
    string | null
  >;
  gate_ref: string | null;
  cutoff_at: string | null;
  warnings: string[];
};

function summary({ fields: f }: Result) {
  return [
    f.flight_number,
    f.flight_date,
    f.origin && f.destination
      ? f.origin + " → " + f.destination
      : f.origin
        ? f.origin + " 出发"
        : f.destination && "飞往 " + f.destination,
    f.terminal,
    f.gate && "登机口 " + f.gate,
    f.seat && "座位 " + f.seat,
    f.boarding_time && "登机 " + f.boarding_time,
    f.cutoff_time && "截止 " + f.cutoff_time,
    f.departure_time && "起飞 " + f.departure_time,
  ].filter(Boolean);
}

export function TicketScan({
  ready,
  busy,
  setBusy,
  draft,
  update,
}: {
  ready: boolean;
  busy: boolean;
  setBusy: (busy: boolean) => void;
  draft: TripFields;
  update: (fields: TripFields) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const pending = useRef<AbortController>();
  const [result, show] = useState<Result>();
  const [error, warn] = useState("");
  const [prior, remember] = useState<TripFields>();
  const [dragging, hover] = useState(false);
  useEffect(() => () => pending.current?.abort(), []);

  async function read(files: FileList) {
    if (!ready || busy || !files.length) return;
    show(undefined);
    remember(undefined);
    const file = files[0];
    if (files.length !== 1 || !file.size || file.size > 10 * 1024 * 1024) {
      warn("请上传一张 10 MB 以内的机票图片。原表单未变。");
      return;
    }
    const request = new AbortController();
    pending.current = request;
    setBusy(true);
    warn("");
    const body = new FormData();
    body.append("file", file, "ticket");
    try {
      const res = await fetch("/api/v2/t2/ticket/scan", {
        method: "POST",
        body,
        signal: request.signal,
      });
      const data = await res.json();
      if (request.signal.aborted) return;
      if (!res.ok) {
        warn(
          (res.status === 429
            ? "请求较多，请稍后重试。"
            : res.status === 404
              ? "当前后端版本不支持识别，请更新并重启。"
              : data.detail || "识别失败，请重试。") + "原表单未变。",
        );
        return;
      }
      const scan: Result = data;
      show(scan);
      if (scan.status === "review") {
        const { gate, cutoff_at, flight_number } = draft;
        remember({ gate, cutoff_at, flight_number });
        // Never reuse the previous flight's gate or deadline for a partial scan.
        update({
          flight_number: scan.fields.flight_number || "",
          gate: scan.gate_ref || "",
          cutoff_at: scan.cutoff_at || "",
        });
      } else {
        remember(undefined);
      }
    } catch {
      if (!request.signal.aborted)
        warn("无法连接识别服务，请重试或手动填写。原表单未变。");
    } finally {
      if (pending.current === request) {
        pending.current = undefined;
        setBusy(false);
      }
    }
  }

  return (
    <section className="ticket-scan" aria-label="机票识别">
      <input
        ref={fileInput}
        hidden
        type="file"
        aria-label="选择机票图片"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
        onChange={(e) => {
          if (e.target.files) void read(e.target.files);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        disabled={!ready}
        className="ticket-pick"
        data-dragging={dragging}
        onDragOver={(e) => {
          e.preventDefault();
          hover(true);
        }}
        onDragLeave={() => hover(false)}
        onDrop={(e) => {
          e.preventDefault();
          hover(false);
          void read(e.dataTransfer.files);
        }}
        onClick={() => {
          if (!busy) return fileInput.current?.click();
          pending.current?.abort();
          pending.current = undefined;
          setBusy(false);
        }}
      >
        {busy ? <LoaderCircle className="ticket-spinner" /> : <ScanLine />}
        <span>
          <strong>
            {busy
              ? "正在识别，点此取消"
              : dragging
                ? "松开以识别"
                : result
                  ? "重新上传机票"
                  : "上传机票或登机牌"}
          </strong>
          <small>
            {busy
              ? "首次加载识别模型可能需要几秒"
              : "JPG、PNG、WebP、HEIC · 10 MB 以内"}
          </small>
        </span>
        {busy && <X />}
      </button>
      <div aria-live="polite">
        {error && <div className="ticket-caution">{error}</div>}
        {!busy && result && (
          <div className="ticket-read">
            <div className="t2-row">
              <strong>
                {result.status === "review"
                  ? "识别结果 · 请核对"
                  : "未自动填入"}
              </strong>
              {prior && (
                <button
                  type="button"
                  onClick={() => {
                    update(prior);
                    remember(undefined);
                    show(undefined);
                    warn("");
                  }}
                >
                  <Undo2 /> 撤销
                </button>
              )}
            </div>
            <div className="ticket-values">
              {summary(result).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            {result.warnings.map((msg) => (
              <div className="ticket-caution" key={msg}>
                {msg}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
