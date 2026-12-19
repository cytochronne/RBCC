// Discover the host only from the project deployment. Never trust URL parameters,
// user messages, browser storage or third-party redirects as relay addresses.
(() => {
  const site = "https://panzersaikou.github.io";
  const publicFile =
    "https://raw.githubusercontent.com/panzersaikou/model_T2/gh-pages/session.json";
  const cloud = /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/;
  const pinggy =
    /^https:\/\/(?:[a-z0-9-]+\.){1,3}(?:pinggy(?:-free)?\.link|pinggy\.(?:online|net|io))$/;
  const decode = (s) => Uint8Array.from(atob(s), (x) => x.charCodeAt(0));
  let current,
    pending,
    generation = 0;
  const state = (window.yuntuService = {
    chat: false,
    scan: false,
    checking: true,
    provider: "",
    retry: discover,
  });
  function update(connection, checking = false) {
    current = connection;
    Object.assign(state, {
      chat: !!connection?.chat,
      scan: !!connection?.scan,
      provider: connection?.provider || "",
      session: connection?.public,
      checking,
    });
    window.dispatchEvent(new Event("yuntu-service"));
  }
  async function json(url, options, timeout) {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), timeout);
    try {
      const r = await fetch(url, {
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: options.method === "POST" ? "origin" : "no-referrer",
        redirect: "error",
        signal: abort.signal,
        ...options,
      });
      if (!r.ok) throw Object.assign(new Error(), { status: r.status });
      if (
        !r.headers.get("content-type")?.includes("json") &&
        options.method === "POST"
      )
        throw Error();
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }
  async function notice() {
    const stamp = "?t=" + Math.floor(Date.now() / 10000);
    // The public raw file updates before Pages rebuilds. Fall back to the local
    // copy where the raw GitHub domain is unreachable. Never cache either one.
    if (location.origin === site) {
      try {
        return await json(publicFile + stamp, {}, 3500);
      } catch {}
    }
    return json("./session.json" + stamp, {}, 4000);
  }
  function post(room, action, data, timeout) {
    const headers = { "Content-Type": "application/json" };
    if (room.session) headers["X-Yuntu-Session"] = room.session;
    return json(
      room.origin + "/" + action,
      { method: "POST", headers, body: JSON.stringify(data) },
      timeout,
    );
  }
  async function open() {
    const room = await notice();
    if (
      room?.live !== true ||
      !Number.isSafeInteger(room.expires) ||
      room.expires * 1000 <= Date.now() ||
      room.expires * 1000 > Date.now() + 3900000 ||
      typeof room.origin !== "string" ||
      (!cloud.test(room.origin) && !pinggy.test(room.origin)) ||
      (location.origin !== site && location.origin !== room.origin)
    )
      return;
    const key = await crypto.subtle.importKey(
      "spki",
      decode(room.public),
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"],
    );
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const resumed =
      room.public === current?.public && room.origin === current?.origin;
    const res = await post(
      { origin: room.origin, session: resumed ? current.session : null },
      "open",
      { challenge: btoa(String.fromCharCode(...challenge)) },
      6000,
    );
    if (
      !(await crypto.subtle.verify(
        { name: "ECDSA", hash: "SHA-256" },
        key,
        decode(res.signature),
        challenge,
      )) ||
      !/^[A-Za-z0-9_-]{32}$/.test(res.session)
    )
      return;
    return {
      origin: room.origin,
      public: room.public,
      expires: room.expires,
      session: res.session,
      chat: res.chat === true,
      scan: res.scan === true,
      provider: res.provider === "DeepSeek" ? "DeepSeek" : "OpenAI",
    };
  }
  function stop() {
    generation++;
    pending = undefined;
    update(undefined);
  }
  function discover() {
    if (!navigator.onLine) {
      stop();
      return;
    }
    if (pending) return pending;
    const revision = ++generation;
    if (!current && !state.provider && !state.checked) update(undefined, true);
    pending = open()
      .catch(() => undefined)
      .then((room) => {
        if (revision === generation) {
          state.checked = true;
          pending = undefined;
          update(room);
        }
      });
    return pending;
  }
  window.yuntuSend = async ({ action, id, value }) => {
    const finish = (status, text = "") =>
      window.yuntuResult?.(id, status, text);
    if (!["ask", "scan"].includes(action)) return finish(403);
    const room = current;
    if (
      !room ||
      !navigator.onLine ||
      room.expires * 1000 <= Date.now() ||
      !(action === "ask" ? room.chat : room.scan)
    )
      return finish(503);
    try {
      // Never queue or replay questions or photographs across sessions.
      const res = await post(
        room,
        action,
        value,
        action === "ask" ? 27000 : 54000,
      );
      if (current?.public !== room.public) return finish(503);
      if (
        action === "ask" &&
        (typeof res.answer !== "string" || !res.answer.trim())
      )
        return finish(502);
      finish(200, action === "ask" ? res.answer : JSON.stringify(res));
    } catch (e) {
      finish(e.status || 503);
      if (
        current?.public === room.public &&
        (!e.status || [403, 503].includes(e.status))
      )
        stop();
    }
  };
  addEventListener("online", discover);
  addEventListener("offline", stop);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) discover();
  });
  setInterval(() => {
    if (!document.hidden && navigator.onLine) discover();
  }, 30000);
  discover();
})();
