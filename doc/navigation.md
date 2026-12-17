# GateMate 全程导航开发指南

当前范围是从家出发至登机口的移动路线试算。高德只处理室外段。室内段由航站楼路网决定，Three.js 负责显示。试算不改动现有账户的行程、Agent 上下文、预演进度和现场时钟。

## 先跑起来

使用 Python 3.11+。macOS 在仓库根目录执行下列命令。已有虚拟环境可以跳过第一行。前端构建结果已提交。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m backend --port 8770
```

进入 http://127.0.0.1:8770/ ，登录或选择访客。已有三个独立的验证入口。

1. **工作台的 3D 交互**。从 Before you go 点 Open my trip，地图标题栏切换 2D / 3D。拖动旋转、滚轮缩放，点击楼层和设施，使用路线预演。三层云港数据由原有 rooms、walls 和二维折线挤出，标签与旅客位置沿用当前行程。底图各层原点不同，跨层时切换楼层，不推断井道形状。3D 视图需要 WebGL 2，拖动旅客仍用 2D。
2. **独立 GLB 路网**。停止旧进程，按下列命令生成两层训练包。生成器只写新目录，已有训练包跳过生成步骤。Before you go 点 Plan a route from home 或工作台点 From home，选 At airport → Plan route。对比勾选 Step-free route 前后的楼梯与电梯，点 L2 查看到登机口的路线。无需 API Key。
3. **真实高德驾车**。把高德 Web 服务 Key 填在根目录 `.env` 的 `AMAP_WEB_SERVICE_KEY`，重启并确保未设置 `RBCC_OFFLINE=1`。选择 From home，按“经度,纬度”输入高德 GCJ-02 坐标，确认授权后提交。没有装实测入口时需手动填写下客点，只显示行车轮廓、距离和耗时。该轮廓没有底图，也不提供转向导航。

```sh
.venv/bin/python scripts/build_training_terminal.py
GATEMATE_TERMINAL_DIR=.rbcc/training-terminal .venv/bin/python -m backend.navigation.terminal
GATEMATE_TERMINAL_DIR=.rbcc/training-terminal .venv/bin/python -m backend --port 8770
```

本地配置参见 [.env.example](../.env.example)。后端只读取允许的字段，同时支持 `NAME=value` 和 `export NAME="value"`，已导出的同名环境变量优先。修改后停止旧服务并重启。`RBCC_OFFLINE=1` 会禁用两个外部服务，单独禁用对话使用 `RBCC_AGENT_ENABLED=0`。密钥不会写入前端构建产物。不要用真实住址或密钥做自动化测试。

## 模块与数据方向

```mermaid
flowchart LR
  Browser[RoutePlanner] --> V2[FastAPI navigation]
  V2 --> Session[Existing passenger session]
  V2 --> Plan[Movement planner]
  Plan --> Drive[Amap driving]
  Plan --> Anchor[Entry and transfer]
  Anchor --> Graph[Directed path via checkpoints]
  Graph --> Router[Existing algorithms.routing.Router]
  Plan --> Result[Ordered legs with timing and source]
  Result --> Browser
  Browser --> Scene[Three.js GLB and route overlay]
  Legacy[Current trip and 2D map] --> Scene
```

- [API](../backend/navigation/api.py) 复用现有乘客会话，支持账户及访客。Profile 中的无障碍约束只在服务端执行，不向前端回传个人资料。V2 仅试算，不存储地址或轨迹。避免在网关或调试日志中保存请求、响应及高德查询参数。
- [室外适配](../backend/navigation/amap.py) 使用[高德路径规划 2.0](https://lbs.amap.com/api/webservice/guide/api/newroute)的驾车接口，当前取第一条方案，解析 cost.duration、distance 和 steps.polyline。仅在请求包含明确同意时发送坐标，错误响应不透传。配置就绪只代表提供了 Key，鉴权和额度要靠实际请求验证。
- [规划与接驳](../backend/navigation/planner.py) 先检查入口、路网及无障碍条件，再发外部请求。高德末点须落在实测下客点的容差范围内。室内起始时刻等于请求时刻加驾车时长和接驳时长。用户已在入口时不重复计算接驳。时间戳采用带时区的 ISO 8601，界面按中国时间显示。
- [地图加载](../backend/navigation/terminal.py) 从本地读取一个版本的终端包。[前端](../frontend/src/navigation) 按需加载渲染器，用相同的节点、楼层 ID 和版本获取模型与路线。城市经纬度不会直接投影到楼内。各层之间显示连接点与下一层，室内移动成本来自路网。
- 当前静态路网按 0.8 m/s 估算步行，各边向上取整到秒，额外耗时由 extra_s 指定。该估算排除值机、安检排队、查验证件和登机截止时间。现有 PAJP 的完整任务优化仍只使用云港数据。模型加载、预演或预计到达都不会触发真实签到或完成手续。

## API 契约

服务启动后查看 [/docs](http://127.0.0.1:8770/docs#/Navigation) 和 [/openapi.json](http://127.0.0.1:8770/openapi.json)。[请求和响应类型](../backend/navigation/models.py) 是契约来源，POST body 按 kind 区分。与当前 /api/journeys 并行运行。

| 接口 | 行为 |
| --- | --- |
| GET /api/v2/navigation | 返回 amap_ready、status、机场、航站楼、map_version、楼层、入口、登机口。status 为 not_configured / invalid / training / surveyed |
| POST /api/v2/routes | driving 仅驾车，indoor 仅室内，door_to_gate 组合。每次按当前时刻重新计算 |
| GET /api/v2/maps/{version}/{floor_id}.glb | 读取当前版本的独立模型文件，Content-Type 为 model/gltf-binary |

示例在登录后的本站浏览器控制台执行，配合上面的训练包使用。

```js
const catalog = await (await fetch("/api/v2/navigation")).json()
const response = await fetch("/api/v2/routes", {
  method: "POST", headers: {"Content-Type": "application/json"},
  body: JSON.stringify({kind:"indoor", map_version:catalog.map_version,
    entry_id:"west", gate_id:"A1", step_free:true})
})
console.log(await response.json())
```

- driving 需提交 origin、destination（对象字段 lng 和 lat）、crs 为 GCJ-02、share_with_amap 为 true。
- door_to_gate 在 indoor 参数上增加 origin、crs、share_with_amap。终点坐标从登记入口读取，不能由请求覆盖。训练包禁止外部接驳。
- 返回 outdoor、handoff、indoor 三段，缺失的段为空。indoor.segments 含 edge_id、端点、楼层、米制折线和分段秒数。movement_end 只估算移动结束时刻，includes_service_time 始终为 false。
- 401 需要登录，404 未知楼层，409 模型版本不匹配，422 输入或路径不可用，502 高德错误，503 数据或配置不可用，504 请求超时。没有路时禁止回退成虚构路线。

## 真实模型接入清单

首次仅对接一个航站楼和一条核实过的出发流程。由场地方提供有使用授权的楼层模型、可通行区域、室内节点和下客点。把目录放在 Git 忽略的 `.rbcc/terminal/` 或通过 `GATEMATE_TERMINAL_DIR` 指定。请勿给训练包添加真实地点标签。

| 文件或字段 | 约定 |
| --- | --- |
| terminal.json | 参见 [Manifest JSON Schema](terminal.schema.json) 和 [训练数据生成器](../scripts/build_training_terminal.py)。schema_version 为 1，source 为 surveyed，verified_by 记录核验负责人或核验批次 |
| floors 与每层的 ID.glb | glTF 2.0 二进制单文件，自包含网格和贴图，无外链或外部解码依赖。坐标系为右手系、米制、Y 轴向上。每层一个文件，model_sha256 为文件内容散列 |
| nodes、edges | xyz_m 和 via_m 与对应模型共用局部坐标。每个拐点都应在可通行区域。边默认单向，both 表示双向，open 控制停用，step_free 仅用于核实过的无台阶边。升降设施用两处落点和 extra_s 表示。无障碍可通行性仍需现场核实 |
| gates | node 为登机口，checkpoints 按通行顺序指向必经检查点。图数据应隔离不可通行的区域及相互排斥的出发流程。当前不会从航班推断国际或国内手续 |
| entries | node 为室内落点，dropoff 为高德 GCJ-02 下客点。handoff_radius_m 是实测容差，transfer_s 只包含未被驾车或楼内段覆盖的部分。无障碍接驳需另行确认 step_free_transfer |
| 版本 | terminal.json 原始字节的 SHA-256。替换模型时同步更新其散列，整包切换，旧请求会被拒绝 |

运行 `.venv/bin/python -m backend.navigation.terminal` 检查数据、引用与模型散列。程序不会自动证明几何与现场一致。发布前须人工复核方向、楼层、禁区、入口容差与电梯停用后的绕行。

## 验收与下一阶段

```sh
python -m unittest discover -s tests -v
cd frontend && pnpm install --frozen-lockfile && pnpm run build
```

浏览器测试需额外安装 Playwright 和 Chromium，启动加载训练包的离线后端，在仓库根目录运行以下命令。

```sh
RBCC_TEST_URL=http://127.0.0.1:8770/ python tests/browser_smoke.py
RBCC_TEST_URL=http://127.0.0.1:8770/ python tests/browser_navigation.py
```

后续按数据依赖推进。首先校准一个真实入口、一个安检点和一个登机口，现场测量并核对楼层定位。随后接入真实航班、设施、等候与关闭事件，让 PAJP 处理真实任务耗时、截止与重规划。再添加高德公交地铁、地址搜索、到达确认及 Agent 工具。生产部署前补齐配额限制、授权、隐私审查和运营监控。当前服务面向本机开发。
