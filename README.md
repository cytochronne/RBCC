# RBCC · 机场出行助手

RBCC 的目标是帮助旅客提前规划行程、在 2D 地图上预演，并在机场情况变化时调整后续安排。首个演示覆盖从抵达出发机场到实际登机的流程。

[![云途机场出发助手 · 点击查看中英双语演示](demo/Yuntu-cover.jpg)](https://raw.githubusercontent.com/cytochronne/RBCC/main/demo/Yuntu-ZH-EN.mp4)

## 白云机场二维全场图

默认首页为独立的二维交通图。下载 [frontend/index.html](frontend/index.html) 即可离线运行。可在 T2、T3 间切换，测试跨楼交通、到达、值机安检、无障碍路线及 GLB 点位匹配。室内设施、时长和停用状态用于模拟。详见[信息审查、联调接口及下一步计划](doc/can-atlas.md)。

## 历史调试页面

从独立的航班调试页 /assets/flight.html 进入「3D 室内预演」，也可以下载 [独立 HTML](frontend/dist/indoor.html) 在本地打开。外轮廓和登机口采用 OpenStreetMap 数据，室内布局、换层与无障碍服务用于流程模拟。详见[运行、数据来源与测试说明](doc/t2-indoor.md)。

## 本地部署和助手配置

[Windows、macOS 和 Linux 本地启动与 OpenAI 配置指南](doc/local-setup.md)

在历史调试页的手机布局下，通过底部导航切换行程、预演、现场和助手。点「查找设施」按楼层或名称定位，点时间线节点查看对应任务的地图位置。当前仍使用模拟机场数据。

## 运行云途 Demo

[观看中英双语演示](demo/Yuntu-ZH-EN.mp4) · [下载双语字幕](demo/Yuntu-ZH-EN.srt) · [查看封面](demo/Yuntu-cover.jpg)

视频全长 1 分 57.5 秒，来自本地 Demo 的实际操作，包含 DeepSeek 工具调用、机场预演、晚到诊断与现场换口。每段先中文后英文，画面已嵌入双语字幕。运行服务后也可以[在浏览器里播放](http://127.0.0.1:8766/demo)。

Windows 下安装 Python 3.11+ 后，双击 [Start-Demo.cmd](Start-Demo.cmd)。首次运行会创建 `.venv` 并联网安装 Python 依赖。启动后访问 [云途出发助手](http://127.0.0.1:8766/)，按 Ctrl+C 停止本次启动的服务。前端已构建，演示无需安装 Node.js 或配置大模型。

也可以从仓库根目录在 Python 虚拟环境里运行。

```sh
python -m pip install -r requirements.txt
python -m backend --no-browser
```

### 白云机场 T2 网页演示

首页可输入航班号和出发日期，也可在「识别机票」中拖入[合成测试登机牌](demo/sample-ticket.png)。核对字段后点「确认并规划路线」。用 CZ3531 体验国内流程，用 CZ385 查看国际出境步骤。模拟图有 4 层和 12 个登机口，支持搜索设施、切换楼层、无台阶规划、地图预演和模拟换口。

本地示意图、登机口分区、时刻和排队数据均为模拟，未接入航司实时数据。点击「T2 在线地图」可以单独尝试打开第三方 Seeklane 页面，当前未导入其底图或设施数据。详见[数据范围](doc/baiyun-web.md)和[调试及隐私说明](doc/local-setup.md)。

### 原版演示步骤

首页点「原版调试」或打开 [原版页面](http://127.0.0.1:8766/?demo=legacy)，即可复现上方视频。

1. **行程规划**。默认航班 YG206，12:20 从地铁站出发。点 L1 的「行李托运」查看 12:26 到达柜台的估计。安检 B 多走 2 分钟、少排 8 分钟，12:53 完成安检。「查看明细」列出每项到达、等候和完成时间。
2. **地图预演**。点「开始预演」，可调速、拖动时间或逐站查看。地图随旅客换层，13:28 完成检票，13:31 登机。预演进度不会写入现场。
3. **比较晚到**。点「晚到 20 分钟」，托运预计 13:10 完成，超时 10 分钟。点「返回原计划」恢复原方案。
4. **现场换口**。点「现场引导」和「模拟换口」，13:03 登机口变为 G04。原安排只余 4 分钟。点「采纳建议」，再点「下一站」或播放，13:09 收到离店提醒。继续到 13:30 检票、13:33 登机。点「重置」重新开始。

还可以用「调整行程」选择下客点、航班、客流、步速、无台阶、最低休息和缓冲要求。试试输入「我不需要托运」「为什么选安检 B」「如果是高峰会怎样」「托运要准备什么」。在模拟现场排队时可输入「还要等 5 分钟」报告剩余等待，或通过「模拟设施变化」停用和恢复通道。

原有 [AirportSim.html](simulator/AirportSim.html) 仍可单独打开，查看机场数据、预设路线与事件。

## 仓库导航

| 位置 | 内容 |
| --- | --- |
| [项目方案](doc/方案%20438850ab850080c99ef1e1e2760cb258.pdf) · [产品需求](doc/product_need.md) | 原始方案、演示范围和验收要点 |
| [algorithms/](algorithms/) · [scenarios/](scenarios/) | PAJP P0 求解器与演示场景输入 |
| [backend/](backend/) · [产品 API](http://127.0.0.1:8766/docs) | 行程服务、模拟时钟、机场适配器、Agent 与本地持久化 |
| [frontend/src/](frontend/src/) · [测试](tests/) | React 与 TypeScript 地图、时间线、对话，以及自动化测试 |
| [出发机场助手架构设计](doc/architecture.md) | 现有模型和地图的归属，行程服务、仿真引擎、算法、Agent 和产品前端的协作方式 |
| [PAJP 算法实施计划](doc/algorithm_plan.md) · [设计原稿](doc/RBCC_PAJP_Final_Algorithm_Plan_V2.docx) | 初版 P0 的算法分工、接口和验收用例，以及可选的 P1、P2 |
| [simulator/](simulator/README.md) | 机场状态模型、三层 2D 地图、旅客回放和离线演示 |
| [模型规格](simulator/docs/model.md) · [OpenAPI](simulator/docs/openapi.json) | 地图与时间语义、情景数据和只读查询接口 |
| [scripts/Install-RBCC.cmd](scripts/Install-RBCC.cmd) | 从含 `.git` 的本地副本克隆到空目录 `D:\HW\RBCC`。已有工作副本无需运行 |

## 数据与运行范围

- **原版机场数据**由[适配器](backend/airport.py)直接读取原模拟器的 JSON 与只读 SQLite。日期固定为 2026-12-17，使用机场当地时间，演示仅限同日出发。正常日查五分钟预测表，高峰基线按 1.35 倍取整。模拟现场叠加已公布的客流、设施和航班变化。所有数据均为合成数据。
- **原版两个航班使用不同配置**。[YG206](scenarios/demo_story.json) 用原图的部分路网和单独校准的走廊距离、航班时限复现项目方案。FL001 用完整原路网和国际出境流程，建议从 11:30 开始体验。原离线回放保留小数秒，P0 每条边向上取整到秒，整段可能相差数秒。
- **原版地图**复用原 SVG 建筑底图，产品前端按求解出的路段绘制路线。地图上的「此刻等候」是此刻新入队的估计，方案对比使用未来抵达时段，行程播放显示本人剩余等待。
- **行程**存于本机 `.rbcc/sessions.sqlite`，原版页面在浏览器保存行程 ID。T2 页面刷新后返回添加航班。重置会重新初始化当前行程，历史决策仍保留。服务只绑定本机，未实现账户或真实定位，提醒由页面中的模拟时钟触发。
- **对话**在配置 OpenAI 或 DeepSeek 后用模型选择工具和解析参数。PAJP 负责计算，行程服务用计算结果组织回答。换口、接受建议、确认进度等明确操作走本地逻辑，模型不可用时回退到本地中文规则。

### 配置 DeepSeek

在 Windows 终端从项目根目录运行 `.venv\Scripts\python.exe -m backend.deepseek`，在隐藏输入框中粘贴密钥。该命令也可覆盖旧密钥。凭据由 Windows 当前用户加密保存在 Git 忽略的 `.rbcc/deepseek.bin`。其他环境可以设置 `DEEPSEEK_API_KEY`。默认使用 `deepseek-flash`，可用 `DEEPSEEK_MODEL` 指定其他支持工具调用的模型。接口说明见 [DeepSeek 官方文档](https://api-docs.deepseek.com/zh-cn/guides/tool_calls/)。

模型请求包含旅客输入、出行条件、行程阶段、登机口与已完成任务，可能产生 API 费用。设置 `RBCC_OFFLINE=1` 后启动可禁用模型。也可同时设置 `RBCC_LLM_URL`、`RBCC_LLM_MODEL` 和 `RBCC_LLM_KEY` 指定兼容服务。DeepSeek 专用密钥只用于官方端点。

## 验证产品与重建前端

在装有项目依赖的虚拟环境中执行 `python -m unittest discover -s tests -v`。可选的浏览器测试需要本地服务在 8766 端口运行，另安装 Playwright 与 Chromium 后执行 `python tests/browser_smoke.py`。

前端开发使用 Node.js 24 和 pnpm 11，修改源码后同步生成的 `frontend/index.html` 和 `frontend/dist/`。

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
