package com.yuntu.baiyun.offline;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.Toast;
import java.io.*;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONException;
import org.json.JSONObject;

// Offline companion to the Expo build. The WebView cannot visit network URLs
// or read files. The only binary available to the bridge is the packaged GLB.
public final class MainActivity extends Activity {
    private WebView page;
    private LinearLayout tabs;
    private final Button[] items = new Button[4];
    private final String[] english = {"Trip", "Map", "Assistant", "Profile"};
    private final String[] chinese = {"行程", "地图", "助手", "我的"};
    private boolean zh, ready, setup;
    private int tab;
    private final ExecutorService reader = Executors.newSingleThreadExecutor();
    private final byte[] buffer = new byte[96 * 1024];
    private InputStream model;
    private boolean streaming;
    private int streamVersion;

    private int dp(int n) {
        return Math.round(n * getResources().getDisplayMetrics().density);
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        zh = getPreferences(MODE_PRIVATE).getBoolean("zh", false);
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        getWindow().setStatusBarColor(Color.WHITE);
        getWindow().setNavigationBarColor(Color.WHITE);
        LinearLayout root = new LinearLayout(this);
        root.setBackgroundColor(Color.WHITE);
        root.setOrientation(LinearLayout.VERTICAL);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets pad = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(pad.left, pad.top, pad.right, pad.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        page = new WebView(this);
        page.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings settings = page.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setGeolocationEnabled(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        page.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest r) {
                return true;
            }
            @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                Toast.makeText(MainActivity.this, zh ? "请重新打开云途" : "Please reopen Yuntu", Toast.LENGTH_LONG).show();
                finish();
                return true;
            }
        });
        page.addJavascriptInterface(new Bridge(), "ReactNativeWebView");
        root.addView(page, new LinearLayout.LayoutParams(-1, 0, 1));
        tabs = new LinearLayout(this);
        tabs.setOrientation(LinearLayout.HORIZONTAL);
        tabs.setPadding(dp(6), dp(6), dp(6), dp(6));
        for (int i = 0; i < items.length; i++) {
            final int index = i;
            Button b = items[i] = new Button(this);
            b.setAllCaps(false);
            b.setTextSize(13);
            b.setPadding(0, 0, 0, 0);
            b.setMinWidth(0);
            b.setMinimumWidth(0);
            b.setGravity(Gravity.CENTER);
            b.setStateListAnimator(null);
            b.setOnClickListener(v -> send("window.yuntuTab?.(" + index + ")"));
            tabs.addView(b, new LinearLayout.LayoutParams(0, dp(48), 1));
        }
        root.addView(tabs, new LinearLayout.LayoutParams(-1, -2));
        updateTabs();
        setContentView(root);
        reader.execute(() -> {
            try (InputStream input = getAssets().open("phone.html");
                 ByteArrayOutputStream output = new ByteArrayOutputStream()) {
                byte[] chunk = new byte[32768];
                int n;
                while ((n = input.read(chunk)) > 0) output.write(chunk, 0, n);
                String html = output.toString("UTF-8").replace("<html lang=\"en\">",
                    zh ? "<html lang=\"zh-CN\">" : "<html lang=\"en\">");
                runOnUiThread(() -> {
                    if (page != null) page.loadDataWithBaseURL("https://appassets.androidplatform.net/",
                        html, "text/html", "utf-8", null);
                });
            } catch (IOException e) {
                runOnUiThread(() -> finish());
            }
        });
    }

    private void updateTabs() {
        tabs.setVisibility(ready && !setup ? View.VISIBLE : View.GONE);
        for (int i = 0; i < items.length; i++) {
            Button b = items[i];
            b.setText((zh ? chinese : english)[i]);
            b.setSelected(tab == i);
            b.setTextColor(tab == i ? 0xff205be5 : 0xff516580);
            GradientDrawable bg = new GradientDrawable();
            bg.setCornerRadius(dp(18));
            bg.setColor(tab == i ? 0xffebf2ff : Color.WHITE);
            b.setBackground(bg);
        }
    }

    private void send(String js) {
        if (page != null) page.evaluateJavascript(js, null);
    }

    public final class Bridge {
        @JavascriptInterface public void postMessage(String json) {
            if (json == null || json.length() > 24576) return;
            try {
                JSONObject message = new JSONObject(json);
                runOnUiThread(() -> receive(message));
            } catch (JSONException ignored) {}
        }
    }

    private void receive(JSONObject event) {
        if (page == null) return;
        String value = event.optString("value");
        switch (event.optString("action")) {
            case "ready": ready = true; break;
            case "setup": setup = "open".equals(value); break;
            case "tab":
                if (value.matches("[0-3]")) tab = Integer.parseInt(value);
                break;
            case "language":
                zh = "zh".equals(value);
                getPreferences(MODE_PRIVATE).edit().putBoolean("zh", zh).apply();
                break;
            case "loadModel":
                if (!streaming) {
                    streaming = true;
                    readChunk(++streamVersion);
                }
                return;
            case "ask":
            case "connect":
                send("window.yuntuResult?.(" + event.optInt("id") + ",503,'')");
                return;
            case "share":
                if (!value.isEmpty()) startActivity(Intent.createChooser(
                    new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, value),
                    zh ? "分享行程" : "Share trip"));
                return;
            default: return;
        }
        updateTabs();
    }

    // Transfer 96 KiB blocks. Each non-final block is exactly divisible by 3,
    // so that the phone's existing yuntuModelPart receiver can join the text.
    private void readChunk(int version) {
        reader.execute(() -> {
            try {
                if (model == null) model = getAssets().open("t2.glb.gz");
                int count = 0;
                while (count < buffer.length) {
                    int n = model.read(buffer, count, buffer.length - count);
                    if (n < 0) break;
                    count += n;
                }
                // AssetInputStream.available() reports remaining asset bytes.
                boolean last = model.available() == 0;
                String part = Base64.encodeToString(buffer, 0, count, Base64.NO_WRAP);
                if (last) closeModel();
                runOnUiThread(() -> {
                    if (page == null || streamVersion != version) return;
                    if (last) streaming = false;
                    page.evaluateJavascript("window.yuntuModelPart?.('" + part + "'," + last + ")", result -> {
                        if (!last && page != null && streamVersion == version) readChunk(version);
                    });
                });
            } catch (IOException e) {
                closeModel();
                runOnUiThread(() -> {
                    if (page == null || streamVersion != version) return;
                    streaming = false;
                    send("window.yuntuModelPart?.('',true)");
                });
            }
        });
    }

    private void closeModel() {
        try { if (model != null) model.close(); } catch (IOException ignored) {}
        model = null;
    }

    @Override public void onBackPressed() {
        if (page == null || !ready) { finish(); return; }
        page.evaluateJavascript("Boolean(window.yuntuBack?.())", result -> {
            if (!"true".equals(result)) finish();
        });
    }

    @Override protected void onDestroy() {
        ++streamVersion;
        reader.execute(this::closeModel);
        reader.shutdown();
        if (page != null) {
            page.removeJavascriptInterface("ReactNativeWebView");
            ((LinearLayout)page.getParent()).removeView(page);
            page.destroy();
            page = null;
        }
        super.onDestroy();
    }
}
