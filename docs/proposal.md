# moonsat 项目申报书

## 基本信息

- 项目名称：moonsat —— 北斗 B1I 电文、广播星历、RINEX 与定位的纯 MoonBit 工具链
- 参赛者：王雅鹏（GitHub: yydawx）
- 联系方式：18635338740
- GitHub 仓库：https://github.com/yydawx/moonsat
- 在线演示（GitHub Pages）：https://yydawx.github.io/moonsat/
- mooncakes 包：https://mooncakes.io/docs/yydawx/moonsat （`yydawx/moonsat@0.10.2`，Apache-2.0）
- 项目方向：MoonBit 国产基础软件 / 卫星导航（GNSS）基础库与工具链
- 是否为移植项目：否（原创纯 MoonBit 实现；以国家公开 ICD 标准和开源参考实现做差分/交叉验证）

## 项目简介

moonsat 用纯 MoonBit 实现北斗（BDS）B1I 信号的导航电文解码、广播星历轨道与钟差计算、RINEX 星历文件读取，以及电离层改正和单点定位（SPP），把"一段电文比特"或"一份 RINEX 文件"完整变成"卫星在 CGCS2000/ECEF 下的位置、速度与钟差"并解出接收机坐标。

项目面向需要解析北斗电文/星历的基础软件与工具开发者、需要校验星历与定位算法的嵌入式/导航方向开发者，以及北斗原理教学与展示场景。选型依据是北斗 ICD 属于公开国家接口标准，适合"标准—实现—独立对拍—真实数据验证"的工程闭环；全部验证手段与复现脚本均随仓库交付，库代码零第三方依赖（仅用 MoonBit 标准库）。

## 核心功能范围

- **B1I D1 电文解码**：前导码（`11100010010`）同步与原始比特流切分；BCH(15,11,1)（g(x)=x⁴+x+1）单比特纠错；22 位信息按 **11+11 顺序分组交织**，解码先解交织恢复数据顺序（D1..D22）再读字段；子帧 1/2/3 星历 16 参数、钟差、电离层系数、TGD、URA/健康标识提取；覆盖字 1 特殊结构（前 15 bit 裸传）。
- **D2（GEO）导航电文子帧 1**：与 D1 共用字级 BCH/交织；第 1..10 页周期（每 3 s 一页、150 bit 有效信息）解码，跨页 MSB/LSB 字段（a1/Cuc/e/Cic/i0/Ω̇/ω）拼接与二补码符号扩展，输出 `D1Message` 直接复用星历/轨道链路；流式 `D2Assembler` 按页号 +1、SOW +3 s 连续性校验组装、断点重启。位域逐字段核对 ICD 图 5-14-1..10 与 gnss-sdr `D2_*` 表。
- **编解码闭环**：D1（子帧 1/2/3）、D2 子帧 1 十页、历书页、健康页、UTC 参数页均自带编码器与解码器，全字段往返测试可自证正确性。
- **流式组装与星历选择**：`D1Assembler`（6 s SOW 步进、乱序/损坏容错、跨周）与 `D2Assembler`；`select_ephemeris` 按 `toe` 半周归一选最新星历，`select_ephemeris_ex(..., healthy_only)` 可选跳过 `SatH1` 不健康卫星。
- **广播星历轨道与钟差**：Kepler 牛顿迭代（容差 1e-12、最大 30 次、不收敛溢出守卫）、谐波摄动改正、GEO 特殊旋转（BDS-2 PRN 1–5 与 BDS-3 PRN 59–63，`satellite_state_ex` 可覆盖为 RTKLIB 的 PRN≤5 口径）、相对论钟差；速度/钟漂与 RTKLIB 一致采用 1 ms 前向差分；ICD 半周归一（tk/tck ±604800 s）。
- **RINEX 3.x 广播星历读取**：`parse_rinex_nav` 解析 `C` 记录（8 行、19 字符列宽、兼容尾部截断行与 CRLF）为 `Ephemeris` 及 URA（米）、健康标志、TGD1/2；`parse_rinex_iono` 解析 `BDSA/BDSB` Klobuchar 头参数（按信号/PRN 配对标识匹配并跳过全 0 占位行）；`civil_to_bdt` 民用时间转 BDT 周/周内秒（负时间向下取整安全）；`select_rinex_by_prn` 按时刻挑选各星最近星历；`cmd/rinex` CLI 支持全星座概览与单星状态/仰角逐历元打印。
- **历书与健康信息**：子帧 4/5 基础历书（卫星 1–30）与扩展历书页（子帧 5 页 11–23，AmID 分时播发 31–43 / 44–56 / 57–63，表 5-13）编解码；历书粗轨 `almanac_position`（表 5-15）与带 `WNa` 周基准的绝对时间版本 `almanac_position_w`；子帧 5 第 7/8/24 页健康位（`Hea`）与 `WNa` 编解码及 `hea_b1i_usable`（表 5-16/5-17）。
- **UTC 参数与闰秒换算**：子帧 5 第 10 页 UTC 参数编解码；`utc_from_bdt` 按 ICD 5.2.4.18 实现三种闰秒情形（含 `DN+2/3` 至 `DN+5/4` 闰秒插入窗口、伸展日 `86400+ΔtLSF−ΔtLS`、`WN_LSF` 模 256）。
- **电离层与 SPP 定位闭环**：ICD 5.2.4.7 Klobuchar 电离层模型（穿刺点、`A2≥0` 截断、`A4` 钳位 `[72000,172800]`）与 TGD 改正；`solve_spp` 用 Gauss-Newton 由伪距解算接收机 ECEF 位置与钟差（发射时刻卫星状态、Sagnac 项、仰角截止、后处理残差 RMS），另有 URA 映射与加权 DOP（`dop_weighted`）。
- **几何与 DOP**：CGCS2000 椭球、ECEF↔大地坐标（含高轨精度测试）、局部 ENU、方位/仰角/距离、星下点与轨迹采样；4×4 法方程求逆得 GDOP/PDOP/HDOP/VDOP/TDOP，正确处理同仰角环等奇异几何。
- **性能**：`scripts/bench.sh`（release，Apple silicon）单核约 2.1M 星历状态/秒、60 万帧 D1 解码/秒（库为纯 MoonBit，未做底层汇编优化）。

## 验证体系（三层独立证据）

1. **RTKLIB 数值差分（合成 + 真实数据）**
   - 合成：以 RTKLIB `eph2pos()` 最小改造 fork 为 oracle（BSD-2，`vendor/rtklib_ref/`），种子化 20 星 × 5 历元共 100 例，最差位置误差 **3.0e-7 m**、速度 3.2e-4 m/s、钟差 0 s。
   - **真实广播星历**：从 IGS 公开汇总文件 `BRDC00IGS_R`（BKG 公开 HTTPS 镜像，免登录）提取 37 颗真实北斗卫星（GEO 4、IGSO 5、MEO 28）同一历元星历与 BDSA/BDSB 参数生成离线夹具；`moon test` 内由 MoonBit 解析器直接读取 RINEX 文本并与 RTKLIB 对拍 **185 例**（每星 `toe` 前后 ±1800/±3600 s 五个历元）：最差位置差 **1.25e-7 m**、速度 3.0e-4 m/s、钟差 **0 s**。`scripts/conformance.sh` 离线重生成 oracle 期望值，CI 按容差校验跨平台一致性。
2. **独立实现物理层对拍**：与开源北斗信号模拟器 SignalSim 对拍，BCH 全部 2048 码字 2048/2048 一致、22-bit 数据字按 11+11 分组编码交织 2000/2000 一致；D1 字段位域 39/39、BCH 纠错表 15/15 与 gnss-sdr 一致。
3. **回归、负路径与鲁棒性**：74 个测试（含 900-bit 金标准整帧锁、200 帧 LCG 随机 fuzz 不崩溃、非法前导码/子帧号/长度、单比特纠错、页周期错序/SOW 断点、保留页拒绝、跨周时间归一、闰秒三情形与窗口边界、UTC/RINEX 往返、伪距正演解算验证）；GitHub Actions 在 ubuntu 与 macOS 双平台执行 `moon check --deny-warn` 与 `moon test`，Linux 额外构建浏览器 JS 桥并做 Node 数值冒烟（D1 解码、轨迹与 SPP 误差断言）。

## 交付形态与演示

- **mooncakes 库**：`yydawx/moonsat@0.10.2`（Apache-2.0，`moon add yydawx/moonsat@0.10.2` 直接引用）。
- **CLI 工具**：`cmd/decode`（D1 hex 端到端解码与重编码核验）、`cmd/rinex`（RINEX 解析与单星轨迹）、`cmd/spp`（定位闭环演示）、`cmd/demo`（真实 37 星轨迹/天顶图 SVG 与 DOP 表）、`cmd/bench`。
- **网页 demo**：`web/` 零第三方前端依赖，已部署至 GitHub Pages（<https://yydawx.github.io/moonsat/>），也可本地 `./scripts/serve_web.sh` 运行：
  - 近实时北斗星下点轨迹（星历每小时由 GitHub Actions 从 BKG IGS `nrt` 小时多测站合并刷新并按龄期过滤；打开自动播放，支持 1× 实时跟随当前 BDT 时刻与加速回放切换，轨道点/DOP 由 MoonBit 按显示时刻实时计算，页面显式标注显示时刻与星历数据时间）；
  - 北京天顶图与 GDOP 时间轴，切换截止仰角即时重算 DOP；
  - **实时 SPP 卡片**：浏览器内由 MoonBit 用真实星历与真实 Klobuchar 参数正演伪距，并在同一伪距上对比有/无电离层改正的 3D 定位误差（城市、仰角、噪声可调）；
  - **现场解码**与 **D1 位级帧浏览器 + 解交织可视化**：`webapi` 经 MoonBit JS 后端编译为 ESM，页面上的解码/轨道/定位都是浏览器内真实计算而非预渲染。

## 参考与合规说明

- 标准依据：《北斗卫星导航系统空间信号接口控制文件 公开服务信号 B1I（3.0 版）》（BDS-SIS-ICD-B1I-3.0，2019-02，beidou.gov.cn 公开）。
- 数值 oracle：RTKLIB `eph2pos()`（BSD-2-Clause，T. Takasu），`vendor/rtklib_ref/` 保留原许可证并以 `[moonsat]` 标注改动，仅用于测试。
- 交叉核对：gnss-sdr 的 D1/D2 字段位置表与单字解码逻辑（仅核对公开规范位位置，未复制代码）；SignalSim 的 `D1D2NavBit` BCH/交织约定（仅在对拍测试中引用约定）。
- 真实星历数据来源：IGS（International GNSS Service）每日广播星历汇总产品（BKG 镜像分发），仓库仅提交 37 条北斗记录与必要的几行电离层头作离线夹具，遵循 IGS 数据使用政策。
- 项目许可证：Apache-2.0。

## 与完整接收机相比的简化与边界

- 不做信号层（射频捕获、跟踪、NH 二次编码与极性判决），以导航比特流或星历参数为输入；公开渠道未检索到可自由下载的真实 B1I 空口采样比特，物理层以独立实现对拍验证（这是当前唯一保留为 ◐ 的里程碑项）。
- RINEX 读取验证的是"已解码星历参数 → 轨道 → 定位"链路，不等同于真实空口比特解码。
- D2 电文仅实现子帧 1 基本导航，子帧 2–4（完好性/差分改正）与子帧 5（电离层格网、历书、系统时间偏移）为明确边界；子帧 5 扩展历书/健康页的本页解码按本页 AmID 判定，广播流中的 `AmEpID="11"` 门控交由调用方判断。
- 不做精密星历/RTK/PPP 与 RINEX 写回（其他系统星座的星历常量未接入，接口聚焦 BDS）。

## 交付与复现

```bash
moon test                 # 74 个测试（含 185 例真实星历、100 例合成差分）
./scripts/conformance.sh  # 用 C oracle 重生成全部差分夹具并测试（离线，需 cc）
moon run cmd/rinex -- 6   # 真实 RINEX 单星（C06 IGSO）轨迹与北京可见性
moon run cmd/decode       # D1 电文端到端解码
./scripts/serve_web.sh    # 本地网页 demo http://127.0.0.1:8765（或在线 https://yydawx.github.io/moonsat/）
```

## 里程碑记录（十二月赛）

- M0 `v0.0.1`：星历→轨道/钟差，RTKLIB 差分对拍（100 例）。
- M1 `v0.1.0`：B1I D1 解码（BCH、解交织、字段、编码器往返）。
- M2 `v0.2.0`：几何/DOP/可见性 + SVG 演示。
- M3（持续）`v0.2.0` 起：SignalSim 物理层交叉验证（初审反馈后于 `v0.2.1` 修复并强化 11+11 语义测试）；真实广播星历参数对拍在 M11 完成。
- `v0.3.0`–`v0.5.2`：流式组装、选择器、金标准+fuzz、浏览器内 MoonBit→JS 现场解码与解交织可视化、BDS-3 GEO PRN、性能基准、溢出守卫与高轨精度复核。
- M7–M8 `v0.6.0`–`v0.7.0`：Klobuchar 电离层 + SPP 定位闭环；历书页、URA、健康位与加权 DOP。
- M9–M10 `v0.8.0`–`v0.9.0`：UTC 参数页与闰秒三情形换算、扩展历书页（卫星 31–63）、健康感知选星；D2（GEO）子帧 1 解码与组装。
- M11 `v0.10.2`：RINEX 3 读取、185 例真实 IGS BRDC 星历对拍、历书健康页与 WNa；真实北斗星座 + 浏览器 SPP demo 并上线 GitHub Pages。
