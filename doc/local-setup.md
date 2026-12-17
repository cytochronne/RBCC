# 本地运行云途 GateMate

需要 Git 和 Python 3.11 或更新版本。仓库已包含构建好的 Web 前端和模拟数据。使用 FastAPI 启动即可，不必另开前端或模拟器服务。

## 1. 获取 Web 分支

在准备存放项目的目录打开终端。新建工作目录时执行以下命令。

```sh
git clone --branch feature/baiyun-web https://github.com/cytochronne/RBCC.git
cd RBCC
```

已有仓库时先用 `git status` 检查未提交的修改，保存好自己的工作。在仓库根目录执行以下命令。

```sh
git fetch origin
git switch feature/baiyun-web
git pull --ff-only origin feature/baiyun-web
```

## 2. 配置助手（可选）

无密钥时可直接进入第 3 步。使用 OpenAI 需要在 [OpenAI API 平台](https://platform.openai.com/api-keys) 创建密钥，并确认项目有模型权限和可用额度。API 调用单独计费。

将 [backend/.env.example](../backend/.env.example) 复制为同目录的 `backend/.env`。已有文件时直接编辑，避免覆盖。请使用纯文本编辑器并确认文件名没有额外的 `.txt` 后缀。

**Windows PowerShell**

```powershell
if (!(Test-Path backend\.env)) { Copy-Item backend\.env.example backend\.env }
notepad backend\.env
```

**macOS / Linux**

```sh
test -f backend/.env || cp backend/.env.example backend/.env
chmod 600 backend/.env
nano backend/.env
```

在等号右侧填入自己的密钥，保存并重启后端。

```dotenv
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```

- 文件已列入 Git 忽略规则。仅在后端配置，勿放入前端、聊天框、截图或提交记录。
- 也可通过进程环境变量设置 `RBCC_AI_PROVIDER=openai`、`OPENAI_API_KEY` 和可选的 `OPENAI_MODEL`。进程里的密钥和模型名优先于文件。只设置全局密钥不会自动开启 OpenAI。
- 环境变量 `RBCC_OFFLINE=1` 禁用远程模型。启用 OpenAI 时优先使用它，其次保留原有的兼容服务与 DeepSeek 配置。OpenAI 请求失败会返回本地规则结果。
- 远程模型只接收旅客输入、行程条件及当前阶段等上下文，用来选择工具和提取参数。实际行程由本地算法计算。不要输入证件号码等敏感信息。

## 3. 启动服务

**Windows** 可直接双击根目录的 `Start-Demo.cmd`。如果需要手动排查安装问题，在 PowerShell 逐行运行以下命令。

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m backend --no-browser
```

**macOS / Linux**

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m backend --no-browser
```

打开 [本机应用](http://127.0.0.1:8766/) 或 [接口文档](http://127.0.0.1:8766/docs)。按 Ctrl+C 停止服务。后续只需运行各平台最后一条启动命令。端口占用时可在启动命令末尾加 `--port 8767`，访问地址也要改成对应端口。

服务默认仅本机可用。先通过浏览器的设备模拟模式验证窄屏界面。当前演示没有账号鉴权或调用限流，尤其配置了付费密钥时不要把端口直接暴露到公网。地图和旅客位置都为模拟数据。

## 4. 确认 OpenAI 是否调用成功

在桌面右侧或手机布局底部打开「云途助手」，输入「为什么推荐安检 B？」。助手标题旁会显示状态。

| 状态 | 含义 |
| --- | --- |
| OpenAI · 已配置 | 后端读到密钥，尚未验证模型请求 |
| OpenAI · 安检对比（或其他工具名） | 模型已成功选择工具 |
| 本地操作 | 确认、换口等明确操作由本地逻辑执行 |
| 模型不可用 · 本地回答 | 检查密钥、额度、模型权限和能否访问 api.openai.com |
| 本地助手 | 未启用模型或已开启离线模式 |

前端复用 `POST /api/journeys/{jid}/commands`，提交当前行程的 `revision`、`action: "chat"` 和 `args.text`。后端通过 [Chat Completions](https://platform.openai.com/docs/api-reference/chat/create) 调用支持工具选择的模型。请求不经自定义中转地址，响应不包含密钥。修改配置后重启服务并刷新页面。

## 5. 在电脑上调试机票和地图

继续用浏览器打开 [Web 首页](http://127.0.0.1:8766/)。需要运行后端才能读取地图、处理图片与计算行程。已有安装升级后，请先关掉旧服务，再重新运行第 3 步的依赖安装和启动命令。Windows 也可以直接重新双击启动脚本。图片识别使用 RapidOCR 自带的模型，首次安装需要联网下载依赖，识别本身不需要 OpenAI 密钥。

1. 选「航班号」，填写航班号和日期，或点击 CZ3531、CZ385 示例。当前不查实时航班库。未识别或未收录的登机口会在核对页提示，确认前可改用其他模拟登机口。
2. 选「识别机票」，拖入 [demo/sample-ticket.png](../demo/sample-ticket.png)。支持 JPG、PNG，文件最多 8 MiB，长边最多 6000 像素，总像素最多 1600 万。合成样例的预期结果为 CZ3531、2026-12-17、14:00、SHA、T2、B211。字段误识或遗漏时请手动更正，登机时间和起飞时间要分开核对。
3. 本演示按北京时间同日 02:00–23:59 起飞、默认提前两小时到达模拟。点「确认并规划路线」，选择 B1 查看起点。用地图上的换层提示依次查看 1F、3F、2F，或点「开始预演」自动跟随。点「调整行程」修改起点、无台阶要求和行李。用浏览器开发者工具的设备模式检查移动布局。原版保留在 [单独入口](http://127.0.0.1:8766/?demo=legacy)。
4. 编辑前端时，保留 Python 服务，在第二个终端进入 `frontend/`，首次运行 `pnpm install --frozen-lockfile`，再运行 `pnpm run dev`。保存 TSX 或 CSS 后刷新浏览器，开发者工具可通过源映射定位到源码。结束调试时按 Ctrl+C，并执行 `pnpm run build` 恢复可提交的生产包。修改 Python 后需要重启服务。只运行预构建页面无需 Node.js。

### 接口与数据范围

| 请求 | 用途 |
| --- | --- |
| `GET /api/map?terminal=T2` | 返回模拟楼层、节点、设施、路段与支持的登机口 |
| `POST /api/tickets/recognize` | 请求体为原始图像字节，Content-Type 为 image/jpeg 或 image/png。只返回识别出的 number、date、departure、destination、terminal、gate 字段 |
| `POST /api/journeys` | T2 示例请求体为 `{"gate":"B211","departure":"14:00"}`。空请求或 `{}` 仍创建原版行程 |

尽量使用合成样例。真实图片请先遮挡姓名、证件号、订单号、票号与条码。按上述本机方式运行时，图片仅发送到本机后端，应用不保存图片或完整 OCR 文字，也不调用外部模型识图。若访问他人部署的服务，图片会发到该服务所在的主机。

T2 航班号、日期与目的地只由当前页面用于显示，刷新后清空。确认后模拟登机口、起飞时间、行程和对话会保存在服务端 SQLite。开启远程助手后对话内容和部分行程条件会发送给模型服务，请勿在聊天中输入隐私信息。点击在线地图会单独连接 Seeklane，页面不向它传递机票字段。地图来源和限制详见 [白云机场 Web 说明](baiyun-web.md)。
