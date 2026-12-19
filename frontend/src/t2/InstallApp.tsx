import { useEffect, useRef, useState } from "react";
import { Download, EllipsisVertical, Share, X } from "lucide-react";
import { tr } from "../language";
import "./install.css";

interface InstallPrompt extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function InstallSteps() {
  const ua = navigator.userAgent;
  const ios =
    /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios)
    return (
      <ol>
        <li>
          {tr(
            "在 Safari 中打开此页，点按",
            "Open this page in Safari and tap ",
          )}{" "}
          <Share aria-hidden /> <b>{tr("分享", "Share")}</b>
          {tr("。", ".")}
        </li>
        <li>
          {tr("选择", "Select ")}
          <b>{tr("添加到主屏幕", "Add to Home Screen")}</b>
          {tr(
            "。若出现「作为网页 App 打开」，保持开启，再点按",
            ". If you see “Open as Web App”, leave it on. Tap ",
          )}
          <b>{tr("添加", "Add")}</b>
          {tr("。", ".")}
        </li>
      </ol>
    );
  if (/Android/.test(ua))
    return (
      <ol>
        <li>
          {tr(
            "在 Chrome 中打开此页，点按右上角的",
            "Open this page in Chrome and tap the top-right ",
          )}
          <EllipsisVertical aria-hidden />
          <b>{tr("菜单", "menu")}</b>
          {tr("。", ".")}
        </li>
        <li>
          {tr("选择", "Select ")}
          <b>{tr("添加到主屏幕", "Add to Home screen")}</b>
          {tr("或", " or ")}
          <b>{tr("安装应用", "Install app")}</b>
          {tr("，按提示确认。", " and follow the prompts.")}
        </li>
      </ol>
    );
  return (
    <ol>
      <li>
        {tr(
          "在 Chrome 或 Edge 中打开此页，点击地址栏的",
          "In Chrome or Edge, click the ",
        )}
        <b>{tr("安装", "Install")}</b>
        {tr("图标并确认。", " icon in the address bar and confirm.")}
      </li>
      <li>
        {tr("在 Mac 上也可使用 Safari，选择", "In Safari on Mac, choose ")}
        <b>{tr("文件", "File")}</b>
        {tr("中的", " → ")}
        <b>{tr("添加到程序坞", "Add to Dock")}</b>
        {tr("。", ".")}
      </li>
    </ol>
  );
}

const notices = {
  accepted: () =>
    tr(
      "已提交安装请求，请按系统提示完成安装。",
      "Follow your device’s prompts to finish installing Yuntu.",
    ),
  dismissed: () =>
    tr(
      "已取消安装。你也可以稍后手动添加。",
      "Installation cancelled. You can add Yuntu manually later.",
    ),
  failed: () =>
    tr(
      "未能打开系统安装窗口，请手动添加。",
      "Could not open the installer. Please add Yuntu manually.",
    ),
};

// Keep listening while the traveler moves between tabs. Chromium offers a
// single-use prompt, which must be invoked directly by a user gesture.
export function InstallApp({ visible }: { visible: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [installed, setInstalled] = useState(
    () =>
      window.matchMedia("(display-mode: standalone)").matches ||
      !!(navigator as Navigator & { standalone?: boolean }).standalone,
  );
  const [prompt, setPrompt] = useState<InstallPrompt>();
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<keyof typeof notices>();
  useEffect(() => {
    const offer = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
      setNotice(undefined);
    };
    const finish = () => {
      dialog.current?.close();
      setPrompt(undefined);
      setInstalled(true);
    };
    window.addEventListener("beforeinstallprompt", offer);
    window.addEventListener("appinstalled", finish);
    return () => {
      window.removeEventListener("beforeinstallprompt", offer);
      window.removeEventListener("appinstalled", finish);
    };
  }, []);

  async function install() {
    if (!prompt || pending) return;
    setPending(true);
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      setNotice(outcome);
    } catch {
      setNotice("failed");
    } finally {
      setPrompt(undefined);
      setPending(false);
    }
  }

  if (!visible || installed) return null;
  return (
    <>
      <button
        className="install-link"
        aria-haspopup="dialog"
        type="button"
        onClick={() => dialog.current?.showModal()}
      >
        <Download aria-hidden /> {tr("安装云途", "Install Yuntu")}
      </button>
      <dialog
        ref={dialog}
        className="install-dialog"
        aria-labelledby="install-title"
        onClose={() => setNotice(undefined)}
      >
        <header>
          <img src="/app/icon-192.png" alt="" width="48" height="48" />
          <div>
            <h2 id="install-title">{tr("安装云途", "Install Yuntu")}</h2>
            <span>
              {tr("Yuntu 云途 · 广州白云 T2", "Yuntu · Guangzhou Baiyun T2")}
            </span>
          </div>
          <button
            type="button"
            className="t2-quiet"
            aria-label={tr("关闭安装说明", "Close installation instructions")}
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden />
          </button>
        </header>
        <p role="status">{notice && notices[notice]()}</p>
        {prompt ? (
          <button
            className="primary"
            type="button"
            onClick={install}
            disabled={pending}
          >
            <Download aria-hidden />
            {pending
              ? tr("等待系统确认…", "Waiting for confirmation…")
              : tr("立即安装", "Install now")}
          </button>
        ) : window.isSecureContext ? (
          <InstallSteps />
        ) : (
          <p>
            {tr(
              "请在浏览器中使用云途的 HTTPS 安全地址打开此页后再安装。",
              "Open Yuntu’s HTTPS link in a browser before installing.",
            )}
          </p>
        )}
        <small>
          {tr(
            "云途需要联网使用。离线时不会显示你的行程。",
            "Yuntu requires a connection. Your trip is hidden offline.",
          )}
        </small>
      </dialog>
    </>
  );
}
