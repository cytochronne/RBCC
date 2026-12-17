# RBCC 开发约定

- 在本仓库根目录及其子目录内开发。Windows 上的项目根目录为 `D:\HW\RBCC`。在其他环境中使用对应的 Git 工作副本。
- 用 Git 管理源代码、测试、文档和演示用数据。开始工作时查看 `git status`，保留用户已有改动。提交时只纳入本次任务相关的文件。
- 前端源码位于 `web/`，场景和地图配置位于 `tools/`，FastAPI 后端位于 `api/`。修改后按需运行 `python tools/build.py` 和 `node tools/render-maps.cjs`，同步离线演示页面、数据及地图。构建会重写 `data/` 下的演示数据。
- 在根目录运行 `python -m unittest discover -s tests -v` 和 `node tests/replay.cjs` 验证项目。运行环境与 API 用法见 `README.md`。
