# RBCC · 机场出行助手

RBCC 的目标是帮助旅客提前规划行程、在 2D 地图上预演，并在机场情况变化时调整后续安排。首个演示覆盖从抵达出发机场到实际登机的流程。

[![云途机场出发助手 · 点击查看中英双语演示](demo/Yuntu-cover.jpg)](https://raw.githubusercontent.com/cytochronne/RBCC/main/demo/Yuntu-ZH-EN.mp4)

## 运行云途 Demo

[观看中英双语演示](demo/Yuntu-ZH-EN.mp4) · [下载双语字幕](demo/Yuntu-ZH-EN.srt) · [查看封面](demo/Yuntu-cover.jpg)

视频全长 1 分 57.5 秒，来自本地 Demo 的实际操作，包含 DeepSeek 工具调用、机场预演、晚到诊断与现场换口。每段先中文后英文，画面已嵌入双语字幕。运行服务后也可以[在浏览器里播放](http://127.0.0.1:8766/demo)。

Windows 下安装 Python 3.11+ 后，双击 [Start-Demo.cmd](Start-Demo.cmd)。首次运行会创建 `.venv` 并联网安装 Python 依赖。启动后访问 [云途出发助手](http://127.0.0.1:8766/)，按 Ctrl+C 停止本次启动的服务。前端已构建。地图、预演和按钮可以独立使用。文字对话需要[配置模型](#配置-deepseek)。

也可以从仓库根目录在 Python 虚拟环境里运行。

```sh
python -m pip install -r requirements.txt
python -m backend --no-browser
```

### 演示步骤

1. **行程规划**。默认航班 YG206，12:20 从地铁站出发。点 L1 的「行李托运」查看 12:26 到达柜台的估计。安检 B 多走 2 分钟、少排 8 分钟，12:53 完成安检。「查看明细」列出每项到达、等候和完成时间。
2. **地图预演**。点「开始预演」，可调速、拖动时间或逐站查看。地图随旅客换层，13:28 完成检票，13:31 登机。预演进度不会写入现场。
3. **比较晚到**。点「晚到 20 分钟」，托运预计 13:10 完成，超时 10 分钟。点「返回原计划」恢复原方案。
4. **现场换口**。点「现场引导」和「模拟换口」，13:03 登机口变为 G04。原安排只余 4 分钟。点「采纳建议」，再点「下一站」或播放，13:09 收到离店提醒。继续到 13:30 检票、13:33 登机。点「重置」重新开始。

还可以用「调整行程」选择下客点、航班、客流、步速、无台阶、最低休息和缓冲要求。连接模型后试试输入「我不需要托运」「为什么选安检 B」「如果是高峰会怎样」「托运要准备什么」。在模拟现场排队时可输入「还要等 5 分钟」报告剩余等待，或通过「模拟设施变化」停用和恢复通道。

### 连接模型后试用模拟政策问答

1. 在默认 YG206 行程输入「我坐 FL001 去东京，要检查护照吗？我妈妈需要轮椅，在哪里咨询？」核对回答中的 IM01、ASST01 和两份模拟指南的编号。当前航班保持 YG206。
2. 继续问「如果全程不走楼梯，还能喝咖啡吗？」助手会询问这趟航班的抵达时间。输入「11:30 从地铁站出发」，正常日默认条件下可休息 15 分钟，预计 13:23 完成检票。选择「返回原计划」或「采用此方案」。
3. 现场试算只显示文字结果，不移动时钟。没有其他待确认建议时，回复「采纳建议」可采用最近的可行试算。推进现场后需要重新试算。

**模拟资料仅供演示。** 服务点可供查询，助手无法代为预约轮椅。无台阶方案未计入等候协助人员的时间。没有模拟政策依据的费用、提前申请时限等会提示核实。

原有 [AirportSim.html](simulator/AirportSim.html) 仍可单独打开，查看机场数据、预设路线与事件。

## 仓库导航

| 位置 | 内容 |
| --- | --- |
| [项目方案](doc/方案%20438850ab850080c99ef1e1e2760cb258.pdf) · [产品需求](doc/product_need.md) | 原始方案、演示范围和验收要点 |
| [algorithms/](algorithms/) · [scenarios/](scenarios/) | PAJP P0 求解器与演示场景输入 |
| [backend/](backend/) · [产品 API](http://127.0.0.1:8766/docs) | 行程服务、模拟时钟、机场适配器、Agent 与本地持久化 |
| [frontend/src/](frontend/src/) · [测试](tests/) | React 与 TypeScript 地图、时间线、对话，以及自动化测试 |
| [出发机场助手架构设计](doc/architecture.md) | 现有模型和地图的归属，行程服务、仿真引擎、算法、Agent 和产品前端的协作方式 |
| [模拟政策与 Agent 实施计划](doc/agent_plan.md) · [知识库清单](simulator/knowledge/metadata.json) | 云港指南、检索与引用、工具边界和验收用例 |
| [PAJP 算法实施计划](doc/algorithm_plan.md) · [设计原稿](doc/RBCC_PAJP_Final_Algorithm_Plan_V2.docx) | 初版 P0 的算法分工、接口和验收用例，以及可选的 P1、P2 |
| [simulator/](simulator/README.md) | 机场状态模型、三层 2D 地图、旅客回放和离线演示 |
| [模型规格](simulator/docs/model.md) · [OpenAPI](simulator/docs/openapi.json) | 地图与时间语义、情景数据和只读查询接口 |
| [scripts/Install-RBCC.cmd](scripts/Install-RBCC.cmd) | 从含 `.git` 的本地副本克隆到空目录 `D:\HW\RBCC`。已有工作副本无需运行 |

## 数据与运行范围

- **机场数据**由[适配器](backend/airport.py)直接读取原模拟器的 JSON 与只读 SQLite。日期固定为 2026-12-17，使用机场当地时间，演示仅限同日出发。正常日查五分钟预测表，高峰基线按 1.35 倍取整。模拟现场叠加已公布的客流、设施和航班变化。所有数据均为合成数据。
- **两个航班使用不同配置**。[YG206](scenarios/demo_story.json) 用原图的部分路网和单独校准的走廊距离、航班时限复现项目方案。FL001 用完整原路网和国际出境流程，建议从 11:30 开始体验。原离线回放保留小数秒，P0 每条边向上取整到秒，整段可能相差数秒。
- **地图**复用原 SVG 建筑底图，产品前端按求解出的路段绘制路线。地图上的「此刻等候」是此刻新入队的估计，方案对比使用未来抵达时段，行程播放显示本人剩余等待。
- **行程**存于本机 `.rbcc/sessions.sqlite`，浏览器保存行程 ID。重置会重新初始化当前行程，历史决策仍保留。服务只绑定本机，未实现账户或真实定位，提醒由页面中的模拟时钟触发。
- **对话**由模型直接读取原始输入和最近的消息，选择查询、试算或修改工具，并根据结果撰写回复。按钮直接调用行程服务。模型不可用时页面会提示错误。

### 配置 DeepSeek

需要确认真实模型连通后再进入演示时，在保存密钥的 Windows 账户下双击 [Start-DeepSeek.cmd](Start-DeepSeek.cmd)。它会用一次模拟问候验证 DeepSeek，可能产生少量 API 费用。验证通过后自动打开 [DeepSeek 演示](http://127.0.0.1:8767/)，失败时在终端提示原因并停止。启动检查不读取个人行程。后续每次对话是否使用模型，以页面的助手状态为准。

在 Windows 终端从项目根目录运行 `.venv\Scripts\python.exe -m backend.deepseek`，在隐藏输入框中粘贴密钥。该命令也可覆盖旧密钥。凭据由 Windows 当前用户加密保存在 Git 忽略的 `.rbcc/deepseek.bin`。其他环境可以设置 `DEEPSEEK_API_KEY`。默认使用 `deepseek-flash`，可用 `DEEPSEEK_MODEL` 指定其他支持工具调用的模型。接口说明见 [DeepSeek 官方文档](https://api-docs.deepseek.com/zh-cn/guides/tool_calls/)。

一次对话最多发起 6 轮模型请求，可能产生 API 费用。请求包含本轮输入和当前行程最近保存的消息（最多 24 条），可能包含旅客条件以及工具返回的行程摘要、完成记录、设施和模拟政策片段。设置 `RBCC_OFFLINE=1` 或 `RBCC_AGENT_ENABLED=0` 后启动可禁用模型，保留地图和按钮操作。也可同时设置 `RBCC_LLM_URL`、`RBCC_LLM_MODEL` 和 `RBCC_LLM_KEY` 指定兼容服务。DeepSeek 专用密钥只用于官方端点。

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
