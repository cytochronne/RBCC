# GateMate 白云 T2 行程规划

运行后打开 [全程规划](http://127.0.0.1:8770/t2/plan)。工作台的 Baiyun T2 入口会打开 [Blender 模型漫游](t2-walk.md)，可从左下角「路线规划」切回全程规划。T2 会沿用现有账号或创建访客会话。预演在本页独立进行，刷新会重置，原工作台的行程、对话和模拟器不会被改写。

## 本地运行

在仓库根目录用 Python 3.11 或更新版本启动。已有虚拟环境时跳过第一行。仓库包含构建后的网页，无需安装 Node 就能运行。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m backend --port 8770 --no-browser
```

高德使用独立的 Web 服务 Key。把 `AMAP_WEB_SERVICE_KEY` 填在项目根目录被 Git 忽略的 `.env` 中，保留已有变量，确认 `RBCC_OFFLINE` 不等于 1，然后重启后端。已导出的环境变量优先。不要在浏览器、源码、截图或仓库中填写密钥。T2 规划和试算无需 DeepSeek。没有高德 Key 时，页面可跳转到高德核对出发门并手动输入抵达时间。

## 试走一趟

1. 打开 **调整**，用机票信息修改登机口和登机截止时间。默认 A152、10:00 进入、11:30 截止均为示例，系统没有接入实时航班。选择 B1 地铁、1F 接驳或 3F 出发大厅，设置线上值机、行李和无台阶偏好。
2. 在 **到机场** 选择驾车、公交或步行，确认授权后搜索广州市内地点。选择起点，再核对出发区或机场北地铁站。路线从查询时刻出发。公交方案须包含公共交通且能解析全程，含铁路或出租车的方案会跳过。
3. 核对高德返回的路线和逐段指引。按需加载高德地图，或交给高德导航。两者会向高德发送起终点坐标并重新算路。行程采用后端本次查询结果，实际出发前请刷新估时。公交接 B1，驾车和步行接 3F。默认另预留 5 分钟进入航站楼，可自行调整。该预留不代表任何下客点到室内的实测距离。
4. **免税店** 最多选 5 项。每项可选 5–60 分钟。原算法会考虑开店时间、预留时间和抵达登机口的截止时间。切换至 B 区会清掉国际免税停留。**行程助手** 可以先试算晚到 15、30、60 分钟，再应用或恢复。助手直接使用本地规划结果。
5. 点击左侧步骤或底部时间线跳转。时间轴仅播放室内段，步行时沿折线移动，办理及停留时保持原位，换层使用原模型的直梯或扶梯。点击地图标签可定位，滚轮缩放、拖动旋转、右键平移。可切换跟随、全路线、俯视和平移。浏览器不支持 WebGL 2 时可切回同一行程的 2D 平面图。

## 数据边界

| 对象 | 依据与限制 |
| --- | --- |
| 机场壳体和登机口 | 来自本仓库历史版本 [47d4603](https://github.com/cytochronne/RBCC/tree/47d4603/frontend/src/indoor) 的原始四个源文件，未新建机场模型。原数据用 [OSM 外轮廓](https://www.openstreetmap.org/way/469913790) 筛选 68 个点位，B255/B256 与 B269/B270 各共用一点。实际航班、停机位及登机口归属未经现场复核。 |
| 空间 | 按 [南航 T2 说明](https://www.csair.com/cn/tourguide/faq/airport/free-zhongzhuan.shtml)，机场北地铁站在 GTC 地下一层，三层公众区办理值机。东五、东六和东连廊三层也有国际出发，北指廊四层有国际出发。原模型沿用 A 国际 4F、B 国内 2F 的简化分区，不能用于现场逐米导航。 |
| 免税 | [机场商店目录](https://www.baiyunport.com/byairport-web/shops?type=4)列出 TUMI、COACH、MCM、MARCJACOBS、菲拉格慕、Chloe、免税精品、免税香化和免税烟酒综合。最后一项为全天，其余参考 07:00–23:00。部分品牌仅给出国际出发集中区。统一使用国际查验后 3F 模型通道的区域示意点，不推断逐店坐标、库存或旅客购物资格。历史 4F 商铺保留外形并使用普通商店标识。 |
| 室外 | 高德提供 [地点搜索](https://lbs.amap.com/api/webservice/guide/api-advanced/newpoisearch)、[驾车](https://lbs.amap.com/api/webservice/guide/api/newroute)、[公交和步行](https://lbs.amap.com/api/webservice/guide/api/direction/)、[路线嵌入](https://lbs.amap.com/api/uri-api/guide/embedded-map/embedded-route)和[导航跳转](https://lbs.amap.com/api/uri-api/guide/travel/route)。可分别查看 [42 号门](https://ditu.amap.com/place/B0FFJH93X0) 和 [48 号门](https://ditu.amap.com/place/B0FFJH93X7)。终点需由旅客核对。高德 GCJ-02 坐标不投射进室内模型。 |
| 时间 | 北京时间。步行按 68 米/分钟或无台阶 48 米/分钟。排队、通关、换层和服务耗时使用历史模型估计。截止判断以抵达登机核验点为准，后续排队核验及上机不计入。 |

原始点位来自 [原模型采用的 OSM 快照](https://github.com/LiuDecheng111/navchart-poc/blob/2a010020a30e908e9f289f1bc3687c65a82e3e85/data/china_airports_ground.geojson)。© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。[原始点位](../frontend/src/indoor/osm.json)与[派生路网](../backend/navigation/t2-graph.json)按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。页面“模型预演”内也能下载。

## API 和计算流程

启动服务后可在 [OpenAPI](http://127.0.0.1:8770/docs) 调试。POST 接口需要会话，未登录用户可先调用 `POST /api/auth/guest`，请求体为 `{}`。使用现有会话时请保留 Cookie。

| 接口 | 参数与返回值 |
| --- | --- |
| GET /api/v2/t2/catalog | 返回高德配置状态、目录、模型版本和区域点。配置状态只说明本地是否填了 Key，不能证明权限或配额有效。 |
| POST /api/v2/access/places | `query`、`scope`（origin、t2、metro）、`share_with_amap: true`。返回可选择的 POI 名称、地址与经纬度。 |
| POST /api/v2/access/route | `origin` 与 `destination` 为 lng、lat，`crs` 为 GCJ-02，`mode` 为 driving、transit 或 walking，要求明确授权。返回路线折线、逐段说明、距离、持续秒数和到达时间。 |
| POST /api/v2/t2/plan | 示例见下。返回 `schedule`、`distance_m`、`stages`、`step_free` 与版本。服务端会保留账号的无台阶约束。 |
| GET /api/v2/t2/graph | 下载版本化的 T2 派生路网。 |

```json
{
  "gate": "A152",
  "origin": "3F",
  "online": false,
  "bag": true,
  "step_free": false,
  "start_at": "2026-12-18T10:00:00+08:00",
  "cutoff_at": "2026-12-18T11:30:00+08:00",
  "buffer_min": 10,
  "shops": [{"id": "beauty", "minutes": 10}]
}
```

调用方用高德到达时间加换乘预留得到 `start_at`。室内接口只接收入口、时间及选项，拒绝任意路网或店面坐标。时间须带时区，起点与登机截止相差不超过 24 小时。室外查询不保存到行程库，限流按 IP 和接口各 10 次/分钟。401 表示会话失效，422 表示输入或路线不可用，429 表示请求过快或配额受限，502/503/504 分别提示上游响应、配置或超时问题。

`frontend/tools/export-t2.mjs` 从原 `plan.ts` 导出 48 组公共区流程、167 条从换层点到机位的路径。每米为 0.4 场景单位。`backend/navigation/t2.py` 组合定向走廊、必经检查点和可选免税区路径。`backend/navigation/itinerary.py` 调用原 `algorithms.handoff.solve` 做 PAJP 时间窗与停留决策，保留每条边的路径与耗时。客户端只播放该结果。室内图标记为 training，独立于原有实测 GLB 导入协议。模型服务不需要生成训练 GLB。

## 回归

```sh
python -m unittest discover -s tests -v
python tests/check_t2_matrix.py
cd frontend
pnpm install --frozen-lockfile
pnpm t2:export --check
node tests/indoor.test.mjs
pnpm build
cd ..
```

修改室内模型后先在 frontend 运行 `pnpm t2:export`，一起提交图和构建产物并重启后端。浏览器测试另需 Python Playwright 和 Chromium。先运行 `python tests/browser_access.py`，它自启临时服务，替换高德的响应和嵌入页面。然后对运行中的服务执行 `RBCC_TEST_URL=http://127.0.0.1:8770/ python tests/browser_t2.py`。真实服务验收另需有效的 Web 服务 Key、实际网络及用户对地点传输的同意。建议用广州公共地标验证三个模式，再核对真实下客点与现场接驳。
