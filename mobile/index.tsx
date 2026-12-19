import { registerRootComponent } from "expo";
import Constants from "expo-constants";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  KeyboardAvoidingView,
  NativeModules,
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

// Resolve the same HTTPS tunnel Expo Go used to load this project.
// Never let content inside the document select a remote URL.
function apiRoot() {
  const host =
    Constants.expoConfig?.hostUri ?? NativeModules.SourceCode?.scriptURL;
  if (typeof host !== "string") return;
  const authority = host.replace(/^[a-z]+:\/\//i, "").split("/")[0];
  if (!/^[a-z0-9.-]+(?::\d+)?$/i.test(authority)) return;
  return "https://" + authority.replace(/:(80|443)$/, "") + "/_yuntu/";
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

  async function request(
    action: "ask" | "connect",
    id: number,
    payload: unknown,
  ) {
    const before = session.current;
    const root = apiRoot();
    const pin = action === "connect" ? String(payload) : code.current;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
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
    try {
      if (!root || !/^\d{6}$/.test(pin)) return respond(503);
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
        code.current = pin;
        respond(200);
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
    if (data.length > 24576) return;
    let event;
    try {
      event = JSON.parse(data);
    } catch {
      return;
    }
    const { action, value, id } = event ?? {};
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
      code.current = "";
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
            javaScriptCanOpenWindowsAutomatically={false}
            onRenderProcessGone={() => setStatus("error")}
            onContentProcessDidTerminate={() => setStatus("error")}
            onError={() => setStatus("error")}
          />
        )}
        {status === "ready" ? (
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
                  session.current++;
                  code.current = "";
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
