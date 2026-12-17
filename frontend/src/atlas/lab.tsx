import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Box, Upload, Download, ArrowRight, Search } from "lucide-react";
import { node, places, links, sceneName, type Place } from "./network";
import { exported, localAnswer, type Options, type Trip } from "./planner";

function download(data: unknown, name: string) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Viewer({ inspect }: { inspect: (p: Place) => void }) {
  const canvas = useRef<HTMLDivElement>(null),
    [file, load] = useState<File>(),
    [matches, setMatches] = useState<Place[]>([]),
    [msg, status] = useState("模型只在本机解析。支持内嵌资源的二进制 GLB 文件。");
  useEffect(() => {
    if (!file || !canvas.current) return;
    const el = canvas.current;
    let disposed = false,
      view: THREE.WebGLRenderer | undefined,
      controls: OrbitControls | undefined,
      mesh: THREE.Group | undefined,
      watcher: ResizeObserver | undefined;
    function release(g: THREE.Group) {
      g.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
            for (const t of Object.values(m)) if (t instanceof THREE.Texture) t.dispose();
            m.dispose();
          }
        }
      });
    }
    async function read(f: File) {
      status("正在检查模型…");
      setMatches([]);
      if (f.size > 100 * 1024 * 1024) throw Error("请使用 100 MB 以内的测试模型。");
      const buf = await f.arrayBuffer();
      if (new DataView(buf).getUint32(0, true) !== 0x46546c67) throw Error("文件不是 GLB。");
      const manager = new THREE.LoadingManager();
      manager.setURLModifier((url) => {
        if (!url.startsWith("data:") && !url.startsWith("blob:"))
          throw Error("模型引用了外部文件，请将资源打包到 GLB 中。");
        return url;
      });
      const res = await new GLTFLoader(manager).parseAsync(buf, "");
      if (disposed) {
        release(res.scene);
        return;
      }
      mesh = res.scene;
      const bounds = new THREE.Box3().setFromObject(mesh),
        center = bounds.getCenter(new THREE.Vector3()),
        radius = bounds.getSize(new THREE.Vector3()).length();
      if (!isFinite(radius) || radius <= 0) throw Error("模型中没有可见几何体。");
      view = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      view.setPixelRatio(Math.min(devicePixelRatio, 2));
      el.append(view.domElement);
      const scene = new THREE.Scene(),
        camera = new THREE.PerspectiveCamera(43, 1, radius / 2000, radius * 100);
      const light = new THREE.DirectionalLight(0xffffff, 2);
      light.position.set(3, 6, 4);
      scene.add(mesh, new THREE.HemisphereLight(0xffffff, 0xcfdeee, 2), light);
      camera.position.copy(center).add(new THREE.Vector3(0.52, 0.85, 1.09).multiplyScalar(radius));
      controls = new OrbitControls(camera, view.domElement);
      controls.target.copy(center);
      controls.update();
      const draw = () => {
        if (view && !disposed) view.render(scene, camera);
      };
      controls.addEventListener("change", draw);
      watcher = new ResizeObserver(() => {
        if (!view || disposed) return;
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateProjectionMatrix();
        view.setSize(el.clientWidth, el.clientHeight);
        draw();
      });
      watcher.observe(el);
      const ids = new Set<string>();
      mesh.traverse((o) => {
        const id = o.userData.pointId || o.name;
        if (typeof id === "string" && node[id] && node[id].k !== "path") ids.add(id);
      });
      setMatches([...ids].map((id) => node[id]));
      status(f.name + " · " + ids.size + " 个点位匹配。拖动旋转，滚轮缩放。");
    }
    read(file).catch((e) => {
      if (!disposed) status("载入失败。" + String(e.message).slice(0, 140));
    });
    return () => {
      disposed = true;
      watcher?.disconnect();
      controls?.dispose();
      if (mesh) release(mesh);
      view?.dispose();
      el.replaceChildren();
    };
  }, [file]);
  return (
    <>
      <div className="model" ref={canvas}>
        {!file && (
          <>
            <Box size={46} />
            <b>等待导入航站楼模型</b>
            <span>GLB · 仅本地</span>
          </>
        )}
      </div>
      <p>{msg}</p>
      <label className="action upload">
        <Upload />
        选择 GLB 文件
        <input
          type="file"
          accept=".glb"
          onChange={(e) => {
            load(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>
      <p>
        将模型节点的 extras.pointId 或节点名设为二维点位 ID，例如
        T3-hub。导入后可从匹配列表跳转到对应的二维位置。
      </p>
      {matches.map((p) => (
        <button className="row" key={p.id} onClick={() => inspect(p)}>
          {p.name}
          <ArrowRight />
        </button>
      ))}
    </>
  );
}
export function Lab({
  o,
  set,
  trip,
  inspect,
  agent = false,
}: {
  o: Options;
  set: (p: Options) => void;
  trip: Trip;
  inspect: (p: Place) => void;
  agent?: boolean;
}) {
  const [tab, go] = useState(agent ? 1 : 0),
    [q, ask] = useState(""),
    [sent, answer] = useState("");
  const res = sent ? localAnswer(sent, o, trip) : undefined;
  const systems = [
    "bus",
    "belts",
    ...["T2", "T3"].flatMap((t) => [1, 2, 3].map((n) => t + "-L" + n)),
  ];
  const next = (id: string) => ({
    ...o,
    closed: o.closed.includes(id) ? o.closed.filter((k) => k !== id) : [...o.closed, id],
  });
  const rows = exported();
  return (
    <>
      <div className="segment">
        {["寻路测试", "Agent 问答", "3D 模型"].map((k, i) => (
          <button className={tab === i ? "on" : ""} key={k} onClick={() => go(i)}>
            {k}
          </button>
        ))}
      </div>
      {tab === 0 ? (
        <>
          <h3>模拟设备停用</h3>
          <p>选择后立即重算路线。直梯编号按西、中、东排列。</p>
          <div className="switches">
            {systems.map((id, i) => (
              <button
                aria-pressed={o.closed.includes(id)}
                key={id}
                className={o.closed.includes(id) ? "danger" : ""}
                onClick={() => set(next(id))}
              >
                {["接驳巴士", "全部自动步道"][i] || id} · {o.closed.includes(id) ? "停用" : "运行"}
              </button>
            ))}
          </div>
          <p role="status">
            {trip.error ||
              "当前方案约 " +
                Math.ceil(trip.time) +
                " 分钟 · " +
                trip.steps
                  .filter((s) => ["belt", "lift", "shuttle", "escalator", "train"].includes(s.mode))
                  .map((s) => s.name)
                  .join(" / ")}
          </p>
          <button className="row" onClick={() => set({ ...o, closed: [] })}>
            恢复所有设备 <ArrowRight />
          </button>
          <h3>模型与寻路接口</h3>
          <p>
            9 个场景 · {places.length} 个路网节点 · {links.length} 条有向连接。可通过
            window.GateMateAtlas 调用只读查询、寻路和问答。
          </p>
          <div className="buttons">
            <button className="action" onClick={() => download(rows, "CAN-network")}>
              <Download />
              路网 JSON
            </button>
            <button
              className="secondary"
              onClick={() => download({ options: o, trip }, "CAN-trip")}
            >
              <Download />
              当前行程
            </button>
          </div>
        </>
      ) : tab === 1 ? (
        <>
          <h3>问云途 · 本地规则测试</h3>
          <p>按当前起点、通行偏好和设备状态查询。这里未连接语言模型，输入不会上传。</p>
          <form
            className="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (q.trim()) answer(q);
            }}
          >
            <Search />
            <input
              autoFocus
              value={q}
              onChange={(e) => ask(e.target.value)}
              placeholder="从这里去哪坐接驳车？"
            />
            <button type="submit">查询</button>
          </form>
          <div className="chips">
            {["最近的无障碍卫生间", "T3 接驳站", "当前路线怎么走", "哪里有咖啡"].map((k) => (
              <button
                key={k}
                onClick={() => {
                  ask(k);
                  answer(k);
                }}
              >
                {k}
              </button>
            ))}
          </div>
          {res && (
            <div className="answer">
              <p>{res.message}</p>
              {res.results.map(({ p, time }) => (
                <button className="row" key={p.id} onClick={() => inspect(p)}>
                  {p.name}
                  <small>
                    {sceneName(p.s)} · {Math.ceil(time)} 分钟
                  </small>
                  <ArrowRight />
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <Viewer inspect={inspect} />
      )}
    </>
  );
}
export function Sources() {
  return (
    <div className="sources">
      <h3>运营与换乘</h3>
      <p>
        当前按 T2、T3 提供旅客服务的场景演示。T1、机场南及白云机场南保留历史位置，不参与规划。T1
        的停用状态来自项目设定。
      </p>
      <p>
        广州地铁 3 号线机场北站与城际白云机场北站均衔接 T2。城际白云机场东站衔接 T3。站名依据{" "}
        <a
          href="https://github.com/E-Rail/Just-Go/blob/eabf036ec51f35b62b83cc700b8083d59cf4cb1e/DataPacks/sources/official-resources/guangzhou_station_information.json"
          target="_blank"
          rel="noreferrer"
        >
          广州站点目录快照
        </a>
        ，线路关系参考{" "}
        <a
          href="https://github.com/E-Rail/Just-Go/blob/eabf036ec51f35b62b83cc700b8083d59cf4cb1e/DataPacks/universal/4401.json"
          target="_blank"
          rel="noreferrer"
        >
          轨道网络资料
        </a>
        。接驳方向参考{" "}
        <a
          href="https://github.com/RayySummers/raysview/commit/25b957abc85592a54961db9f596dc359ed58462d"
          target="_blank"
          rel="noreferrer"
        >
          旅客记录
        </a>
        。
      </p>
      <h3>仅供模拟</h3>
      <p>
        地图按交通关系重新绘制，未按比例测绘。站口、楼层分工、接驳与车辆线路、值机岛、安检、商铺、登机口编号及所有时间均为模拟。东区国际、西区国内用于流程测试。运输班次、停站、无障碍设备及协助服务请向机场和运营方核实。
      </p>
      <p>地图与查询在浏览器本地运行。无实时定位、航班动态或现场导航能力。</p>
    </div>
  );
}
