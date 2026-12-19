const { getDefaultConfig } = require("expo/metro-config");
const http = require("node:http");
const config = getDefaultConfig(__dirname);
const enhance = config.server.enhanceMiddleware;

// The Expo tunnel is the only public URL. Forward only the assistant and opt-in ticket calls, never
// arbitrary requests or headers, to the private loopback service on the Mac.
config.server.enhanceMiddleware = (middleware, server) => {
  const next = enhance ? enhance(middleware, server) : middleware;
  return (req, res, done) => {
    if (!["/_yuntu/ask", "/_yuntu/connect", "/_yuntu/scan"].includes(req.url))
      return next(req, res, done);
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "application/json");
    const fail = (status) => {
      if (!res.writableEnded) {
        res.statusCode = status;
        res.end("{}");
      }
    };
    const port = Number(process.env.YUNTU_LOCAL_PORT);
    if (!port) return fail(503);
    if (
      req.method !== "POST" ||
      req.headers.origin ||
      !/^application\/json\b/i.test(req.headers["content-type"] || "")
    )
      return fail(403);
    const scan = req.url === "/_yuntu/scan";
    const chunks = [];
    let size = 0;
    req.on("data", (bytes) => {
      size += bytes.length;
      if (size > (scan ? 3 * 1024 * 1024 : 24576)) return fail(413);
      chunks.push(bytes);
    });
    req.on("end", () => {
      if (res.writableEnded) return;
      const upstream = http.request(
        {
          hostname: "127.0.0.1",
          port,
          path: req.url.slice("/_yuntu".length),
          method: "POST",
          timeout: scan ? 51000 : 27000,
          headers: {
            "Content-Type": "application/json",
            "X-Yuntu-Code": req.headers["x-yuntu-code"] || "",
          },
        },
        (response) => {
          if (response.statusCode !== 200) {
            response.resume();
            return fail(response.statusCode || 502);
          }
          response.pipe(res);
        },
      );
      upstream.on("timeout", () => upstream.destroy());
      upstream.on("error", () => fail(502));
      upstream.end(Buffer.concat(chunks));
    });
  };
};
module.exports = config;
