import { build, context } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
const options = {
  entryPoints: ["src/atlas/index.tsx"],
  outdir: "dist",
  bundle: true,
  minify: true,
  write: false,
  legalComments: "eof",
  charset: "utf8",
  define: { "process.env.NODE_ENV": '"production"' },
};
async function output({ outputFiles, errors }) {
  if (errors.length) return;
  const part = (ext) => outputFiles.find((f) => f.path.endsWith(ext)).text.replace(/[ \t]+$/gm, "");
  const licenses = await Promise.all(
    ["three", "react", "react-dom", "lucide-react"].map(
      async (name) => name + "\n" + (await readFile("node_modules/" + name + "/LICENSE", "utf8")),
    ),
  );
  await writeFile(
    "index.html",
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="referrer" content="no-referrer"><link rel="icon" href="data:,"><title>云途 · 广州白云国际机场全场交通</title><style>${part(".css")}</style></head><body><div id="root"></div><script>${part(".js").replace(/<\/script/gi, "<\\/script")}</script><!--${licenses.join("\n").replaceAll("--", "—")}--></body></html>\n`,
  );
}
if (process.argv.includes("--watch")) {
  const compiler = await context({
    ...options,
    plugins: [
      {
        name: "offline-atlas",
        setup(api) {
          api.onEnd(output);
        },
      },
    ],
  });
  await compiler.watch();
  console.log("Watching src/atlas. Refresh the HTML after a change.");
} else await output(await build(options));
