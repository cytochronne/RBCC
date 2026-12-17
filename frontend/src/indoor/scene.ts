import * as T from "three";
import { floorOutline, unitsPerMetre } from "./terminal";
import { makeFloor } from "./architecture";
import {
  floors,
  titles,
  type Floor,
  type Plan,
  type Location,
  type View,
  type Step,
  type P,
} from "./plan";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type CameraMode = "3D" | "俯视";
function dispose(root: T.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof T.Mesh) {
      if (obj instanceof T.InstancedMesh) obj.dispose();
      obj.geometry.dispose();
      for (const m of Array.isArray(obj.material) ? obj.material : [obj.material]) {
        m.map?.dispose();
        m.dispose();
      }
    }
  });
  root.clear();
}

const height = (f: Floor) => (floors.indexOf(f) - 2) * 99;
const color = 0x1552ee;
function line(parent: T.Group, a: T.Vector3, b: T.Vector3, r: number, c: number) {
  const delta = b.clone().sub(a);
  if (delta.length() < 0.01) return;
  const obj = new T.Mesh(
    new T.CylinderGeometry(r, r, delta.length(), 10),
    new T.MeshBasicMaterial({ color: c }),
  );
  obj.position.lerpVectors(a, b, 0.5);
  obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
  parent.add(obj);
}
function pointAt(s: Step, progress: number): P {
  let d = s.m * progress * unitsPerMetre;
  for (let i = 1; i < s.path.length; i++) {
    const [x, z] = s.path[i - 1],
      [u, v] = s.path[i],
      len = Math.hypot(x - u, z - v);
    if (d < len) return [x + ((u - x) * d) / len, z + ((v - z) * d) / len];
    d -= len;
  }
  return [s.poi.x, s.poi.z];
}
type Pin = { btn: HTMLButtonElement; xyz: T.Vector3; priority: number };
export class IndoorView {
  private camera = new T.OrthographicCamera(-100, 100, 70, -70, 0.1, 1800);
  private scene = new T.Scene();
  private structure = new T.Group();
  private paths = new T.Group();
  private renderer?: T.WebGLRenderer;
  private controls?: OrbitControls;
  private draw2d?: CanvasRenderingContext2D;
  private layer = document.createElement("div");
  private traveller = document.createElement("i");
  private pins: Pin[] = [];
  private observer: ResizeObserver;
  private step?: Step;
  private progress = 1;
  private width = 1;
  private h = 1;
  private key = "";
  private mode: CameraMode = "3D";
  private floor: View = "4F";
  private data?: Plan;
  private selected?: Location;
  private route: Step[] = [];
  private shadow = new T.Mesh(
    new T.PlaneGeometry(900, 900),
    new T.ShadowMaterial({ opacity: 0.14 }),
  );
  constructor(
    private el: HTMLDivElement,
    private pick: (p: Location | Floor) => void,
  ) {
    const canvas = document.createElement("canvas");
    this.el.append(canvas, this.layer, this.traveller);
    this.traveller.className = "traveller";
    this.layer.className = "pinLayer";
    try {
      this.renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      this.draw2d = canvas.getContext("2d")!;
      el.dataset.flat = "true";
    }
    if (this.renderer) {
      this.renderer.setPixelRatio(Math.min(2, devicePixelRatio));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = T.PCFShadowMap;
      this.renderer.shadowMap.autoUpdate = false;
      this.controls = new OrbitControls(this.camera, canvas);
      const c = this.controls;
      c.enableDamping = false;
      c.minZoom = 0.5;
      c.maxZoom = 12;
      c.minPolarAngle = 0.001;
      c.maxPolarAngle = Math.PI * 0.41;
      c.zoomToCursor = true;
      c.addEventListener("change", this.paint);
    }
    const sun = new T.DirectionalLight(0xfff8eb, 2.14);
    sun.position.set(-240, 525, 230);
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, {
      left: -390,
      right: 390,
      top: 390,
      bottom: -390,
      near: 1,
      far: 1100,
    });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.00012;
    sun.shadow.normalBias = 0.1;
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = -6;
    this.shadow.receiveShadow = true;
    this.scene.add(
      new T.HemisphereLight(0xfffeff, 0xb9d2fd, 1.95),
      sun,
      this.shadow,
      this.structure,
      this.paths,
    );
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(el);
  }
  get flat() {
    return !this.renderer;
  }
  private resize() {
    this.width = Math.max(1, this.el.clientWidth);
    this.h = Math.max(1, this.el.clientHeight);
    this.renderer?.setSize(this.width, this.h);
    if (this.draw2d) {
      this.draw2d.canvas.width = this.width;
      this.draw2d.canvas.height = this.h;
    }
    this.frame();
    this.paint();
  }
  private publicFloor() {
    return ["B1", "1F", "3F"].includes(this.floor);
  }
  private frame() {
    const stack = this.floor === "stack";
    const aspect = this.width / this.h;
    const width = this.publicFloor()
      ? Math.max(304, aspect * 160)
      : Math.max(
          stack ? 630 : this.mode === "俯视" ? 502 : 526,
          aspect * (stack ? 523 : this.mode === "俯视" ? 474 : 371),
        );
    Object.assign(this.camera, {
      left: -width / 2,
      right: width / 2,
      top: width / aspect / 2,
      bottom: -width / aspect / 2,
    });
    this.camera.updateProjectionMatrix();
  }
  home = (zoom = 1) => {
    const c = this.controls,
      stack = this.floor === "stack",
      top = this.mode === "俯视" && !stack;
    const target = new T.Vector3(0, 2, this.publicFloor() ? 7 : 95);
    const delta = top
      ? new T.Vector3(0, 500, 0.51)
      : stack
        ? new T.Vector3(182, 89, 570)
        : this.publicFloor()
          ? new T.Vector3(105, 358, 346)
          : new T.Vector3(55, 377, 358);
    this.camera.position.copy(target).add(delta);
    this.camera.zoom = zoom;
    this.frame();
    if (c) {
      c.enableRotate = !top;
      c.target.copy(target);
      c.update();
    } else this.camera.lookAt(target);
    this.paint();
  };
  zoom(factor: number) {
    this.camera.zoom = T.MathUtils.clamp(this.camera.zoom * factor, 0.5, 12);
    this.camera.updateProjectionMatrix();
    this.paint();
  }
  rotate() {
    const c = this.controls;
    if (!c || !c.enableRotate) return;
    this.camera.position
      .sub(c.target)
      .applyAxisAngle(new T.Vector3(0, 1, 0), Math.PI / 4)
      .add(c.target);
    c.update();
  }
  follow(step: Step) {
    const xs = step.path.map((p) => p[0]),
      zs = step.path.map((p) => p[1]);
    const x = (Math.max(...xs) + Math.min(...xs)) / 2,
      z = (Math.max(...zs) + Math.min(...zs)) / 2;
    const span = Math.max(...xs) - Math.min(...xs) + Math.max(...zs) - Math.min(...zs);
    if (span > 300) {
      this.home();
      return;
    }
    this.focus(
      { ...step.poi, x, z },
      Math.min(3, Math.max(1, (this.publicFloor() ? 155 : 305) / (span + 50))),
    );
  }
  focus(p: Location, zoom = 3.6) {
    if (!this.controls) return;
    const t = this.controls.target;
    this.camera.position.sub(t);
    t.set(p.x, 2, p.z);
    this.camera.position.add(t);
    this.camera.zoom = zoom;
    this.camera.updateProjectionMatrix();
    this.controls.update();
    this.paint();
  }
  set(
    plan: Plan,
    gate: string,
    closed: string[],
    f: View,
    mode: CameraMode,
    step: Step | undefined,
    selected?: Location,
  ) {
    const stack = f === "stack";
    const change = this.floor !== f || !this.data || mode !== this.mode;
    const key = [gate, ...closed, f].join("/");
    const built = key !== this.key;
    this.floor = f;
    this.mode = mode;
    this.step = step;
    this.selected = selected;
    if (built) {
      this.key = key;
      dispose(this.structure);
      if (this.renderer) {
        this.shadow.visible = !stack;
        this.renderer.shadowMap.enabled = !stack;
        this.renderer.shadowMap.needsUpdate = true;
        for (const floor of stack ? floors : [f as Floor]) {
          const group = makeFloor(floor, plan, gate, closed);
          if (stack) group.position.y = height(floor);
          this.structure.add(group);
        }
      }
    }
    if (this.data !== plan || built) {
      this.data = plan;
      this.route = plan.steps.filter((s) => stack || s.poi.f === f);
      dispose(this.paths);
      if (this.renderer)
        for (const s of this.route) {
          const floor = s.poi.f,
            base = stack ? height(floor) : 0;
          const at = ([x, z]: P, y: number) => new T.Vector3(x, base + y, z);
          for (const [r, c, y] of [
            [1.36, 0xffffff, 0.14],
            [0.89, color, 0.65],
          ]) {
            for (let i = 1; i < s.path.length; i++)
              line(this.paths, at(s.path[i - 1], y), at(s.path[i], y), r, c);
          }
          if (!stack)
            for (let i = 1; i < s.path.length; i++) {
              const a = at(s.path[i - 1], 1.56),
                b = at(s.path[i], 1.56);
              const length = a.distanceTo(b);
              if (length < 12) continue;
              const dir = b.clone().sub(a).normalize();
              const across = new T.Vector3(-dir.z, 0, dir.x);
              for (let k = 0; k < Math.ceil(length / 30); k++) {
                const tip = a.clone().lerp(b, (k + 0.55) / Math.ceil(length / 30));
                for (const side of [-1, 1])
                  line(
                    this.paths,
                    tip,
                    tip
                      .clone()
                      .addScaledVector(dir, -1.15)
                      .addScaledVector(across, side * 0.68),
                    0.18,
                    0xffffff,
                  );
              }
            }
          const pos = s.path.at(-1)!;
          for (const [r, c, y] of [
            [1.9, 0xffffff, 0.62],
            [1.36, color, 1.04],
          ]) {
            const obj = new T.Mesh(
              new T.CylinderGeometry(r, r, 0.85, 18),
              new T.MeshBasicMaterial({ color: c }),
            );
            obj.position.copy(at(pos, y));
            this.paths.add(obj);
          }
          if (stack && s.next)
            line(this.paths, at(pos, 1), at(pos, height(s.next) - base + 1), 1.36, color);
        }
    }
    this.pins = [];
    this.layer.replaceChildren();
    const pin = (
      p: Location | Floor,
      label: string,
      xyz: T.Vector3,
      priority: number,
      cls: string,
    ) => {
      const btn = document.createElement("button");
      btn.textContent = label;
      btn.className = "pin " + cls;
      btn.title = typeof p === "string" ? titles[p] : p.name;
      btn.onclick = () => this.pick(p);
      this.layer.append(btn);
      this.pins.push({ btn, xyz, priority });
    };
    if (stack)
      for (const floor of floors)
        pin(
          floor,
          floor + "  " + titles[floor],
          new T.Vector3(-235, height(floor), 115),
          9,
          "deck",
        );
    else
      for (const p of plan.points.filter((p) => p.f === f)) {
        const active = p.id === selected?.id || p.id === step?.poi.id;
        const onPath = this.route.some((s) => s.poi.id === p.id);
        const counter = /^[A-D]0[1-4]$/.test(p.id);
        if (!p.label && !active && !onPath && !counter) continue;
        const area = plan.areas.find((a) => a.id === p.id);
        const txt = counter ? (active || onPath ? p.id : p.label || p.id) : p.label || p.name;
        const off = closed.includes(p.group || "");
        const key = ["cafe", "duty", "lounge", "food", "shop", "access", "wc"].includes(p.kind);
        const pos = new T.Vector3(p.x, 7, p.z);
        if (area) pos.set(area.x, area.d > 10 ? 9 : 6, area.z - 1);
        if (p.kind === "gate") pos.set(p.x, 5, p.z);
        if (p.kind === "board" && !active) continue;
        if (counter) pos.set(p.x, 10, 2);
        if (p.kind === "lift") pos.y = 10;
        pin(
          p,
          txt + (off ? " 停用" : ""),
          pos,
          active
            ? 10
            : off
              ? 9
              : onPath
                ? 8
                : p.kind === "duty"
                  ? 7
                  : key
                    ? 6
                    : p.kind === "gate"
                      ? 3
                      : p.label
                        ? 4
                        : 1,
          [
            p.kind,
            off ? "off" : active ? "chosen" : onPath ? "via" : "",
            counter && !p.label && !onPath && !active ? "small" : "",
          ].join(" "),
        );
      }
    this.pins.sort((a, b) => b.priority - a.priority);
    if (change) this.home();
    else this.paint();
  }
  private screen = (p: T.Vector3) => {
    const a = p.clone().project(this.camera);
    return [((a.x + 1) * this.width) / 2, ((1 - a.y) * this.h) / 2] as P;
  };
  private frameRequest = 0;
  private paint = () => {
    if (!this.frameRequest)
      this.frameRequest = requestAnimationFrame(() => {
        this.frameRequest = 0;
        this.render();
      });
  };
  private render() {
    if (!this.data) return;
    this.camera.updateMatrixWorld();
    this.renderer?.render(this.scene, this.camera);
    const ctx = this.draw2d;
    if (ctx) {
      const xy = (x: number, z: number) => this.screen(new T.Vector3(x, 0, z));
      ctx.clearRect(0, 0, this.width, this.h);
      const rect = (x: number, z: number, w: number, d: number, c: string) => {
        const [a, b] = xy(x - w / 2, z - d / 2),
          [u, v] = xy(x + w / 2, z + d / 2);
        ctx.fillStyle = c;
        ctx.fillRect(a, b, u - a, v - b);
      };
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      for (const pos of floorOutline(this.floor)) ctx.lineTo(...xy(...pos));
      ctx.closePath();
      ctx.fill();
      for (const p of this.data.points) if (p.f === this.floor) rect(p.x, p.z, 4, 4, "#87a9cf");
      for (const a of this.data.areas) if (a.f === this.floor) rect(a.x, a.z, a.w, a.d, "#cee2ee");
      ctx.strokeStyle = "#1552ee";
      ctx.lineWidth = 4;
      for (const s of this.route) {
        ctx.beginPath();
        for (const p of s.path) ctx.lineTo(...xy(...p));
        ctx.stroke();
      }
    }
    const boxes: number[][] = [];
    for (const { btn, xyz, priority } of this.pins) {
      const [x, y] = this.screen(xyz),
        w = btn.offsetWidth,
        h = btn.offsetHeight;
      const a = x - w / 2,
        b = y - h - 5;
      const hidden =
        (!ctx &&
          this.camera.zoom < 1.26 &&
          this.floor !== "stack" &&
          priority < 7 &&
          boxes.some(
            ([x1, y1, x2, y2]) => a < x2 + 15 && a + w > x1 - 15 && b < y2 + 12 && b + h > y1 - 12,
          )) ||
        (!ctx && priority === 1 && this.camera.zoom < 2) ||
        a < 0 ||
        a + w > this.width ||
        b < 0 ||
        b + h > this.h ||
        boxes.some(([x1, y1, x2, y2]) => a < x2 && a + w > x1 && b < y2 && b + h > y1);
      btn.style.visibility = hidden ? "hidden" : "visible";
      if (!hidden) {
        boxes.push([a - 4, b - 6, a + w + 4, b + h + 6]);
        btn.style.transform = "translate(" + Math.round(a) + "px," + Math.round(b) + "px)";
      }
    }
    this.mark(this.progress);
  }
  mark(progress: number) {
    this.progress = progress;
    const s = this.step,
      show = s && s.poi.f === this.floor && !this.selected;
    this.traveller.hidden = !show;
    if (show) {
      const [x, z] = pointAt(s, progress),
        [a, b] = this.screen(new T.Vector3(x, 1, z));
      this.traveller.style.transform = "translate(" + (a - 9) + "px," + (b - 9) + "px)";
    }
  }
  destroy() {
    cancelAnimationFrame(this.frameRequest);
    this.observer.disconnect();
    this.controls?.dispose();
    dispose(this.scene);
    this.renderer?.dispose();
    this.el.replaceChildren();
  }
}
