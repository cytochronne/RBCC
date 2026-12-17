# GateMate · Journey V2 架构与 API 契约

**状态：设计草案，待团队评审；V2 HTTP 路由、真实高德调用和 3D 引擎尚未实施。** 基线 main @ 9d241448c9e8edb86f63359c1333121948eea807（2026-12-17）。现有 P0 Demo 和 API 保持不变。

## 1. 目标

从「抵达机场后」扩展为「离家 → 城市交通 → 航站楼接驳 → 手续 → 登机」。比较不同交通方式如何影响机场内的截止时限、排队、无障碍需要和休息安排，并在 ETA 变化后重算。不是将高德和室内图强行画在同一坐标系，也不让 LLM 生成导航折线。首期仅为出发流程，沿用虚拟云港 YGA/T1 与 YG206/FL001 同日模拟边界。真实机场、航班、定位、跨日和 3D 资产另行验收。

## 2. 当前代码与迁移边界

| 当前代码 | 已有职责 | V2 变化（拟议） |
|---|---|---|
| [backend/journey.py](../backend/journey.py) | 单一行程写入者；Profile.start=机场入口时间，origin=M1/D1/D2；预演与现场隔离 | 维持原 Profile 语义，新增全程 orchestrator，将接驳结果传给 PAJP |
| [backend/main.py](../backend/main.py) | FastAPI、SQLite revision CAS、原 /api/journeys | 新增 /api/v2，复用事务原则，旧路由及响应保持 |
| [backend/airport.py](../backend/airport.py) | JSON/SQLite、可见机场状态、YG206 校准边权 | LegacyAirportAdapter；增加 map_version 与入口目录 |
| [algorithms/handoff.py](../algorithms/handoff.py) | solve(request_data) 纯计算 | 不访问网络；室外路线不进入 indoor graph |
| [algorithms/routing.py](../algorithms/routing.py)、[optimizer.py](../algorithms/optimizer.py) | Dijkstra、资格过滤、等待和优化 | 不因 3D 重写；未来新算法实现相同的适配接口 |
| [backend/tools](../backend/tools/__init__.py) | Agent 查询、试算/采纳 | 新增全程工具，按钮和 Agent 共用同一服务 |
| [frontend/src/Map.tsx](../frontend/src/Map.tsx)、[model.ts](../frontend/src/model.ts) | SVG 按 edge_id/floor_id 绘图和时间插值 | 保留 2D，新增 OutdoorMap 和 Terminal3D |
| [simulator](../simulator/README.md) | 合成环境、独立离线 Demo | 不改现有生成数据；新增契约 fixture |

现有 Map.tsx 直接访问 g.nodes[seg.src]，将 Home/GPS 节点混入旧 plan.events 会导致访问失败。V2 前端先按 phase 过滤室内 events 并投影成旧类型，而非伪造 indoor nodes。原 /api/map 不改。

## 3. 目标结构

```mermaid
flowchart TB
  UI["Web UI: Outdoor map / existing 2D / future 3D"] --> API["V2 Product API"]
  AG["AI Agent tools"] --> J["Journey orchestrator (single writer)"]
  API --> J
  J --> OUT["OutdoorRouteProvider"]
  OUT --> MOCK["Mock (offline)"]
  OUT --> AMAP["Amap (future)"]
  J --> H["Arrival/Handoff adapter"]
  H --> IN["IndoorPlanner adapter"]
  IN --> PAJP["Existing PAJP solve()"]
  IN --> AIR["Airport state + graph"]
  J --> STORE[("Versioned journey / plan / progress")]
  J --> VIEW["FullPlan & canonical segments"]
  VIEW --> UI
```

拟议目录：backend/outdoor/{provider,mock,amap}.py，backend/journey_v2/{service,handoff,models,store}.py，backend/api_v2.py，frontend/src/{journey,OutdoorMap,Terminal3D}。先让 V2 作为 V1 旁路，不迁移旧存储；原 Demo 独立运行。

## 4. Outdoor → Handoff → Indoor

- **Outdoor**：输入用户地址/坐标、出发日期时刻、交通偏好；返回 transit/driving/walking 候选。Quote 保存 provider、source、observed_at、valid_until、ETA、时长、距离/费用（可未知）、无障碍核验状态，以及 segments 中的可选地理折线。
- **Handoff**：外部路线终点与室内起点不同。用机场代码、航站楼、entry_node_id、floor、map_version 关联。transfer_s 只算供应商 ETA 未覆盖的接驳。
- **Indoor**：PAJP 处理必办任务、路径、等待、时间约束，返回原始 plan_version、data_version、route events、milestones、margin、leave_rest_by。室外段不得进入 PAJP graph。

预计室内起点时间 = outdoor.eta + transfer_s。转换为机场当地日期和当天秒数，送入现有 solve 的 pos/at_s；若经过旧 Profile.start 的 HH:MM 边界，副秒向上取整至分钟并明确计入接驳/舍入，不静默截断；跨日或预测范围外需返回 needs_info。V2 保留带 offset 的 RFC3339 时刻，整数秒、米、机场 IANA timezone；供应商查询 observed_at 和虚拟场景 as_of 是两种时钟，不能混用。当前 PAJP 预演 as_of=-1，现场只读已经公布事件。

| 外部交通到达 | 当前虚拟入口 | floor |
|---|---|---|
| 地铁 | M1（机场地铁站） | B1 |
| 汽车/出租 | D1（下客点 A） | L1 |
| 汽车/出租 | D2（下客点 B） | L1 |

现实机场必须使用实际 terminal-specific POI/出口坐标及验证后的入口目录，不允许把现实机场 POI 自动映射到虚拟 YGA。模拟模式、现实模式显式隔离。机场内直接开始兼容模式使用 manual_entry、outdoor=null、outdoor_eta=null、transfer_s=0。

### 4.1 决策方法

对每个 mode/route/entry 组合，先核对数据时间、通行资格和个人硬约束；step_free=unknown 不是可达证明，硬约束下结果 needs_info。再分别调用 PAJP 算机场内计划，比较硬截止违规数、超时秒、缓冲缺口、活动保留量、个人偏好（步行、等待、总耗时，可扩展预算）。不能只选最快抵达机场的路线，因为不同入口也会影响室内耗时。未知 ETA/费用/路径/入口必须标注 unknown，不填零、不宣称保证准时。现有 PAJP leave_by 意味休息区最晚离开时间，不是最晚离家；离家时限需要按候选出发时刻重查交通并正向复算，本阶段不提供未经验证的承诺。

## 5. API 契约

机器可读 [OpenAPI 3.1](../contracts/journey-v2.openapi.json)，样例见 [contracts/examples](../contracts/examples)。以下均是拟议 API，而非已上线接口：

| Method / 路径 | 语义 |
|---|---|
| POST /api/v2/journeys | 创建 Journey（201），输入完整条件、机场，二选一：室外起点/出发时间或 manual_entry |
| GET /api/v2/journeys/{journey_id} | 读取 JourneyView：正式计划、候选、进度和预演 |
| POST /api/v2/journeys/{journey_id}/candidates | revision + 完整 Input 试算，临时保存候选，不修改正式 input/plan/progress、不推进 revision |
| POST /api/v2/journeys/{journey_id}/commands | action + args 判别联合，版本化事务写入，成功 revision+1 |
| GET /api/v2/maps/{map_version} | 只读室内图、跨层连接与渲染资源；旧 /api/map 继续运行 |

FullPlan 的 segments 是有序的联合类型：outdoor / handoff / indoor；室内 move 使用真实 edge_id、src/dst、距离和事件起止时刻，无需让前端调用算法。IndoorSummary 绑定 solver、map_version、原 plan_version、data_version、任务里程碑、截止时间和余量。因未知信息而不能求解的候选可保留已知部分；完整可执行计划必须连续且已验证。

候选包含 candidate_id、based_on_revision、valid_until、完整 Input 和 FullPlan。只有 ok/tight 且硬约束满足、未过期、版本匹配的候选可采纳；late/blocked/needs_info 只给诊断。采纳写入已确认输入和计划，不写已完成任务。报价过期需刷新；已采纳且执行中的计划以新观测重新评估而非回退时钟。每个命令有 command_id，重复同 payload 返回原响应；同 ID 不同 payload 拒绝。网络调用在事务外执行，写入前再 CAS 验证 revision。404 不存在，409 版本/候选/地图冲突，422 参数或阶段错误，502/504 供应商错误/超时。无合法路线是业务状态，不同于接口失败。

### 5.1 生命周期、变更与一致性

- mode=plan / preview / live；正式 progress.phase=not_started / outdoor / handoff / indoor / complete。Preview 独立 run_id、plan_id、cursor、done_tasks，seek/end 不可污染正式 progress。start_live 不继承预演完成记录。
- report_eta 提供 route_id、ETA、observed_at、source。先记录最新 ETA 并暂停过期指引（guidance_state），重算接驳与室内候选。保留已选 plan 作历史参照，展示 pending_candidate；拒绝旧 route/过期观测。所有候选都晚到也保留客观事实并展示诊断。
- confirm_arrival 记录已确认的实际入口和实际时间，校验 terminal/map_version；即使超时也记录事实，从真实入口重算。入口时间有变时旧路线暂停，不能让预测/动画自动写 actual_entry_at。无合法路线仍保留事实。
- indoor 阶段仅从已确认的位置、正进行任务和已办任务重算，保留已完成的室外及手续。report_wait/confirm_task 分别适配旧 observe/confirm；校验当前任务。simulate_gate、simulate_closure、advance_live_simulation 仅合成环境可用。真实登机须可靠确认，不以动画代替。
- live 期间不可接受变更已完成手续、航班、实际入口的候选；guidance_state=paused/awaiting_confirmation 禁止继续旧指引。只有匹配新事实的可行计划恢复；候选失败/拒绝也不得恢复已失效路线。

### 5.2 Agent

新增工具建议：get_full_journey_context、compare_outdoor_routes、simulate_full_journey、apply_full_plan、report_outdoor_eta、confirm_airport_arrival。Agent 只负责补问、工具调用、解释；与按钮共用命令服务，正式计划和进度由服务写入。原始供应商响应不得成为 Agent 指令。默认只传必要地址标签、状态摘要，不传密钥、完整家庭地址或连续轨迹；传精确位置前告知用途并征得许可，最小化日志、允许用户删除行程。

## 6. 2D / 3D 地图升级

当前 [airport.json](../simulator/data/airport.json) 是局部米制平面，B1/L1/L2 共 151 节点、180 边、7 个 connector。稳定 node_id/edge_id/map_version 为两类 Renderer 共用。W047（E2→E2T）端点分别为 B1 (84,60)、L1 (84,289.8)，不能直接假设楼层坐标彼此对齐或电梯为简单垂直线；2D 折线也不是实际 3D 路长。

- map_version 绑定拓扑、设施、几何、坐标标定；model_version 绑定 3D 资产。plan 与 map_version 不符先加载对应地图；缺 edge_id 禁止绘制错误路径。地图更新使旧候选失效。
- Floor elevation_m 和 local_to_scene_matrix（列主序 4×4，局部 (x,y,0,1) → scene XYZ 米）仅在测量后填充。建议 scene 右手、Z 向上；Three.js 若采用 Y 向上仅在渲染器转换。建议 glTF/GLB + Three.js，最终选型待资产验证。
- 同层边由 floor matrix 转换；跨层通过 connector 和校准 scene_polyline_xyz_m，不能画直线穿楼。无模型/矩阵/跨层几何时 render_3d.status=unconfigured，保留 2D。3D 折线长度不得反写 PAJP 已校准 metres/extra。
- Renderer 只消费同一 canonical indoor segments + map：2D floor-filter/SVG；3D 模型、折线、相机。均用相同事件时刻插值，切层/视角/缩放不能修改 plan_id、plan_version、revision、正式 progress。室外地图消费 outdoor geometry，GCJ-02/WGS84 明确标注且不与 indoor 坐标混用。

## 7. Provider 和未来高德

Provider.quote(origin,destination,depart_at,modes,constraints,as_of) 返回归一候选，而非修改 Journey。Mock 先跑通离线 Demo；AmapProvider 后续负责地址解析、策略/换乘、字段和坐标转换、限流/超时/缓存与来源。缺 key 时明确使用 mock 测试模式，绝不静默把 mock 当真实路线。服务端密钥通过安全配置/环境变量（如 AMAP_WEB_SERVICE_KEY），不提交、不放进 Agent prompt/前端；SDK 的公开受限凭据与服务端 key 分开。具体 API 参数、数据留存许可、商用授权须在选定供应商后核实官方文档与服务条款。本轮没有真实接口调用。

## 8. Demo 验收与待办（建议 GitHub Issues）

[样例候选](../contracts/examples/candidates.json) 的室内事件由基线 PAJP、YG206 和 simulator normal-day 数据实际计算，室外时间、位置、无障碍条件均为明确合成假设。11:10 出发、12:15 外部到达、5 分钟接驳、12:20 接 M1；13:00 托运截止、13:40 检票截止、14:00 起飞。结果 12:40 完成托运、12:53 安检 B 完成、13:28 完成检票、13:31 登机，检票余量 720s。候选对仅演示 unknown 与模拟 verified 的差别，非两种独立交通模式。Map fixture 为路线专用的 39 边子图，正式地图 API 应返回完整图。

| Issue 建议 / 优先级 | 验收标准 | 依赖 |
|---|---|---|
| P0-1 Freeze V2 contract | 字段、版本、时间与坐标、样例经团队评审 | 本 PR |
| P0-2 Outdoor Mock Provider | 模拟地铁/驾车比较；未知不填零；无 key 可离线 | P0-1 |
| P0-3 Handoff & PAJP adapter | M1/D1/D2、ETA 秒精度、异入口重算，原 PAJP 回归通过 | P0-2 |
| P0-4 V2 Journey API + state | 幂等、冲突、采纳、实际到达、ETA 重算、预演隔离 | P0-3 |
| P0-5 Shared Route View + Outdoor UI | 家→M1→2D 地图自动切换及统一时间轴；旧 Demo 不受影响 | P0-4 |
| P1-1 3D Asset Calibration | 真实 3D 文件、楼层矩阵和 connector 弧线；设施 ID 一致 | P0-1 |
| P1-2 3D Renderer | 切换 2D/3D 同计划同时间，跨层正确，缺资产回退 | P0-5/P1-1 |
| P1-3 Amap adapter | key 与授权、坐标、真实入口目录、限流、失败提示和隐私 | P0-2 |
| P1-4 Full Journey Demo | 正常 12:20；室外延误 +20 分钟使托运 13:10 超时；现场 13:03 换口保留已办任务、13:09 离店、13:33 模拟登机 | 各项 |

本轮 Issue 列表为建议，不自动创建/分配。团队待决定真实地图 API、真实机场入口验证、3D 模型来源及标定方法。先做 Mock+2D 闭环，3D 资产和真实地图适配可并行。机场寻路的新逻辑可替换但必须返回相同的结构化 route events / edge IDs / 时序。

## 9. 契约本地验证

```sh
python -m pip install jsonschema
python -m unittest discover -s tests -p 'test_journey_v2_contract.py' -v
```

jsonschema 是单独设计验证依赖；不修改生产 requirements。验证 schema/examples、时间连续性、map edge 引用及典型无效输入；此测试不代表 V2 HTTP 实现。后续要增加真实 FastAPI integration、浏览器 smoke、2D/3D 同路线测试。
