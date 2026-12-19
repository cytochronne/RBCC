# Yuntu · Expo Go

### Open the demo

On a Mac with Python 3.11+ and Node.js 24 LTS (24.3+), run `./Yuntu-App.command` at the repository root. The launcher installs missing dependencies and prompts the host to log in to Expo if required. Use an Expo account on the Mac and a compatible version of Expo Go (SDK 58) on each phone.

1. Keep the Mac awake with the terminal running. Share the terminal QR privately. Both phones need Internet access to the Expo tunnel. They can be on different networks.
2. Scan with Camera on iPhone or **Scan QR code** in Expo Go on Android. The first load may take a while. If the tunnel fails, check Expo login and the host network.
3. Use the **中文** or **EN** button on any main tab. It switches the four tabs, trip editor, Live controls, map signs and assistant. The phone remembers this choice. Chat history stays in its original language.
4. To enable online answers, tap **Assistant → Connect AI** and enter the six-digit code printed on the Mac. The code expires when the host stops the service. Tap **AI on** to disconnect.
5. Press **Control + C** on the Mac to end sharing.

### A short walkthrough

- **Trip → Edit** changes the sample flight, gate, departure time, boarding deadline, check-in and baggage. Optional age and mobility settings affect the route and pace.
- Compare the demo routes to Baiyun T2. Tap **Start Live** for the whole trip, or **Start at T2** to skip the city segment.
- Open **Map** and switch between 2D and 3D. During the terminal leg drag the red dot within the current accessible zone. **Stay here** pauses the passenger while time passes. **Pause clock** pauses the demo clock.
- In **Assistant**, try “I need a restroom now”, “Add a 10 min coffee stop” or “Will I make my flight?” Check the proposed gate ETA before confirming a detour.
- Under **Profile → Facilities & equipment**, explore the directory. The demo offers pickup before Live and return at a matching station. Stock stays on this phone.

### Hosting and privacy

Model settings belong in the **repository root** `.env` on the Mac. Keep this file private with `chmod 600 .env`. Set `RBCC_OFFLINE=0`, `RBCC_AGENT_ENABLED=1` and either `OPENAI_API_KEY` or `DEEPSEEK_API_KEY`. With no configured provider the launcher offers hidden input for this session. Press Enter for local mode. Never put keys inside `mobile/`, Expo settings, the phone or an `EXPO_PUBLIC_*` variable.

Expo Go is a development preview. Anyone with the tunnel URL can load the demo. Only give trusted participants the QR and code. Each online question uses the host's provider account. The temporary session shares a quota across phones (default 30 requests per China day and 12 per minute, subject to the global cap). The server keeps aggregate counters. The model receives the question, up to four previous online exchanges, gate, trip stage, travel mode, check-in and baggage flags, timing summary and matching T2 guide excerpts. Do not put sensitive information in questions. The app does not automatically send the age, accessibility preferences, precise map coordinates or provider credentials to other phones.

### Scope and development

This hybrid Expo project uses React Native for navigation, language persistence, sharing and network calls. A bundled WebView renders the phone interface and reuses the existing T2 map, local planner and Live clock. It does not load a remote website. The Mac serves a dedicated chat endpoint through the same Expo tunnel. Local facility lookup and proposed stops work without a provider. Online Q&A uses the project's retrieval and model configuration. The phone owns route edits and requires confirmation. The full desktop tool set, ticket OCR, accounts and shared inventory are outside this phone preview. Locations, queues and travel times are simulated.

The committed document is built from `frontend/src/mobile`. After editing it, run `pnpm build:mobile` from `frontend/` and include the updated `mobile/bundle/phone.json`. For React Native changes use `npm run typecheck` and `npm run bundle` in `mobile/`. The export produces iOS and Android JavaScript bundles. A signed standalone app requires a production API host and a separate native build.
