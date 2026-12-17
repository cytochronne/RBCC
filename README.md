# RBCC · 机场出行助手

RBCC 的目标是帮助旅客提前规划行程、在 2D 地图上预演，并在机场情况变化时调整后续安排。首个演示覆盖从抵达出发机场到实际登机的流程。

[![Yuntu · From the metro to the gate](demo/Yuntu-EN.jpg)](demo/Yuntu-EN.mp4)

## 运行云途 Demo

[英文演示视频](demo/Yuntu-EN.mp4) · [英文字幕 SRT](demo/Yuntu-EN.srt) · [英文字幕 WebVTT](demo/Yuntu-EN.vtt) · [旧版双语演示](demo/Yuntu-ZH-EN.mp4)

新版视频约 1 分 43 秒，1080p，配英文合成旁白和内嵌英文字幕。视频使用英文产品界面和 DeepSeek 实际对话，演示在 MOCK123 的行程中加入充电与午餐、预演跨楼层路线、试算列车晚点，以及现场从 G01 换到 G04。机场及航班均为模拟数据。

启动后在右上角 **Simulation tools** 中点击 **Watch demo**，或打开 [默认播放页](http://127.0.0.1:8766/demo) / [DeepSeek 播放页](http://127.0.0.1:8767/demo)。播放页提供章节、可跳转的英文逐字稿和字幕下载。也可以直接打开 MP4 离线观看。

Windows 下安装 Python 3.11+ 后，双击 [Start-Demo.cmd](Start-Demo.cmd)。首次运行会创建 `.venv` 并联网安装 Python 依赖。启动后访问 [云途出发助手](http://127.0.0.1:8766/)，按 Ctrl+C 停止本次启动的服务。前端已构建。地图、预演和按钮可以独立使用。文字对话需要[配置模型](#配置-deepseek)。

也可以从仓库根目录在 Python 虚拟环境里运行。

```sh
python -m pip install -r requirements.txt
python -m backend --no-browser
```

### GateMate 网页导航

新版网页沿用原来的行程 API 和模拟机场数据。顶部为 **Plan trip / Route preview / Live guidance** 模式切换与可折叠航班信息；中央以 2D 地图为主，右侧 **Assistant** 可独立收起或展开，底部始终显示横向行程时间线与播放控制。**Airport help** 打开服务设施查询，点击设施可定位到对应楼层；右上角 **Simulation tools** 集中模拟晚到、换登机口、设施停用、重置和观看 Demo 的入口。正式机场数据和协助请求仍未接入。

macOS 安装 Python 3.11 或更新版本后，在仓库根目录打开终端，首次运行如下命令。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m backend --port 8770
```

以后只需运行最后一行。打开 http://127.0.0.1:8770/ 。使用独立端口可以避免打开仍在运行的旧版 Demo。

### 轮椅路线演示

1. 在主地图上方点击 **Wheelchair**，或在 **Edit trip** 中勾选并保存。轮椅模式强制无台阶通行，跨楼层只采用地图明确标为无障碍的直梯。在预演中切换属于试算，点击 **Use this plan** 后再进入现场。
2. 默认航班 MOCK123 从地铁 M1 出发，依次乘 E2（B1 到 L1）和 E4（L1 到 L2）。点击直梯编号定位。进入 **Live guidance**，在 **Simulation tools → Facilities** 里关闭 E2，改走 E1。再关闭 E1 后路线中断，重新开放任意一部即可恢复。
3. **地图 → Assistance** 或 **Airport help → Wheelchair assistance** 可定位 L2 的 ASST01。需要经过协助点时，在 **Edit trip** 点 **Add assistance stop**，可编辑停留分钟数，默认只经过。开启轮椅模式不会自动增加此站，也不会预约轮椅。

接口沿用行程命令，`profile` 和 `whatif` 接受 `wheelchair: true`，默认关闭。以上能力由云港模拟路网、设施开放时间和已公布的停用信息决定，未核验实际通道宽度、坡度或摆渡车上下车条件。

### 演示步骤

1. 在 **Edit trip** 查看航班、入口、客流和服务点。默认选择模拟器目录中的 MOCK123（FL001），11:30 从地铁站出发，已线上值机、有托运、走无台阶路线，初始没有途中活动。
2. 点击 **+ Add stop**，选择 CH02，停留 15 分钟。在 **Timing and order** 下设置 **After** 为安检。点击 **Update plan** 后查看地图、时间线和 **Details**。也可以直接通过对话添加多个活动。
3. 点击 **Start preview** 预演，或用 **20 min late** 试算晚到。预演不计入现场完成记录。点击 **Back to plan** 返回原计划，点击 **Use this plan** 采用试算结果。
4. 点击 **Live guidance** 体验逐站导航和离开提醒。使用 **Change gate** 切换登机口，或在 **Facilities** 中模拟设施停用。**Disruptions** 情景还会按模拟器的公告时间触发变更。

### 连接模型后试用

- “After security, charge my phone for 10 minutes, then allow 15 minutes for lunch. Preview this route.” 核对视频中的 CH02 和 FD02 两个停靠点。
- “Skip lunch and make the charging stop 20 minutes.” 验证多轮修改，保留无关的行程安排。
- “On MOCK123 to Tokyo, will I go through passport control? Where can I ask for wheelchair assistance?” 查看模拟指南和设施信息。
- “I have five more minutes to wait in this line.” 现场试算保留时钟和实际进度，可在推进前采用候选方案。

**模拟资料仅供演示。** 服务点可供查询，助手无法代为预约轮椅。无台阶方案未计入等候协助人员的时间。没有模拟政策依据的费用、提前申请时限等会提示核实。

原有 [AirportSim.html](simulator/AirportSim.html) 仍可单独打开，查看机场数据、预设路线与事件。

## 仓库导航

| 位置 | 内容 |
| --- | --- |
| [项目方案](doc/方案%20438850ab850080c99ef1e1e2760cb258.pdf) · [产品需求](doc/product_need.md) | 原始方案、演示范围和验收要点 |
| [algorithms/](algorithms/) · [活动输入](backend/profile.py) | PAJP 多活动求解器、约束与增量编辑 |
| [backend/](backend/) · [产品 API](http://127.0.0.1:8766/docs) | 行程服务、模拟时钟、机场适配器、Agent 与本地持久化 |
| [frontend/src/](frontend/src/) · [测试](tests/) | React 与 TypeScript 地图、时间线、对话，以及自动化测试 |
| [出发机场助手架构设计](doc/architecture.md) | 现有模型和地图的归属，行程服务、仿真引擎、算法、Agent 和产品前端的协作方式 |
| [模拟政策与 Agent 实施计划](doc/agent_plan.md) · [知识库清单](simulator/knowledge/metadata.json) | 云港指南、检索与引用、工具边界和验收用例 |
| [PAJP 算法实施计划](doc/algorithm_plan.md) · [设计原稿](doc/RBCC_PAJP_Final_Algorithm_Plan_V2.docx) | 当前算法分工、接口和验收用例，以及可选的 P1、P2 |
| [simulator/](simulator/README.md) | 机场状态模型、三层 2D 地图、旅客回放和离线演示 |
| [模型规格](simulator/docs/model.md) · [OpenAPI](simulator/docs/openapi.json) | 地图与时间语义、情景数据和只读查询接口 |
| [scripts/Install-RBCC.cmd](scripts/Install-RBCC.cmd) | 从含 `.git` 的本地副本克隆到空目录 `D:\HW\RBCC`。已有工作副本无需运行 |

## 数据与运行范围

- **机场数据**由[适配器](backend/airport.py)直接读取原模拟器的 JSON 与只读 SQLite。日期固定为 2026-12-17，使用机场当地时间，演示仅限同日出发。正常日查五分钟预测表，高峰基线按 1.35 倍取整。模拟现场叠加已公布的客流、设施和航班变化。所有数据均为合成数据。
- **统一路网**覆盖目录的 9 个航班。按原始有向边、开放时段、换层和登机方式计算，逐段向上取整到秒。原方案中的固定路线与校准时刻只供历史参考。新版另存浏览器行程编号，旧数据保留在原数据库。
- **地图**复用原 SVG 建筑底图，产品前端按求解出的路段绘制路线。地图上的 **Wait now** 是此刻新入队的估计，方案对比使用未来抵达时段，行程播放显示本人剩余等待。
- **行程**存于本机 `.rbcc/sessions.sqlite`，浏览器保存行程 ID。重置会重新初始化当前行程，历史决策仍保留。服务只绑定本机，未实现账户或真实定位，提醒由页面中的模拟时钟触发。
- **对话**由模型直接读取原始输入和最近的消息，选择查询、试算或修改工具，并根据结果撰写回复。按钮直接调用行程服务。模型不可用时页面会提示错误。
- **英文界面**使用[英文词表](backend/labels.en.json)翻译模拟器中的显示名称，保留原始设施编号和路网。政策检索支持中英文查询，原始模拟指南保留中文，助手用英文说明并引用指南。

### 配置 DeepSeek

需要确认真实模型连通后再进入演示时，在保存密钥的 Windows 账户下双击 [Start-DeepSeek.cmd](Start-DeepSeek.cmd)。它会用一次模拟问候验证 DeepSeek，可能产生少量 API 费用。验证通过后自动打开 [DeepSeek 演示](http://127.0.0.1:8767/)，失败时在终端提示原因并停止。启动检查不读取个人行程。后续每次对话是否使用模型，以页面的助手状态为准。

在 Windows 终端从项目根目录运行 `.venv\Scripts\python.exe -m backend.deepseek`，在隐藏输入框中粘贴密钥。该命令也可覆盖旧密钥。凭据由 Windows 当前用户加密保存在 Git 忽略的 `.rbcc/deepseek.bin`。其他环境可以设置 `DEEPSEEK_API_KEY`。默认使用 `deepseek-flash`，可用 `DEEPSEEK_MODEL` 指定其他支持工具调用的模型。接口说明见 [DeepSeek 官方文档](https://api-docs.deepseek.com/zh-cn/guides/tool_calls/)。

一次对话通常最多发起 6 轮模型请求。工具格式修复和末轮纠错各可增加一次，总计最多 8 次，可能产生 API 费用。请求包含本轮输入和当前行程最近保存的消息（最多 24 条），可能包含旅客条件以及工具返回的行程摘要、完成记录、设施和模拟政策片段。设置 `RBCC_OFFLINE=1` 或 `RBCC_AGENT_ENABLED=0` 后启动可禁用模型，保留地图和按钮操作。也可同时设置 `RBCC_LLM_URL`、`RBCC_LLM_MODEL` 和 `RBCC_LLM_KEY` 指定兼容服务。DeepSeek 专用密钥只用于官方端点。

## 验证产品与重建前端

在装有项目依赖的虚拟环境中执行 `python -m unittest discover -s tests -v`。浏览器测试须安装 Playwright 与 Chromium。启动演示后执行 `python tests/browser_smoke.py`，默认访问 8766 端口。可用 `RBCC_TEST_URL` 指定服务地址。连接模型时会测试真实对话并产生调用费用，未连接时会检查错误提示。

前端开发使用 Node.js 24 和 pnpm 11，修改源码后同步 `frontend/dist/`。

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm run build
```

## 验证模拟器

从仓库根目录进入 `simulator/` 后运行。建议使用 Python 3.10+ 和 Node.js 18+，这两项测试无需安装第三方包。

```sh
cd simulator
python -m unittest discover -s tests -v
node tests/replay.cjs
```

启动只读 API、修改场景或重新构建离线页面，参见[模拟器开发说明](simulator/README.md)。演示页面、地图和合成数据随源码一起提交，首次使用无需构建。
