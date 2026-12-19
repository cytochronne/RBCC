import { useEffect, useRef, useState } from "react";
import { LoaderCircle, ScanLine, Undo2, X } from "lucide-react";
import type { Settings } from "./trip";
import { tr, english } from "../language";
import { campus } from "../model";
import "./ticket-scan.css";

const alerts: Record<string, string> = {
  "日期不完整或截止时间无效，请核实登机截止日期和时间。":
    "Check the boarding cutoff date and time.",
  "未识别到登机截止或起飞时间，请手动填写登机截止时间。":
    "No cutoff or departure was detected. Enter the cutoff manually.",
  "时间顺序异常，请核实登机截止日期和时间。":
    "The times appear out of order. Check the boarding cutoff.",
  "票面航段信息有冲突，请裁剪到同一航段再上传。":
    "Multiple legs detected. Crop the image to one flight.",
  "票面可能不是广州白云 T2 出发，请核对出发机场和航站楼。未自动填入。":
    "This may depart from another airport or terminal. No fields were filled.",
  "请确认从广州白云 T2 出发。": "Confirm departure from Guangzhou Baiyun T2.",
  "登机口未识别或未收录，请按机场航班屏核对。":
    "Gate missing or unknown. Check the airport display.",
};
const maxBytes = 10 * 1024 * 1024;

function isHeif(file: File) {
  return /^image\/hei[cf]$/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
}

// Safari can decode HEIC natively. Only the converted JPEG can be uploaded.
async function asJpeg(file: File): Promise<Blob | null> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    const scale = Math.min(
      1,
      4096 / Math.max(image.naturalWidth, image.naturalHeight),
    );
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.9),
    );
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

type TripFields = Pick<
  Settings,
  "gate" | "cutoff_at" | "flight_number" | "island" | "cutoff_estimate_min"
>;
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
  cutoff_source: "printed" | "estimated" | null;
  cutoff_estimate_min: number | null;
  warnings: string[];
};

function summary({ fields: f }: Result) {
  return [
    f.flight_number,
    f.flight_date,
    f.origin && f.destination
      ? f.origin + " → " + f.destination
      : f.origin
        ? f.origin + tr(" 出发", " departure")
        : f.destination && tr("飞往 ", "To ") + f.destination,
    f.terminal,
    f.gate && tr("登机口 ", "Gate ") + f.gate,
    f.seat && tr("座位 ", "Seat ") + f.seat,
    f.boarding_time && tr("登机 ", "Boarding ") + f.boarding_time,
    f.cutoff_time && tr("截止 ", "Cutoff ") + f.cutoff_time,
    f.departure_time && tr("起飞 ", "Departure ") + f.departure_time,
  ].filter(Boolean);
}

export function TicketScan({
  ready,
  busy,
  setBusy,
  draft,
  update,
}: {
  ready: boolean | undefined;
  busy: boolean;
  setBusy: (busy: boolean) => void;
  draft: TripFields;
  update: (fields: TripFields) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const pending = useRef<AbortController>();
  const [selected, choose] = useState<File>();
  const [result, show] = useState<Result>();
  const [error, warn] = useState("");
  const [prior, remember] = useState<TripFields>();
  const [dragging, hover] = useState(false);
  useEffect(() => () => pending.current?.abort(), []);

  function selectFile(files: FileList) {
    if (!ready || busy || !files.length) return;
    choose(undefined);
    const file = files[0];
    if (files.length !== 1 || !file.size || file.size > maxBytes) {
      warn(
        tr(
          "请选择一张 10 MB 以内的机票图片。",
          "Choose one ticket image up to 10 MB.",
        ),
      );
      return;
    }
    if (
      !isHeif(file) &&
      !/^image\/(jpeg|png|webp)$/i.test(file.type) &&
      !(!file.type && /\.(jpe?g|png|webp)$/i.test(file.name))
    ) {
      warn(
        tr(
          "请选择 JPG、PNG 或 WebP 图片。",
          "Choose a JPG, PNG or WebP image.",
        ),
      );
      return;
    }
    warn("");
    choose(file);
  }

  async function share() {
    if (!ready || !selected || pending.current) return;
    choose(undefined);
    const request = new AbortController();
    pending.current = request;
    setBusy(true);
    try {
      const image = isHeif(selected) ? await asJpeg(selected) : selected;
      if (request.signal.aborted) return;
      if (!image) {
        warn(
          tr(
            "浏览器无法转换 HEIC / HEIF 图片。请用「预览」导出为 JPG，或改用截图。",
            "This browser cannot convert HEIC or HEIF. Export as JPG or use a screenshot.",
          ),
        );
        return;
      }
      if (image.size > maxBytes) {
        warn(
          tr(
            "转换后图片超过 10 MB，请裁剪到机票区域或改用截图。",
            "Converted image exceeds 10 MB. Crop it or use a screenshot.",
          ),
        );
        return;
      }
      const body = new FormData();
      body.append("file", image, "ticket");
      const res = await fetch("/api/v2/t2/ticket/scan", {
        method: "POST",
        headers: { "X-Share-With-OpenAI": "true" },
        body,
        signal: request.signal,
      });
      const data = await res.json();
      if (request.signal.aborted) return;
      if (!res.ok) {
        warn(
          (res.status === 429 && !campus
            ? tr("请求较多，请稍后重试。", "Please try again later. ")
            : res.status === 404
              ? tr(
                  "当前后端版本不支持识别，请更新并重启。",
                  "This server does not support ticket scanning. ",
                )
              : typeof data.detail === "string"
                ? english() && /[\u3400-\u9fff]/.test(data.detail)
                  ? "Check your image or enter flight details manually. "
                  : data.detail
                : tr("识别失败，请重试。", "Scan failed. Try again. ")) +
            tr("原表单未变。", "Your entries are unchanged."),
        );
        return;
      }
      const scan: Result = data;
      show(scan);
      if (scan.status === "review") {
        const { gate, cutoff_at, flight_number, island, cutoff_estimate_min } =
          draft;
        remember({
          gate,
          cutoff_at,
          flight_number,
          island,
          cutoff_estimate_min,
        });
        // Never reuse the previous flight's gate or deadline for a partial scan.
        update({
          flight_number: scan.fields.flight_number || "",
          gate: scan.gate_ref || "",
          island: "",
          cutoff_at: scan.cutoff_at || "",
          cutoff_estimate_min:
            scan.cutoff_source === "estimated"
              ? (scan.cutoff_estimate_min ?? undefined)
              : undefined,
        });
      } else {
        remember(undefined);
      }
    } catch {
      if (!request.signal.aborted)
        warn(
          tr(
            "无法连接识别服务，请重试或手动填写。原表单未变。",
            "Cannot connect. Try again or enter your ticket manually.",
          ),
        );
    } finally {
      if (pending.current === request) {
        pending.current = undefined;
        setBusy(false);
      }
    }
  }

  if (!ready && !busy) {
    return (
      <section
        className="ticket-scan"
        aria-label={tr("机票识别", "Ticket scan")}
      >
        {ready === undefined ? (
          <p role="status">{tr("正在连接识别服务…", "Connecting…")}</p>
        ) : campus ? (
          <p>
            {tr(
              "暂未开放机票识别，请手动填写行程。",
              "Ticket scan unavailable. Enter your details below.",
            )}
          </p>
        ) : (
          <details className="ticket-offline">
            <summary>
              {tr(
                "机票识别未启用 · 如何开启",
                "Ticket scan unavailable · Learn more",
              )}
            </summary>
            <p>
              {tr(
                "在服务端 .env 中配置 OPENAI_API_KEY，关闭离线模式（RBCC_OFFLINE=0），重启服务后刷新页面。也可直接手动填写行程。",
                "Enter the details manually or ask the host to enable ticket recognition and restart the server.",
              )}
            </p>
          </details>
        )}
      </section>
    );
  }

  return (
    <section className="ticket-scan" aria-label={tr("机票识别", "Ticket scan")}>
      <input
        ref={fileInput}
        hidden
        type="file"
        aria-label={tr("选择机票图片", "Choose a ticket image")}
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
        onChange={(e) => {
          if (e.target.files) selectFile(e.target.files);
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
          if (!busy) hover(true);
        }}
        onDragLeave={() => hover(false)}
        onDrop={(e) => {
          e.preventDefault();
          hover(false);
          selectFile(e.dataTransfer.files);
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
              ? tr("正在识别，点此取消", "Scanning · Tap to cancel")
              : dragging
                ? tr("松开以选择图片", "Drop image here")
                : selected || result
                  ? tr("重新选择机票", "Choose another image")
                  : tr("选择机票或登机牌", "Upload a ticket or boarding pass")}
          </strong>
          <small>
            {busy
              ? tr(
                  "取消后不回填，已发送的图片无法撤回",
                  "Cancel to skip autofill. Sent images cannot be recalled.",
                )
              : selected?.name ||
                tr(
                  "可拖入 JPG、PNG、WebP 图片 · 最大 10 MB",
                  "Drop a JPG, PNG or WebP image · 10 MB max",
                )}
          </small>
        </span>
        {busy && <X />}
      </button>
      <div aria-live="polite">
        {selected && (
          <div className="ticket-confirm">
            {tr(
              "请先遮挡姓名、证件号、票号和条码。",
              "Hide your name, ID, ticket number and barcode before uploading.",
            )}
            <div className="t2-row">
              <button type="button" onClick={() => choose(undefined)}>
                {tr("取消", "Cancel")}
              </button>
              <button type="button" className="primary" onClick={share}>
                {tr("确认发送给 OpenAI 识别", "Send to OpenAI for recognition")}
              </button>
            </div>
          </div>
        )}
        {error && <div className="ticket-caution">{error}</div>}
        {!busy && !selected && result && (
          <div className="ticket-read">
            <div className="t2-row">
              <strong>
                {result.status === "review"
                  ? tr("识别结果 · 请核对", "Review the detected details")
                  : tr("未自动填入", "No fields filled")}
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
                  <Undo2 /> {tr("撤销", "Undo")}
                </button>
              )}
            </div>
            <div className="ticket-values">
              {summary(result).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            {result.warnings.map((msg) => (
              <div
                className="ticket-caution"
                key={tr(
                  msg,
                  alerts[msg] ??
                    "Check the details against your flight information.",
                )}
              >
                {tr(
                  msg,
                  alerts[msg] ??
                    "Check the details against your flight information.",
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
