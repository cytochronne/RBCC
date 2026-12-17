# RBCC · 机场出行助手

RBCC 的目标是帮助旅客提前规划行程、在 2D 地图上预演，并在机场情况变化时调整后续安排。首个演示覆盖从抵达出发机场到实际登机的流程。

**当前可运行的是机场模拟器。** 在本地用浏览器打开 [simulator/AirportSim.html](simulator/AirportSim.html) 即可离线体验。选择「异常」情景，在「事件」中跳到 13:03，可以看到登机口从 G01 变为 G04，地图随之切换到预设路线。

## 仓库导航

| 位置 | 内容 |
| --- | --- |
| [项目方案](doc/方案%20438850ab850080c99ef1e1e2760cb258.pdf) · [产品需求](doc/product_need.md) | 原始方案、演示范围和待实现能力 |
| [出发机场助手架构设计](doc/architecture.md) | 现有模型和地图的归属，行程服务、仿真引擎、算法、Agent 和产品前端的协作方式 |
| [PAJP 算法实施计划](doc/algorithm_plan.md) · [设计原稿](doc/RBCC_PAJP_Final_Algorithm_Plan_V2.docx) | 初版 P0 的算法分工、接口和验收用例，以及可选的 P1、P2 |
| [simulator/](simulator/README.md) | 机场状态模型、三层 2D 地图、旅客回放和离线演示 |
| [模型规格](simulator/docs/model.md) · [OpenAPI](simulator/docs/openapi.json) | 地图与时间语义、情景数据和只读查询接口 |
| [scripts/Install-RBCC.cmd](scripts/Install-RBCC.cmd) | 从含 `.git` 的本地副本克隆到空目录 `D:\HW\RBCC`。已有工作副本无需运行 |

## 已有实现与目标架构

- **机场状态模型属于机场环境层。** [场景与路网配置](simulator/tools/)生成演示数据，[只读 API](simulator/api/) 提供地图、设施、航班和事件查询。行程服务将通过适配器读取这些数据。
- **交互式 2D 地图属于前端展示层。** 目前由 [模拟器网页](simulator/web/) 读取内嵌数据并回放预设路线。产品前端将复用 SVG 绘制和交互，按后端返回的路段和进度显示旅客位置。

**数学算法采用 PAJP V2.0，初版范围限定为 P0。** 计划通过 `solve(request_data)` 统一提供任务生成、受约束寻路、分时段等待预测、时间优化和动态重规划。P1 的独立排队仿真与模型训练、P2 的风险排序与反馈校准均为可选后续工作。

产品前端、行程服务、独立仿真引擎、AI Agent 和 PAJP 算法均待实现。离线演示继续独立运行。

## 验证模拟器

从仓库根目录进入 `simulator/` 后运行。建议使用 Python 3.10+ 和 Node.js 18+，这两项测试无需安装第三方包。

```sh
cd simulator
python -m unittest discover -s tests -v
node tests/replay.cjs
```

启动只读 API、修改场景或重新构建离线页面，参见[模拟器开发说明](simulator/README.md)。演示页面、地图和合成数据随源码一起提交，首次使用无需构建。
