import * as T from "three";
import { type Floor, type Plan, type Area, type Location } from "./plan";
import { floorOutline, stands, corridors, dist, mix, type P } from "./terminal";
const marine = 0x254464,
  deep = 0x193753,
  steel = 0x92a9bb,
  white = 0xffffff,
  ice = 0xeaf4ff,
  glass = 0x89d4eb,
  blue = 0x2472ec,
  teal = 0x059794,
  amber = 0xf19b29,
  wood = 0xe7b47d;
const leaf = 0x43ad88,
  green = 0x107659,
  slate = 0x53718e,
  coral = 0xf56d4d;
type Color = number;
const TAU = Math.PI * 2;
export const airportColor = (f: Floor) =>
  ({ B1: 0x2779e1, "1F": 0x1c9a8a, "2F": 0x04759a, "3F": 0x245ae3, "4F": 0x7757d4 })[f];
const windowColors = [0xa8d7ee, 0x86b8dc, 0xbde6f5];
class Builder {
  group = new T.Group();
  bins = new Map<string, { m: T.Matrix4; c: number }[]>();
  scratch = new T.Object3D();
  transform = new T.Matrix4();
  frame(x: number, z: number, scale: number, rotation: number, draw: () => void) {
    const old = this.transform;
    this.transform = old
      .clone()
      .multiply(new T.Matrix4().makeTranslation(x, 0, z))
      .multiply(new T.Matrix4().makeRotationY(rotation))
      .multiply(new T.Matrix4().makeScale(scale, scale, scale));
    draw();
    this.transform = old;
  }
  strip(a: P, b: P, y: number, w: number, h: number, c: number) {
    const [x, z] = mix(a, b, 0.5);
    this.box(c, x, y, z, w, h, dist(a, b), Math.atan2(b[0] - a[0], b[1] - a[1]));
  }
  object(
    shape: string,
    c: Color,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    ry = 0,
    rx = 0,
    rz = 0,
  ) {
    const o = this.scratch;
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, rz);
    o.scale.set(w, h, d);
    o.updateMatrix();
    if (!this.bins.has(shape)) this.bins.set(shape, []);
    this.bins.get(shape)!.push({ m: o.matrix.clone().premultiply(this.transform), c });
  }
  box(
    c: Color,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    ry = 0,
    rx = 0,
    rz = 0,
  ) {
    this.object("box", c, x, y, z, w, h, d, ry, rx, rz);
  }
  cyl(c: Color, x: number, y: number, z: number, r: number, h: number, rz = 0, rx = 0) {
    this.object("cyl", c, x, y, z, r, h, r, 0, rx, rz);
  }
  ball(c: Color, x: number, y: number, z: number, w: number, h = w, d = w) {
    this.object("ball", c, x, y, z, w, h, d);
  }
  sign(
    text: string,
    x: number,
    y: number,
    z: number,
    width: number,
    height: number,
    bg: number,
    fg = white,
    flat = false,
  ) {
    const cv = document.createElement("canvas");
    cv.width = 192;
    cv.height = Math.max(24, Math.round((192 * height) / width));
    const ctx = cv.getContext("2d")!;
    ctx.fillStyle = "#" + bg.toString(16).padStart(6, "0");
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#" + fg.toString(16).padStart(6, "0");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold " + cv.height * 0.66 + "px sans-serif";
    ctx.fillText(text, 96, cv.height * 0.53, 180);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const m = new T.Mesh(
      new T.PlaneGeometry(width, height),
      new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.rotation.x = flat ? -Math.PI / 2 : -0.26;
    m.applyMatrix4(this.transform);
    this.group.add(m);
  }
  finish() {
    const mat = new T.MeshStandardMaterial({ roughness: 0.86, metalness: 0.035 });
    for (const [k, b] of this.bins) {
      const geo =
        k === "box"
          ? new T.BoxGeometry(1, 1, 1)
          : k === "ball"
            ? new T.SphereGeometry(1, 10, 7)
            : new T.CylinderGeometry(1, 1, 1, 12);
      const mesh = new T.InstancedMesh(geo, mat, b.length);
      b.forEach(({ m, c }, i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, new T.Color(c));
      });
      mesh.receiveShadow = mesh.castShadow = true;
      this.group.add(mesh);
    }
    return this.group;
  }
}
function plant(b: Builder, x: number, z: number, r = 1) {
  b.cyl(white, x, 0.55, z, 1.12 * r, 1.1);
  b.cyl(0x795645, x, 1.11, z, 0.95 * r, 0.08);
  b.cyl(0x795645, x, 2, z, 0.16, 2);
  for (let k = 0; k < 7; k++) {
    const a = (k * TAU) / 7;
    b.ball(
      k % 2 ? green : leaf,
      x + 0.78 * r * Math.sin(a),
      2.4 + (k % 3) * 0.55,
      z + 0.78 * r * Math.cos(a),
      0.92 * r,
      1.42 * r,
      0.92 * r,
    );
  }
  b.ball(0x5fc679, x, 4.2, z, 0.96 * r, 1.25 * r, 0.96 * r);
}
function person(b: Builder, x: number, z: number, color: number, i = 0, bag = false) {
  const h = 1 + (i % 3) * 0.055;
  for (let u of [-1, 1]) b.box(deep, x + u * 0.17, 0.51, z + 0.12 * u, 0.22, 1.05, 0.27);
  b.cyl(color, x, 1.47, z, 0.46, 1.19 * h);
  b.ball(i % 2 ? 0x9d6552 : 0xeeb08b, x, 2.42 * h, z, 0.4, 0.46, 0.4);
  b.ball(0x352d36, x, 2.6 * h, z - 0.05, 0.415, 0.32, 0.415);
  if (bag) {
    b.box(steel, x + 0.8, 1, z, 0.11, 1.35, 0.1);
    b.box(i % 2 ? amber : blue, x + 0.8, 0.62, z, 0.72, 1.08, 0.58);
  }
}
function seating(b: Builder, x: number, z: number, num = 4, c = 0x4372a0, dir = 1) {
  b.box(steel, x, 0.64, z, num * 1.75, 0.25, 0.45);
  for (let u of [-1, 1]) b.box(steel, x + u * ((num * 1.75) / 2 - 1), 0.33, z, 0.19, 0.65, 0.9);
  for (let i = 0; i < num; i++) {
    let a = x + (i - (num - 1) / 2) * 1.75;
    b.box(c, a, 0.89, z, 1.5, 0.38, 1.45);
    b.box(c, a, 1.5, z - dir * 0.66, 1.5, 1.45, 0.25, 0, -dir * 0.14);
    b.box(steel, a + 0.75, 1.18, z, 0.13, 0.25, 1.35);
  }
}
function cafeTable(b: Builder, x: number, z: number) {
  b.cyl(steel, x, 0.8, z, 0.19, 1.6);
  b.cyl(wood, x, 1.59, z, 1.45, 0.24);
  for (let i = 0; i < 4; i++) {
    const dx = 2 * Math.cos((i * TAU) / 4),
      dz = 2 * Math.sin((i * TAU) / 4);
    b.cyl(0x996445, x + dx, 0.43, z + dz, 0.19, 0.86);
    b.cyl(0xeda457, x + dx, 0.9, z + dz, 0.72, 0.23);
  }
}
function shop(b: Builder, a: Area) {
  const { x, z, w, d, kind: k } = a;
  const c =
    k === "cafe"
      ? 0x126f61
      : k === "food"
        ? coral
        : k === "duty"
          ? 0x9650bd
          : k === "lounge"
            ? 0x263963
            : k === "shop"
              ? 0x216ce0
              : k === "family"
                ? 0xd7659b
                : k === "pharmacy"
                  ? 0x45a879
                  : k === "kiosk"
                    ? blue
                    : 0x118b9d;
  const sign = (
    {
      shop: "MARKET",
      food: "DINING",
      cafe: "COFFEE",
      duty: "DUTY FREE",
      lounge: "LOUNGE",
      family: "BABY",
      water: "WATER",
      charge: "POWER",
      wc: "WC",
      access: "CARE",
      info: "INFO",
      bag: "BAGS",
      pharmacy: "PHARMACY",
      kiosk: "SELF SERVICE",
    } as Record<string, string>
  )[k];
  const front = 1;
  const Z = (n: number) => z + front * n;
  const height = d > 10 ? 6.4 : 4.8;
  b.box(0xc2d1e2, x, 0.13, z, w + 0.45, 0.26, d + 0.45);
  b.box(["cafe", "food", "lounge"].includes(k) ? 0xfbe2be : 0xf1f5fc, x, 0.31, z, w, 0.14, d);
  b.box(c, x, height / 2, Z(-d / 2), w, height, 0.6);
  for (let u of [-1, 1]) {
    b.box(0xd1e2f2, x + (u * w) / 2, height * 0.35, z, 0.48, height * 0.7, d);
    b.box(c, x + (u * w) / 2, height * 0.87, z, 0.58, height * 0.26, d);
    b.box(white, x + (u * w) / 2, height / 2, Z(d / 2), 0.68, height, 0.68);
  }
  if (["cafe", "food"].includes(k)) {
    b.box(wood, x, 1.4, z - 3, w - 2, 2.3, 2.2);
    b.box(0xfff9ec, x, 2.6, z - 3, w - 1.5, 0.23, 2.5);
    for (let j = -2; j <= 2; j++) {
      b.box(deep, x + j * 3.5, 4.4, z - d / 2 + 0.43, 3.3, 2.3, 0.32);
      b.box(0xe4c299, x + j * 3.5, 4.8, z - d / 2 + 0.61, 2.5, 0.21, 0.1);
    }
    for (let j = -1; j <= 1; j++) cafeTable(b, x + j * 6.6, z + 2.5);
  } else if (k === "duty" || k === "shop" || k === "pharmacy") {
    for (let j = -1; j <= 1; j++)
      for (let r of [-1, 1]) {
        b.box(0xc7b29a, x + j * 6.3, 1.42, z + r * 2.8, 4.3, 2.18, 2.4);
        b.box(white, x + j * 6.3, 2.58, z + r * 2.8, 4.6, 0.17, 2.65);
        for (let m = -1; m <= 1; m++)
          b.box(
            [0x4d83c8, 0xffb52e, 0xd77491][m + 1],
            x + j * 6.3 + m * 1.16,
            3.07,
            z + r * 2.8,
            1,
            1,
            1.32,
          );
      }
  } else if (k === "lounge") {
    for (let r of [-1, 1])
      for (let u of [-1, 1]) seating(b, x + u * 5, z + r * 2.6, 4, 0x9a6a4d, -r);
    plant(b, x, z);
  } else if (k === "kiosk" || k === "charge") {
    for (let j = -1; j <= 1; j++) {
      b.box(white, x + j * 4, 1.8, z, 2, 3.6, 2);
      b.box(blue, x + j * 4, 3.65, z, 1.8, 0.3, 1.8);
    }
  } else if (["info", "access", "bag"].includes(k)) {
    b.box(white, x, 1.4, z, w * 0.78, 2.8, 2);
    b.box(c, x, 2.8, z, w * 0.8, 0.3, 2.2);
    b.box(deep, x - 2, 3.6, z, 1.65, 1.5, 0.2);
    person(b, x + 1.3, Z(-2), c);
  } else {
    b.box(0xf0f5fc, x, height / 2, z, w, height, d);
    b.box(glass, x, 2.1, Z(d / 2 + 0.2), 2.6, 4.2, 0.3);
    b.box(c, x, height + 0.05, z, w, 0.18, d);
  }
  b.box(c, x, height - 0.3, Z(d / 2), w + 0.4, 2.05, 1.45);
  if (front === 1) b.sign(sign, x, height - 0.3, z + d / 2 + 1, w, 2.1, c);
  b.sign(sign, x, height + 0.79, Z(d / 2 - 1), w, 2.92, c, white, true);
}
function connector(b: Builder, p: Location, off: boolean) {
  const { x, z, kind } = p;
  const publicZone = p.group === "L1" || p.group === "L2" || p.group === "S1" || p.group === "S2";
  const dir = publicZone ? 1 : -1;
  const c = off ? 0xb34b45 : kind === "lift" ? 0x087d91 : 0x4873b8;
  if (kind === "lift") {
    const zz = z + dir * 5;
    b.box(0x6190ab, x, 4, zz, 9, 8, 6.4);
    for (const i of [-1, 1]) {
      b.box(0xd0e2ee, x + i * 2, 3.5, zz + 3.28, 3.2, 6, 0.25);
      b.box(0xb1c8da, x + i * 2.02, 3.5, zz + 3.43, 0.13, 6, 0.15);
    }
    b.box(c, x, 7.5, zz, 9.3, 1.65, 6.7);
    b.sign(off ? "停用" : p.group + " ↕", x, 8.39, zz, 8.9, 5.4, c, white, true);
  } else {
    const zz = z + dir * 5.7;
    for (let i = 0; i < 10; i++)
      b.box(steel, x, (i + 1) * 0.23, z + dir * (2 + i * 0.82), 5, (i + 1) * 0.46, 0.84);
    for (let u of [-1, 1]) {
      b.box(glass, x + u * 2.6, 3, zz, 0.4, 2.6, 9.6, 0, -dir * 0.51);
      b.box(deep, x + u * 2.6, 4.15, zz, 0.45, 0.34, 9.6, 0, -dir * 0.51);
    }
    b.sign(p.group!, x, 5.2, zz + dir * 2.8, 5, 2.6, c, white, true);
  }
}
function departures(b: Builder, points: Location[]) {
  for (const p of points.filter((p) => p.f === "3F" && /^[A-D]0[1-4]$/.test(p.id))) {
    const { x, id } = p;
    const c = id[0] < "C" ? 0x176ad2 : 0x7056c7;
    b.box(0xbccfe4, x, 0.15, -1, 6, 0.3, 14);
    b.box(0x4d6885, x, 0.68, -4, 3.5, 1.12, 6);
    for (let j = 0; j < 6; j++) b.box(0x8eacc6, x, 1.28, -6.4 + j * 0.9, 3.3, 0.09, 0.18);
    b.box(white, x, 1.45, 2.45, 5.85, 2.9, 3.4);
    b.box(c, x, 2.92, 2.45, 5.96, 0.18, 3.53);
    b.box(c, x, 1.3, 4.16, 5.76, 1.78, 0.12);
    b.box(marine, x - 0.8, 3.7, 2, 1.75, 1.4, 0.26);
    b.box(steel, x - 2.5, 4, 2.7, 0.25, 8, 0.25);
    b.box(c, x, 7.35, 2.8, 5.96, 2.55, 1);
    b.sign(id, x, 7.35, 3.72, 5.88, 2.38, c);
    b.sign(id, x, 8.7, 2.3, 5.86, 3.1, c, white, true);
    if (id[2] !== "4") person(b, x, 0, blue, 1);
    if (id[2] === "1" || id[2] === "4") {
      const edge = x + (id[2] === "1" ? -2.55 : 2.55);
      for (let z of [6, 9, 12]) b.cyl(marine, edge, 1, z, 0.15, 2);
      b.box(blue, edge, 1.7, 9, 0.18, 0.34, 6);
      person(b, x + 1, 10, amber, 2, true);
    }
  }
  for (let x of [-73, -37, 0, 37, 73]) b.box(0xc3d9ee, x, 0.05, 1, 5, 0.08, 21);
  for (const [x, t, c] of [
    [-55, "A", blue],
    [-19, "B", blue],
    [19, "C", 0x6946be],
    [55, "D", 0x6946be],
  ] as const) {
    b.sign(t, x, 0.08, 10, 5, 5, c, white, true);
    b.box(white, x, 1, -7, 23, 2, 1);
    for (let xx of [-12, 12]) plant(b, x + xx, -6, 0.8);
  }
  // Separate passenger processing lanes from the retail area behind security.
  for (let x = -79; x <= 79; x++) {
    if (![22, 57].some((a) => Math.abs(Math.abs(x) - a) < 6)) {
      b.box(0x9ac4dd, x, 1.9, -32, 1, 3.8, 0.6);
      b.box(white, x, 3.87, -32, 1, 0.22, 0.75);
    }
  }
  for (const x of [-57, -22, 22, 57]) {
    for (let sign of [-1, 1]) {
      b.box(0xffffff, x + sign * 4, 2.4, -32, 3, 4.8, 5);
      b.box(0x63819c, x + sign * 4, 2.6, -29.45, 2.5, 3.18, 0.14);
      b.box(deep, x + sign * 4, 1.4, -27.35, 2.7, 0.35, 4.3);
    }
    b.box(0x307995, x, 6.6, -32, 13, 1.5, 2);
    b.sign("SECURITY", x, 7.5, -32, 13, 3, 0x20768e, white, true);
    if (x > 0)
      for (let z of [-16, -24]) {
        for (let j of [-1, 1]) {
          b.box(0x6c9fc9, x + j * 3, 2, z, 3.6, 4, 3.4);
          b.box(glass, x + j * 3, 5, z, 3.6, 2, 3.4);
          b.box(white, x + j * 3, 6.1, z, 4.2, 0.42, 3.8);
        }
      }
  }
  for (let x of [-38, 40]) {
    b.box(0x9cb8d2, x, 3.5, -19, 0.5, 7, 0.5);
    b.box(deep, x, 6, -19, 15, 7, 1.1);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 4; j++)
        b.box(
          j === 3 ? 0x84ddb0 : i === 0 ? amber : 0xe7edef,
          x + (j - 1.5) * 3.55,
          8.5 - i * 1.2,
          -18.39,
          2.6,
          0.43,
          0.08,
        );
  }
  for (let x of [-69, -47, -31, -10, 8, 71]) {
    seating(b, x, -18, 4);
    seating(b, x, -21, 4, 0x457da1, -1);
  }
  for (const x of [-65, -50, 0, 50, 65])
    b.sign("出发  DEPARTURES", x, 0.08, 46, 14, 2.8, 0x3c6baa, white, true);
}
function plane(b: Builder, x: number, z: number, accent: number) {
  b.cyl(white, x, 3.3, z, 2.54, 22, 0, Math.PI / 2);
  b.ball(white, x, 3.3, z + 10, 2.52, 2.54, 4.4);
  b.ball(white, x, 3.3, z - 11, 2.5, 2.48, 5);
  b.box(accent, x, 6.1, z - 13, 1, 7.6, 4.5, 0, -0.34);
  b.box(0xb9cfe3, x, 4.2, z - 12, 14, 0.48, 3);
  for (let u of [-1, 1]) {
    b.box(0xe0eefa, x + u * 8, 3, z - 1, 17, 0.68, 4.24, 0.33 * u);
    b.cyl(accent, x + u * 7, 2.3, z + 1, 1.58, 4, 0, Math.PI / 2);
    b.cyl(deep, x + u * 7, 2.3, z + 3.04, 1.23, 0.23, 0, Math.PI / 2);
    b.box(accent, x + u * 15.9, 3.6, z - 3.7, 0.5, 1.9, 3.7, 0.28 * u);
    for (let i = 0; i < 13; i++)
      b.ball(marine, x + u * 2.25, 4.4, z + 9 - i * 1.49, 0.12, 0.32, 0.35);
    b.box(deep, x + 0.85 * u, 4.45, z + 13, 1.4, 0.6, 0.46, 0.4 * u);
  }
}
function boarding(b: Builder, f: Floor, ref: string) {
  // Place each waiting area along the final short spur of its own gate.
  const apron: P[] = [];
  const active = stands.filter((g) => g.ref.startsWith(f === "4F" ? "A" : "B"));
  active.sort((a, b) => Number(b.ref === ref) - Number(a.ref === ref));
  for (const g of active) {
    const focus = g.ref === ref;
    const quiet = g.bus || active.some((h) => g !== h && dist(g.pos, h.pos) < 9);
    const available = dist(g.foot, g.pos);
    const [px, pz] = g.pos;
    const pos: P = [px + Math.sin(g.angle) * 21, pz + Math.cos(g.angle) * 21];
    const drawPlane =
      !g.bus &&
      apron.every((p) => dist(p, pos) > 36) &&
      (focus || available > 8) &&
      !["A165", "A167", "A168", "B279", "A155", "B265", "A145", "B260"].includes(g.ref);
    if (drawPlane) apron.push(pos);
    b.frame(px, pz, 1, g.angle, () => {
      const tint = focus ? blue : f === "4F" ? 0x7351b9 : 0x116a9a;
      b.box(tint, 0, 0.17, 0, 3.1, 0.27, 1.45);
      for (const u of [-1, 1]) b.box(steel, u * 1.21, 0.8, -available * 0.23, 0.65, 1.6, 1.6);
      if (available > 5 && !quiet) {
        for (let u of [-1, 1]) {
          const x = u * 3.7;
          b.frame(x, -available * 0.53, 0.5, Math.PI / 2, () => {
            seating(b, 0, 0, 4, 0x4279a1);
            seating(b, 0, 1.6, 4, 0x2c5684, -1);
          });
        }
        b.box(tint, 2.9, 1, -2.2, 2.3, 2, 1.8);
        b.box(white, 2.9, 2.14, -2.2, 2.5, 0.3, 2);
        b.box(0x47a4bf, -3, 0.085, -2.2, 2.4, 0.16, 2.8);
        b.sign("♿", -3, 0.18, -2.2, 2.25, 2.25, 0x317aae, white, true);
      }
      b.box(tint, 1.8, 1.8, -0.92, 0.23, 3.6, 0.26);
      b.box(tint, 0, 4, -0.92, quiet ? 3.5 : 5.4, 1.9, 0.6);
      b.sign(g.ref, 0, 5, -0.92, quiet ? 3.5 : 5.4, 1.9, tint, white, true);
      if (drawPlane) {
        b.box(0x95b4c9, 0, 0.84, 5.6, 2.9, 2.6, 11.2);
        b.box(white, 0, 2.35, 5.6, 3.2, 0.42, 11.4);
        b.frame(0, 21, 0.74, Math.PI, () => plane(b, 0, 0, focus ? blue : teal));
      } else if (g.bus && focus) {
        b.box(white, 0, 2, 9, 12, 4, 4);
        b.box(teal, 0, 1.2, 9, 12.3, 1.2, 4.1);
        for (let i = -2; i <= 2; i++) b.box(deep, i * 2.25, 2.7, 11.15, 1.9, 1.6, 0.17);
      }
    });
  }
  for (const [x, z] of [
    [-66, 31],
    [44, 33],
    [-8, -5],
    [66, -7],
    [-95, -2],
    [102, 32],
    [15, -10],
  ]) {
    for (let j = 0; j < 2; j++)
      b.frame(x, z + j * 2.7, 0.72, 0, () =>
        seating(b, 0, 0, 6, j ? 0x276696 : 0x427ba7, j ? -1 : 1),
      );
    plant(b, x + 6, z, 0.73);
  }
}
function train(b: Builder) {
  for (let j of [-1, 1]) b.box(slate, 0, 0.3, -38 + j * 3, 162, 0.34, 0.57);
  for (let x of [-57, -28, 1, 30, 59]) {
    b.box(white, x, 3.3, -38, 28, 6, 8.5);
    b.box(blue, x, 1.6, -38, 28, 1.1, 8.76);
    b.box(0xdbe7f6, x, 6.52, -38, 27.6, 0.5, 8.33);
    for (let i = -2; i <= 2; i++) {
      const xx = x + i * 5.25;
      b.box(i % 2 ? steel : deep, xx, 4.3, -33.64, 4, i % 2 ? 4 : 2, 0.35);
      if (i % 2) b.box(deep, xx, 4.83, -33.33, 3.54, 2.3, 0.36);
    }
  }
  b.box(amber, 0, 0.074, -31, 160, 0.12, 1.05);
  for (let x = -5; x <= 5; x++)
    if (x !== 0) {
      b.box(steel, x * 3.7, 1.6, -19, 1.3, 3.2, 4.6);
      b.box(teal, x * 3.7, 3.26, -18, 1, 0.25, 1);
    }
  for (let x of [-62, -37, 37, 62]) seating(b, x, -21, 6);
}
function ground(b: Builder) {
  b.box(0x879db0, 0, -0.35, 62, 160, 1, 17);
  for (let i = -8; i <= 8; i++) b.box(white, i * 10, 0.25, 62, 5, 0.06, 0.44);
  for (let x of [-52, 16]) {
    b.box(white, x, 3.5, 59, 28, 6.5, 7);
    b.box(teal, x, 1.57, 59, 28.5, 1.8, 7.23);
    for (let j = -3; j <= 3; j++) b.box(marine, x + j * 3.8, 4.5, 62.6, 3.55, 2.94, 0.13);
    for (let u of [-1, 1]) b.cyl(deep, x + u * 9.1, 1.46, 62.6, 1.46, 0.66, 0, Math.PI / 2);
  }
  for (let x of [-64, -33, 33, 64]) {
    seating(b, x, 0, 6);
    plant(b, x + 9, 0);
  }
}
function terminalSlab(b: Builder, f: Floor) {
  const outline = floorOutline(f);
  const shape = new T.Shape(outline.map(([x, z]) => new T.Vector2(x, -z)));
  const slab = new T.ExtrudeGeometry(shape, { depth: 4, bevelEnabled: false });
  slab.rotateX(-Math.PI / 2);
  slab.translate(0, -4, 0);
  const mesh = new T.Mesh(slab, [
    new T.MeshStandardMaterial({ color: 0xe4ebf0 }),
    new T.MeshStandardMaterial({ color: 0x7899bb }),
  ]);
  mesh.receiveShadow = mesh.castShadow = true;
  b.group.add(mesh);
  const c = airportColor(f);
  for (let i = 1; i < outline.length; i++) {
    const a = outline[i - 1],
      v = outline[i];
    b.strip(a, v, -2, 0.56, 1, c);
    b.strip(a, v, 1, 0.46, 2, 0x9dc5dd);
    b.strip(a, v, 2.1, 0.65, 0.3, white);
    for (let j = 1; j < dist(a, v) / 8; j++) {
      const [x, z] = mix(a, v, (j * 8) / dist(a, v));
      b.box(white, x, 1.6, z, 0.56, 3.2, 0.56);
    }
  }
}
function concourses(b: Builder, deck: boolean) {
  for (const [a, v] of corridors) {
    if (!deck) continue;
    b.strip(a, v, 0.035, 6, 0.058, 0xcbddea);
    const theta = Math.atan2(v[0] - a[0], v[1] - a[1]);
    // A contrasting guidance strip follows one side of the central aisle.
    const [x, z] = mix(a, v, 0.5);
    b.frame(x, z, 1, theta, () => {
      b.box(0xdba752, 1.92, 0.092, 0, 0.38, 0.035, dist(a, v));
      for (let i = -dist(a, v) / 2 + 6; i < dist(a, v) / 2 - 4; i += 13)
        b.box(white, -0.4, 0.104, i, 0.22, 0.06, 3);
    });
  }
  for (const u of [-1, 1]) {
    const x = u < 0 ? -119 : 125;
    if (deck)
      for (let z of [132, 176, 253]) {
        const xx = x + (u < 0 && z > 200 ? 3 : 0);
        b.box(steel, xx - 3, 0.4, z, 3, 0.8, 31);
        b.box(0x657f96, xx - 3, 0.86, z, 2.36, 0.16, 30.76);
        for (let d of [-1, 1]) {
          b.box(glass, xx - 3 + d * 1.4, 1.07, z, 0.28, 1.65, 31);
          b.box(deep, xx - 3 + d * 1.4, 1.94, z, 0.28, 0.19, 31);
        }
        for (let j = -4; j <= 4; j++) b.box(0xd1e8ee, xx - 3, 0.97, z + j * 3.3, 2.3, 0.13, 0.16);
      }
    if (deck)
      for (let z of [65, 117, 152, 196, 236, 278]) {
        const xx = x + 4.55;
        b.frame(xx, z, 0.56, Math.PI / 2, () => seating(b, 0, 0, 6));
        plant(b, xx, z + 5, 0.61);
      }
    if (deck)
      for (let xx of [146, 172, 193]) {
        b.frame(xx * u, 214, 0.68, 0, () => seating(b, 0, 0, 6));
        plant(b, (xx - 7) * u, 214, 0.66);
      }
    for (let z of [-24, -5, 16, 36])
      for (let xx of [87, 104]) {
        if (!deck) {
          b.frame(u * xx, z, 0.67, Math.PI / 2, () => seating(b, 0, 0, 5));
          plant(b, xx * u, z - 5, 0.66);
        }
      }
    if (!deck) {
      for (const z of [-13, 10, 39]) {
        b.box(0xc5d8e6, u * 115, 1.8, z, 4, 3.6, 13);
        b.box(0x78abc7, u * 115, 3.8, z, 4.2, 0.6, 13.2);
      }
    }
  }
}
export function makeFloor(f: Floor, plan: Pick<Plan, "points" | "areas">, ref: string, closed: string[]) {
  const b = new Builder();
  const deck = f === "2F" || f === "4F";
  terminalSlab(b, f);
  concourses(b, deck);
  for (const a of plan.areas)
    if (a.f === f) {
      const w = a.side ? a.d : a.w,
        d = a.side ? a.w : a.d;
      const scale = Math.min(1, d / 11, w / 20);
      b.frame(a.x, a.z, scale, a.side ? (a.entry * Math.PI) / 2 : a.entry < 0 ? Math.PI : 0, () =>
        shop(b, { ...a, x: 0, z: 0, w: w / scale, d: d / scale }),
      );
    }
  for (const p of plan.points)
    if (p.f === f && p.group && ["lift", "escalator"].includes(p.kind))
      connector(b, p, closed.includes(p.group));
  if (f === "3F") departures(b, plan.points);
  else if (f === "B1") train(b);
  else if (f === "1F") ground(b);
  else boarding(b, f, ref);
  if (deck) {
    for (let u of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        for (let z of [57, 60, 64])
          b.frame(u * (24 + j * 15), z, 0.74, 0, () => seating(b, 0, 0, 6, 0x6080ac));
      for (let x of [16, 46, 76]) plant(b, u * x, 60);
    }
    b.sign("TRANSFER   ·   中转休息区", 0, 0.18, 65, 24, 4, 0x2d5b89, white, true);
  }
  if (!deck)
    for (let u of [-1, 1])
      for (let x of [9, 39, 66]) {
        if (f !== "3F") {
          seating(b, x * u, 39, 4);
          seating(b, x * u, 42, 4, 0x6299b6, -1);
        }
        plant(b, (x - 5) * u, 42, 0.82);
      }
  for (let i = 0; i < (deck ? 54 : 33); i++) {
    let x = ((i * 47) % 191) - 95,
      z = deck ? (i % 2 ? 25.6 : -30.5) : f === "3F" ? (i % 2 ? 17.8 : -10.8) : i % 2 ? 14 : 19;
    if (i > 32) {
      x = i % 2 ? -119 : 126;
      z = 40 + ((i * 8) % 170);
    }
    b.frame(x, z, 0.78, 0, () =>
      person(
        b,
        0,
        0,
        [0x275d89, 0x054f64, 0xec9579, amber, 0x795fa6, 0x2188ca, 0x478b90][i % 7],
        i,
        i % 3 !== 1,
      ),
    );
  }
  return b.finish();
}
