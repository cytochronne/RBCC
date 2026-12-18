import osm from "./osm.json";
export type P = [number, number];
// Align the building axes without stretching either dimension. The outline
// and every boarding point share this transform, including boundary nodes.
const angle = (14 * Math.PI) / 180,
  c = Math.cos(angle),
  s = Math.sin(angle);
export const unitsPerMetre = 0.4;
export function local([east, north]: number[]): P {
  return [
    (c * east - s * north) * unitsPerMetre,
    (240 - s * east - c * north) * unitsPerMetre,
  ];
}
export const outline = osm.outline.map(local);
export const dist = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const mix = (a: P, b: P, t: number): P => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];
export function projection(a: P, b: P, p: P) {
  const t =
    ((b[0] - a[0]) * (p[0] - a[0]) + (b[1] - a[1]) * (p[1] - a[1])) /
    dist(a, b) ** 2;
  return mix(a, b, Math.max(0, Math.min(1, t)));
}
// Synthetic, directed by the exit side of security. Only the walkways
// beyond the security checkpoint are bidirectional.
export const corridors: [P, P][] = [];
function lane(...path: P[]) {
  path.slice(1).forEach((p, i) => corridors.push([path[i], p]));
}
const crosses = [-108, -78, -30, 0, 81, 112];
for (const z of [-32, 24]) lane(...crosses.map((x): P => [x, z]));
for (const x of crosses) lane([x, -32], [x, 24]);
for (const side of [-1, 1]) {
  const x = side < 0 ? -108 : 112,
    spine = side < 0 ? -119 : 125;
  lane([x, -32], [side * 120, -43], [side * 164, -113], [side * 208, -113]);
  lane([x, 24], [spine, 39], [spine, 80], [spine, 218], [spine, 279]);
  lane([spine, 80], [side * 209, 80]);
  lane([spine, 218], [side * 205, 218]);
}
export function nearest(p: P) {
  let best = Infinity,
    foot: P = p,
    index = 0;
  corridors.forEach(([a, b], i) => {
    const q = projection(a, b, p),
      d = dist(q, p);
    if (d < best) {
      best = d;
      foot = q;
      index = i;
    }
  });
  return { foot, index };
}
export const stands = osm.gates.map((g) => {
  const pos = local(g.xy),
    { foot } = nearest(pos);
  const wait = mix(foot, pos, 0.36),
    check = mix(foot, pos, 0.74);
  const angle = Math.atan2(pos[0] - foot[0], pos[1] - foot[1]);
  return { ...g, pos, wait, check, foot, angle, bus: /^A[67]\d$/.test(g.ref) };
});
// Routes only join the fixed public catalogue of entrances. Share repeated
// walks across itinerary changes, shop comparisons and lift outages.
const cache = new Map<string, P[]>();
export function walk(a: P, b: P): P[] {
  const key = a.join(",") + "/" + b.join(",");
  const found = cache.get(key);
  if (found) return found;
  const path = findWalk(a, b);
  cache.set(key, path);
  return path;
}
function findWalk(a: P, b: P): P[] {
  const start = nearest(a),
    end = nearest(b);
  if (start.index === end.index) return [start.foot, end.foot];
  const routes = new Map<string, { cost: number; path: P[] }>();
  const queue = [{ cost: 0, path: [start.foot], at: start.foot }];
  while (queue.length) {
    queue.sort((a, b) => b.cost - a.cost);
    const { cost, path, at } = queue.pop()!;
    if (routes.has(String(at))) continue;
    routes.set(String(at), { cost, path });
    if (at === end.foot) return path;
    for (const [i, [u, v]] of corridors.entries()) {
      if (
        !(i === start.index && at === start.foot) &&
        String(at) !== String(u) &&
        String(at) !== String(v)
      )
        continue;
      for (const n of i === end.index ? [end.foot] : [u, v]) {
        if (!routes.has(String(n)))
          queue.push({ cost: cost + dist(at, n), path: [...path, n], at: n });
        else if (n === end.foot && dist(at, n) < 0.001) return path;
      }
    }
  }
  throw Error("Disconnected boarding corridor");
}

// Public annexes use a local floor plan. The OSM outline and stands remain
// the reference for the two airside floors, not the limits of the parking deck.
export const publicExtents = {
  B2: [135, -45, 110],
  B1: [126, -50, 110],
  "1F": [145, -55, 135],
  "3F": [150, -56, 142],
} as const;

export function floorOutline(f: string): P[] {
  if (f === "2F" || f === "4F") return outline;
  const [x, n, s] = publicExtents[f as keyof typeof publicExtents];
  const setback = f === "3F" ? 11 : 6;
  return [
    [-x + setback, n],
    [x - setback, n],
    [x, n + setback],
    [x, s - setback],
    [x - setback, s],
    [-x + setback, s],
    [-x, s - setback],
    [-x, n + setback],
    [-x + setback, n],
  ];
}
