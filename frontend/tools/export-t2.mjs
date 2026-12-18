// Derive the routing graph from the same (unchanged) T2 plan the renderer uses.
// Deduplicate the public-side procedures and the independent pier paths.
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const dir = "src/indoor/";
const bundle = await build({
  entryPoints: [dir + "plan.ts"],
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
});
const { defaults, gates, plan } = await import(
  "data:text/javascript;base64," +
    Buffer.from(bundle.outputFiles[0].contents).toString("base64")
);
const hash = createHash("sha256");
for (const file of ["architecture.ts", "terminal.ts", "osm.json", "plan.ts"])
  hash.update(readFileSync(dir + file));
const routes = {},
  procedures = {},
  piers = {},
  instructions = {};
const uniq = (target, key, data) => {
  if (target[key] && JSON.stringify(target[key]) !== JSON.stringify(data))
    throw Error("Ambiguous " + key);
  target[key] = data;
};
const round = (x) => Math.round(x * 10000) / 10000;
for (const { ref: gate } of gates) {
  for (const origin of ["B1", "1F", "3F"])
    for (const accessible of [false, true])
      for (const bag of [false, true])
        for (const online of [false, true]) {
          const p = plan({
            ...defaults,
            origin,
            accessible,
            gate,
            online,
            bag,
          });
          if (p.error) throw Error(p.error);
          const sequence = p.steps
            .filter((s) => s.poi.kind !== "board")
            .map((s) => {
              const { id, f, kind, minutes } = s.poi;
              const key = [id, s.name, s.desc].join(":");
              if (!(key in routes)) {
                routes[key] = String(Object.keys(routes).length);
                instructions[routes[key]] = {
                  id,
                  f,
                  kind,
                  name: s.name,
                  desc: s.desc,
                };
              }
              // The target is arrival at the scanner. Waiting, scanning and boarding
              // after arrival do not consume any of the pre-cutoff allowance.
              const service = ["gate", "wait"].includes(kind)
                ? 0
                : Math.round(minutes * 60);
              return {
                poi: routes[key],
                path: s.path.map((pt) => pt.map(round)),
                service,
                next: s.next,
              };
            });
          const split = sequence.findIndex((s) => s.next === p.air);
          if (split < 1) throw Error("Missing airside transfer");
          const key = [gate[0], origin, +accessible, +bag, +online].join("/");
          uniq(procedures, key, sequence.slice(0, split + 1));
          uniq(
            piers,
            [gate, instructions[sequence[split].poi].id].join("/"),
            sequence.slice(split + 1),
          );
        }
}
const data = {
  source_sha256: hash.digest("hex"),
  instructions,
  procedures,
  piers,
};
const text =
  JSON.stringify(data).replaceAll('},"', '},\n"').replaceAll('],"', '],\n"') +
  "\n";
const path = "../backend/navigation/t2-graph.json";
if (process.argv.includes("--check")) {
  if (text !== readFileSync(path, "utf8"))
    throw Error("Stale T2 graph. Run pnpm t2:export.");
} else writeFileSync(path, text);
console.log(
  "T2",
  gates.length,
  "stands,",
  Object.keys(procedures).length,
  "procedures,",
  Object.keys(piers).length,
  "pier routes",
);
