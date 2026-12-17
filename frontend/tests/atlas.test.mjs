import { build } from "esbuild";
import assert from "node:assert/strict";
const { outputFiles } = await build({
  stdin: {
    contents: 'export * from "./src/atlas/network";export * from "./src/atlas/planner"',
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
});
const { sample, route, node, places, links, search, localAnswer, allowed } = await import(
  "data:text/javascript;base64," + Buffer.from(outputFiles[0].contents).toString("base64")
);
const get = (patch) => route({ ...sample, ...patch });
const gates = places.filter((p) => p.k === "gate");
assert.equal(gates.length, 48);
assert.equal(places.filter((p) => p.k === "counter").length, 26);
assert.equal(places.filter((p) => p.k === "security" && p.s.endsWith("hall")).length, 12);
assert.equal(places.filter((p) => p.k === "belt").length, 8);
assert.ok(!places.some((p) => p.id.startsWith("T1")));
assert.equal(new Set(places.map((p) => p.id)).size, places.length);
assert.equal(new Set(links.map((e) => e.id)).size, links.length);
for (const p of places)
  assert.ok(p.xy[0] >= 0 && p.xy[0] <= 1200 && p.xy[1] >= 0 && p.xy[1] <= 800);
for (const e of links) {
  assert.ok(e.min > 0 && Number.isFinite(e.min));
  assert.deepEqual(e.line[0], node[e.a].xy);
  assert.deepEqual(e.line.at(-1), node[e.b].xy);
}
let count = 0;
for (const g of gates)
  for (const from of [
    "metro",
    "north",
    "east",
    "localBus",
    "highway",
    "coachCity",
    "T2-landing1",
    "T3-landing2",
    "T2parking",
    "T3stop",
  ])
    for (const accessible of [true, false])
      for (const checked of [true, false])
        for (const bag of [true, false]) {
          const o = { ...sample, from, to: g.id, accessible, checked, bag };
          const r = route(o);
          assert.ok(!r.error, JSON.stringify(o) + r.error);
          assert.equal(r.edges[0].a, from);
          assert.equal(r.edges.at(-1).b, g.id);
          const sec = r.edges.filter((e) => e.mode === "security");
          assert.equal(sec.length, 1);
          assert.equal(node[sec[0].b].intl, g.intl);
          assert.equal(r.edges.filter((e) => e.mode === "border").length, Number(g.intl));
          assert.equal(
            r.steps.filter((s) => s.mode === "check").length,
            Number(!checked || bag || g.intl),
          );
          if (accessible) assert.ok(r.edges.every((e) => !["belt", "escalator"].includes(e.mode)));
          assert.ok(r.edges.every((e, i) => allowed(e, o) && (!i || e.a === r.edges[i - 1].b)));
          count++;
        }
assert.ok(get({ transfer: "train" }).edges.some((e) => e.mode === "train"));
assert.ok(get({}).edges.some((e) => e.mode === "shuttle"));
assert.ok(get({ closed: ["bus"] }).error);
assert.ok(!get({ closed: ["bus"], transfer: "fast" }).error);
assert.ok(get({ to: "T1" }).error);
assert.ok(get({ accessible: true, closed: ["T3-L1", "T3-L2", "T3-L3"] }).error);
assert.ok(
  get({ accessible: true, closed: ["T3-L2"] }).edges.some(
    (e) => e.mode === "lift" && e.system !== "T3-L2",
  ),
);
assert.ok(get({ via: "T3-service1-5" }).steps.some((s) => s.name.includes("免税店")));
assert.ok(get({ via: "T3-service0-5" }).error);
assert.ok(!get({ closed: ["belts"] }).edges.some((e) => e.mode === "belt"));
assert.ok(get({ from: "T2-gate-W01", to: "T3taxi" }).error);
assert.ok(get({ from: "T3-landing1", to: "T3taxi" }).edges.some((e) => e.mode === "claim"));
assert.ok(get({ counter: "T3-K", window: 3 }).steps.some((s) => s.name.includes("K03")));
assert.ok(search("T3 自动步道").length === 4);
assert.ok(localAnswer("附近无障碍卫生间", sample, get({})).results[0].p.k === "wc");
console.log(
  count +
    " trips passed. " +
    places.length +
    " nodes, " +
    links.length +
    " edges. Checked transfers, flows, barriers, disabled equipment, search, counter selection and waypoints.",
);
