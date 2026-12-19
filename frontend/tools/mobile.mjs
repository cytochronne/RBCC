// Commit a self-contained document so an Expo Go user needs no web dev server.
import { build } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";

const { outputFiles } = await build({
  entryPoints: ["src/mobile/phone.tsx"],
  bundle: true,
  format: "iife",
  target: ["safari16", "chrome105"],
  minify: true,
  legalComments: "inline",
  outdir: "../mobile/bundle",
  write: false,
});
const source = (ext) => outputFiles.find((f) => f.path.endsWith(ext)).text;
const template = await readFile("../mobile/bundle/index.html", "utf8");
const html = template
  .replace("/*styles*/", () => source(".css"))
  .replace("/*script*/", () =>
    source(".js").replace(/<\/script/gi, "<\\/script"),
  );
await writeFile("../mobile/bundle/phone.json", JSON.stringify({ html }) + "\n");
console.log("Built mobile/bundle/phone.json");
