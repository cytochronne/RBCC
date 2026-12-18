import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { View, Overlay, Engine } from "./Scene";
import type { Geometry } from "../model";
import { makeFloor } from "../indoor/architecture";
import type { Floor } from "../indoor/plan";

import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";

function release(root: T.Object3D) {
  const resources = new Set<T.BufferGeometry | T.Material | T.Texture>();
  root.traverse((obj) => {
    if (
      obj instanceof T.Mesh ||
      obj instanceof T.Line ||
      obj instanceof T.Points
    ) {
      if (obj instanceof T.InstancedMesh) obj.dispose();
      resources.add(obj.geometry);
      const materials = Array.isArray(obj.material)
        ? obj.material
        : [obj.material];
      for (const material of materials) {
        if (resources.has(material)) continue;
        resources.add(material);
        for (const v of Object.values(material))
          if (v instanceof T.Texture) resources.add(v);
      }
      if (obj instanceof T.SkinnedMesh) obj.skeleton.dispose();
    }
  });
  for (const resource of resources) {
    if (
      resource instanceof T.Texture &&
      typeof ImageBitmap !== "undefined" &&
      resource.image instanceof ImageBitmap
    )
      resource.image.close();
    resource.dispose();
  }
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

// The two strokes share a GPU buffer. Moving the first walk point during
// playback changes positions without allocating new tubes or line objects.
function routeLayer(scene: T.Scene) {
  let positions = new Float32Array(6);
  let geometry = new LineSegmentsGeometry().setPositions(positions);
  geometry.instanceCount = 0;
  const strokes = [0xffffff, 0x215fba].map((color, i) => {
    const line = new LineSegments2(
      geometry,
      new LineMaterial({
        color,
        linewidth: i ? 4 : 8,
        depthTest: false,
        depthWrite: false,
      }),
    );
    line.frustumCulled = false;
    line.renderOrder = 2 + i;
    scene.add(line);
    return line;
  });
  const bounds = new T.Box3();
  function update(lines: number[][][]) {
    const count = lines.reduce(
      (n, path) => n + Math.max(0, path.length - 1),
      0,
    );
    let changed = false;
    if (positions.length < count * 6) {
      geometry.dispose();
      positions = new Float32Array(count * 12);
      geometry = new LineSegmentsGeometry().setPositions(positions);
      for (const stroke of strokes) stroke.geometry = geometry;
      changed = true;
    }
    let offset = 0;
    for (const path of lines) {
      for (let i = 1; i < path.length; i++) {
        const a = path[i - 1],
          b = path[i];
        if (a[0] === b[0] && a[1] === b[1] && a[2] === b[2]) continue;
        for (const point of [a, b]) {
          for (let j = 0; j < 3; j++) {
            const value = Math.fround(point[j]);
            if (positions[offset] !== value) changed = true;
            positions[offset++] = value;
          }
        }
      }
    }
    if (!changed && geometry.instanceCount === offset / 6) return false;
    geometry.instanceCount = offset / 6;
    const buffer = geometry.attributes
      .instanceStart as T.InterleavedBufferAttribute;
    buffer.data.needsUpdate = true;
    bounds.setFromArray(positions.subarray(0, offset));
    return true;
  }
  return { bounds, update };
}

async function loadModel(
  url: string,
  signal: AbortSignal,
  progress: (s: string) => void,
) {
  progress("Downloading terminal floor…");
  const response = await fetch(url, { signal });
  if (!response.ok) throw Error("Floor missing");
  const buffer = await response.arrayBuffer();
  signal.throwIfAborted();
  progress("Preparing 3D floor…");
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
  progress: (message: string) => void,
  manual: () => void,
  fail: (message: string) => void,
): Promise<Engine> {
  const model = view.t2
    ? makeFloor(
        view.floor as Floor,
        view.t2,
        view.gate ??
          view.t2.steps.find((step) => step.poi.kind === "gate")?.poi.ref ??
          "",
        view.closed ?? [],
      )
    : view.url
      ? await loadModel(view.url, signal, progress)
      : floorModel(view.g!, view.floor);
  const bounds = new T.Box3().setFromObject(model);
  const center = bounds.getCenter(new T.Vector3());
  const scale = bounds.getSize(new T.Vector3()).length();
  if (signal.aborted || !scale || !Number.isFinite(scale)) {
    release(model);
    throw Error("Floor empty or cancelled");
  }
  let renderer: T.WebGLRenderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true });
  } catch (e) {
    release(model);
    throw e;
  }

  const scene = new T.Scene();
  scene.background = new T.Color(0xe8e8e5);
  const light = new T.DirectionalLight(0xfff9e8, 1.85);
  light.position.set(30, 70, 35);
  scene.add(model, new T.HemisphereLight(0xffffff, 0xd1def2, 1.92), light);
  if (view.t2) {
    // The supplied architecture is static. Bake its shadows once per floor.
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    light.castShadow = true;
    light.position.set(-240, 525, 230);
    Object.assign(light.shadow.camera, {
      left: -390,
      right: 390,
      top: 390,
      bottom: -390,
      near: 1,
      far: 1100,
    });
    light.shadow.camera.updateProjectionMatrix();
    const size = el.clientWidth < 640 ? 1024 : 2048;
    light.shadow.mapSize.set(size, size);
    light.shadow.bias = -0.00012;
    light.shadow.normalBias = 0.1;
  }
  const route = routeLayer(scene);
  const traveler = new T.Vector3();
  const dot = document.createElement("span");
  dot.className = "scene-traveler";
  dot.setAttribute("aria-hidden", "true");
  dot.hidden = true;

  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute(
    "aria-label",
    "3D terminal. Drag to orbit, right-drag or use arrow keys to pan. Scroll or use + and − to zoom.",
  );
  const labels = document.createElement("div");
  labels.className = "scene-labels";
  el.append(canvas, labels, dot);

  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, scale * 10);
  const oblique = view.t2
    ? new T.Vector3(0.13, 1.04, 1).normalize()
    : new T.Vector3(0.19, 1.12, 0.96).normalize();
  camera.position.copy(center).addScaledVector(oblique, scale * 3);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(center);
  controls.cursor.copy(center);
  controls.maxTargetRadius = scale * 0.85;
  controls.minPolarAngle = 0.0001;
  controls.maxPolarAngle = 1.36;
  controls.rotateSpeed = 0.6;
  controls.zoomToCursor = true;
  controls.screenSpacePanning = false;
  controls.keyPanSpeed = 28;
  controls.listenToKeyEvents(canvas);
  controls.update();

  let width = 0,
    height = 0,
    frame = 0,
    disposed = false;
  let panMode = false,
    overhead = false,
    follow = false;
  let fit: T.Box3 | null = bounds;
  let destination: T.Vector3 | null = null;
  let focusZoom = 1;
  const pins: { point: T.Vector3; tag: HTMLElement; half: number }[] = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const screen = new T.Vector3();
  const delta = new T.Vector3();
  let lastFrame = 0;
  let redraw = true;
  function placeTraveler() {
    if (dot.hidden) return;
    screen.copy(traveler).project(camera);
    dot.style.transform =
      "translate(" +
      Math.round(((1 + screen.x) * width) / 2) +
      "px," +
      Math.round(((1 - screen.y) * height) / 2) +
      "px)";
  }
  function schedule() {
    if (!disposed && !frame) frame = requestAnimationFrame(draw);
  }
  function invalidate() {
    redraw = true;
    schedule();
  }
  function draw(now: number) {
    frame = 0;
    if (!width || !height || disposed) return;
    const target = follow && !dot.hidden ? traveler : destination;
    if (target) {
      redraw = true;
      delta.subVectors(target, controls.target);
      const zoomDelta = destination ? focusZoom - camera.zoom : 0;
      // Ease toward the latest position only while in motion.
      const moving =
        lastFrame > 0 &&
        !reducedMotion.matches &&
        (delta.length() * camera.zoom > 0.5 ||
          Math.abs(zoomDelta) * scale > 0.5);
      const fraction = moving
        ? 1 - Math.exp(-Math.min(50, now - lastFrame) / 62)
        : 1;
      camera.position.addScaledVector(delta, fraction);
      controls.target.addScaledVector(delta, fraction);
      if (zoomDelta) {
        camera.zoom += zoomDelta * fraction;
        camera.updateProjectionMatrix();
      }
      if (moving) schedule();
      else destination = null;
    }
    lastFrame = now;
    if (redraw) renderer.render(scene, camera);
    placeTraveler();
    if (!redraw) return;
    redraw = false;
    const placed: number[][] = [];
    const topEdge = view.t2 ? 55 : 0;
    const lowEdge = height - 56;
    for (const { point, tag, half } of pins) {
      screen.copy(point).project(camera);
      const x = (screen.x + 1) * width * 0.5,
        y = (1 - screen.y) * height * 0.5;
      const left = T.MathUtils.clamp(x, half + 3, width - half - 3);
      const primary = tag.classList.contains("route-pin");
      const padding = primary ? 4 : 10;
      const conflicts = (bottom: number) =>
        bottom < topEdge + 25 ||
        bottom > lowEdge ||
        placed.some(
          ([a, b, r]) =>
            Math.abs(a - left) < r + half + padding &&
            Math.abs(b - bottom) < 24 + padding,
        );
      let bottom = y - 8;
      if (primary && conflicts(bottom)) bottom = y + 32;
      const hidden =
        x < 0 || x > width || y < topEdge || y > height || conflicts(bottom);
      tag.style.visibility = hidden ? "hidden" : "visible";
      if (hidden) continue;
      tag.style.transform =
        "translate(" +
        Math.round(left - half) +
        "px," +
        Math.round(bottom) +
        "px) translateY(-100%)";
      placed.push([left, bottom, half]);
    }
  }
  function measurePins() {
    for (const pin of pins) pin.half = pin.tag.offsetWidth / 2;
  }
  function centerOn(target: T.Vector3) {
    camera.position.add(delta.subVectors(target, controls.target));
    controls.target.copy(target);
    controls.update();
    invalidate();
  }
  // Project all eight corners, using the current camera's right and up axes.
  // One world unit projects to camera.zoom CSS pixels, including on HiDPI.
  function fitZoom(box: T.Box3) {
    const size = box.getSize(new T.Vector3());
    const basis = new T.Matrix4().makeRotationFromQuaternion(
      camera.quaternion,
    ).elements;
    const extent = (i: number) =>
      Math.abs(basis[i]) * size.x +
      Math.abs(basis[i + 1]) * size.y +
      Math.abs(basis[i + 2]) * size.z;
    return Math.min(
      Math.max(1, width - (box === bounds ? 34 : 82)) /
        Math.max(scale * 0.06, extent(0)),
      Math.max(1, height - (view.t2 ? 128 : 100)) /
        Math.max(scale * 0.06, extent(4)),
    );
  }
  function setZoom(value: number) {
    camera.zoom = T.MathUtils.clamp(value, controls.minZoom, controls.maxZoom);
    camera.updateProjectionMatrix();
    invalidate();
  }
  function frameBox(box: T.Box3) {
    destination = null;
    fit = box;
    centerOn(box.getCenter(new T.Vector3()));
    setZoom(fitZoom(box));
  }
  function resize() {
    width = el.clientWidth;
    height = el.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    camera.left = -width / 2;
    camera.right = width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.setViewOffset(width, height, 0, view.t2 ? 0 : 16, width, height);
    controls.minZoom = (Math.min(width, height) * 0.35) / scale;
    controls.maxZoom = (Math.max(width, height) * 12) / scale;
    measurePins();
    if (fit && !fit.isEmpty()) frameBox(fit);
    else setZoom(camera.zoom);
  }
  function takeOver() {
    follow = false;
    destination = null;
    fit = null;
    manual();
  }
  function pan(enabled: boolean) {
    panMode = enabled;
    const usePan = enabled || overhead;
    controls.mouseButtons.LEFT = usePan ? T.MOUSE.PAN : T.MOUSE.ROTATE;
    controls.mouseButtons.RIGHT =
      enabled && !overhead ? T.MOUSE.ROTATE : T.MOUSE.PAN;
    controls.touches.ONE = usePan ? T.TOUCH.PAN : T.TOUCH.ROTATE;
  }
  function top(enabled: boolean) {
    overhead = enabled;
    controls.enableRotate = !enabled;
    pan(panMode);
    const direction = enabled ? new T.Vector3(0, 1, 0.0001) : oblique;
    camera.position.copy(controls.target).addScaledVector(direction, scale * 3);
    controls.update();
    if (fit && !fit.isEmpty()) frameBox(fit);
    invalidate();
  }
  function zoom(factor: number) {
    destination = null;
    fit = null;
    if (!factor) {
      follow = false;
      pan(false);
      top(false);
      frameBox(bounds);
    } else setZoom(camera.zoom * factor);
  }
  function keydown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.startsWith("Arrow")) takeOver();
    if (["+", "=", "-"].includes(e.key)) {
      e.preventDefault();
      zoom(e.key === "-" ? 1 / 1.3 : 1.3);
    }
  }
  function lost(e: Event) {
    e.preventDefault();
    if (!disposed)
      fail(
        view.t2
          ? "三维画面已中断，请重新加载当前楼层。"
          : "The 3D display was interrupted. Retry to reopen this floor.",
      );
  }
  const observer = new ResizeObserver(resize);
  observer.observe(el);
  controls.addEventListener("change", invalidate);
  controls.addEventListener("start", takeOver);
  canvas.addEventListener("keydown", keydown);
  canvas.addEventListener("webglcontextlost", lost);
  resize();
  let pinVersion = "";
  function update(data: Overlay) {
    if (route.update(data.lines)) invalidate();
    const key = JSON.stringify(data.pins);
    if (key !== pinVersion) {
      pinVersion = key;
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
        tag.title = p.name;
        tag.className = p.priority ? "scene-pin route-pin" : "scene-pin";
        tag.style.visibility = "hidden";
        labels.appendChild(tag);
        pins.push({ point: new T.Vector3().fromArray(p.point), tag, half: 0 });
      }
      measurePins();
      invalidate();
    }
    if (data.traveler) {
      const [x, y, z] = data.traveler;
      if (
        dot.hidden ||
        traveler.x !== x ||
        traveler.y !== y ||
        traveler.z !== z
      ) {
        dot.hidden = false;
        traveler.set(x, y, z);
        schedule();
      }
    } else dot.hidden = true;
  }
  function focus(point: number[]) {
    follow = false;
    fit = null;
    destination = new T.Vector3().fromArray(point);
    focusZoom = Math.min(
      controls.maxZoom,
      Math.max(camera.zoom, fitZoom(bounds) * 2.2),
    );
    invalidate();
  }
  return {
    update,
    zoom,
    pan,
    top,
    focus,
    mode(value) {
      destination = null;
      follow = false;
      if (value === "route" && !route.bounds.isEmpty()) frameBox(route.bounds);
      if (value === "follow" && !dot.hidden) {
        focus(traveler.toArray());
        follow = true;
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("keydown", keydown);
      controls.removeEventListener("change", invalidate);
      controls.removeEventListener("start", takeOver);
      controls.dispose();
      light.dispose();
      release(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      labels.remove();
      dot.remove();
    },
  };
}
