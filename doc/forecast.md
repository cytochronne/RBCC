# 云途 T2 · 进楼时间、客流情景与 Live 决策

本分支整合了 [团队 T2 Final 的规划和排队模块](https://github.com/Jade1111-dev/Yuntu-T2-Final/tree/06c2fcdcdf77b3e3725e911a68f8a1012fe61692)。地图坐标、通行区域和登机口楼层继续取自现有 T2 路网。切换显示视角不需要重新规划。

## 后端接口

下表均为 `POST /api/v2/t2/` 下的接口。可先按原格式调用 `plan`。省略新增字段时，采用常规客流和零分钟准备时间。

| 路径 | 新增输入或操作 | 返回及限制 |
| --- | --- | --- |
| `plan` | 行程可带 `traffic`，取值 `default` 或 `busy` | 常规或繁忙模拟情景。结果中每个安检步骤的 `service_s` 已包含 `queue_s`，前端不要再加一次。 |
| `recalculate` | `trip`、`progress` 以及 `traffic_event` | 进入安检前可以切换客流。已入队或曾中断排队的旅客保留本次办理进度。 |
| `recalculate` | `trip`、`gate_event`，入楼后加 `progress` | 同一出发分区内换口。未入楼时更新室内计划，已到原登机口时从原登机口续走。保留已办理的值机和安检。 |
| `recalculate` | `trip`、`flight_delay_min`，入楼后加 `progress` | 模拟航司明确通知登机截止顺延 1 至 180 分钟，按整数分钟累加。仅获知起飞延误时请保留原截止。未入楼时重新计算最晚入楼时间，入楼后保留路线和进度，刷新余量。 |
| `coffee-options` | `trip`、`progress` 以及 `pack_min`，取 0 或 3 | 依次比较咖啡 20 分钟、5 分钟和直接前往登机口。收拾行李的时间只计入前两个选项。各方案返回预计抵达时刻、余量和确认令牌，无法构造的选项给出错误。 |
| `recalculate` | `trip`、最新 `progress` 和 `proposal`，其值取所选方案的 `token` | 乘客在原地考虑时可增加 `delay_s`。若位置、路线、时长发生变化或已无法及时抵达，需重新比较。 |
| `ask`、`intent`、`equipment/nearest` | 可在请求体指定 `locale` 为 `en` 或 `zh` | 语言选择与路线签名独立。原始地点名称和部分本地资料保留中文，方便在地图和现场对照。 |

确认后要同时保存返回的 `trip` 与 `result`，再用它们生成下一次请求。保留完整的 `result.stages` 和 `result.route_sig`，不要用渲染后的路径、翻译过的名称或第一人称坐标替换。位置使用路网的原始平面坐标。`spent_s` 表示已经播放的行程时长，`delay_s` 表示乘客在路线之外额外耽搁的时间。

## 时间估算

- 出发前的 `schedule.evidence.latest_full_at` 为保留全部停留的最晚整分钟入楼时间。若已有活动无法安排，该值可为空。`latest_flex_at` 允许省去可选活动，保留急救、紧急如厕等必要停留及其绕路。两者都考虑给定的登机截止和提前到口余量。零余量也要在截止前至少一秒到口。
- 启动室内 Live 后查看剩余行程 `remaining_s` 和额外延误 `delay_s`。助手按当前进度报告预计到口时间。手动报告安检剩余总时长后，`stage.queue_s` 为空，以手动确认的总时长为准。
- 时间统一按广州当地时间解释。值机、托运等航司独立截止条件需要另行核实。预测无法保证登机。

## 数据来源与适用范围

[A3 模型](../frontend/src/decision/phl-board.json) 使用两组各 500 棵 LightGBM 分位数树处理费城机场 PHL 安检看板的历史序列。[后端](../backend/navigation/forecast.py) 使用两组预先选定的 20 分钟前瞻样本作对比。P50 分别为 420 和 718 秒，繁忙情景将这两者的差值 298 秒加到当前通道的常规估算。普通行程保留原有计时，无需加载预测模型。

该功能只用于演示客流变化对白云 T2 行程的影响。没有接入白云机场的实时看板，各通道采用相同的情景增量，不据此选择哪一条队列更快。[原项目评估摘要](../frontend/src/decision/phl-evaluation.json) 仅对应 PHL B 站的历史看板，无法说明广州旅客的实际排队误差。

原始看板数据 © Henry Williams (2026)，[US Airport Security & Immigration Wait Times](https://huggingface.co/datasets/digitalhen/us-airport-wait-times)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。团队筛选并重采样了 [PHL 数据](https://huggingface.co/datasets/digitalhen/us-airport-wait-times/resolve/09f2ef73937ff68b559a283226c69efebb0422ab/data/waits_raw/airport=PHL/waits_raw_0.parquet)，训练、压缩模型并选取历史情景。数据发布者和机场均未为演示背书。
