import { useEffect, useRef, useState } from "react";
import { ShieldCheck, X } from "lucide-react";
import { tr } from "../language";
import { call, native, host } from "./bridge";

export function connectionError(status: number) {
  if (host.yuntuService && [403, 503, 504].includes(status))
    return tr(
      "在线服务暂时不可用，可使用本机助手。",
      "Online service unavailable. Local guidance is still available.",
    );
  if (status === 403)
    return tr(
      "连接码不正确或已过期，请查看 Mac 终端。",
      "Incorrect or expired code. Check the Mac terminal.",
    );
  if (status === 429)
    return tr(
      "请求过多或演示额度已用完。",
      "Too many requests or the demo limit was reached.",
    );
  if (status === 502)
    return tr(
      "模型没有返回有效回复。",
      "The model did not return a usable answer.",
    );
  return tr(
    "在线助手暂时不可用。请确认 Mac 上的云途 App 服务仍在运行。",
    "AI is unavailable. Check that the Yuntu app service is running on the Mac.",
  );
}

export function Connect({
  online,
  close,
  save,
}: {
  online: boolean;
  close: () => void;
  save: (state: boolean) => void;
}) {
  const el = useRef<HTMLDialogElement>(null);
  const [pin, input] = useState("");
  const [status, setStatus] = useState(0);
  const [busy, wait] = useState(false);
  useEffect(() => {
    el.current?.showModal();
    return () => el.current?.close();
  }, []);
  async function submit() {
    if (busy) return;
    if (online) {
      native("disconnect");
      save(false);
      return;
    }
    if (pin.length !== 6) return;
    wait(true);
    const response = await call("connect", pin);
    if (!el.current) return;
    wait(false);
    if (response.status === 200) save(true);
    else setStatus(response.status);
  }
  return (
    <dialog className="pair" ref={el} onCancel={close}>
      <div className="line">
        <h2>
          {online
            ? tr("在线 AI 已连接", "AI connected")
            : tr("连接在线 AI", "Connect AI")}
        </h2>
        <button aria-label={tr("关闭", "Close")} onClick={close}>
          <X />
        </button>
      </div>
      <p>
        {tr(
          "在线问答会向模型发送问题、最多 4 轮在线对话，以及登机口、时间、行李、值机状态和行程进度。请勿输入个人隐私。",
          "AI receives your question, up to four prior online exchanges and your trip summary, including gate, times, bags, check-in status and progress. Avoid entering personal details.",
        )}
      </p>
      <p>
        <ShieldCheck />
        {tr(
          "年龄、通行偏好和地图坐标留在手机上。改路线需要你确认。",
          "Age, accessibility preferences and map coordinates stay on this device. You confirm route changes.",
        )}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        {!online && (
          <label>
            {tr(
              "输入 Mac 终端显示的 6 位连接码",
              "Enter the six-digit code on your Mac",
            )}
            <input
              value={pin}
              inputMode="numeric"
              maxLength={6}
              placeholder="000000"
              autoComplete="off"
              onChange={(e) => input(e.target.value.replace(/\D/g, ""))}
            />
          </label>
        )}
        {!!status && (
          <p role="alert" className="warning">
            {connectionError(status)}
          </p>
        )}
        <button
          className="primary"
          disabled={busy || (!online && pin.length !== 6)}
        >
          {busy
            ? tr("正在连接…", "Connecting…")
            : online
              ? tr("断开并使用本机助手", "Switch to local help")
              : tr("同意并连接", "Agree and connect")}
        </button>
      </form>
    </dialog>
  );
}
