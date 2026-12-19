import { registerRootComponent } from "expo";
import { expoRelay, PairRelay } from "./Relay";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  initialWindowMetrics,
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";
import { WebView, type WebViewMessageEvent } from "react-native-webview";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Map from "lucide-react-native/icons/map";
import PlaneTakeoff from "lucide-react-native/icons/plane-takeoff";
import Sparkles from "lucide-react-native/icons/sparkles";
import UserRound from "lucide-react-native/icons/user-round";

const { html } = require("./bundle/phone.json") as { html: string };
const icons = [PlaneTakeoff, Map, Sparkles, UserRound];
const labels = {
  en: ["Trip", "Map", "Assistant", "Profile"],
  zh: ["行程", "地图", "助手", "我的"],
};
type Language = keyof typeof labels;
const pref = "yuntu.language";
const blue = "#205be5";
// Allow the first paint even when Expo Go hasn't delivered iOS window insets
// yet. The provider replaces this snapshot as soon as the native event arrives.
const initialMetrics = initialWindowMetrics ?? {
  frame: { x: 0, y: 0, ...Dimensions.get("window") },
  insets: { top: 0, left: 0, bottom: 0, right: 0 },
};

// Report only a stage, never the error text, URL, ticket or chat contents.
const watchDocument = `
  window.addEventListener("error", function () {
    if (!window.yuntuTab || !document.querySelector("#app > *")) {
      window.ReactNativeWebView?.postMessage('{"action":"renderError"}');
    }
  });
  true;
`;
const failures = {
  timeout: ["The planner took too long to start.", "行程页面启动超时。"],
  script: ["The planner could not open.", "行程页面启动失败。"],
  load: ["The app page failed to load.", "未能加载应用页面。"],
  process: ["The system closed the app page.", "系统已关闭应用页面。"],
};
type Failure = keyof typeof failures;

// A static require, even inside a function, puts the whole airport in Metro's
// startup response. Dynamic import splits it in Expo Go and stays local in
// standalone builds. Transfer bounded slices only to the requesting document.
function sendModel(web: WebView<object>, finished: () => void) {
  const part = 128 * 1024;
  let frame = 0,
    offset = 0;
  let cancelled = false;
  function cancel() {
    cancelled = true;
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
  }
  function fail() {
    if (cancelled) return;
    cancel();
    finished();
    web.injectJavaScript("window.yuntuModelPart?.('',true);true;");
  }
  // Release a stalled transfer before the document's 40-second timeout.
  const timeout = setTimeout(fail, 38000);
  function pump(data: string) {
    if (cancelled) return;
    try {
      const chunk = data.slice(offset, offset + part);
      offset += chunk.length;
      const last = offset >= data.length;
      web.injectJavaScript(
        "window.yuntuModelPart?.(" +
          JSON.stringify(chunk) +
          "," +
          last +
          ");true;",
      );
      if (last) {
        cancel();
        finished();
      } else frame = requestAnimationFrame(() => pump(data));
    } catch {
      fail();
    }
  }
  void import("./bundle/t2-model.json")
    .then((model) => pump(model.default.data))
    .catch(fail);
  return cancel;
}

function Yuntu() {
  const page = useRef<WebView<object>>(null);
  const [source, load] = useState<{ html: string }>();
  const [language, setLanguage] = useState<Language>("en");
  const [tab, setTab] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [failure, setFailure] = useState<Failure>("timeout");
  const [documentLoaded, setDocumentLoaded] = useState(false);
  function failed(reason: Failure) {
    if (__DEV__) console.info("[Yuntu] startup failed", reason);
    setFailure(reason);
    setStatus("error");
  }
  const [generation, restart] = useState(0);
  const en = language === "en";
  const [setup, showSetup] = useState(false);
  const [finishPair, pair] = useState<((root?: string) => void) | undefined>();
  const cancelModel = useRef<(() => void) | null>(null);
  const relay = useRef("");
  const code = useRef("");
  const session = useRef(0);
  const send = (js: string) => page.current?.injectJavaScript(js + ";true;");
  useEffect(() => {
    if (__DEV__) console.info("[Yuntu] app mounted");
    let active = true;
    function start(value: string | null) {
      if (!active) return;
      active = false;
      clearTimeout(fallback);
      const locale = value === "zh" ? "zh" : "en";
      setLanguage(locale);
      load({
        html:
          locale === "en" ? html : html.replace('lang="en"', 'lang="zh-CN"'),
      });
    }
    // A delayed preference read must not block startup or replace a live trip.
    const fallback = setTimeout(() => start(null), 1500);
    void AsyncStorage.getItem(pref)
      .catch(() => null)
      .then(start);
    return () => {
      active = false;
      clearTimeout(fallback);
    };
  }, [generation]);
  useEffect(() => {
    if (status !== "loading" || !source) return;
    const timer = setTimeout(() => failed("timeout"), 20000);
    return () => clearTimeout(timer);
  }, [status, source]);
  useEffect(() => {
    if (status !== "ready") return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      send(
        'if(!window.yuntuBack?.()) window.ReactNativeWebView.postMessage(JSON.stringify({action:"exit"}))',
      );
      return true;
    });
    return () => sub.remove();
  }, [status]);

  useEffect(() => {
    if (status === "error") {
      showSetup(false);
      pair(undefined);
      relay.current = code.current = "";
      session.current++;
    }
    // A new document must never receive the tail of an earlier 3D request.
    return () => {
      cancelModel.current?.();
      cancelModel.current = null;
    };
  }, [generation, status === "error"]);

  async function request(
    action: "ask" | "connect" | "scan",
    id: number,
    payload: unknown,
  ) {
    const before = session.current;
    const pin = action === "connect" ? String(payload) : code.current;
    const respond = (status: number, answer = "") => {
      if (before === session.current)
        send(
          "window.yuntuResult?.(" +
            id +
            "," +
            status +
            "," +
            JSON.stringify(answer) +
            ")",
        );
    };
    if (!/^\d{6}$/.test(pin)) return respond(503);
    let root = action === "connect" ? expoRelay() : relay.current;
    if (!root && action === "connect") {
      root = await new Promise<string | undefined>((resolve) => {
        pair(() => (url?: string) => {
          pair(undefined);
          resolve(url);
        });
      });
    }
    if (!root || before !== session.current) return respond(503);
    const controller = new AbortController();
    const timer = setTimeout(
      () => controller.abort(),
      action === "scan" ? 55000 : 30000,
    );
    try {
      const response = await fetch(root + action, {
        method: "POST",
        signal: controller.signal,
        credentials: "omit",
        headers: { "Content-Type": "application/json", "X-Yuntu-Code": pin },
        body: JSON.stringify(action === "connect" ? {} : payload),
      });
      if (!response.ok) return respond(response.status);
      const body = await response.json();
      if (
        action === "connect" &&
        body.ready === true &&
        session.current === before
      ) {
        relay.current = root;
        code.current = pin;
        respond(200);
      } else if (
        action === "scan" &&
        body?.fields &&
        ["review", "ambiguous", "incompatible"].includes(body.status)
      ) {
        const result = JSON.stringify(body);
        if (result.length <= 8192) respond(200, result);
        else respond(502);
      } else if (
        action === "ask" &&
        typeof body.answer === "string" &&
        body.answer.trim()
      )
        respond(200, body.answer);
      else respond(502);
    } catch {
      respond(503);
    } finally {
      clearTimeout(timer);
    }
  }
  function receive({ nativeEvent: { data } }: WebViewMessageEvent) {
    // Larger bridge messages are reserved for one explicitly approved JPEG.
    const maxEncoded = 4 * Math.ceil((2 * 1024 * 1024) / 3);
    if (data.length > maxEncoded + 256) return;
    let event;
    try {
      event = JSON.parse(data);
    } catch {
      return;
    }
    const { action, value, id } = event ?? {};
    if (action === "scan") {
      if (
        Number.isSafeInteger(id) &&
        value?.consent === true &&
        typeof value.image === "string" &&
        value.image.length <= maxEncoded &&
        value.image.startsWith("/9j/")
      )
        void request("scan", id, { image: value.image, consent: true });
      return;
    }
    if (data.length > 24576) return;
    if (action === "loadModel" && page.current && !cancelModel.current) {
      cancelModel.current = sendModel(page.current, () => {
        cancelModel.current = null;
      });
    }
    if (action === "setup") showSetup(value === "open");
    if (action === "tab" && /^[0-3]$/.test(value)) setTab(Number(value));
    if (action === "renderError") failed("script");
    if (action === "ready" && status === "loading") {
      if (__DEV__) console.info("[Yuntu] planner ready");
      setStatus((current) => (current === "loading" ? "ready" : current));
      setTab(0);
    }
    if (action === "share" && typeof value === "string")
      Share.share({ message: value }).catch(() => {});
    if (action === "language" && (value === "zh" || value === "en")) {
      setLanguage(value);
      AsyncStorage.setItem(pref, value).catch(() => {});
    }
    if (action === "exit") BackHandler.exitApp();
    if (action === "disconnect") {
      session.current++;
      relay.current = code.current = "";
    }
    if ((action === "ask" || action === "connect") && Number.isSafeInteger(id))
      void request(action, id, value);
  }
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.body}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {source && status !== "error" && (
          <WebView<object>
            key={generation}
            ref={page}
            style={styles.body}
            source={source}
            originWhitelist={["*"]}
            onShouldStartLoadWithRequest={({ url }) =>
              url === "about:blank" || url.startsWith("data:text/html")
            }
            onMessage={receive}
            injectedJavaScriptBeforeContentLoaded={watchDocument}
            onLoad={() => {
              if (__DEV__) console.info("[Yuntu] page loaded");
              setDocumentLoaded(true);
            }}
            bounces={false}
            overScrollMode="never"
            contentInsetAdjustmentBehavior="never"
            allowFileAccess={false}
            androidLayerType="hardware"
            javaScriptCanOpenWindowsAutomatically={false}
            onRenderProcessGone={() => failed("process")}
            onContentProcessDidTerminate={() => failed("process")}
            onError={() => failed("load")}
          />
        )}
        {finishPair && <PairRelay en={en} finish={finishPair} />}
        {status === "ready" ? (
          !setup && (
            <View accessibilityRole="tablist" style={styles.tabs}>
              {icons.map((Icon, i) => {
                const selected = tab === i,
                  color = selected ? blue : "#647792";
                return (
                  <Pressable
                    key={i}
                    accessibilityRole="tab"
                    accessibilityState={{ selected }}
                    style={styles.tab}
                    onPress={() => send("window.yuntuTab?.(" + i + ")")}
                  >
                    <View style={[styles.icon, selected && styles.selected]}>
                      <Icon
                        color={color}
                        size={21}
                        strokeWidth={selected ? 2.5 : 1.9}
                      />
                    </View>
                    <Text
                      style={{
                        color,
                        fontSize: 12,
                        fontWeight: selected ? "700" : "500",
                      }}
                    >
                      {labels[language][i]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )
        ) : (
          <View style={styles.splash}>
            <PlaneTakeoff size={44} color={blue} />
            <Text style={styles.brand}>{en ? "Yuntu" : "云途 Yuntu"}</Text>
            <Text style={styles.hint}>
              {status === "error"
                ? failures[failure][en ? 0 : 1]
                : documentLoaded
                  ? en
                    ? "Preparing your trip…"
                    : "正在准备行程…"
                  : en
                    ? "Opening the planner…"
                    : "正在打开行程页面…"}
            </Text>
            {status === "loading" ? (
              <ActivityIndicator color={blue} />
            ) : (
              <Pressable
                style={styles.retry}
                onPress={() => {
                  load(undefined);
                  setDocumentLoaded(false);
                  setStatus("loading");
                  restart(generation + 1);
                }}
              >
                <Text style={{ color: "white" }}>
                  {en ? "Reload app" : "重新加载"}
                </Text>
              </Pressable>
            )}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "white" },
  body: { flex: 1, backgroundColor: "#f3f6fb" },
  splash: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    gap: 18,
    backgroundColor: "#f3f6fb",
  },
  brand: { fontWeight: "700", fontSize: 26, color: "#152745" },
  hint: { color: "#536580", textAlign: "center", paddingHorizontal: 24 },
  retry: {
    backgroundColor: blue,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
  },
  tabs: {
    flexDirection: "row",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: "#dce6f2",
    backgroundColor: "white",
    paddingTop: 6,
    paddingBottom: 5,
  },
  tab: { flex: 1, alignItems: "center", gap: 3, minHeight: 51 },
  icon: {
    height: 29,
    width: 47,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },
  selected: { backgroundColor: "#ebf2ff" },
});
function Root() {
  return (
    <SafeAreaProvider initialMetrics={initialMetrics}>
      <Yuntu />
    </SafeAreaProvider>
  );
}
registerRootComponent(Root);
