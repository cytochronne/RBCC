import * as T from "three";
import {
  doorXs,
  islands,
  islandX,
  lanes,
  splitXs,
  type Floor,
  type Plan,
  type Area,
  type Location,
} from "./plan";
import { lift, stairs, escalator } from "./mobility";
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
  ({ B2: 0x356696, B1: 0x2779e1, "1F": 0x1c9a8a, "2F": 0x04759a, "3F": 0x245ae3, "4F": 0x7757d4 })[
    f
  ];
const midnight = 0x0e233e,
  signalYellow = 0xffd84a,
  petrol = 0x006a73;
const css = (c: number) => "#" + c.toString(16).padStart(6, "0");

export class Builder {
  signs: { matrix: T.Matrix4; text: string; bg: number; fg: number; ratio: number }[] = [];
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
  ring(c: Color, x: number, y: number, z: number, r: number, t: number, ry = 0, rx = 0, rz = 0) {
    this.object("ring" + (t / r).toFixed(2), c, x, y, z, r, r, r, ry, rx, rz);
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
    const matrix = this.transform.clone().multiply(new T.Matrix4().makeTranslation(x, y, z));
    if (flat) {
      if (matrix.elements[0] < -0.01) matrix.multiply(new T.Matrix4().makeRotationY(Math.PI));
      matrix.multiply(new T.Matrix4().makeRotationX(-Math.PI / 2));
    }
    matrix.scale(new T.Vector3(width / 2, height / 2, 1));
    this.signs.push({ matrix, text, bg, fg, ratio: width / height });
  }
  // Place all wayfinding labels in a floor-local atlas and batch the quads.
  // A large hall can contain several hundred independently numbered counters.
  private signage() {
    const columns = 16,
      w = 128,
      h = 64;
    for (let i = 0; i < this.signs.length; i += 512) {
      const signs = this.signs.slice(i, i + 512);
      const canvas = document.createElement("canvas");
      canvas.width = columns * w;
      canvas.height = h * Math.ceil(signs.length / columns);
      const ctx = canvas.getContext("2d")!;
      const pos: number[] = [],
        uv: number[] = [],
        indices: number[] = [];
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 45px sans-serif";
      signs.forEach(({ matrix, text, bg, fg, ratio }, j) => {
        const x = (j % columns) * w,
          y = Math.floor(j / columns) * h;
        ctx.fillStyle = css(bg);
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = css(fg);
        ctx.save();
        ctx.translate(x + w / 2, y + h / 2 + 1);
        ctx.scale((w - 8) / (h - 8) / ratio, 1);
        ctx.fillText(text, 0, 0, (h - 12) * ratio);
        ctx.restore();
        for (const [u, v] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ]) {
          pos.push(...new T.Vector3(2 * u - 1, 2 * v - 1, 0).applyMatrix4(matrix).toArray());
          uv.push(
            (x + 4 + u * (w - 8)) / canvas.width,
            1 - (y + 4 + (1 - v) * (h - 8)) / canvas.height,
          );
        }
        const k = 4 * j;
        indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
      });
      const geometry = new T.BufferGeometry();
      geometry.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      geometry.setIndex(indices);
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      this.group.add(new T.Mesh(geometry, new T.MeshBasicMaterial({ map, side: T.DoubleSide })));
    }
  }
  finish() {
    this.signage();
    const mat = new T.MeshStandardMaterial({ roughness: 0.86, metalness: 0.035 });
    for (const [k, b] of this.bins) {
      const geo =
        k === "box"
          ? new T.BoxGeometry(1, 1, 1)
          : k === "ball"
            ? new T.SphereGeometry(1, 10, 7)
            : k.startsWith("ring")
              ? new T.TorusGeometry(1, Number(k.slice(4)), 6, 20)
              : new T.CylinderGeometry(1, 1, 1, 10);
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
  const Z = (n: number) => z + n;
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
  b.sign(sign ?? a.name, x, height - 0.3, z + d / 2 + 1, w, 2.1, c);
  b.sign(a.name, x, height + 0.79, Z(d / 2 - 1), w, 2.92, c, white, true);
}
function connector(b: Builder, p: Location, off: boolean) {
  const type = p.kind === "stairs" ? stairs : p.kind === "lift" ? lift : escalator;
  b.frame(p.x, p.z, 1, p.z > 0 ? Math.PI : 0, () => type(b, p.group ?? p.id, off));
}

// Pillars split into two branches, echoing the roof supports in the departure hall.
function column(b: Builder, x: number, z: number) {
  b.cyl(steel, x, 0.68, z, 0.83, 1.35);
  b.cyl(0xf8f7f2, x, 4.25, z, 0.62, 7.2);
  for (const side of [-1, 1]) b.cyl(white, x + side * 0.93, 8.85, z, 0.36, 3.75, -side * 0.55);
}

function baggage(b: Builder, x: number, y: number, z: number, c: number) {
  b.box(c, x, y + 0.32, z, 0.79, 0.63, 1.02);
  b.box(white, x, y + 0.65, z, 0.14, 0.035, 1);
  b.box(deep, x, y + 0.34, z + 0.52, 0.29, 0.09, 0.05);
}

function island(b: Builder, bank: string, counters: Location[]) {
  const x = islandX(bank),
    tint = bank <= "J" ? 0x185caa : 0x504b9a;
  // Two rows of counters feed a shared belt, separated from the passenger aisles.
  b.box(0xc0cdd5, x, 0.1, 39, 8.5, 0.2, 38);
  b.box(0x425466, x, 0.49, 39, 2.2, 0.9, 37.5);
  for (let i = 0; i < 30; i++) b.box(steel, x, 0.98, 21 + i * 1.23, 1.9, 0.04, 0.14);
  for (const side of [-1, 1]) {
    b.box(0xe6edf4, x + side * 1.18, 0.61, 39, 0.17, 1.1, 38);
    b.box(white, x + side * 2.2, 3.06, 39, 0.89, 0.38, 37);
    for (const z of [21, 30, 39, 48, 57]) {
      b.box(white, x + side * 2.2, 1.68, z, 0.19, 3.2, 0.19);
      b.cyl(steel, x + side * 6.8, 0.74, z, 0.08, 1.48);
      b.box(tint, x + side * 5.48, 1.24, z, 2.63, 0.24, 0.1);
    }
    b.box(0xb0ced5, x + side * 4.35, 0.063, 39, 0.32, 0.065, 37.8);
    b.box(white, x + side * 8.3, 0.023, 39, 0.16, 0.04, 47);
  }
  for (const p of counters) {
    const side = Math.sign(p.x - x),
      bag = p.kind === "bag",
      low = p.name.includes("低位"),
      c = bag ? petrol : low ? 0x0279a2 : tint;
    b.frame(x, p.z, 1, (side * Math.PI) / 2, () => {
      const top = low ? 1.03 : 1.45;
      b.box(low ? 0x1763ae : 0xb58056, -0.51, (top + 0.11) / 2, 3.33, 1.75, top - 0.13, 1.25);
      b.box(0xfffbee, -0.51, top, 3.33, 1.82, 0.18, 1.36);
      b.box(midnight, -0.51, top + 0.38, 3.28, 0.78, 0.48, 0.13);
      b.box(0x54b5d2, -0.51, top + 0.39, 3.36, 0.63, 0.33, 0.04);
      b.box(slate, 0.92, 0.52, 2.65, 1.02, 0.83, 2.75);
      b.box(0x394754, 0.92, 0.95, 2.65, 0.91, 0.08, 2.63);
      if (bag) baggage(b, 0.92, 1.03, 3.25, 0xd79245);
      b.box(c, 0, 3.49, 2.56, 2.88, 1.23, 0.89);
      b.sign(low ? "低位" : bag ? "托运" : p.id, 0, 3.49, 3.02, 2.82, 1.21, c);
      b.box(c, 0, 4.1, 2.58, 2.82, 0.14, 1.65);
      b.sign(p.id, 0, 4.21, 2.58, 2.79, 1.64, c, white, true);
      if (Number(p.id.slice(-2)) % 4 === 1) b.frame(-0.49, 2, 0.8, 0, () => person(b, 0, 0, blue));
    });
  }
  // The island letter and floor-facing sign remain readable in plan view.
  b.box(white, x, 2.15, 58.7, 8, 4.3, 1.9);
  b.box(midnight, x, 3.33, 59.71, 7.9, 1.25, 0.15);
  b.sign(bank <= "J" ? "国内出发" : "国际出发", x, 3.33, 59.81, 7.8, 1.21, midnight);
  for (const dx of [-2.6, 0, 2.6]) {
    b.box(marine, x + dx, 0.93, 60.39, 1.56, 1.86, 1.69);
    b.box(ice, x + dx, 1.98, 60.39, 1.63, 0.45, 1.75);
    b.box(white, x + dx, 2.68, 60.15, 1.54, 1.18, 0.37, 0, -0.36);
    b.box(0x56bcea, x + dx, 2.74, 60.36, 1.24, 0.81, 0.09, 0, -0.36);
  }
  b.box(midnight, x, 7.88, 57.9, 6, 6.21, 4.42);
  b.sign("值机", x, 9.28, 60.15, 5.95, 2.92, midnight, signalYellow);
  b.sign("CHECK-IN", x, 6.82, 60.15, 5.95, 1.93, midnight);
  b.box(steel, x, 4.51, 58.7, 1.12, 1.43, 1.12);
  b.box(tint, x, 11.01, 57.89, 7.75, 0.24, 7.45);
  b.sign(bank, x, 11.17, 57.89, 7.7, 7.4, midnight, signalYellow, true);
}

function control(b: Builder, p: Location) {
  const { x, z, kind } = p,
    entry = kind === "screen",
    isScan = entry || kind === "security";
  const title = entry ? "入楼初检" : (p.label ?? p.name);
  const color = entry ? petrol : kind === "security" ? 0x144a72 : 0x375585;
  for (const u of [-1, 1]) {
    b.box(0xf8fbff, x + u * 2.16, 2.2, z, 0.45, 4.4, 1.47);
    b.box(0x28d8bd, x + u * 2.16, 2.57, z + 0.76, 0.19, 3.1, 0.12);
    if (isScan) {
      const belt = x + u * 3.83;
      b.box(0x667586, belt, 0.77, z, 2.57, 1.46, 7.25);
      b.box(0x36435a, belt, 1.47, z, 2.42, 0.19, 7.28);
      for (let i = -5; i <= 5; i++) b.box(steel, belt, 1.61, z + i * 0.61, 2.21, 0.1, 0.13);
      b.box(white, belt, 2.95, z, 2.67, 3.13, 2.87);
      b.box(midnight, belt, 2.62, z + 1.46, 2.23, 2.16, 0.1);
      b.box(0x8ba6ba, belt, 4.56, z, 2.68, 0.15, 2.89);
      if (u === 1) baggage(b, belt, 1.67, z + 2.45, coral);
      if (!entry) {
        b.cyl(steel, x + u * 2.1, 0.91, z + 4, 0.12, 1.8);
        b.cyl(steel, x + u * 2.1, 0.91, z + 8, 0.12, 1.8);
        b.box(blue, x + u * 2.1, 1.51, z + 6, 0.12, 0.27, 4);
      }
    } else {
      b.box(0xf9fbfd, x + u * 3.7, 1.25, z, 2.94, 2.5, 3.6);
      b.box(0x90bfd4, x + u * 3.7, 3.56, z, 2.82, 2.15, 3.57);
      b.box(steel, x + u * 3.7, 4.61, z, 3.28, 0.17, 3.74);
    }
  }
  b.box(color, x, 4.89, z, 10.8, 1.42, 2.52);
  b.sign(
    entry
      ? "ENTRY"
      : kind === "security"
        ? "SECURITY"
        : kind === "border"
          ? "IMMIGRATION"
          : "CUSTOMS",
    x,
    4.89,
    z + 1.29,
    10.72,
    1.4,
    color,
  );
  b.sign(title, x, 5.63, z, 10.8, 2.51, color, white, true);
}

function divider(b: Builder, z: number, centres: number[], halfWidth: number, opening: number) {
  let lo = -halfWidth;
  for (const x of [...centres].sort((a, d) => a - d).concat(halfWidth + opening)) {
    const hi = x - opening;
    if (hi > lo) {
      const mid = (hi + lo) / 2;
      b.box(0x98c3d6, mid, 1.54, z, hi - lo, 3.08, 0.35);
      b.box(white, mid, 3.12, z, hi - lo, 0.24, 0.55);
      for (let k = lo; k < hi; k += 4) b.box(steel, k, 1.5, z, 0.15, 3.02, 0.42);
    }
    lo = x + opening;
  }
}
function departures(b: Builder, points: Location[]) {
  for (const z of [11, 70]) {
    b.box(0xcbdce2, 0, 0.022, z, 275, 0.042, 6);
    b.box(0xe6b65d, 0, 0.055, z - 2.1, 275, 0.042, 0.29);
  }
  for (const bank of islands) {
    island(
      b,
      bank,
      points.filter((p) => p.group === bank && (p.kind === "bag" || p.kind === "checkin")),
    );
    const x = islandX(bank);
    column(b, x, 18.5);
    if ("DFHKMP".includes(bank)) plant(b, x + 3, 19, 0.68);
  }

  // Distinct public and post-security areas. Keep the cross-aisles free.
  for (const side of [-1, 1]) {
    const domestic = side < 0;
    b.sign(
      domestic ? "↑ 国内安检 · DOMESTIC" : "↑ 国际联检 · INTERNATIONAL",
      side * 72,
      0.09,
      1.5,
      49,
      4.75,
      midnight,
      signalYellow,
      true,
    );
    for (const x of lanes) {
      b.box(domestic ? 0xc3d9e5 : 0xd3d8e9, x * side, 0.033, -17.68, 12.6, 0.061, 28.2);
      for (const offset of [-1, 1]) {
        const sx = x * side + offset * 5.9;
        for (let j = 0; j < 4; j++) {
          b.cyl(slate, sx, 0.87, -5 - 6 * j, 0.1, 1.74);
          if (j < 3) b.box(domestic ? blue : 0x73539c, sx, 1.27, -8 - 6 * j, 0.15, 0.32, 6.08);
        }
      }
    }
    for (const x of [39, 74, 107]) {
      if (domestic)
        for (const z of [-26, -23]) seating(b, side * x, z, 6, 0x3d6083, z === -26 ? -1 : 1);
      plant(b, x * side - 7, -24, 0.78);
      column(b, side * x + 6, -24);
    }
    for (const x of [137, -137]) {
      for (const z of [26, 40, 54]) {
        b.frame(x + side * 1.5, z, 0.84, (side * Math.PI) / 2, () => seating(b, 0, 0, 6));
      }
    }
  }
  // Keep the physical barrier and its openings on the same coordinates as the route.
  let left = -140;
  for (const x of [...splitXs.map((x) => -x).reverse(), ...splitXs, 144]) {
    const right = x - 4;
    const center = (left + right) * 0.5;
    b.box(0x789bb1, center, 0.77, 5, right - left, 1.52, 0.28);
    b.box(0x355a75, center, 1.58, 5, right - left, 0.13, 0.46);
    for (let post = left; post < right; post += 5) b.box(white, post, 0.87, 5, 0.21, 1.73, 0.43);
    left = x + 4;
    if (x === 144) break;
    for (const u of [-1, 1]) {
      b.box(midnight, x + 3.94 * u, 1.22, 5, 0.64, 2.44, 1.1);
      b.box(0x12e2b1, x + 3.94 * u, 2.46, 5, 0.68, 0.12, 1.11);
    }
    b.sign("↑", x, 0.086, 5, 3.86, 3.51, midnight, signalYellow, true);
  }
  for (const z of [-16, -19, -22]) {
    for (let i = -8; i <= 8; i++)
      b.ball(
        [0x55cac6, 0x367acf, 0xf3b35a][Math.abs(i) % 3],
        i * 1.47,
        3.46 + 1.42 * Math.sin(i * 0.69 + z * 0.31),
        z,
        0.62,
      );
  }
  b.box(0x425870, 0, 0.24, -19, 27, 0.46, 9);
  b.box(0x253d51, 0, 0.57, -19, 25, 0.24, 7.5);
  b.sign("天空舞台", 0, 0.088, -12, 15, 3.76, midnight, signalYellow, true);
  divider(
    b,
    -32,
    points.filter((p) => p.kind === "security").map((p) => p.x),
    139,
    5.6,
  );
  divider(b, 111, doorXs, 141, 5.5);
  doorXs.forEach((x, i) => {
    const number = String(i + 41);
    for (const u of [-1, 1]) {
      b.box(white, x + u * 5.25, 2.57, 111, 0.53, 5.2, 1.78);
      b.box(0x76b3d2, x + u * 4.04, 2.19, 111, 2.02, 4.36, 0.34);
      b.box(white, x + u * 4.04, 1.77, 111.22, 2.14, 0.33, 0.14);
    }
    b.box(midnight, x, 5.58, 111, 11.5, 2.47, 3.36);
    b.sign("广州白云 · T2", x, 5.55, 112.73, 11.38, 2.46, midnight);
    b.sign(number, x, 6.85, 111, 11.49, 3.36, midnight, signalYellow, true);
    b.box(0xd7e7ed, x, 0.052, 117.85, 7.7, 0.07, 9.6);
    for (const u of [-1, 1]) b.box(white, x + u * 3, 0.1, 117.85, 0.4, 0.04, 9.51);
  });
  b.box(0x718aa0, 0, 0.012, 135.5, 277, 0.12, 11.8);
  b.box(0xf4c360, 0, 0.1, 129.8, 277, 0.09, 0.35);
  for (let i = -16; i <= 16; i++) b.box(white, i * 8.1, 0.12, 135.5, 4, 0.068, 0.24);
  for (const [i, x] of doorXs.entries())
    b.frame(x + 3, 132.64, 1.03, Math.PI / 2, () => car(b, i % 2 ? 0x32a791 : 0xe8b546, true));
  for (let i = -4; i <= 4; i++)
    b.frame(i * 30 - 3, 138.51, 1, Math.PI / 2, () =>
      car(b, [0x365386, white, 0x2d4664][Math.abs(i) % 3]),
    );
  for (let i = 1; i < doorXs.length; i++) {
    const x = doorXs[i] - 12;
    plant(b, x + 3, 119, 0.68);
    column(b, x, 118);
  }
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
function car(b: Builder, c: number, taxi = false) {
  b.box(c, 0, 1.1, 0, 3.68, 1.47, 7.61);
  b.box(0x284456, 0, 2.01, -0.16, 3.4, 1.34, 4.26);
  b.box(c, 0, 2.75, -0.16, 3.43, 0.26, 3.72);
  b.box(0x456574, 0, 2.17, 2.05, 3.29, 1.52, 0.16, 0, 0.54);
  for (const u of [-1, 1]) {
    b.box(0x253c51, u * 1.72, 2.21, 0, 0.1, 0.83, 0.23);
    b.box(0xfff4cd, u * 1.25, 1.42, 3.82, 0.86, 0.43, 0.11);
    b.box(0xdf694c, u * 1.25, 1.31, -3.82, 0.95, 0.49, 0.11);
    for (const k of [-1, 1]) {
      b.cyl(midnight, u * 1.78, 0.71, k * 2.39, 0.71, 0.38, Math.PI / 2);
      b.cyl(steel, u * 1.99, 0.71, k * 2.39, 0.4, 0.08, Math.PI / 2);
    }
    if (taxi) b.box(white, u * 1.87, 1.37, 0, 0.1, 0.57, 3.21);
  }
  if (taxi) {
    b.box(signalYellow, 0, 3.15, 0, 2.04, 0.56, 1.19);
    b.sign("TAXI", 0, 3.45, 0, 1.99, 1.17, signalYellow, midnight, true);
  }
}

function parking(b: Builder) {
  const paint = [0xeaf4fc, 0xb3c2cf, 0x30426b, 0xe8f1fa, 0x4279af, 0xc55c52, 0x273749];
  for (const side of [-1, 1]) {
    const x = side * 96;
    b.box(0xa7dedb, x, 0.06, 10, 6.2, 0.1, 76);
    for (let i = 0; i < 7; i++) b.sign("↓", x, 0.14, -19 + 9.3 * i, 3.4, 3.4, petrol, white, true);
    for (const z of [-25, 8, 36]) {
      b.box(0x94a5b5, side * 46.5, 0.025, z, 85, 0.04, 11);
      b.box(0x94a5b5, side * 115.6, 0.025, z, 30.25, 0.04, 11);
      for (const k of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 18, 19, 20, 21]) {
        const cx = side * (k < 18 ? 7.5 + k * 5.7 : 103 + (k - 18) * 6.7);
        b.box(white, cx + side * 2.82, 0.067, z, 0.14, 0.052, 10.8);
        if (k === 14 || k === 18) {
          b.sign("♿", cx, 0.1, z, 5.3, 5.3, blue, white, true);
        } else if ((k * 41 + z + side) % 4 !== 0) {
          b.frame(cx, z, 1, z > 15 ? Math.PI : 0, () =>
            car(b, paint[Math.abs(k * 13 + z + side) % paint.length]),
          );
        }
      }
    }
    for (const z of [-8, 22]) {
      b.box(0x7c8f9f, side * 64, 0.022, z, 129, 0.04, 10.8);
      for (let i = 0; i < 13; i++) {
        const dx = side * (4 + 10 * i);
        b.box(white, dx, 0.071, z, 4, 0.04, 0.21);
      }
      for (let i = -3; i <= 3; i++) b.box(white, x + i * 0.86, 0.14, z, 0.49, 0.04, 9.86);
    }
    for (const z of [-34, 46])
      for (const k of [8, 41, 72, 122]) {
        b.box(0xc4d3dc, k * side, 3.4, z, 2.4, 6.8, 2.4);
        b.box(side < 0 ? 0x267bce : 0x127e77, k * side, 4.84, z, 2.5, 2.2, 2.5);
      }
    b.sign(
      side < 0 ? "P  西区 · WEST" : "P  东区 · EAST",
      side * 55,
      0.09,
      52,
      32,
      6.5,
      side < 0 ? 0x2164a5 : petrol,
      white,
      true,
    );
  }
}

function carousel(b: Builder, p: Location) {
  const { x } = p,
    z = p.z - 16;
  // Straight belt segments end in semicircular reversing drums.
  for (const [width, y, c] of [
    [19, 0.6, steel],
    [18.3, 1.22, 0x374c62],
    [12.91, 1.47, 0x8da1b4],
    [12.5, 1.56, 0xe6ebee],
  ]) {
    b.box(c, x, y, z, width, y === 0.6 ? 1.2 : 0.21, 10);
    for (const u of [-1, 1]) b.cyl(c, x, y, z + 5 * u, width / 2, y === 0.6 ? 1.2 : 0.21);
  }
  for (const u of [-1, 1]) {
    for (let i = -4; i <= 4; i++) b.box(steel, x + u * 7.75, 1.35, z + i * 1.15, 2.67, 0.04, 0.08);
    for (let i = 0; i <= 18; i++) {
      const a = (Math.PI * i) / 18;
      b.box(
        steel,
        x + 7.73 * Math.cos(a),
        1.35,
        z + u * (5 + 7.73 * Math.sin(a)),
        2.67,
        0.04,
        0.08,
        -u * a,
      );
    }
    baggage(b, x + u * 7.71, 1.41, z + u * 3, coral);
    baggage(b, x + u * 1.8, 1.41, z - u * 12.42, amber);
    b.box(steel, x + u * 3.31, 4, z, 0.28, 5, 0.28);
  }
  const number = p.name.match(/\d+/)?.[0] ?? "行李";
  b.box(midnight, x, 6.54, z, 8, 4.95, 3);
  b.sign(number, x, 6.54, z + 1.54, 7.84, 4.81, midnight);
  b.sign("行李提取", x, 9.04, z, 7.84, 2.92, midnight, white, true);
}

function ground(b: Builder) {
  const road = 126;
  b.box(0x7c91a6, 0, 0.016, road, 271, 0.14, 15);
  for (let i = -13; i <= 13; i++) b.box(white, i * 10, 0.116, road + 1, 5, 0.046, 0.44);
  for (const x of [-45, 0, 45]) {
    const z = 123;
    b.box(white, x, 3.39, z, 27, 5.95, 6.4);
    b.box(teal, x, 1.62, z, 27.1, 1.73, 6.56);
    b.box(steel, x, 6.44, z, 9.6, 0.44, 4.6);
    for (let j = -3; j <= 3; j++) b.box(marine, x + j * 3.78, 4.38, z + 3.23, 3.44, 2.72, 0.16);
    for (const u of [-1, 1]) {
      b.cyl(deep, x + u * 9.1, 1.46, z + 3.12, 1.46, 0.66, 0, Math.PI / 2);
      b.cyl(steel, x + u * 9.1, 1.46, z + 3.46, 0.85, 0.12, 0, Math.PI / 2);
      b.box(marine, x + u * 13.52, 4.1, z, 0.15, 3.21, 5.95);
    }
    b.sign("接驳巴士", x, 0.12, 114, 15, 3.21, petrol, white, true);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++)
      b.frame(side * (76 + i * 9.4), 122, 1, (side * Math.PI) / 2, () =>
        car(b, i % 2 ? 0x34a69c : 0xf1bc4a, true),
      );
    b.sign("出租车 · TAXI", side * 96, 0.12, 114, 18, 3.54, midnight, signalYellow, true);
  }
}

function terminalSlab(b: Builder, f: Floor) {
  const outline = floorOutline(f);
  const shape = new T.Shape(outline.map(([x, z]) => new T.Vector2(x, -z)));
  const slab = new T.ExtrudeGeometry(shape, { depth: 4, bevelEnabled: false });
  slab.rotateX(-Math.PI / 2);
  slab.translate(0, -4, 0);
  const mesh = new T.Mesh(slab, [
    new T.MeshStandardMaterial({ color: f === "B2" ? 0xcad4df : 0xdbe2eb }),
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
function concourses(b: Builder) {
  for (const [a, v] of corridors) {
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
    for (let z of [65, 117, 152, 196, 236, 278]) {
      const xx = x + 4.55;
      b.frame(xx, z, 0.56, Math.PI / 2, () => seating(b, 0, 0, 6));
      plant(b, xx, z + 5, 0.61);
    }
    for (let xx of [146, 172, 193]) {
      b.frame(xx * u, 214, 0.68, 0, () => seating(b, 0, 0, 6));
      plant(b, (xx - 7) * u, 214, 0.66);
    }
  }
}

// Keep the bays on the open side of each room. The point remains the
// passenger's pick-up location, not the centre of the parked vehicles.
export function equipmentRow(p: Location) {
  if (p.f === "2F" || p.f === "4F") return p.z + 3.4;
  if (p.f === "3F" && p.z === 77) return p.z - 1.6;
  return p.z;
}

// Fixtures stay on the floor. Removable units belong to the live inventory.
function equipmentStand(b: Builder, p: Location) {
  const chair = p.kind === "wheelchair",
    c = chair ? 0x2457a4 : petrol;
  b.frame(p.x, equipmentRow(p), 1, 0, () => {
    b.box(c, 0, 0.06, -1.35, 7.5, 0.1, 5.9);
    for (const x of [-2.4, 0, 2.4])
      b.box(chair ? 0xc8e1fa : 0xbce6e4, x, 0.12, -1.35, 2.3, 0.03, 5.52);
    for (const u of [-1, 1]) b.cyl(marine, u * 3.43, 1.66, -4.16, 0.08, 3.2);
    b.box(c, 0, 3.5, -4.16, 7.3, 1.35, 0.4);
    b.sign(chair ? "轮椅服务" : "行李推车", 0, 3.52, -3.93, 7.21, 1.27, c);
  });
}

function publicHall(b: Builder, f: Floor) {
  // A painted stripe traces the shared walk from the public hall to the lifts.
  if (f !== "3F") {
    b.box(0xc8dce3, 0, 0.025, 63, 226, 0.048, 7.2);
    b.box(0xd99e42, 0, 0.065, 64.93, 226, 0.04, 0.44);
    for (const u of [-1, 1]) {
      b.box(0xe3a74e, u * 54, 0.066, 73.48, 0.41, 0.039, 16.97);
      b.sign("↓  T2 出发", u * 34, 0.09, 62, 15, 3.1, 0x385782, white, true);
    }
  }
  if (f === "B1" || f === "1F") {
    for (const side of [-1, 1]) {
      for (const x of [32, 62, 92]) {
        column(b, x * side, 26);
        for (const z of [49, 51.8]) {
          b.frame(x * side, z, 0.76, 0, () => seating(b, 0, 0, 6, 0x456c8c, z === 49 ? -1 : 1));
        }
        plant(b, x * side + 6, 51, 0.9);
      }
      for (const x of [31, 58, 88, 110]) {
        if (f === "B1" && side === 1 && x >= 88) continue;
        for (const z of [7, 10]) seating(b, x * side, z, 8, 0x3c6488, z === 7 ? -1 : 1);
        plant(b, x * side + 9, 9);
      }
      for (const x of [86, 107]) {
        for (const z of [84, 87]) seating(b, x * side, z, 7, 0x456483, z === 84 ? -1 : 1);
        plant(b, x * side - 8, 85, 0.78);
      }
      for (const x of [29, 52, 75]) {
        b.frame(x * side, 18.5, 0.8, 0, () => person(b, 0, 0, teal, x, true));
        b.frame(x * side + 5, 17, 0.8, 0, () => person(b, 0, 0, amber, x));
      }
    }
    b.box(0xc8dce3, 0, 0.022, 19, 225, 0.041, 5.9);
    if (f === "1F") {
      divider(b, 0, [-96, -36, 36, 96], 134, 6);
      for (const x of [-96, -36, 36, 96])
        b.sign("↓ 到达 · ARRIVALS", x, 0.14, -5.2, 23.4, 3.86, midnight, signalYellow, true);
      for (const x of [-109, -76, -40, 40, 76, 109]) column(b, x, 108);
      b.box(0xc2d8e2, 0, 0.02, 90, 9.8, 0.039, 47);
      for (const x of [-40, 40]) b.sign("↑ 接驳大厅", x, 0.12, 102, 24, 4, petrol, white, true);
    }
  }
  if (f === "B1") {
    b.sign("城际换乘 →", 95, 0.14, 0, 23, 4.7, midnight, signalYellow, true);
    for (const x of [85, 90, 95, 100, 105]) {
      b.box(steel, x, 1.24, -6, 1.65, 2.48, 4.6);
      b.box(0x087c96, x, 2.58, -6, 1.56, 0.31, 4.59);
    }
    b.box(0xc4dce5, 0, 0.023, 24, 9.5, 0.04, 70);
    for (const u of [-1, 1]) {
      b.box(amber, u * 4.1, 0.071, 24, 0.26, 0.07, 70);
      b.sign("地铁  3号线", u * 51, 0.18, -29, 24, 3.2, 0xa55117, white, true);
    }
  }
}
export function makeFloor(
  f: Floor,
  plan: Pick<Plan, "points" | "areas">,
  ref: string,
  closed: string[],
) {
  const b = new Builder();
  const deck = f === "2F" || f === "4F";
  terminalSlab(b, f);
  if (deck) concourses(b);
  else publicHall(b, f);
  for (const a of plan.areas)
    if (a.f === f) {
      const w = a.side ? a.d : a.w,
        d = a.side ? a.w : a.d;
      const scale = Math.min(1, d / 11, w / 20);
      b.frame(a.x, a.z, scale, a.side ? (a.entry * Math.PI) / 2 : a.entry < 0 ? Math.PI : 0, () =>
        shop(b, { ...a, x: 0, z: 0, w: w / scale, d: d / scale }),
      );
    }

  const points = plan.points.filter((p) => p.f === f);
  for (const p of points) {
    if (["lift", "escalator", "stairs"].includes(p.kind))
      connector(b, p, !!p.group && closed.includes(p.group));
    if (["screen", "security", "border", "customs"].includes(p.kind)) control(b, p);
    if (p.kind === "wheelchair" || p.kind === "trolley") equipmentStand(b, p);
    if (p.kind === "carousel") carousel(b, p);
  }
  if (f === "3F") departures(b, points);
  else if (f === "B2") parking(b);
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
  for (let i = 0; i < (deck ? 54 : f === "3F" ? 63 : 26); i++) {
    // Spread passenger groups across the open aisles without covering the desks.
    let x = ((i * 97) % 227) - 113,
      z = deck
        ? i % 2
          ? 25.6
          : -30.5
        : (f === "3F" ? [69.2, 9.2, 95, 124][i % 4] : i % 2 ? 60 : 66.1) +
          1.44 * Math.sin(i * 3.98);
    if (deck && i > 32) {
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
