# RBCC · 机场出行助手

RBCC 的目标是帮助旅客提前规划行程、在 2D 地图上预演，并在机场情况变化时调整后续安排。首个演示覆盖从抵达出发机场到实际登机的流程。

**当前可运行的是机场模拟器。** 在本地用浏览器打开 [simulator/AirportSim.html](simulator/AirportSim.html) 即可离线体验。选择「异常」情景，在「事件」中跳到 13:03，可以看到登机口从 G01 变为 G04，地图随之切换到预设路线。

## 仓库导航

| 位置 | 内容 |
| --- | --- |
| [项目方案](doc/方案%20438850ab850080c99ef1e1e2760cb258.pdf) · [产品需求](doc/product_need.md) | 原始方案、演示范围和待实现能力 |
| [simulator/](simulator/README.md) | 机场状态模型、三层 2D 地图、旅客回放和离线演示 |
| [模型规格](simulator/docs/model.md) · [OpenAPI](simulator/docs/openapi.json) | 地图与时间语义、情景数据和只读查询接口 |
| [scripts/Install-RBCC.cmd](scripts/Install-RBCC.cmd) | 从含 `.git` 的本地副本克隆到空目录 `D:\HW\RBCC`。已有工作副本无需运行 |

模拟器的 `api/` 提供合成数据查询，`web/` 用于演示和回放。**AI Agent 后端、供 Agent 调用的预测与实时估计算法、动态行程规划和面向旅客的产品前端均待实现。**

## 验证模拟器

从仓库根目录进入 `simulator/` 后运行。建议使用 Python 3.10+ 和 Node.js 18+，这两项测试无需安装第三方包。

```sh
cd simulator
python -m unittest discover -s tests -v
node tests/replay.cjs
```

启动只读 API、修改场景或重新构建离线页面，参见[模拟器开发说明](simulator/README.md)。演示页面、地图和合成数据随源码一起提交，首次使用无需构建。
