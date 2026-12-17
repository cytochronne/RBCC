# RBCC 开发约定

- 在本仓库根目录及其子目录内开发。Windows 上的项目根目录为 `D:\HW\RBCC`。在其他环境中使用对应的 Git 工作副本。
- 用 Git 管理源代码、测试、文档和演示用数据。开始工作时查看 `git status`，保留用户已有改动。提交时只纳入本次任务相关的文件。
- 项目方案和需求概要位于 `doc/`。仓库结构与实现进度见根目录 `README.md`。
- 机场模拟器位于 `simulator/`，其中 `web/` 是演示页面源码，`tools/` 存放场景和地图配置，`api/` 提供只读的 FastAPI 查询接口。
- 以下命令在 `simulator/` 下运行。修改源码或场景后按需运行 `python tools/build.py` 和 `node tools/render-maps.cjs`，同步离线演示页面、数据及地图。构建会重写 `data/` 下的演示数据。
- 在 `simulator/` 下运行 `python -m unittest discover -s tests -v` 和 `node tests/replay.cjs` 验证模拟器。运行环境与 API 用法见 `simulator/README.md`。
