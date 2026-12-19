// Commit a self-contained document so an Expo Go user needs no web dev server.
import { build } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";

// Only the two preset scenarios are selectable on-device. Evaluate the
// historical model at build time so the phone doesn't load its entire forest.
const forest = await build({
  entryPoints: ["src/decision/forecast.ts"],
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
});
const { forecast } = await import(
  "data:text/javascript;base64," +
    Buffer.from(forest.outputFiles[0].contents).toString("base64")
);
const { outputFiles } = await build({
  define: { __YUNTU_BUSY_DELTA__: JSON.stringify(forecast("busy").delta_s) },
  entryPoints: ["src/mobile/phone.tsx"],
  inject: ["src/mobile/modelBridge.ts"],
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

// Metro keeps the large local asset separate from the initial HTML document.
const mesh = await readFile("public/app/t2.glb.gz");
await writeFile(
  "../mobile/bundle/t2-model.json",
  JSON.stringify({ data: mesh.toString("base64") }) + "\n",
);
console.log("Built mobile/bundle/t2-model.json");
