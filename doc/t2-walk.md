# 白云 T2 第一人称漫游

## 打开模型

使用 Python 3.11 或更新版本。仓库已包含网页构建结果。在 RBCC 根目录运行以下命令，已有虚拟环境时跳过第一行。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m backend --port 8770 --t2
```

打开 [3F 出发大厅](http://127.0.0.1:8770/t2)。初始位置在 H 岛自助值机外，默认雨夜，演示航班 GM 201 飞往上海，登机口 B253。可用 [A168 国际出发示例](http://127.0.0.1:8770/t2?gate=A168) 验证国际联检与跨层。需要 WebGL 2，无需高德或 DeepSeek 密钥。旧版进程占用端口时先在旧终端按 Ctrl+C。

服务依次检查项目根目录 `.env` 中的 `GATEMATE_MODEL_T2_DIR`、与 RBCC 同级的 `model_T2` 和项目内的 `.rbcc/model_T2`。目录下应有 `assets/T2-interior.glb`。例如在 Mac 上与 RBCC 同级的模型目录无需配置。首次找不到文件时，服务会从固定 GitHub 版本取得原件，校验后写入本地缓存。设 `RBCC_OFFLINE=1` 可禁止下载。

也可以在加载页点「打开本地模型」，选择 `T2-interior.glb` 或 `GateMate-T2-Walk.html`。浏览器在本机提取及校验模型，不会执行所选 HTML 的脚本，也不会上传文件。此方式需 localhost、127.0.0.1 或 HTTPS，刷新后需重新选择。直接双击独立 HTML 会运行原版自带的指引。PAJP 需要启动本地后端。

## 在场景内使用

- 按 T 观看七段 35 秒自动漫游，任意键退出，回到播放前的位置。拖动转向，单击锁定鼠标，Esc 解除。WASD 行走，Shift 快走，H 隐藏界面。保留雨夜和日间切换、天空舞台、旅客、交互商店、座椅及行李转盘。
- 按 G 从实际站位开始或取消指引。金线显示当前步行段，点击方向提示或按 R 对准下一转弯或设施。偏离路线时重新计算。在附近对准设施按 E 操作，值机和安检仍需手动确认。按 M 打开楼层地图，数字 1–4 切层。自由换落点会结束当前指引，按 G 从新位置重算。
- 左下角「路线规划」可选 89 个登机口、剩余分钟数、步速和 5 分钟咖啡停留。默认剩余 90 分钟，预留 10 分钟。模拟值机 2 分钟，安检或联检 6 分钟，乘梯 45 秒。选择的步速用于估时，手动行走保留原版速度。剩余时间是独立的试算参数，和登机牌的示例时刻分开。
- 默认路线依次经过 H 岛、国内安检、国内候机区电梯、2F 西五指廊 B253。登机牌保留快速前往下一站的功能。完成登机后可以前往 1F 的 35 号转盘提取行李，或重置行程。
- 原有[高德和 2D、3D 全程规划](http://127.0.0.1:8770/t2/plan) 继续使用其独立路网。只传递可匹配的登机口编号。该页的高德经纬度、免税店和等待时间不会映射到漫游模型。模型未实测，不能作为机场现场导航、疏散或真实乘机决策依据。

## 模型版本与算法

原工程为 [panzersaikou/model_T2 @ 358ee06](https://github.com/panzersaikou/model_T2/tree/358ee06e2b3035b556f1b6c06b95993e8915f1aa)。RBCC 不运行 Blender 构建脚本。模型有 F1–F4 四个根节点。漫游端沿用该版本的 shell、viewer、life、optics 和 tour，使用相同的 Three.js 0.180.0。导航金线是可移除的显示层。原工程里的 MP4 预览不参与播放。

| 数据 | SHA-256 |
| --- | --- |
| assets/T2-interior.glb，50,579,724 字节 | `1101946b02316d03cc19b3260d2fecda88099163beb3b6777d2b172f00829fc4` |
| assets/walk.json，在 RBCC 保存为 backend/navigation/walk.json | `ef8db7e7d93329ad1faf5c72937867aab9fc16f973dc1afc4670cb3652c37a29` |

`walk.json` 是前后端共享的导航数据。每层的 x 向东、y 向南，单位为模型米。Blender 坐标是 (x, −y, 10 × (楼层 − 1) + 高度)，网页按单层局部坐标 (x, 高度, y) 显示。

1. `walkmesh.py` 使用与原版相同的奇偶填充规则和旋转障碍框，每侧增加 0.25 米。对可走区域做约束三角剖分，用 A* 搜索通道，拉直后检查整段是否可走。不会从一个独立区域跳到另一个区域。路线不保证是连续空间中的全局最短线。
2. `walk.py` 用实际交互站位和双向匹配的电梯端点构建行程图。优先减少换层次数，再由现有求解器比较走法。安检通过和电梯乘坐按原版切换落点，不画穿墙或跨层直线。过安检后的规划额外排除公共区，这是基于该版模型的演示假设，自由漫游不受限制。
3. `itinerary.solve_itinerary` 调用原有 `algorithms.handoff.solve`，按强制任务顺序、步速、截止时间和缓冲时间安排路线。可选咖啡停留使用登机区附近已有的云间咖啡点位，时间不足时会省略。此版本模拟 A 区走国际联检、B 区走国内安检。

更新模型时，需要同步更新原导出的 GLB、walk.json、镜头和交互点版本，核对校验值后再构建前端。避免只更换 GLB 导致标牌、碰撞与指引错位。

## 接口与验证

`GET /api/v2/walk/model.glb` 返回校验后的原文件，支持 ETag。缺少可用资源时返回 503。浏览器的本地文件模式不依赖这一下载接口。

`POST /api/v2/walk/plan` 是无状态的模型内试算。stage 为 0、1、2，依次表示未值机、已值机、已完成安检。返回步骤中的 `path_xy` 是同一楼层的折线，`exit_xy` 是确认交互后的落点。时间明细位于 `schedule`，数据标记为 `surveyed: false`。

```sh
curl -s http://127.0.0.1:8770/api/v2/walk/plan -H 'Content-Type: application/json' \
  -d '{"floor":3,"x":-49,"y":146,"stage":0,"gate":"B253","speed":1.2,"minutes_left":90,"buffer_min":10,"coffee":false}'
```

```sh
(cd frontend && pnpm install --frozen-lockfile && pnpm build)
.venv/bin/python -m unittest discover -s tests -p 'test_walk*.py'
```

已安装 Python Playwright 和 Chromium 时，另开终端运行 `.venv/bin/python tests/browser_walk.py`。服务默认使用 8770 端口。设置 `RBCC_TEST_CHROMIUM` 可指定 Chromium 路径。若本地有原始模型仓库，设置 `GATEMATE_MODEL_T2_DIR` 后运行 `.venv/bin/python tests/browser_walk_asset.py` 验证离线选取与损坏文件拒绝。
