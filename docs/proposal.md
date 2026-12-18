# moonsat 项目申报书

## 基本信息

- 项目名称：moonsat —— 北斗 B1I 星历、电文与轨道的 MoonBit 工具链
- 参赛者：王雅鹏（GitHub: yydawx）
- 联系方式：18635338740
- GitHub 仓库链接：https://github.com/yydawx/moonsat
- mooncakes 发布：https://mooncakes.io/docs/yydawx/moonsat （`yydawx/moonsat@0.8.0`）
- 项目方向：MoonBit 国产基础软件 / 卫星导航（GNSS）基础库与工具链
- 是否为移植项目：否（原创实现；以公开国家标准与开源参考实现做差分验证）

## 项目简介

moonsat 用纯 MoonBit 实现北斗（BDS）B1I 信号的导航电文解码与广播星历轨道计算，
把"一段电文"完整地变成"卫星在 ECEF 坐标系下的位置、速度与钟差"，
并在此基础上提供几何、可见性与 DOP 分析能力。

项目面向三类使用者：需要解析北斗电文/星历的库作者与工具开发者；需要快速核对星历与轨道结果的嵌入式/导航
方向开发者；以及需要直观理解北斗数据链的教学与
展示场景。

选择这一方向的依据：北斗 B1I 接口控制文件（ICD）是公开的国家标准体系，
适合做"规范 + 实现 + 一致性验证"型的基础软件；
全部验证手段
与复现步骤均随仓库交付，无闭源依赖。

## 核心功能范围

- **B1I D1 导航电文解码**：前导码（11100010010）同步与原始比特流切分；
  BCH(15,11,1)（g(x)=x⁴+x+1）纠错解码；22 位信息按 11+11 顺序分组交织，解码时先解交织恢复数据顺序（D1..D22）再做字段提取；子帧 1/2/3
  字段提取（星历 16 参数、钟差参数、电离层系数、TGD、URA/健康标识等），
  校验位约定覆盖字 1 特殊结构（前 15 比特裸传）；
- **编解码闭环**：内置 D1 编码器（字段编排 + BCH 编码 + 交织），实现全字段
  编解码往返测试，无真实数据也可自证正确性；
- **广播星历轨道与钟差**：Kepler 方程牛顿迭代、谐波摄动改正、GEO 卫星
  特殊坐标旋转（PRN 1–5，ICD 定义）、相对论钟差改正；速度与钟漂采用与
  RTKLIB 相同的 1 ms 前向差分口径，保证逐值可对拍；
- **ICD 物理量换算**：按 ICD 表 5-10/5-7/5-5 的比例因子与二补码规则，
  将原始字段换算为 a/e/i0/Ω0/ω/M0/Δn/Ω̇/IDOT/Cu,c/Cr,c/Ci,c/钟差系数等，
  `√A` 平方得到半长轴（与 RTKLIB 约定一致）；
- **流式组装与选择**：`D1Assembler` 连续喂子帧自动组装消息（SOW 连续性校验、
  乱序/损坏帧容错、跨周处理）；`select_ephemeris` 按 toe（半周归一）选择最新星历；
- **时间处理**：BDT 周号/周内秒换算与 ICD 半周归一（tk/tck ±604800 s），
  跨周查询与周周期性有专门测试；
- **端到端 CLI**：输入 900 比特 D1 十六进制（或内置样例），直接输出星历
  字段、ECEF 位置/速度/钟差与位精确重编码报告（`moon run cmd/decode -- <hex>`）；
- **历书与信号质量**：D1 历书页（子帧 4 页 1–24 / 子帧 5 页 1–6，卫星
  1–30）及扩展历书页（子帧 5 页 11–23，AmID 分时播发，卫星 31–43 /
  44–56 / 57–63，表 5-13）编解码与历书轨道推算（ICD 表 5-15）；
  URAI→URA 映射（表 5-4）、健康位（SatH1）与加权 DOP；
  `select_ephemeris_ex` 可选跳过不健康卫星；
- **UTC 参数页**：子帧 5 第 10 页 UTC 参数（A0UTC/A1UTC/ΔtLS/ΔtLSF/
  WN_LSF/DN）编解码，按 ICD 5.2.4.18 实现 BDT→UTC 三种闰秒情形换算
  （含闰秒插入窗口与 WN_LSF 模 256）；
- **GEO 判定**：BDS-2 GEO（PRN 1–5）与 BDS-3 GEO（PRN 59–63）按 ICD 做
  特殊旋转，`satellite_state_ex` 提供显式覆盖（兼容 RTKLIB 的 PRN≤5 口径）；
- **性能**：release 基准（`scripts/bench.sh`）单核约 2.1M 星历状态/秒、
  60 万帧 D1 解码/秒（Apple silicon）；
- **电离层与定位闭环**：ICD 5.2.4.7 Klobuchar 电离层延迟模型 + TGD 改正；
  `solve_spp` 以 Gauss-Newton 最小二乘由伪距解算接收机 ECEF 位置与钟差
  （Sagnac 项、仰角截止、残差 RMS），`cmd/spp` 合成伪距演示——
  电离层改正恢复至显示精度，忽略电离层则有 4.4 m 偏差；
- **几何与 DOP**：CGCS2000 椭球、ECEF↔大地坐标、局部 ENU、方位/仰角/距离；
  由 4×4 法方程求逆得到 GDOP/PDOP/HDOP/VDOP/TDOP，含几何退化（奇异）
  的正确处理；可见星筛选与星下点轨迹采样；
- **验证体系**：
  - 差分一致性：以 RTKLIB `eph2pos` 的最小改造 fork 为 oracle（BSD-2），
    种子化生成 20 星 × 5 历元共 100 例，最差位置误差 3.0e-7 m、
    速度 3.2e-4 m/s、钟差 0 s；
  - 独立实现交叉验证：D1 物理层约定与 SignalSim（开源北斗信号模拟器）
    对拍，BCH 全部 2048 码字一致、30 比特交织 2000 组随机码字一致；
  - 边界与负路径：非法前导码/子帧号/长度、单比特纠错、字段宽度越界、
    同仰角环形几何导致 DOP 奇异等均有专门用例；
- **测试与 CI**：57 个 MoonBit 测试（含 BCH 全码字空间、编解码往返、
  错误路径、几何/轨道集成）；GitHub Actions 双平台（ubuntu / macOS）
  `moon test` + 差分夹具跨平台数值复现校验，全部通过；
- **交付形态**：
  - mooncakes 库：`yydawx/moonsat@0.8.0`（Apache-2.0）；
  - CLI 演示：`cmd/demo` 生成 24 小时星下点轨迹 SVG、天顶图 SVG、
    DOP 时序表（`scripts/gen_demo.sh`）；
  - 静态网页 demo：`web/`（零第三方依赖），含 24 星星下点动画、
    北京观测点天顶图与 GDOP 时间轴、D1 电文位级浏览器（原始值→物理量、
    BCH 校验位可视化），数据全部由 MoonBit 预计算；
- **文档**：README（状态/快速开始/对拍数据）、`docs/design.md`（架构与
  里程碑）、`docs/conformance.md`（验证方法学与容差）、
  `docs/submission.md`（验收对照与复现说明）。

## 参考与合规说明

- 标准依据：《北斗卫星导航系统空间信号接口控制文件 公开服务信号 B1I（3.0 版）》
  （BDS-SIS-ICD-B1I-3.0，2019-02，beidou.gov.cn 公开）；
- 差分参考：RTKLIB 的 `eph2pos`/`ephpos`（BSD-2-Clause，T. Takasu）。
  `vendor/rtklib_ref/` 保留其许可证与逐处改动标注，仅用于测试 oracle；
- 字段位置交叉核对：gnss-sdr 开源实现的 D1 字段表（用于独立核对比特位置，
  未复制代码）；
- 物理层约定交叉验证：SignalSim（github.com/globsky/SignalSim）的
  `D1D2NavBit` 编解码算法，仅在对拍测试中引用其约定；
- 本项目许可证：Apache-2.0（根目录 LICENSE）。

## 与完整接收机相比的简化与边界

- 不做信号层（捕获、跟踪、NH 二次编码），以位流为输入；
- 不做精密星历/RTK/PPP，广播星历为米级精度等级；
- D2（GEO）电文解码未实现（轨道模型已支持 GEO 卫星定位）；
- 公开渠道未检索到真实 B1I 采样数据，物理层约定采用独立实现对拍验证，
  真实空口采样的极性与二次编码验证不在本期范围；
- 不做 RINEX 文件读写（mooncakes 生态已有相关包，可后续互操作）；
- demo 使用合成的 BDS-3 式 24 星 MEO 构型（3 面 × 8 星）。

## 交付与复现

```bash
moon test                 # 57 个单元测试（含 BCH 全码字空间）
./scripts/conformance.sh  # 重建 RTKLIB 差分夹具并校验（夹具可复现）
./scripts/gen_demo.sh     # 生成 SVG 轨迹/天顶图/DOP 表
./scripts/serve_web.sh    # 网页 demo：http://127.0.0.1:8765
moon add yydawx/moonsat@0.8.0  # 作为库引用
```

## 里程碑（十二月赛期间完成）

- M0：星历→轨道/钟差，RTKLIB 差分对拍（tag v0.0.1）
- M1：B1I D1 电文解码（BCH、子帧、编解码往返）（tag v0.1.0）
- M2：几何/DOP/可见性 + SVG 演示（tag v0.2.0）
- M3：物理层独立实现交叉验证（SignalSim 对拍），发布 mooncakes 0.2.0
