import Constants from "expo-constants";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  NativeModules,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Accept a bare origin or an Expo tunnel address. Never let a web message
// nominate the destination for a passcode or a conversation.
function relayRoot(address: string) {
  const match =
    /^(?:https|exps?):\/\/([a-z0-9.-]+)(?::([1-9]\d{0,4}))?(?:\/_yuntu)?\/?$/i.exec(
      address.trim(),
    );
  if (!match || !match[1].includes(".") || Number(match[2]) > 65535) return;
  const port =
    match[2] && !["80", "443"].includes(match[2]) ? ":" + match[2] : "";
  return "https://" + match[1] + port + "/_yuntu/";
}

export function expoRelay() {
  if (!__DEV__) return;
  const host =
    Constants.expoConfig?.hostUri ?? NativeModules.SourceCode?.scriptURL;
  if (typeof host !== "string") return;
  const authority = host.replace(/^[a-z]+:\/\//i, "").split("/")[0];
  // Only an explicit LAN launch may pair over HTTP, and only to the
  // private IPv4 host serving this preview. Manually entered hosts stay HTTPS.
  const lan = process.env.EXPO_PUBLIC_YUNTU_LAN_HOST;
  const [address, port, extra] = authority.split(":");
  if (
    lan === address &&
    /^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.)/.test(address) &&
    /^\d{1,3}(?:\.\d{1,3}){3}$/.test(address) &&
    /^[1-9]\d{0,4}$/.test(port) &&
    Number(port) <= 65535 &&
    extra === undefined
  )
    return "http://" + authority + "/_yuntu/";
  return relayRoot("https://" + authority);
}

// Standalone installations have no Metro URL. The user explicitly chooses
// the host for this session before any credentials leave the native app.
export function PairRelay({
  en,
  finish,
}: {
  en: boolean;
  finish: (url?: string) => void;
}) {
  const [address, edit] = useState("");
  const root = relayRoot(address);
  useEffect(() => {
    const timer = setTimeout(() => finish(), 120000);
    return () => clearTimeout(timer);
  }, [finish]);
  return (
    <Modal transparent animationType="fade" onRequestClose={() => finish()}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}
      >
        <View style={styles.card}>
          <Text style={styles.title}>
            {en ? "Connect to Yuntu" : "连接云途服务"}
          </Text>
          <Text style={styles.body}>
            {en
              ? "Paste the HTTPS address or Expo tunnel link from the host you trust. This host receives your code and online questions."
              : "请粘贴可信主机提供的 HTTPS 地址或 Expo 隧道链接。该主机会收到你的连接码和在线提问。"}
          </Text>
          <TextInput
            accessibilityLabel={en ? "Host address" : "主机地址"}
            autoCapitalize="none"
            autoCorrect={false}
            autoFocus
            keyboardType="url"
            maxLength={280}
            placeholder="https://…"
            value={address}
            onChangeText={edit}
            onSubmitEditing={() => root && finish(root)}
            style={styles.input}
          />
          {!!address && !root && (
            <Text style={styles.error}>
              {en
                ? "Enter an https:// or exp:// host without a path."
                : "请输入 https:// 或 exp:// 开头的主机地址，无需路径。"}
            </Text>
          )}
          <View style={styles.row}>
            <Pressable
              accessibilityRole="button"
              onPress={() => finish()}
              style={styles.button}
            >
              <Text style={styles.body}>{en ? "Cancel" : "取消"}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={!root}
              onPress={() => finish(root)}
              style={[
                styles.button,
                { backgroundColor: root ? "#205be5" : "#8495b6" },
              ]}
            >
              <Text style={styles.label}>{en ? "Connect" : "连接"}</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(10,25,48,.4)",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    padding: 20,
    borderRadius: 22,
    gap: 14,
    backgroundColor: "white",
  },
  title: { fontSize: 21, fontWeight: "700", color: "#152745" },
  body: { fontSize: 15, lineHeight: 22, color: "#344865" },
  input: {
    borderColor: "#c7d4ec",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#152745",
  },
  error: { color: "#9b3818" },
  row: { flexDirection: "row", justifyContent: "flex-end", gap: 10 },
  button: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12 },
  label: { fontSize: 15, lineHeight: 22, fontWeight: "600", color: "white" },
});
