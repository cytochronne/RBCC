// Produce the same self-contained page for FastAPI and offline desktop testing.
import { build } from "esbuild";
import { writeFile, readFile } from "node:fs/promises";
const { outputFiles } = await build({
  entryPoints: ["src/indoor/index.tsx"],
  bundle: true,
  minify: true,
  write: false,
  outdir: "dist",
  legalComments: "eof",
  charset: "utf8",
  define: { "process.env.NODE_ENV": '"production"' },
});
// The bundled Three.js shader literals include trailing whitespace.
const part = (ext) => outputFiles.find((f) => f.path.endsWith(ext)).text.replace(/[ \t]+$/gm, "");
const licenses = await Promise.all(
  ["three", "react", "react-dom", "lucide-react"].map(
    async (lib) => lib + "\n" + (await readFile("node_modules/" + lib + "/LICENSE", "utf-8")),
  ),
);
await writeFile(
  "dist/indoor.html",
  `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><link rel="icon" href="data:,"><title>云途 · 白云机场 T2 室内预演</title><style>${part(".css")}</style></head><body><div id="root"></div><script>${part(".js").replace(/<\/script/gi, "<\\/script")}</script><!--${licenses.join("\n").replaceAll("--", "—")}--></body></html>`,
);
