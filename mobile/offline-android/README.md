# Yuntu Offline for Android

This small Android host packages the same phone document and Baiyun T2 model used in the Expo preview. It is a separate offline demo with package ID `com.yuntu.baiyun.offline`. The Expo project, online AI and Mac relay stay separate.

Install the resulting APK on an Android 8+ phone with a current Android System WebView. Hardware-accelerated WebGL 2 is needed for the 3D views. The mobile UI can fall back to its floor plan. No account, Metro server or network connection is needed.

This is a local trial build. Each build creates a new temporary signing key and discards it on exit. To install another local trial APK over an earlier one, uninstall **Yuntu Offline** first. This also removes the app's stored preferences. Do not use this workflow for Play Store releases or persistent signing.

## Build

Run these commands from the repository root. Use the actual location of this directory for the build script. The builder expects Python 3.9+, Java 17 or 21 with `javac` and `keytool`, Android SDK Platform 35, and Android Build Tools 35.0.0 on the host. It does not download dependencies or accept any SDK terms.

```sh
(cd frontend && pnpm build:mobile)
python3 mobile/offline-android/build.py \
  --project "$PWD" \
  --platform "$ANDROID_HOME/platforms/android-35" \
  --tools "$ANDROID_HOME/build-tools/35.0.0" \
  --out "$PWD/Yuntu-Offline.apk"
```

Skip the first command when using an up-to-date committed `mobile/bundle/phone.json`. The builder also reads the repo's `mobile/icon.png`, `mobile/bundle/three.LICENSE.txt` and `frontend/public/app/t2.glb.gz`.

On a host with a Java runtime and keytool but no javac, pass `--ecj /path/to/ecj-3.40.0.jar`. The supported [Eclipse Compiler for Java from Maven Central](https://repo.maven.apache.org/maven2/org/eclipse/jdt/ecj/3.40.0/ecj-3.40.0.jar) is checked against the SHA-256 in the build script. The compiler is not embedded in the APK.

## Scope

- Android provides the four tabs, system insets, Back action and language preference. The web document owns the trip, onboarding, live movement, 3D camera and local assistant.
- The host sets `window.yuntuOffline = true` before the bundled script runs. It responds to the Expo-compatible `loadModel` message with bounded chunks via `window.yuntuModelPart`.
- The manifest requests no permissions. Network loading, geolocation, file access and content access are disabled. The bridge always rejects online connection and chat requests. No account, relay URL, model key or signing material is packaged.
- An explicit Share action opens Android's chooser. No sharing happens until the user picks a target.
