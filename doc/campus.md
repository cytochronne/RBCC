# 用 Mac 分享云途给同学

**Mac 开服务，同学扫码打开网页。** 只要学校允许同一网络下的设备互访，就不需要域名、证书、安装 App 或内网穿透。

## 第一次启动

Mac 和手机连同一个校园 Wi-Fi。先在运行旧版的终端按 **Control + C**，再粘贴以下命令。需要 Python 3.11 或更新版本。首次启动可能需要联网安装依赖。

```bash
cd ~/RBCC-baiyun-web &&
git switch feature/baiyun-web &&
git pull --ff-only &&
if [ -f .env ]; then chmod 600 .env; fi &&
./Yuntu.command
```

如果是 ZIP，先解压，在解压后的项目目录运行最后两行。以后直接双击 **Yuntu.command**。

1. 如果 Mac 询问是否允许 Python 接收传入连接，确认是在启动云途后选择「允许」。若终端询问 Key，只在 Mac 上输入自己的 OpenAI API Key，输入时屏幕不显示字符。直接按回车会使用本地助手。
2. Mac 自动打开「用手机扫码打开云途」。同学用手机相机扫码即可。也可以点一下页面上的蓝色网址，按 **⌘ C** 复制发给同学。没看到二维码时，终端也会打印完整网址。
3. 手机点「试跑全程」即可体验。也可以先在「告诉行程助手」输入「安检后想喝杯咖啡」，发送后再试跑。可切换 2D 和 3D、进入 Live 并继续对话。
4. 演示期间保持 Mac 唤醒、终端打开。结束时在该终端按 **Control + C**。每次重启会换链接，旧二维码和旧会话失效。

## 如果手机打不开

- **先在 Mac 浏览器打开这次的完整网址。** 复制时包含开头的 `http://`、端口 `:8771` 和最后 8 位字符。旧的 8443 自测链接已停用。提示「请重新扫码」时，用本次新链接。
- **Mac 能打开，手机打不开。** 确认手机正在用同一 Wi-Fi，关闭 VPN，检查 Mac 是否允许本次 Python 连接。用 Safari 或 Chrome 直接打开完整网址。若换过 Wi-Fi，重新启动并扫码。
- **仍然连不上。** 同名校园 Wi-Fi 也可能将设备隔开。可请学校提供允许互访的演示网络。程序不会自动开启公网隧道。

## 试用范围与费用

- 默认只在 Mac 当前网卡的私有 IPv4 地址上提供网页。只接受该子网内的连接，范围最大为本机所在的 `/22`。例如 Mac 显示 `10.4.161.18/22` 时覆盖 `10.4.160.*` 到 `10.4.163.*`。如只向一台手机分享，可运行 `./Yuntu.command --phone 手机的Wi-Fi地址`，将最后一项换成手机实际的 IPv4 地址。
- 获得链接且能连到这台 Mac 的人都能试用。请只分享给同学。**手机到 Mac 的网页连接未加密，内容可能被他人看到或篡改。请只填虚构资料，不要输入真实身份、健康状况、机票、密码或 Key。** 试用版只使用访客身份，关闭登录注册、真实机票上传和 App 安装。点右上角头像可「清空本次演示」。
- 启动器只读取项目根目录 `.env` 里的模型及额度配置。在线问答使用 `OPENAI_API_KEY` 或 `DEEPSEEK_API_KEY`，同时配置时优先用 DeepSeek。确保 `RBCC_OFFLINE=0`、`RBCC_AGENT_ENABLED=1`。Key 留在 Mac 后端，不写进链接或网页。使用在线助手时，后端会把需求或问答所需内容发送给模型服务并消耗你的额度。若要求数据完全不出校网，设置 `RBCC_OFFLINE=1` 后重启。
- 初始需求和在线问答共用默认上限，合计每天 300 次，同一来源地址每天 30 次、每 60 秒 12 次。每次发起模型请求都计数，包含失败请求，一次对话可能多次调用。每日额度按北京时间零点重置。调用次数上限不能保证固定金额。想降低上限，可在 `.env` 设置 `RBCC_CHAT_DAILY_LIMIT=50`、`RBCC_CHAT_USER_DAILY_LIMIT=10`、`RBCC_CHAT_USER_MINUTE_LIMIT=5`，重启生效。
- 试用数据库和本机二维码页保存在 `~/Library/Application Support/Yuntu/Pilot/`。请勿分享这个目录或 `.env`。旧版若曾手动给手机安装云途临时证书，可在手机设置中移除该项。新版不再用它。

## 已有校方托管环境时

需要受信的 HTTPS 和可安装的 Web App 时，可另用学校已配置的域名与证书运行 `./Yuntu.command --domain yuntu.example.edu --cert /path/fullchain.pem --key /path/privkey.pem`。这个独立入口保留访客口令。学校服务器可用 `python -m deploy.campus init` 生成 `.env.campus`，配置后执行 `python -m deploy.campus check` 和 `python -m deploy.campus serve`。平时扫码演示可跳过本节。
