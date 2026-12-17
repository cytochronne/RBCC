import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { View, Overlay, Engine } from "./Scene";
import type { Geometry } from "../model";

function release(root: T.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof T.Mesh || obj instanceof T.Line) {
      obj.geometry.dispose();
      for (const mat of Array.isArray(obj.material)
        ? obj.material
        : [obj.material]) {
        for (const v of Object.values(mat))
          if (v instanceof T.Texture) v.dispose();
        mat.dispose();
      }
    }
  });
  root.clear();
}

// These legacy floor drawings have separate origins. Never infer global shaft positions.
function floorModel(g: Geometry, floor: string) {
  const root = new T.Group();
  const { width_m: w, height_m: d } = g.floors.find(
    (f) => f.floor_id === floor,
  )!;
  const unit = new T.BoxGeometry();
  const paints = new Map<number, T.MeshStandardMaterial>();
  const box = (
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    c: number,
    color: number,
  ) => {
    if (!paints.has(color))
      paints.set(color, new T.MeshStandardMaterial({ color, roughness: 0.85 }));
    const mesh = new T.Mesh(unit, paints.get(color));
    mesh.position.set(x, y, z);
    mesh.scale.set(a, b, c);
    root.add(mesh);
    return mesh;
  };
  const white = 0xfafbf9,
    glass = 0x90b4c8,
    steel = 0x55718a,
    navy = 0x365884;
  box(w / 2, -6, d / 2, w, 10, d, 0x93a5ad);
  box(w / 2, -0.6, d / 2, w, 1.2, d, 0xe2e9ed);
  for (let i = 1; i < 22; i++)
    box((i * w) / 22, 0.04, d / 2, 0.48, 0.08, d, 0xcbd5dc);
  for (let i = 1; i < 12; i++)
    box(w / 2, 0.04, (i * d) / 12, w, 0.08, 0.48, 0xcbd5dc);
  for (const side of [0, w]) box(side, 5, d / 2, 3, 10, d, white);
  for (let i = 0; i < 28; i++) {
    box((i * w) / 28, 9, 1, 2, 18, 3, white);
    box(((i + 0.5) * w) / 28, 8, 1, w / 28 - 2, 16, 2, glass);
  }
  for (const wall of g.walls.filter((r) => r.floor_id === floor)) {
    wall.points_m.slice(1).forEach(([x, z], i) => {
      const [a, b] = wall.points_m[i];
      box(
        (x + a) / 2,
        5,
        (z + b) / 2,
        Math.hypot(x - a, z - b),
        10,
        2.5,
        glass,
      ).rotation.y = -Math.atan2(z - b, x - a);
    });
  }
  for (const room of g.rooms.filter((r) => r.floor_id === floor)) {
    const [x, z] = room.center_m,
      [a, c] = room.size_m;
    const kind = g.facilities[room.facility_id]?.type;
    const counter = [
      "checkin",
      "bag",
      "passport",
      "security",
      "gate",
      "train",
    ].includes(kind);
    const top = counter
      ? navy
      : ["coffee", "food"].includes(kind)
        ? 0xc08450
        : kind === "elevator"
          ? 0x467377
          : steel;
    const h = counter ? 9 : 13;
    box(x, 0.24, z, a + 3, 0.4, c + 3, 0xb9c9d2);
    box(x, h / 2, z, a, h, c, white);
    box(x, h, z, a + 0.6, 1.4, c + 0.6, top);
    const count = Math.max(1, Math.floor(a / 12));
    for (let i = 0; i < count; i++)
      box(
        x - a / 2 + ((i + 0.5) * a) / count,
        h * 0.47,
        z + c / 2,
        a / count - 1.6,
        h * 0.68,
        0.8,
        glass,
      );
    if (counter) {
      for (let i = 0; i < count; i++)
        box(
          x - a / 2 + ((i + 0.5) * a) / count,
          2,
          z + c / 2 + 3,
          a / count - 2,
          4,
          4,
          steel,
        );
    }
  }
  return root;
}

async function loadModel(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw Error("Floor missing");
  const buffer = await response.arrayBuffer();
  // A terminal pack is self-contained. Disallow external resource fetches.
  const manager = new T.LoadingManager().setURLModifier((src) => {
    if (!src.startsWith("blob:")) throw Error("External model resource");
    return src;
  });
  return (await new GLTFLoader(manager).parseAsync(buffer, "")).scene;
}

export async function mount(
  el: HTMLDivElement,
  view: View,
  signal: AbortSignal,
  pick: (id: string) => void,
): Promise<Engine> {
  const model = view.url
    ? await loadModel(view.url, signal)
    : floorModel(view.g!, view.floor);
  if (signal.aborted) {
    release(model);
    throw Error("Cancelled");
  }
  const scene = new T.Scene(),
    lines = new T.Group();
  scene.background = new T.Color(0xe5e2db);
  const light = new T.DirectionalLight(0xfff9e8, 1.85);
  light.position.set(30, 70, 35);
  scene.add(
    model,
    lines,
    new T.HemisphereLight(0xffffff, 0xd1def2, 1.92),
    light,
  );
  const bounds = new T.Box3().setFromObject(model),
    center = bounds.getCenter(new T.Vector3());
  const size = bounds.getSize(new T.Vector3()),
    scale = Math.max(size.x, size.z);
  if (!scale || !isFinite(scale)) {
    release(scene);
    throw Error("Empty floor");
  }
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, scale * 10);
  camera.position
    .copy(center)
    .add(new T.Vector3(0.19, 1.12, 0.96).multiplyScalar(scale));
  camera.lookAt(center);
  let renderer: T.WebGLRenderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true });
  } catch (e) {
    release(scene);
    throw e;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-label", "Drag to rotate, scroll to zoom");
  const labels = document.createElement("div");
  labels.className = "scene-labels";
  el.append(canvas, labels);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(center);
  controls.minZoom = 0.6;
  controls.maxZoom = 8;
  controls.maxPolarAngle = 1.36;
  controls.update();
  controls.saveState();
  const dot = new T.Mesh(
    new T.SphereGeometry(scale * 0.013, 20, 12),
    new T.MeshBasicMaterial({ color: 0xe15328, depthTest: false }),
  );
  dot.renderOrder = 5;
  dot.visible = false;
  scene.add(dot);
  const pins: { point: T.Vector3; tag: HTMLElement }[] = [];
  function draw() {
    renderer.render(scene, camera);
    const placed: number[][] = [];
    for (const { point, tag } of pins) {
      const pt = point.clone().project(camera);
      const x = (pt.x + 1) * el.clientWidth * 0.5,
        y = (1 - pt.y) * el.clientHeight * 0.5;
      const w = tag.offsetWidth / 2;
      const skip =
        (!tag.classList.contains("route-pin") &&
          el.clientWidth * camera.zoom < 500) ||
        x - w < 1 ||
        x + w > el.clientWidth ||
        y < 21 ||
        y > el.clientHeight + 2 ||
        placed.some(
          ([a, b, r]) => Math.abs(a - x) < r + w + 4 && Math.abs(b - y) < 27,
        );
      tag.style.visibility = skip ? "hidden" : "visible";
      if (skip) continue;
      tag.style.left = x + "px";
      tag.style.top = y + "px";
      placed.push([x, y, w]);
    }
  }
  function resize() {
    const w = el.clientWidth,
      h = el.clientHeight;
    if (!w || !h) return;
    const half =
      Math.max(
        ((size.x + 0.2 * size.z) * h) / w,
        0.77 * size.z + 0.15 * size.x + size.y,
      ) * 0.55;
    camera.left = (-half * w) / h;
    camera.right = -camera.left;
    camera.top = half;
    camera.bottom = -half;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    draw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(el);
  controls.addEventListener("change", draw);
  resize();
  let version = "";
  function update(data: Overlay) {
    // Playback moves only the traveler on most frames. Reuse scene geometry and controls.
    const key = JSON.stringify([data.lines, data.pins]);
    if (key !== version) {
      version = key;
      release(lines);
      for (const path of data.lines) {
        const pts = path
          .map(([x, y, z]) => new T.Vector3(x, y + scale * 0.008, z))
          .filter((p, i, a) => !i || !p.equals(a[i - 1]));
        if (pts.length < 2) continue;
        const curve = new T.CurvePath<T.Vector3>();
        pts.slice(1).forEach((p, i) => curve.add(new T.LineCurve3(pts[i], p)));
        for (const [radius, color, order] of [
          [0.006, 0xffffff, 2],
          [0.0039, 0x145fc9, 3],
        ]) {
          const tube = new T.Mesh(
            new T.TubeGeometry(
              curve,
              Math.max(32, pts.length * 3),
              scale * radius,
              8,
              false,
            ),
            new T.MeshBasicMaterial({ color, depthTest: false }),
          );
          tube.renderOrder = order;
          lines.add(tube);
        }
      }
      labels.replaceChildren();
      pins.length = 0;
      for (const p of [...data.pins].sort(
        (a, b) => (b.priority || 0) - (a.priority || 0),
      )) {
        const tag = document.createElement(p.id ? "button" : "span");
        if (p.id) {
          tag.setAttribute("type", "button");
          tag.onclick = () => pick(p.id!);
        }
        tag.textContent = p.name;
        tag.className = p.priority ? "scene-pin route-pin" : "scene-pin";
        labels.appendChild(tag);
        const [x, y, z] = p.point;
        pins.push({ point: new T.Vector3(x, y + scale * 0.024, z), tag });
      }
    }
    dot.visible = !!data.traveler;
    if (data.traveler) {
      const [x, y, z] = data.traveler;
      dot.position.set(x, y + scale * 0.016, z);
    }
    draw();
  }
  return {
    update,
    zoom(factor) {
      if (!factor) {
        controls.reset();
        return;
      }
      camera.zoom = T.MathUtils.clamp(
        camera.zoom * factor,
        controls.minZoom,
        controls.maxZoom,
      );
      camera.updateProjectionMatrix();
      draw();
    },
    dispose() {
      observer.disconnect();
      controls.removeEventListener("change", draw);
      controls.dispose();
      release(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      labels.remove();
    },
  };
}
