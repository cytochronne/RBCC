# 广州白云 T2 地图依据与示意范围

[回到行程说明](baiyun-t2.md)

这份记录说明哪些信息可以从资料中复核，哪些位置为测试旅客流程而设计。图上的距离、楼层连接和服务时间不能作为现场通行依据。

## 本次核对的公开数据

| 数据 | 能核对的内容 | 使用限制 |
| --- | --- | --- |
| [广州轨道站名目录快照](https://github.com/E-Rail/Just-Go/blob/eabf036ec51f35b62b83cc700b8083d59cf4cb1e/DataPacks/sources/official-resources/guangzhou_station_information.json)与[广州线网快照](https://github.com/E-Rail/Just-Go/blob/eabf036ec51f35b62b83cc700b8083d59cf4cb1e/DataPacks/universal/4401.json) | 地铁 3 号线的机场北（T2）与城际的白云机场北（T2）是两个不同车站。站名目录的外部编号分别为 330 和 7103。 | 站名目录标注核对日期为 2026-07-23。快照由第三方整理，无法核实车站内的站台标高、闸机、无障碍电梯位置和运营状态。 |
| [机场地面要素快照](https://github.com/LiuDecheng111/navchart-poc/blob/2a010020a30e908e9f289f1bc3687c65a82e3e85/data/china_airports_ground.geojson)与[项目采用的 T2 数据](../frontend/src/indoor/osm.json) | 按白云机场代码 ZGGG 核对地面要素类别。项目已有 T2 外轮廓与 68 个登机口坐标点，部分点对应多个编号。 | 数据中的 `aeroway=parking_position` 代表飞机停机位，不能据此推断汽车停车场。外轮廓无法确定柜台布局和室内通行距离。 |

原始地理数据含 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。轨道资料只用于比对站名及线路关系。

## 项目提供的三维参考

本次逐项读取了用户提供的 GateMate T2 Walk 的 `assets/reference.json` 与 `assets/walk.json`。前者标记 `surveyed: false`、`units: illustrative`。下表描述参考模型中的内容，不代表白云机场实测数量，也不要求当前轻量地图复刻全部互动点。

| 分区 | 参考内容 |
| --- | --- |
| 3F 出发 | 参考模型有 41–48 号门。13 个值机岛依次为 C、D、E、F、G、H、J、K、L、M、N、P、Q。每岛两侧各有 12 个柜台互动点，编号在两侧重复，另有 4 个自助值机点。 |
| 值机至安检 | 值机岛参考节点在纵坐标 115 附近，国内安检与国际联检在 −44 附近。两者相隔约 159 个模型单位，体现办票后需沿通道继续前行。不能将此差值直接当作实测米数。 |
| 1F 到达 | 参考模型有 49–54 号门和 31–51 号行李转盘。旅客到达后排队乘出租车，与出发层送机下客属于不同方向。 |
| 跨层通行 | 2F 涉及中转和候机，3F 包含出发与部分指廊，4F 涉及餐饮和候机。参考模型含 16 个电梯交互端点，并在 2F、3F 设置自动步道。端点总数不能直接当作电梯台数。 |

### 登机口楼层核对

Web 版目前按 A 区 4F、B 区 2F 选择候机层。3F 包含值机与安检，尚未接入同层登机口。楼层是旅客所在的空间，不能据此推断飞机停靠的高度。

对照项目提供的 [T2 Walk 楼层说明](https://github.com/panzersaikou/model_T2/blob/358ee06e2b3035b556f1b6c06b95993e8915f1aa/README.md#L32-L35)和 `reference.json`，其 89 个登机口分布在 1F 至 4F。将 Web 数据中的两组共用点位拆分后，68 个点位对应 70 个编号。两套数据共有 49 个相同编号，其中 39 个楼层相同（例如 B253 在 2F、A168 在 4F），A145 至 A154 这 10 个编号在参考模型中为 3F，Web 版均指向 4F。此处只比较两个模型，无法计算与现场的相似度。

修正时应按登机口核实指廊、楼层和可通行的安检出口，再分别连接同层通道、直梯和扶梯。当前 OSM 快照没有 `level:ref`，单凭 `level` 数字不能确定机场楼层标识。切换楼层还会影响设备推荐的通行分区、到达时间和归还点，需要一起复核。

[T2 Walk 登机口索引](../backend/navigation/t2-reference-gates.json)仅提取项目提供的 `assets/reference.json` 中的编号和楼层。[Web 路网](../backend/navigation/t2-graph.json)仍作为路线计算依据。Web 的 2F 和 4F 在 [terminal.ts](../frontend/src/indoor/terminal.ts) 中共用指廊外轮廓，不能由此推断真实航站楼两层完全相同。[本地知识库](../backend/navigation/t2-guide.json)将这些差异作为查询依据保留。更新参考文件后运行 `python -m unittest tests.test_knowledge` 核对。

## 需要现场确认的设计

- **交通中心与停车**。项目原有流程在 B1 接入机场北站和综合交通中心（GTC）。地下站台层、停车分区、步行连廊和接驳点之间的相对位置、停车楼编号及开放状态均按示意处理。停车后步行、出租车落客、地铁出站各自有独立的进入过程。
- **入口检查**。进门初检与值机后进入隔离区的旅客安检分开表示。初检设备、所在门口、通道数量及耗时用于演示，现场形式和执行情况请以机场安排为准。
- **无障碍与服务设施**。轮椅协助点、低位柜台、无障碍卫生间、母婴室、饮水点、商店、电梯、楼梯及扶梯的位置属于规划示意。地图中的共享库存只反映演示系统内的取还情况，不能据此判断现场轮椅余量、设备状态或无障碍通行条件。
- **路线测距**。通道长度、转弯、排队和换层时间用于比较路线。现场使用前需取得授权楼层图，逐段核实可通行范围、无障碍设施、入口与管制区边界。

## 后续复核入口

本次网络未能直接读取以下运营方或政府网页。链接供后续核验，不能据此认定本次已核实具体位置或最新开放状态。

- [白云机场航站楼地图](https://www.baiyunairport.com/roommap/terminalMap)和 [T2 互动导览](https://location.seeklane.com/open/index.html?projectCode=byjc_all_t2)
- [南航广州中转说明](https://www.csair.com/cn/tourguide/faq/airport/free-zhongzhuan.shtml)和[白云机场商店目录](https://www.baiyunport.com/byairport-web/shops?type=4)
- [广州地铁各站无障碍设施信息](https://www.gz.gov.cn/attachment/7/7792/7792275/10198934.pdf)和[广州地铁](https://www.gzmtr.com/)
