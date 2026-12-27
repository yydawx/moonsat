# moonsat 项目申报书

## 基本信息

- 项目名称：moonsat —— 北斗 B1I 电文、广播星历、RINEX 与定位的纯 MoonBit 工具链
- 参赛者：王雅鹏（GitHub: yydawx）
- 联系方式：18635338740
- GitHub 仓库：https://github.com/yydawx/moonsat
- 在线演示（GitHub Pages）：https://yydawx.github.io/moonsat/
- mooncakes 包：https://mooncakes.io/docs/yydawx/moonsat （`yydawx/moonsat@0.11.1`，Apache-2.0）
- 项目方向：MoonBit 国产基础软件 / 卫星导航（GNSS）基础库与工具链
- 是否为移植项目：否（原创纯 MoonBit 实现；以国家公开 ICD 标准和开源参考实现做差分/交叉验证）

## 项目简介

moonsat 用纯 MoonBit 实现北斗（BDS）B1I 信号的导航电文解码、广播星历轨道与钟差计算、RINEX 星历文件读取，以及电离层改正和单点定位（SPP），把"一段电文比特"或"一份 RINEX 文件"完整变成"卫星在 CGCS2000/ECEF 下的位置、速度与钟差"并解出接收机坐标。

项目面向需要解析北斗电文/星历的基础软件与工具开发者、需要校验星历与定位算法的嵌入式/导航方向开发者，以及北斗原理教学与展示场景。选型依据是北斗 ICD 属于公开国家接口标准，适合"标准—实现—独立对拍—真实数据验证"的工程闭环；全部验证手段与复现脚本均随仓库交付，库代码零第三方依赖（仅用 MoonBit 标准库）。

## 核心功能范围

- **B1I D1 电文解码**：前导码（`11100010010`）同步与原始比特流切分；BCH(15,11,1)（g(x)=x⁴+x+1）单比特纠错；22 位信息按 **11+11 顺序分组交织**，解码先解交织恢复数据顺序（D1..D22）再读字段；子帧 1/2/3 星历 16 参数、钟差、电离层系数、TGD、URA/健康标识提取；覆盖字 1 特殊结构（前 15 bit 裸传）。
- **D2（GEO）导航电文子帧 1**：与 D1 共用字级 BCH/交织；第 1..10 页周期（每 3 s 一页、150 bit 有效信息）解码，跨页 MSB/LSB 字段（a1/Cuc/e/Cic/i0/Ω̇/ω）拼接与二补码符号扩展，输出 `D1Message` 直接复用星历/轨道链路；流式 `D2Assembler` 按页号 +1、SOW +3 s 连续性校验组装、断点重启。位域逐字段核对 ICD 图 5-14-1..10 与 gnss-sdr `D2_*` 表。
- **编解码闭环**：D1（子帧 1/2/3）、D2 子帧 1 十页、历书页、健康页、UTC 参数页均自带编码器与解码器，全字段往返测试可自证正确性。
- **流式组装与星历选择**：`D1Assembler`（6 s SOW 步进与周内范围校验、乱序/断点/跨周、三槽失配保留最大相容子帧组）与 `D2Assembler`；`split_subframes` 验证候选窗口后跳帧；所有公开子帧解码器统一吃原始发射帧（内部归一化，热路径用私有 `*_norm`）；`select_ephemeris` 选最接近 `toe` 星历，`select_ephemeris_ex(..., healthy_only=true)` 标签参数（默认 false）跳过 `SatH1` 不健康卫星。
- **广播星历轨道与钟差**：Kepler 牛顿迭代（容差 1e-12、最大 30 次、不收敛/非法 `a` 零哨兵）、谐波摄动改正、GEO 特殊旋转（BDS-2 PRN 1–5 与 BDS-3 PRN 59–63，`satellite_state_ex` 可覆盖）、相对论钟差；速度/钟漂采用 1 ms 前向差分；`wrap_tk` 按周全模归一到 `(-302400, 302400]`，SOW 与绝对 BDT 查询时刻均可配对。
- **RINEX 3.x 广播星历读取**：`parse_rinex_nav` 解析 `C` 记录（8 行、19 字符列宽、兼容尾部截断行与 CRLF，拒绝 `NaN`/`Inf`、非法日历、越界 PRN 与非物理 `sqrt_a`/偏心率）为 `Ephemeris` 及 URA（米）、SatH1 健康标志、TGD1/2；`parse_rinex_iono` 按 RINEX 规范的 Time Mark + SV ID tag 配对 `BDSA/BDSB`（跳过全 0/非有限行，tag 冲突不混组、无 tag 才回退，支持 `d` 指数）；`civil_to_bdt` 负时间向下取整安全；`select_rinex_by_prn` 按跨周安全 `toe` 距离去重挑星并支持 `healthy_only` 过滤；`cmd/rinex` CLI 支持全星座概览与单星打印（非法参数非零退出）。
- **历书与健康信息**：子帧 4/5 基础历书（卫星 1–30）与扩展历书页（子帧 5 页 11–23，AmID 分时播发 31–43 / 44–56 / 57–63，表 5-13）编解码；历书粗轨 `almanac_position`（表 5-15）与带 `WNa` 周基准、多周时间差安全归一的 `almanac_position_w`；子帧 5 第 7/8/24 页健康位（`Hea`）与 `WNa` 编解码及 `hea_b1i_usable`（表 5-16/5-17）。
- **UTC 参数与闰秒换算**：子帧 5 第 10 页 UTC 参数编解码；`utc_from_bdt` 按 ICD 5.2.4.18 实现三种闰秒情形（含 `DN+2/3` 至 `DN+5/4` 插入窗口跨周连续处理、伸展日 `86400+ΔtLSF−ΔtLS`、`WN_LSF` 模 256）。
- **电离层与 SPP 定位闭环**：ICD 5.2.4.7 Klobuchar 电离层模型（`|φM/π|` 穿刺点纬度比、`A2≥0` 截断、`A4` 钳位 `[72000,172800]`，`iono_slant_delay` 全标签参数）与 TGD 改正；`solve_spp` 用 Gauss-Newton 由伪距解算接收机 ECEF 位置与钟差（每次迭代按当前接收机/卫星钟差精化发射历元、Sagnac 项、PRN 去重、仰角截止、后处理残差 RMS；测试与网页用独立几何飞行时延 + 地球自转旋转正演伪距），另有 URA 映射与均值归一相对加权 DOP（`dop_weighted`）。
- **几何与 DOP**：CGCS2000 椭球、ECEF↔大地坐标（含高轨精度测试）、局部 ENU、方位/仰角/距离、星下点与轨迹采样；4×4 法方程求逆得 GDOP/PDOP/HDOP/VDOP/TDOP，正确处理同仰角环等奇异几何。
- **性能**：`scripts/bench.sh`（release，Apple silicon）单核约 2.1M 星历状态/秒、60 万帧 D1 解码/秒（库为纯 MoonBit，未做底层汇编优化）。

## 验证体系（三层独立证据）

1. **RTKLIB 数值差分（合成 + 真实数据）**
   - 合成：以 RTKLIB `eph2pos()` 最小改造 fork 为 oracle（BSD-2，`vendor/rtklib_ref/`），种子化 20 星 × 5 历元共 100 例，最差位置误差 **3.0e-7 m**、速度 3.2e-4 m/s、钟差 0 s。
   - **真实广播星历**：从 IGS 公开汇总文件 `BRDC00IGS_R`（BKG 公开 HTTPS 镜像，免登录）提取 37 颗真实北斗卫星（GEO 4、IGSO 5、MEO 28）同一历元星历与 BDSA/BDSB 参数生成离线夹具；`moon test` 内由 MoonBit 解析器直接读取 RINEX 文本并与 RTKLIB 对拍 **185 例**（每星 `toe` 前后 ±1800/±3600 s 五个历元）：最差位置差 **1.25e-7 m**、速度 3.0e-4 m/s、钟差 **0 s**。`scripts/conformance.sh` 离线重生成 oracle 期望值，CI 按容差校验跨平台一致性。
2. **独立实现物理层对拍**：按公开 BDS-SIS-ICD-B1I-3.0 规范独立编写参考模型对拍（图 5-2 四级 LFSR 编码全 2048 信息字一致、表 5-2 官方纠错 ROM 对全部 32768 个 15-bit 输入穷尽一致、第 15 页 `X1^1 X2^1 … P1^4 P2^4` 交织公式对 2000 组随机字及全字 2..10 全位置单比特错误恢复一致）；D1 字段位域 39/39、BCH 纠错位置与 gnss-sdr 表交叉核对一致。
3. **回归、负路径与鲁棒性**：110 个 MoonBit 测试（含 README 最小示例包外黑盒测试、负向边界分支测试、900-bit 回归锁、100 组纯随机流 + 450 组合法前导码随机载荷内层解码测试、200/200 随机单比特错误精确恢复原消息、非往返 20 个星历比例因子锁、SPP 非零钟差物理正演验证、RINEX 非有限/非法日期/混 tag 拒绝与 BCH 合法越界 SOW/DN `BadField` 拒绝、跨周与迟到组装恢复、闰秒跨周边界）+ 11 个 NRT 抓取合并离线 Python 单测；差分断言采用 `!(dp <= tol)` NaN 安全判定且位置/速度/钟差/钟漂四维均设容差，CI 校验提交生成测试与 CSV 同步，并对已提交与重编 JS 桥分别做行为与敌意 JS 输入冒烟；GitHub Actions 在 ubuntu 与 macOS 双平台执行 `moon check --deny-warn` 与 `moon test`，Linux 额外执行 JS 后端测试（`src/bds` 与 `webapi`）并构建浏览器 JS 桥做 Node 冒烟。

## 交付形态与演示

- **mooncakes 库**：`yydawx/moonsat@0.11.1`（Apache-2.0，要求 `moonc >= 1.0.0-rc3`，`moon add yydawx/moonsat@0.11.1` 直接引用；`.moonignore` 排除展示截图与 `build/`、`__pycache__/`、`*.pyc` 本地产物，保证发布包纯净）。
- **CLI 工具**：`cmd/decode`（D1 hex 端到端解码与重编码核验）、`cmd/rinex`（RINEX 解析与单星轨迹）、`cmd/spp`（定位闭环演示）、`cmd/demo`（真实 37 星轨迹/天顶图 SVG 与 DOP 表）、`cmd/bench`。
- **网页 demo**：`web/` 零第三方前端依赖，已部署至 GitHub Pages（<https://yydawx.github.io/moonsat/>），也可本地 `./scripts/serve_web.sh` 运行：
  - 近实时北斗星下点轨迹（GitHub Actions 按小时计划从 BKG IGS `nrt` 按站合并刷新并按钟面周半周归一做龄期过滤——受 GitHub cron 调度延迟/跳过影响，以页面标注的实际抓取时间为准；打开自动播放且跨午夜连续推进，支持 1× 实时跟随当前 BDT 时刻与加速回放切换，轨道点/DOP 由 MoonBit 按显示时刻实时计算；`brdc_latest.rnx` 拉取失败回退内嵌样本时明确标注「非实时回退」）；
  - 北京天顶图与 GDOP 时间轴，切换截止仰角即时重算 DOP；
  - **实时 SPP 卡片**：浏览器内由 MoonBit 用真实星历与真实 Klobuchar 参数正演伪距，并在同一伪距上对比有/无电离层改正的 3D 定位误差（城市、仰角、噪声可调）；
  - **现场解码**（支持显式 PRN 输入，GEO 帧按 GEO 特殊旋转计算）与 **D1 位级帧浏览器 + 解交织可视化**（字段原始值在归一化位流上按有无符号正确提取、位号明示为数据序）：`webapi` 经 MoonBit JS 后端编译为 ESM，页面上的解码/轨道/定位都是浏览器内真实计算而非预渲染。

## 参考与合规说明

- 标准依据：《北斗卫星导航系统空间信号接口控制文件 公开服务信号 B1I（3.0 版）》（BDS-SIS-ICD-B1I-3.0，2019-02，beidou.gov.cn 公开）。
- 数值 oracle：RTKLIB `eph2pos()`（BSD-2-Clause，T. Takasu），`vendor/rtklib_ref/` 保留原许可证并以 `[moonsat]` 标注改动，仅用于测试。
- 交叉核对：gnss-sdr 的 D1/D2 字段位置表（GPL-3.0，仅核对公开规范位位置，未复制其代码）与官方 ICD 表 5-2/图 5-2/5.1.3 公式独立参考模型对拍。早期版本曾对照 SignalSim 公开源码约定做交叉验证；因其未附开源许可证，自 `0.11.1` 起已彻底删除相关移植代码并改为纯 ICD 规范独立参考模型（详见 `docs/conformance.md` 溯源说明）。
- 真实星历数据来源：IGS（International GNSS Service）每日广播星历汇总产品（BKG 镜像分发），仓库仅提交 37 条北斗记录与必要的几行电离层头作离线夹具，遵循 IGS 数据使用政策。
- 项目许可证：Apache-2.0。

## 与完整接收机相比的简化与边界

- 不做信号层（射频捕获、跟踪、NH 二次编码与极性判决），以导航比特流或星历参数为输入；公开渠道未检索到可自由下载的真实 B1I 空口采样比特，物理层以独立实现对拍验证（这是当前唯一保留为 ◐ 的里程碑项）。BCH(15,11) 是单纠错完备码，多比特错误会误纠而非报不可纠。
- RINEX 读取验证的是"已解码星历参数 → 轨道 → 定位"链路，不等同于真实空口比特解码。
- D2 电文仅实现子帧 1 基本导航，子帧 2–4（完好性/差分改正）与子帧 5（电离层格网、历书、系统时间偏移）为明确边界；子帧 5 扩展历书/健康页的本页解码按本页 AmID 判定，广播流中的 `AmEpID="11"` 门控交由调用方判断。
- 不做精密星历/RTK/PPP 与 RINEX 写回（其他系统星座的星历常量未接入，接口聚焦 BDS）。

## 交付与复现

```bash
moon test                 # 110 个测试（含 185 例真实星历、100 例合成差分、全 32768 字 BCH 纠错对拍）
python3 scripts/test_fetch_nrt_bds.py  # 11 个 NRT 抓取离线单测（无网络）
./scripts/conformance.sh  # 用 C oracle 重生成全部差分夹具并测试（离线，需 cc）
moon run cmd/rinex -- 6   # 真实 RINEX 单星（C06 IGSO）轨迹与北京可见性
moon run cmd/decode       # D1 电文端到端解码
./scripts/serve_web.sh    # 本地网页 demo http://127.0.0.1:8765（或在线 https://yydawx.github.io/moonsat/）
```

## 里程碑记录（十二月赛）

- M0 `v0.0.1`：星历→轨道/钟差，RTKLIB 差分对拍（100 例）。
- M1 `v0.1.0`：B1I D1 解码（BCH、解交织、字段、编码器往返）。
- M2 `v0.2.0`：几何/DOP/可见性 + SVG 演示。
- M3（持续）`v0.2.0` 起：物理层独立交叉验证（初审反馈后于 `v0.2.1` 修复并强化 11+11 语义测试；`v0.11.1` 起改为纯 ICD 规范独立参考模型，不再使用未附开源许可证的第三方模拟器代码）；真实广播星历参数对拍在 M11 完成。
- `v0.3.0`–`v0.5.2`：流式组装、选择器、金标准+fuzz、浏览器内 MoonBit→JS 现场解码与解交织可视化、BDS-3 GEO PRN、性能基准、溢出守卫与高轨精度复核。
- M7–M8 `v0.6.0`–`v0.7.0`：Klobuchar 电离层 + SPP 定位闭环；历书页、URA、健康位与加权 DOP。
- M9–M10 `v0.8.0`–`v0.9.0`：UTC 参数页与闰秒三情形换算、扩展历书页（卫星 31–63）、健康感知选星；D2（GEO）子帧 1 解码与组装。
- M11 `v0.10.2`：RINEX 3 读取、185 例真实 IGS BRDC 星历对拍、历书健康页与 WNa；真实北斗星座 + 浏览器 SPP demo 并上线 GitHub Pages。
- 验收前加固 `v0.10.3`：系统代码审查后修复 D1/D2 `π·2^-43` 比例常数笔误、SPP 发射历元迭代模型与自洽正演盲区、`wrap_tk` 全模归一与历书多周计算、公开字段解码契约/字段表可变引用泄漏、组装器迟到连锁丢组、RINEX 非有限/越界与电离层混 tag、差分 NaN 免疫与钟漂漏测、生成物/CI 门禁缺口，以及网页 GEO PRN 解码、跨午夜回跳、回退来源误标与帧浏览器原始值显示错误。
- 合规与验收收尾 `v0.11.1`：物理层对拍改为纯 ICD 规范独立参考模型（全 32768 个 15-bit 字穷尽对拍，删除无开源许可证第三方模拟器代码）；明确并强制 `moonc >= 1.0.0-rc3`；README 最小示例纳入包外黑盒测试；CI 增加显式 `moon build`、release 测试、`wasm-gc` 测试与 `moonc` 版本门禁；`.moonignore` 排除 `build/` 与 Python 缓存使 mooncakes 包不含二进制/`.pyc`；命令行 SVG 改浅色底；`docs/submission.md` 按官方 9 条验收标准逐项对照；测试达 110 个 MoonBit + 11 个离线 Python 单测（`src/bds` 行覆盖率 94.85%）。
- 破坏性 API 清理 `v0.11.0`（项目初期统一契约，去掉兼容包装）：公开子帧解码器统一吃原始发射帧（内部归一化、私有 `*_norm` 热路径），删除过渡 `*_raw` 包装；`RinexNav.iodc` 更名 `aodc`；`select_rinex_by_prn` 按跨周安全 `toe` 距离选星并支持 `healthy_only~`；`healthy_only` 与 `iono_slant_delay` 改标签参数；`BitVec`/组装器改 `pub struct` 外部只读；Web 桥收敛为 6 个导出（`decodeJson(hex, prn)`/`trackJson(hex, prn)`）并补齐严格 JS 边界类型校验（敌意 `undefined`/字符串/小数/缺参全部返回合法 `ok:false` JSON 不抛错）；测试达 100 个 MoonBit + 11 个离线 Python 单测。
