import { registerRootComponent } from "expo";
import { expoRelay, PairRelay } from "./Relay";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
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

// Send the compressed airport only on demand. Each frame transfers a small
// base64 slice to keep individual native WebView messages bounded.
function sendModel(web: WebView<object>, finished: () => void) {
  const part = 128 * 1024;
  let frame = 0,
    offset = 0;
  function pump() {
    try {
      const { data } = require("./bundle/t2-model.json") as { data: string };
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
      if (last) finished();
      else frame = requestAnimationFrame(pump);
    } catch {
      finished();
      web.injectJavaScript("window.yuntuModelPart?.('',true);true;");
    }
  }
  frame = requestAnimationFrame(pump);
  return () => cancelAnimationFrame(frame);
}

function Yuntu() {
  const page = useRef<WebView<object>>(null);
  const [source, load] = useState<{ html: string }>();
  const [language, setLanguage] = useState<Language>("en");
  const [tab, setTab] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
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
    let active = true;
    AsyncStorage.getItem(pref)
      .catch(() => null)
      .then((value) => {
        if (!active) return;
        const locale = value === "zh" ? "zh" : "en";
        setLanguage(locale);
        load({
          html:
            locale === "en" ? html : html.replace('lang="en"', 'lang="zh-CN"'),
        });
      });
    return () => {
      active = false;
    };
  }, [generation]);
  useEffect(() => {
    if (status !== "loading" || !source) return;
    const timer = setTimeout(() => setStatus("error"), 20000);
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
    if (action === "ready") {
      setStatus("ready");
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
            bounces={false}
            overScrollMode="never"
            contentInsetAdjustmentBehavior="never"
            allowFileAccess={false}
            androidLayerType="hardware"
            javaScriptCanOpenWindowsAutomatically={false}
            onRenderProcessGone={() => setStatus("error")}
            onContentProcessDidTerminate={() => setStatus("error")}
            onError={() => setStatus("error")}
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
            {status === "loading" ? (
              <ActivityIndicator color={blue} />
            ) : (
              <Pressable
                style={styles.retry}
                onPress={() => {
                  load(undefined);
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
    <SafeAreaProvider>
      <Yuntu />
    </SafeAreaProvider>
  );
}
registerRootComponent(Root);
