export type Result = { status: number; answer: string };
export type WebService = {
  chat: boolean;
  scan: boolean;
  provider: string;
  checking: boolean;
  session?: string;
  retry: () => void;
};
type Host = Window & {
  yuntuService?: WebService;
  ReactNativeWebView?: { postMessage: (data: string) => void };
  yuntuTab?: (index: number) => void;
  yuntuBack?: () => boolean;
  yuntuResult?: (id: number, status: number, answer: string) => void;
};
export const host = window as Host;
let seq = 0;
const pending = new Map<number, (result: Result) => void>();
host.yuntuResult = (id, status, answer) =>
  pending.get(id)?.({ status, answer });
export function native(
  action: "tab" | "setup" | "share" | "ready" | "language" | "disconnect",
  value = "",
) {
  host.ReactNativeWebView?.postMessage(JSON.stringify({ action, value }));
}
export function call(
  action: "ask" | "connect" | "scan",
  value: unknown,
): Promise<Result> {
  return new Promise((resolve) => {
    const id = ++seq;
    const timer = setTimeout(
      () => host.yuntuResult?.(id, 503, ""),
      action === "connect" ? 180000 : action === "scan" ? 60000 : 31000,
    );
    pending.set(id, (result) => {
      clearTimeout(timer);
      pending.delete(id);
      resolve(result);
    });
    if (!host.ReactNativeWebView) return host.yuntuResult?.(id, 503, "");
    host.ReactNativeWebView.postMessage(JSON.stringify({ action, id, value }));
  });
}
