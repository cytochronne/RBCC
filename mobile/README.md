# Yuntu mobile

## Quick start on a Mac

From the repository root, run `./Yuntu-App.command`. Your existing Node.js 22.19.0 is compatible with Expo SDK 58. The launcher accepts 22.13+ on Node 22, 24.3+ on Node 24 and 26+. It also looks for Node in common nvm, Volta and Homebrew locations. No Node compilation is needed.

1. Install a compatible version of Expo Go on your iPhone or Android phone. Use Python 3.11+ and npm on the Mac. The launcher installs missing project dependencies.
2. Log in to Expo on the Mac if prompted. A hidden prompt for a model key can be skipped by pressing Return to use local guidance.
3. On a physical iPhone, sign in to Expo Go with [the same Expo account as the Mac CLI](https://docs.expo.dev/troubleshooting/expo-go-sign-in-required/). Team membership alone does not satisfy this check. Do not share passwords. Scan the current terminal QR with Camera on iPhone or **Scan QR code** in Expo Go on Android. Keep the terminal open. Participants need Internet access to the Expo tunnel and may use different networks.
4. For online answers, use **Assistant → Connect AI** and enter the six-digit code from the Mac. Use **AI on** to disconnect. Press **Control + C** on the Mac when finished.

For a recording without a server, download the separate [offline Android trial](../releases/Yuntu-Offline.apk). It supports manual ticket entry and local guidance only. [Installation and signing notes](offline-android/README.md)

### If the screen stays blank after sign-in

Return to Expo Go's home screen and scan the current QR again. If the CLI account changed, stop the Mac launcher with Control + C and start it again first. A terminal message saying **iOS Bundled** means Metro built the code. It does not confirm that the phone finished opening it.

Look for **[Yuntu] app mounted** (native startup), **[Yuntu] page loaded** (local document) and **[Yuntu] planner ready** (first trip screen). If startup fails, use **Reload app**. When reporting a failure, include only the last stage or error and leave out the QR, connection code and account details.

Expo Go downloads the airport model when you first open 3D. Keep the tunnel running during that step. Standalone builds include the model locally.

### If iOS says “Could not connect to development server”

If the URL ends in `index.tsx.bundle` plus parameters, the phone failed to download the startup code. Stop the old process with Control + C. Choose one of these commands in the project root and scan the **new** QR code.

| Connection | Mac command | What to expect |
| --- | --- | --- |
| Private hotspot | `./Yuntu-App.command lan` | Connect the Mac to the iPhone's Personal Hotspot first. The QR should start with `exp://` and the private Mac IP printed by the launcher. Allow Expo Go Local Network access and accept the Mac firewall prompt for Node if shown. |
| Alternative tunnel | `./Yuntu-App.command ngrok` | For separate networks. Expo may prompt to install `@expo/ngrok` on first use. |
| Default Expo tunnel | `./Yuntu-App.command` | Uses the normal Expo hosted URL. |

For a LAN connection check, take the host and port from the new QR address and open `http://HOST:PORT/status` in iPhone Safari. A reachable Metro server returns `packager-status:running`. A campus Wi-Fi network can block device-to-device traffic even when both devices use the same network name.

Each mode keeps the optional AI relay on the Mac. Use LAN only on a trusted private network. Its local HTTP traffic, including the pairing code, questions and any submitted ticket image, is unencrypted. Use sample data. The model API key stays on the Mac. Tunnel mode and manually entered relay addresses continue to use HTTPS for online requests.

## Standalone installs

The commands below start internal builds on Expo Application Services (EAS). They upload the mobile client. They do not submit the app to public stores. The host needs a team Expo account with build access. Follow the prompts to link the Expo project and configure signing.

| Command from repo root | Output |
| --- | --- |
| `./Yuntu-App.command apk` | Signed Android APK for direct installation |
| `./Yuntu-App.command ios` | Signed iOS internal build for registered devices, requires Apple Developer membership and provisioning |
| `./Yuntu-App.command ios-simulator` | Simulator build for Xcode, cannot be installed on an iPhone |

For a new iPhone, register its device identifier with the team before building. Expo can guide you through registration during the build. Open the completed EAS installation link on an eligible device. The build runs in the cloud, so the Mac does not need local Android Studio or Xcode to produce a phone build.

The installed app launches with local maps and planning even when Metro and the Mac are off. To connect to the model, enter the six-digit code under **Assistant → Connect AI**. The app then asks for the trusted host address. You have two options.

- With the preview running, paste its Expo tunnel address, such as `exp://your-host.example`. The app sends only HTTPS requests to that host.
- To host AI without Metro, run `./Yuntu-App.command relay` on the Mac. It listens on `127.0.0.1:8781` only. Use a trusted HTTPS reverse proxy with a request limit of 24 KiB for POST requests to `/_yuntu/ask` and `/_yuntu/connect`. For optional ticket recognition, also forward POST `/_yuntu/scan` with a 3 MiB request limit to the same loopback service. Enter the proxy origin, such as `https://your-host.example`, on the phone. The launcher does not create a public hostname in this mode.

Use only a host you trust with the code and online questions. The host address and code are session-only. A new host process generates a new code.

## What to try

- Set preferences and describe a stop in one sentence. Edit your flight, deadline, baggage and check-in settings on the Trip tab.
- Compare routes to T2, then select **Start Live** or begin at T2. Use the Map tab to switch between 2D, 2.5D and first-person 3D. Drag the marker in a map view. **Stay here** pauses the passenger. **Pause clock** stops simulated time.
- Ask “I need a restroom now” or “Add a 10 minute coffee stop”. Review the proposed arrival time and confirm changes.
- Switch languages from the main tabs. The phone remembers the language. Previous messages stay in their original language.
- Use **Flight demo** beside the Live clock to simulate a gate change or flight delay now or after 1, 5 or 10 simulated minutes. Only an explicit change to the boarding cutoff gives you more time. The assistant shows risk warnings in the foreground, even offline.
- From an indoor Live route, find a wheelchair or trolley and select **Walk to pickup point**. Confirm at the station. Repeat for returns. Inventory resets between Live trips. Locations, queues, flight events and travel times are simulated.

## Hosting and privacy

Configure the Mac in the **repository root** `.env` with permissions `chmod 600 .env`. Set `RBCC_OFFLINE=0`, `RBCC_AGENT_ENABLED=1` and either `OPENAI_API_KEY` or `DEEPSEEK_API_KEY`. Keep all secrets outside `mobile/`, Expo settings, EAS build inputs and `EXPO_PUBLIC_*` variables. Only the Mac process calls the model provider.

Share the tunnel link and code privately. Online calls use the host account. The Mac tracks aggregate usage with a shared default limit of 30 requests per China day and 12 per minute, subject to global caps. The model receives the question, up to four prior online exchanges, journey timing, travel mode, gate, stage, baggage and check-in status, plus matching T2 guide excerpts. Age, accessibility preferences and exact map coordinates stay local unless you type them into chat.

The first setup sentence is interpreted locally on the phone. The optional photo step sends a previewed JPEG (up to 2 MiB) to the Mac only after confirmation. The Mac needs an active AI relay and `OPENAI_API_KEY` to send it to OpenAI for recognition. The default shared photo allowance is three calls per day and one per minute. Cover names, codes and ticket numbers first. Confirm the extracted fields, especially any estimated deadline, against the airline's information.

## Development

React Native handles tabs, language persistence, device sharing and the authenticated relay. A bundled WebView runs the phone interface, planner and Live clock. The first-person asset ships with the app and transfers to the WebView in 128 KiB chunks on request. The mobile planner owns confirmed route edits. The native app and web app have separate journey state, account and inventory scopes.

After editing `frontend/src/mobile` or the 3D asset, run `pnpm build:mobile` in `frontend/` and include the generated files under `mobile/bundle/`. The EAS command runs from `mobile/` with `EAS_NO_VCS=1`. Update `mobile/.easignore` if the native client needs additional files. A local `npm run bundle` exports JavaScript bundles only.

## One QR for a hosted demonstration

Use [the Pages app](https://panzersaikou.github.io/model_T2/) or [display its QR](https://panzersaikou.github.io/model_T2/share.html). Students only need a modern mobile browser. On a Mac with Python 3.11 or later and Git access to `panzersaikou/model_T2`, run this from the RBCC root.

```bash
chmod 600 .env
./Yuntu-Online.command
```

Use the same private `.env` as the Expo launcher. Set `OPENAI_API_KEY` and `RBCC_OFFLINE=0`. If configured, DeepSeek handles open questions while OpenAI handles ticket photos. Never commit that file. Keep the Mac awake with the terminal open. Press Control+C to stop. The server closes automatically after one hour. People with the public link can use the host's quota while it runs. Defaults for this launcher are 120 chat calls and 20 scans per China day, shared with the Expo usage database. Lower the caps with `RBCC_CHAT_DAILY_LIMIT` and `RBCC_TICKET_DAILY_LIMIT` in the Mac's .env. Failed provider attempts count.

The Mac establishes an HTTPS tunnel and commits only the public service address, expiry, active flag and temporary verification public key to `session.json` on the model repository's `gh-pages` branch. Git preserves previous announcements. The app verifies the live host before enabling AI. A successful push may take a minute to reach Pages. If Git cannot update the site, use the temporary QR printed on the Mac. If a previous offline version is cached, reload once after the new app finishes saving.

1. Choose **Continue** or **Skip preferences** to reach **Scan a ticket or boarding pass**. Use a fictional sample with identifiers obscured. Only **Agree and send to OpenAI** uploads the preview. Confirm extracted fields before applying them.
2. Or tap **Use demo → Assistant**. When **AI on** appears, ask “How do boarding groups work?” to exercise online chat. Stop comparisons, route changes and safety checks run locally. Tap **AI on** for local chat only.
3. The fixed QR still opens the app after the host disconnects. The cache holds app files and the T2 model only. The temporary tunnel address is for this session only.

To rebuild the Pages files after changes, run `pnpm build:mobile` under `frontend`, then `python -m deploy.phone.build PATH_TO_PAGES_CHECKOUT` from the RBCC root. Preserve the QR, share page and live state when deploying. Browser regression checks run via `python tests/browser_phone_qr.py` with local test doubles.
