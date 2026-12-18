# RBCC · 机场出行助手

RBCC 的目标是帮助旅客提前规划行程、在 2D 地图上预演，并在机场情况变化时调整后续安排。首个演示覆盖从抵达出发机场到实际登机的流程。

[![Yuntu · From the metro to the gate](demo/Yuntu-EN.jpg)](demo/Yuntu-EN.mp4)

## 白云 T2 · 第一人称漫游与寻路

在仓库根目录运行以下命令。首次使用时可先执行 `python3 -m venv .venv`。

```sh
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m backend --port 8770 --t2
```

[打开 T2 的 44 号门](http://127.0.0.1:8770/t2)，或[从 45 号门出发，逛腕表店、吃面、坐自动步道到 B238](http://127.0.0.1:8770/t2?entry=45&gate=B238&stops=p895,p940&minutes=180)。按 **M** 查看楼层和选择商店，按 **空格** 自动走到下一站，按 **E** 互动。左下角可选 1× 到 16×。按 **G** 开关 PAJP 指引，**R** 对准金线，**T** 看七段漫游。

使用 [model_T2 的 Blender 导出](https://github.com/panzersaikou/model_T2/tree/358ee06e2b3035b556f1b6c06b95993e8915f1aa)。模型目录与 RBCC 同级时可离线加载，也可在加载页选择原始 GLB 或独立 HTML。商店、时间、价格、换层效果均为模拟。[模型适配、API 与离线启动说明](doc/t2-walk.md)。

[高德接驳与全程规划](http://127.0.0.1:8770/t2/plan) 仍提供原有 2D 和 3D 总览、机票时间、免税店与晚到试算。两份模型的平面坐标不同，从总览进入漫游时只传递登机口编号。[全程规划说明](doc/baiyun-t2.md)。

## GateMate · 全程导航开发分支

[室外与室内衔接、模型规范、API 和验收步骤](doc/navigation.md) · [本机接口文档](http://127.0.0.1:8770/docs#/Navigation)

- 在 **Before you go → Plan a route from home** 或工作台 **From home** 打开独立规划器。高德驾车、室内模型规划、完整衔接分别可用，取决于服务 Key 和本地航站楼数据包。当前没有随仓库发布白云机场实测数据。
- 工作台的 **2D / 3D** 共用原行程。这里的 3D 由云港模拟楼层生成，仅用于验证交互。独立规划器加载外部 GLB 与路网。
- 更新后执行 `.venv/bin/python -m pip install -r requirements.txt`。后端启动时读取根目录 `.env`，参照 [.env.example](.env.example) 补充缺少的变量。已有文件不要覆盖。高德和 DeepSeek 密钥独立，均不提交到 Git。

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

### 登录与旅客档案

已安装过旧版的 Mac 用户请先用 Control + C 停掉旧服务，拉取分支后再安装一次依赖，新增了 `cryptography`。

```sh
git switch feature/baiyun-web
git pull --ff-only
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m backend --port 8770
```

选择 **Create account** 注册本机模拟账号，或点 **Try the demo as a guest**。旅客 ID 用 3–32 位英文字母、数字、下划线或连字符，密码至少 8 位。请只使用虚构资料和独立的测试密码。登录有效期为 12 小时。右上角人像按钮可以查看 ID、修改性别、乘机经验和默认路线，也可以新建行程或退出。默认路线适用于新行程。模拟登机完成次数按行程计数，重复播放同一行程不会增加计数。

注册时可展开 **Optional travel support** 自愿填写年龄段、孕期、残障情况和轮椅需要。未填写代表未知。系统不从聊天或演示次数推断这些特征。选择需要轮椅时，跨层只用模拟数据中明确允许的无障碍直梯。首页、行程偏好和模型上下文不包含这些档案字段。旧的 `RBCC_WHEELCHAIR=1` 仅用于新游客行程，注册账号使用自己的档案。

工作人员在旅客已登录的情况下，通过右上角人像 → **Staff view** 输入独立密钥，可查看当前账号的自报信息。切到其他标签页、关闭弹窗或 45 秒后会锁定。第一次注册时会在本机生成密钥。Mac 从仓库根目录运行以下命令可把默认密钥复制到剪贴板，查看后请清空剪贴板。

```sh
pbcopy < .rbcc/sessions.sqlite.keys/staff
```

自定义 `RBCC_DB` 时使用该数据库路径加 `.keys/staff`。也可以给后端设置至少 12 个字符的 `RBCC_STAFF_KEY` 覆盖默认密钥。请勿把密钥、数据库或聊天记录提交到仓库。

**本地演示的隐私边界**  密码以带盐 scrypt 验证，协助字段使用 Fernet 加密，密钥在同机的 `.keys/profiles`。能读取本机数据库和密钥文件的人仍可读取资料。普通资料、行程及对话保存在本地 SQLite。接入外部模型后，主动输入的聊天内容和路线信息会发送给模型。旧版无账号行程保留在数据库中，不自动归属任何新账号。调用行程 API 时需沿用同一会话 Cookie。

### 出发与行李

进入地图前选择是否线上值机及是否托运行李。已线上值机且只有随身行李时直接前往安检，有托运行李时只去托运柜台。未值机时走现场值机柜台，普通托运行李默认同时办理，只排一次队，计算两项服务耗时并分别校验截止时间。取消 **Drop bags at the check-in counter** 可体验分开办理。

### Live 时钟与迟到情景

点击 **Live guidance**，手填模拟机场当地开始时间和播放倍速。点击地图上方的时钟可以跳到后续时间或 **Start over** 重跑。跳转会依次处理途中公告和截止时间。播放倍速只改变演示速度。**Walk faster** 将模拟步速调整到 1.3 m/s 并重算行程。下表基于 MOCK123、默认步速、正常客流、现场值机与普通托运合办。

| Start from | 开始时间 | 观察重点 |
| --- | --- | --- |
| Airport entrance | 12:10 | 接近值机截止时间，查看余量 |
| Airport entrance | 12:15 | 预计迟到，仍可拖动、加快步速或联系航司 |
| Airport entrance | 12:51 | 已过 12:50 截止时间，可继续移动或重试 |
| After late check-in · demo | 13:00 | 假设航司已接受晚值机，直接从柜台赶往安检 |
| After late check-in · demo | 13:05 | 对比正常步速和加快步速能否赶上 13:45 验票截止 |

迟到预警由本地规则生成，无需模型密钥。真正错过必要步骤时，时钟仍然可用，红点可在同层可达区域移动，后续手续不会自动完成。系统提示联系航司咨询改签。演示没有接入航司出票或改签服务。晚值机情景仅用于模拟已获许可的起点。

### Live 现场演示

选择 **Try the demo as a guest → Open my trip**，再点右上角 **… → Demo scenes**。每次选场景都会新建一趟 MOCK123 行程并暂停时钟，方便先讲解。场景使用云港模拟数据，不需要模型密钥。

| 场景 | 操作与讲解重点 |
| --- | --- |
| Bag drop | 12:02 正在托运。点 **Run clock**，看行李进入传送带，旅客从柜台侧面离开。动画用于展示办理过程，行程耗时仍按模拟器计算。 |
| Security B | 12:18 正在 B 排队。打开 **Route choices** 可切换安检队伍。换队会放弃当前位置、重新排队，开始检查后不能换队。 |
| Shopping | 旅客已在免税店。点 **Run clock**，观察购物用时增加，旅客留在原地。可拖到其他设施，再点 **Resume walk**。 |
| Gate at risk | 13:28 还在免税店，验票截止 13:45。保持时钟暂停，点 **Skip food & coffee**，预计验票从 13:51:08 提前到 13:35:04。点 **Resume walk**，把顶端时钟调到 60×，约 11 秒后登机。 |

**如何控制旅客**

**Stop here** 只让旅客停下。**Pause clock** 暂停整个演示。底部脚印旁的步速会影响到达时间，上方时钟倍速只影响播放快慢。停留时推进时钟，飞机和机场的截止时间照常生效。时间轴用 Shopping、Coffee break 等标记停留和时长，洗手间、母婴室统一显示 Short break。

**如何调整路线**

点 **Route choices** 比较两处安检口的当前等候时间和预计通过时间，也可以模拟航司改登机口，查看廊桥或摆渡车路线。选 **Coffee** 或 **Meal** 添加安检后的停留。**Leave now** 提早结束正在进行的计划停留，**Skip food & coffee** 取消尚未完成的餐饮，保留已用时间、其他项目和必要手续。若旅客处于原地停留状态，改完路线也要点 **Resume walk** 才会出发。

### 演示步骤

1. 默认航班 MOCK123（FL001）从 11:30 的地铁站出发，依次体验现场值机、托运、安检、边检、登机口验票和登机。登录后会恢复该账号最近的行程。需要从头演示时，点击右上角 **… → Reset**，这会清空当前演示的进度和对话。
2. 点击 **Start preview** 播放完整路线，可暂停、调速和拖动时间轴。预演不计入 Live 进度。右上角的 **Watch video** 是预录视频。
3. 在 **Edit trip** 里点 **+ Add stop**，选 CH02 并停留 15 分钟。在 **Timing and order** 下设置 **After** 为安检。也可配置模型后点 **Ask** 直接请求修改。对试算结果使用 **Use this plan** 采纳，或 **Back to plan** 返回原计划。
4. 进入 **Live guidance** 后，默认以 30 倍速度播放。拖动红点或点设施的 **Move here** 会让旅客停在同层可达点，计入绕行时间并重算剩余路线。松手后时钟保留原先的运行或暂停状态，直到点 **Resume walk**，旅客才会从停留点出发。不能直接跨越楼层、安检或边检，乘梯和验票后的登机阶段不能拖动。
5. 普通绕路不会触发问话。时间不足时会提示受影响的截止时间。地图的 **Ask** 可以随时打开对话。**Change gate** 和 **Facilities** 可模拟换登机口和设施停用。**Disruptions** 情景会按模拟器的公告时间触发变更。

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
- **行程**存于本机 `.rbcc/sessions.sqlite`，服务端通过会话 Cookie 校验行程归属。重置会重新初始化当前行程，历史决策仍保留。服务默认只绑定本机，尚未接入真实定位，提醒由模拟时钟触发。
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
