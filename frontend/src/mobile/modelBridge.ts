// Only imported by the embedded document. The WebView has no remote model URL.
// Transfer on demand in bounded base64 messages instead of inflating the HTML.
import { host } from "./bridge";
const model = host as typeof host & {
  yuntuLoadModel?: () => Promise<ArrayBuffer>;
  yuntuModelPart?: (piece: string, last: boolean) => void;
};
model.yuntuLoadModel = () =>
  new Promise<ArrayBuffer>((resolve, reject) => {
    const bridge = model.ReactNativeWebView;
    if (!bridge) return reject(new Error("No Expo model source"));
    const chunks: string[] = [];
    let size = 0;
    function finish() {
      delete model.yuntuModelPart;
      window.clearTimeout(timeout);
    }
    function abort() {
      finish();
      reject(new Error("Incomplete T2 model"));
    }
    const timeout = window.setTimeout(abort, 40000);
    model.yuntuModelPart = (piece, last) => {
      if (
        typeof piece !== "string" ||
        (size += piece.length) > 16 * 1024 * 1024 ||
        (!piece && last)
      )
        return abort();
      chunks.push(piece);
      if (!last) return;
      finish();
      try {
        const raw = atob(chunks.join(""));
        const bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        resolve(bytes.buffer);
      } catch (error) {
        reject(error);
      }
    };
    bridge.postMessage(JSON.stringify({ action: "loadModel" }));
  });
