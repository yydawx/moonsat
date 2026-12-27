# moonsat

**纯 MoonBit 实现的北斗（BDS）导航电文、广播星历与单点定位工具链 —— 从电文比特一路算到卫星轨道与接收机位置。**

[![CI](https://github.com/yydawx/moonsat/actions/workflows/ci.yml/badge.svg)](https://github.com/yydawx/moonsat/actions/workflows/ci.yml)
[![Pages](https://github.com/yydawx/moonsat/actions/workflows/pages.yml/badge.svg)](https://yydawx.github.io/moonsat/)
[![mooncakes](https://img.shields.io/badge/mooncakes-yydawx%2Fmoonsat%400.11.1-3f7cf7)](https://mooncakes.io/docs/yydawx/moonsat)
[![license](https://img.shields.io/badge/license-Apache--2.0-f5a04b)](LICENSE)

- **在线 Demo（GitHub Pages，近实时星历 + 打开自动播放）**：<https://yydawx.github.io/moonsat/>
- **mooncakes 包**：`yydawx/moonsat@0.11.1` · <https://mooncakes.io/docs/yydawx/moonsat>
- **零第三方依赖**：库代码全部纯 MoonBit，仅用标准库；C 只出现在测试 oracle（RTKLIB `eph2pos` 最小改造 fork，BSD-2）。

## 概览

`moonsat` 覆盖北斗 B1I 导航数据的完整链路：

`B1I D1/D2 比特流 → BCH 纠错与解交织 → 星历/钟差/电离层/历书/UTC 参数 → CGCS2000 轨道与钟差 → 可见性/DOP/单点定位（SPP）`

支持输入 RINEX 3.x 广播星历文件或内存参数，也支持流式子帧组装；核心算法同样编译为 JS 跑在网页里做实时解码与定位演示。

## 验证强度（独立参考模型与规范表核对 + 真实数据）

| 验证对象 | 方法与规模 | 结果 |
|---|---|---|
| 合成星历轨道/钟差 | 与 RTKLIB `eph2pos` oracle 差分（20 星 × 5 历元） | 100 例最差位置差 **3.0e-7 m**，钟差 0 s |
| **真实广播星历（IGS BRDC）** | 37 颗真实北斗（GEO/IGSO/MEO）× 5 历元共 **185 例**与 RTKLIB 对拍，经 RINEX 文本端到端解析 | 最差位置差 **1.25e-7 m**、速度 3.0e-4 m/s、钟差 **0 s** |
| D1 物理层编码/纠错/交织 | 按 ICD 5.1.3 图 5-2 LFSR 电路、表 5-2 纠错 ROM 与第 15 页 30-bit 交织公式的独立参考模型对拍 | 全 **32768/32768** 个 15-bit 字 syndrome/纠错一致；编码 **2048/2048**、交织 **2000/2000** 与全位置单比特恢复一致 |
| 测试覆盖与示例可运行 | `moon test --enable-coverage` 行覆盖率；README 最小示例包外黑盒测试 | 核心库 `src/bds` **94.85%**、`webapi` **92.49%**；README 示例随 `moon test` 实际编译运行 |
| 字段位域与 BCH 纠错表 | 与 gnss-sdr `Beidou_DNAV.h` / `decode_word` 交叉核对 | D1 字段 **39/39**、BCH 纠错表 **15/15** 一致 |

详见 [docs/conformance.md](docs/conformance.md)。

## 功能截图（浅色主题网页 demo）

<table>
  <tr>
    <td><img src="https://raw.githubusercontent.com/yydawx/moonsat/main/demo/web_map.png" width="440" alt="真实北斗星下点轨迹"/><br/><sub><b>真实北斗 37 星 24h 星下点</b>：橙色 GEO 定点、深蓝 IGSO「8」字、浅蓝 MEO，数据来自 IGS BRDC 并由 MoonBit 计算</sub></td>
    <td><img src="https://raw.githubusercontent.com/yydawx/moonsat/main/demo/web_sky.png" width="440" alt="北京天顶图与 DOP"/><br/><sub><b>北京天顶图 &amp; DOP</b>：切换截止仰角（0°/5°/10°）可见星数与 GDOP/HDOP/VDOP 实时联动</sub></td>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/yydawx/moonsat/main/demo/web_spp.png" width="440" alt="实时单点定位 SPP"/><br/><sub><b>实时单点定位（SPP）</b>：同一份伪距对比有无 Klobuchar 电离层改正的定位误差（示意截图；零噪声下改正后亚毫米级、忽略电离层数米误差，实时数值随当前星历与时刻变化）</sub></td>
    <td><img src="https://raw.githubusercontent.com/yydawx/moonsat/main/demo/web_decode.png" width="440" alt="浏览器内现场解码 D1"/><br/><sub><b>现场解码</b>：粘贴任意 900-bit D1 电文，浏览器里的 MoonBit（JS 后端）现场 BCH 纠错、解交织与算轨道</sub></td>
  </tr>
</table>

## 快速开始

要求：`moonc >= 1.0.0-rc3`（CI 有版本门禁断言，发布前在 `v1.0.0-rc3+59b6157b9` 实测通过）。作为依赖使用：

```bash
moon add yydawx/moonsat@0.11.1
```

本地开发与本仓库 CLI：

```bash
moon test                     # 110 个测试（含 185 例真实星历对拍、100 例合成差分、全 32768 个 15-bit 字 BCH 纠错 ROM 对拍、README 示例黑盒测试与 fuzz）
python3 scripts/test_fetch_nrt_bds.py  # 11 个 NRT 抓取合并离线单测（无网络）
./scripts/conformance.sh      # 用 RTKLIB C oracle 重生成全部差分夹具并跑测试（需 cc）

moon run cmd/decode           # 900-bit D1 hex → 字段 → 星历 → ECEF 位置/速度/钟差 + 位精确重编码报告
moon run cmd/rinex            # 解析内置真实 RINEX 星历：37 星概览 + Klobuchar 电离层延迟
moon run cmd/rinex -- 6       # 单星（C06 IGSO）多历元 ECEF/经纬度/北京方位仰角
moon run cmd/spp              # 合成伪距 SPP 定位演示（含/不含电离层改正）
./scripts/bench.sh            # release 性能基准

./scripts/serve_web.sh        # 本地网页 demo：http://127.0.0.1:8765
./scripts/gen_web.sh          # 由 MoonBit 重新生成 web/data.js
./scripts/build_web_bridge.sh # 由 MoonBit 重新编译 web/moonsat.js 并做 Node 冒烟
```

轨道计算最小示例（先在包的 `moon.pkg` 中导入 `"yydawx/moonsat/src/bds" @bds`）：

```moonbit
let eph : @bds.Ephemeris = {
  prn: 11, a: 27906.1e3, ecc: 0.0002, i0: 0.96, omega0: 1.2, omega: 0.5,
  m0: 0.3, delta_n: 1.0e-10, omega_dot: -2.6e-9, i_dot: 1.0e-11,
  cuc: 1.0e-6, cus: 1.0e-6, crc: 200.0, crs: 200.0, cic: 1.0e-6, cis: 1.0e-6,
  toe: 3600.0, toes: 3600.0, toc: 3600.0, af0: 1.0e-5, af1: 0.0, af2: 0.0,
}
let st = @bds.satellite_state(eph, 3600.0)   // st.x/y/z 为 ECEF 位置 (m)，st.vx/vy/vz 为速度 (m/s)，st.clock_bias 为钟差 (s)
```

这段示例由包外黑盒测试 `src/bds/readme_example_test.mbt` 逐字同步，随 `moon test` 在 CI 实际编译运行。

## 核心模块与用法

全部公开接口位于 `yydawx/moonsat/src/bds`（包名别名 `@bds`）。`0.11.0` 为破坏性清理版：公开子帧解码统一吃原始发射帧、`iono_slant_delay` 与 `healthy_only` 使用标签参数、`RinexNav.aodc` 命名统一，`BitVec`/组装器外部只读不可字面量构造；Web 桥导出 6 个函数，`decodeJson(hex, prn)`/`trackJson(hex, prn)` 显式传 PRN。迁移细节见 [CHANGELOG.md](CHANGELOG.md)：

### 1. B1I D1 电文与流式组装

- 前导码同步（`split_subframes` 先验证候选 300-bit 归一化与头部再跳帧，避免噪声伪前导丢真帧）、BCH(15,11,1) 单比特纠错（BCH 为 t=1 完备码，多比特错误会被误纠而不报不可纠）、**11+11 顺序分组再交织**的正确解交织（先恢复数据序再读字段）。
- `decode_d1` / `encode_d1` 全字段往返；`0.11.0` 起所有公开子帧/头部解码器（`decode_header`、`decode_sf1/2/3`、`decode_d2_header`）统一接收原始发射子帧并内部归一化（与 `decode_d1`/`decode_utc_params` 一致），越界 SOW（`≥604800`）或越界 DN（`0..6` 外）返回 `BadField`；`FieldSpec` 位号为归一化数据序位号且返回副本。
- `D1Assembler::push` 流式喂原始子帧，按 6 s SOW 步进与周内范围校验组装（乱序、断点重置、跨周、三槽失配时保留最大相容子帧组，单个迟到子帧不连锁丢相邻有效组）。
- `select_ephemeris` 按半周归一距离选**与查询时刻最接近 `toe`** 的星历（`t_abs` 为绝对 BDT 秒，可在 `max_age` 内选到略超前的 `toe`）；`select_ephemeris_ex(msgs, t_abs, max_age, healthy_only=true)` 的标签参数 `healthy_only~` 默认为 `false`，设 `true` 时跳过 `SatH1` 不健康卫星。

### 2. 星历轨道、RINEX 与历书

- `satellite_state` / `satellite_position`：Kepler 牛顿迭代（容差 1e-12，非收敛/非法 `a` 返回零哨兵）、谐波摄动、相对论钟差、ICD 半周模归一（`toe/toc` 为 SOW，查询 `t` 传 SOW 或绝对 BDT 秒均可；半周折返点后 1 ms 内差分速度不保证连续）、1 ms 前向差分速度；GEO 按 ICD 特殊旋转（PRN 1..5 与 59..63，`satellite_state_ex` 可显式覆盖）。
- **RINEX 3.x 读取**：`parse_rinex_nav(text)` 提取全部 `C` 记录为 `RinexNav`（含 `Ephemeris`、URA 米值、`healthy`（SatH1==0）、TGD1/2 秒值；拒绝 `NaN`/`Inf`、非法日历/PRN、`sqrt_a≤2500` 与越界偏心率；`aodc` 字段为 BDS `AODC`），`parse_rinex_iono` 按 Time Mark + SV ID tag 配对读取 `BDSA/BDSB`（tag 冲突不混组返回 `None`，tag 缺失时回退无标签对；多时间窗组时取首个匹配对），`civil_to_bdt` 做 BDT 民用时间↔周/周内秒换算，`select_rinex_by_prn(recs, t_abs, healthy_only=false)` 按半周归一 `toe` 距离（绝对 BDT `t_abs`，跨周锚定到各记录钟面周）去重挑星，`healthy_only=true` 时只保留健康星。`sample_rinex_text()` 提供内置的真实 IGS BRDC 摘录。
- **历书**：`decode_almanac` / `encode_almanac` 覆盖卫星 1..30 及扩展页（子帧 5 页 11–23，AmID 表 5-13）的 31..63；`almanac_position`（同周 `t`）与 `almanac_position_w`（给定绝对 BDT 秒与 `WNa` 周基准）按 ICD 表 5-15 推算粗轨。
- **历书健康页与 WNa**：`decode_almanac_health` 解析子帧 5 第 7 页（Hea1..19）、第 8 页（Hea20..30 + `WNa` + `toa2`）和第 24 页（扩展 Hea，表 5-17）；`hea_b1i_usable` 按表 5-16 判断 B1I 可用性。

### 3. UTC 时间同步、D2（GEO）电文

- **UTC 参数页**：`decode_utc_params` / `encode_utc_params`（子帧 5 第 10 页），`utc_from_bdt(params, week, sow)` 按 ICD 5.2.4.18 实现三种闰秒情形换算（含 `DN + 2/3` 到 `DN + 5/4` 插入窗口与 `WN_LSF` 模 256）。
- **D2 子帧 1（GEO 星历）**：D2 与 D1 共用字级 BCH/交织；`decode_d2_sf1` 把第 1..10 页连续周期（跨页 MSB/LSB 拼接字段，如 a1/Cuc/e/Cic/i0/Ω̇/ω）解码为 `D1Message`，直接复用星历/轨道链路；`D2Assembler` 支持流式页周期收集（页号 +1、SOW +3 s 校验，断点重启）。

### 4. 几何、DOP、电离层与 SPP

- CGCS2000 椭球换算、ECEF↔大地坐标、局部 ENU、方位/仰角/距离；`dop` / `dop_weighted`（无量纲加权 DOP，权重按均值归一，可用 `1/URA²` 表达相对权重且尺度不变）与 `ura_from_index`（表 5-4）。
- `IonoModel::from_d1` / RINEX `BDSA/BDSB` 电离层模型，`iono_slant_delay(m, lat=..., lon=..., az=..., el=..., t_sow=...)`（全标签参数防角度互换）实现 ICD 5.2.4.7 穿刺点 Klobuchar 模型（含 `|φM/π|` 绝对值、A2 截断、A4 钳位；`t` 按模 86400 地方时字面值判余弦窗）。
- `solve_spp(obs, ephs, t, iono, min_el)`：Gauss-Newton 最小二乘单点定位（每次迭代按当前接收机/卫星钟差精化发射历元并重算卫星位置与钟差、Sagnac 地球自转项、`dts - TGD` 卫星钟差、可选电离层改正、仰角截止、PRN 去重与残差 RMS；`t` 为真实 BDT 接收时刻，粗差阈值判断由调用方参考 `rms` 进行）。

## 网页 demo

- **在线访问**：<https://yydawx.github.io/moonsat/>（GitHub Pages，零第三方前端依赖，计划每小时刷新星历；GitHub 托管 cron 可能延迟或跳过，页面显式标注实际抓取时间与 `toe` 范围）
- **本地运行**：`python3 scripts/fetch_nrt_bds.py`（可选，拉取最新近实时星历到 `web/`）后 `./scripts/serve_web.sh`（绑定 `127.0.0.1:8765`）打开 `http://127.0.0.1:8765`
- **实时与回放**：默认打开即自动播放——从当前 BDT 时刻出发以 300× 加速播放（跨午夜连续进入下一日），可切换 `1× 实时跟随此刻`、`60×`、`900×`，或点「回到此刻」对齐真实时间。轨道点、拖尾、天顶图当前位置和 DOP 都由浏览器内的 MoonBit 按显示时刻实时计算，暂停时不做后台 SPP 重算。
- **数据时间标注**：时钟卡标注「当前显示时刻（BDT 日期时间 + 周号/SOW）」与「星历数据时间（`toe` 范围、最新 `toc`、抓取更新时间与来源）」；地图下方标注当前显示时刻与 `toe`/`toc` 范围；SPP 卡片单独标注解算时刻。
- **近实时星历来源**：GitHub Actions 按小时计划从 BKG 公开的 IGS `nrt` 小时目录按站合并北斗小时 RINEX 文件（优先 `_CN`、缺站补 `_MN`），按 PRN 取最新钟面历元并按钟面周半周归一 `toe` 做龄期过滤（`|toe − 当前时刻| ≤ 6 小时`），电离层按相同 Time Mark + SV ID tag 配对，新鲜星数 ≥25 且 GEO ≥3 才覆盖打包文件（`--allow-stale` 不满足时保留仓库快照）；浏览器拉取/解析 `brdc_latest.rnx` 失败时回退到代码内嵌的 2026-12-18 固定样本并明确标注「非实时回退」，单元测试夹具保持固定。
- 页面卡片：
  1. **实时星下点轨迹**：近实时北斗星座按 GEO（橙）/ IGSO（深蓝「8」字）/ MEO（浅蓝）着色，悬停显示实时高度与时刻；打开即自动播放。
  2. **天顶图 & GDOP**：北京观测点天顶图、当日 24 h GDOP 曲线与当前 DOP；切换截止仰角由 MoonBit 即时重算。
  3. **实时单点定位（SPP）**：6 个城市预设或可填经纬度、仰角截止、伪距噪声可选，浏览器内用 MoonBit `solve_spp` 同伪距对比有无电离层改正的 3D 误差。
  4. **现场解码**：`webapi` 编译为 ESM（`web/moonsat.js`），任意 900-bit D1 电文在浏览器内完成解码、星历与 24 h 轨迹叠加。
  5. **D1 帧浏览器 + 解交织可视化**：39 个字段的位级布局、原始值→物理量、BCH 校验位与字 2 的 `11+11` 交织/解交织对照。

命令行 SVG 产物（与网页同源的真实星座）由 `./scripts/gen_demo.sh` 生成：

| 星下点轨迹（24 h，CGCS2000） | 北京天顶图（8 h） |
|---|---|
| ![星下点轨迹 SVG](https://raw.githubusercontent.com/yydawx/moonsat/main/demo/ground_track.svg) | ![天顶图 SVG](https://raw.githubusercontent.com/yydawx/moonsat/main/demo/skyplot.svg) |

## 性能基准

`./scripts/bench.sh`（release，Apple silicon，单核）：

| 工作负载 | 吞吐 |
|---|---|
| 轨道状态（位置+速度+钟差） | ~2.1M states/s |
| D1 整帧解码（900 bit） | ~600k frames/s |
| BCH(15,11) 编码 | ~430M words/s |

## 里程碑

| 里程碑 | 内容 | 状态 |
|---|---|---|
| M0–M2 | 星历→轨道/钟差（RTKLIB 对拍）、B1I D1 解码（BCH+11+11 解交织+编码器往返）、几何/DOP/SVG | ✅ |
| M3 | 物理层规范参考模型对拍（ICD LFSR/纠错 ROM/交织公式）；真实广播星历参数对拍（M11 补齐）；真实空口比特采样仍开放 | ◐ |
| M4–M5 | 流式组装器、星历选择器、金标准帧+fuzz；浏览器内 MoonBit→JS 现场解码 | ✅ |
| M6–M8 | BDS-3 GEO PRN 59–63、解交织可视化、性能基准、Klobuchar+SPP、历书/URA/健康位/加权 DOP | ✅ |
| M9–M10 | UTC 参数页与闰秒换算、扩展历书页 31–63、健康感知选星；D2 子帧 1 电文解码与组装 | ✅ |
| M11 | RINEX 3 NAV 读取、185 例真实 IGS BRDC 星历对拍、历书健康页/WNa；真实北斗星座与 SPP 网页 demo、GitHub Pages | ✅ |
| M12 | 近实时星历（BKG IGS nrt 小时合并 + 龄期过滤）定时刷新 Pages，网页默认自动播放/1× 实时跟随与显式数据时间标注 | ✅ |

## 边界与非目标（诚实声明）

- **物理层比特输入**：不做信号层捕获/跟踪与 NH 二次编码解扩；公开渠道未检索到真实 B1I 空口采样比特，物理层编码约定由 ICD 5.1.3 图 5-2 LFSR、表 5-2 纠错 ROM 与交织公式独立参考模型对拍及金标准帧回归保证。RINEX 是已解码的广播星历参数（用于验证参数→轨道→定位链路），不等同于原始空中比特。BCH(15,11) 为单纠错完备码，2 bit 及以上错误会被误纠到最近码字（规范本身限制，非检错码）。
- **D2 覆盖范围**：实现子帧 1 基本导航（星历/钟差/电离层），子帧 2–4（完好性/差分）与子帧 5（电离层格网/历书/时间偏移）未实现。
- 不做精密星历/PPP/RTK；广播星历本身为米级精度等级。历书扩展页页 24 与扩展历书页解码按本页 AmID 直接判定，广播流里的 `AmEpID="11"` 门控由调用方负责。

## English Summary

`moonsat` is a dependency-free, pure-MoonBit library for BeiDou B1I satellite navigation:

- **D1 & D2 (GEO SF1) decoding**: BCH(15,11) error correction with the ICD 11+11 grouping interleaving, field extraction, encoders and streaming assemblers (`D1Assembler`, `D2Assembler`), plus ephemeris selection with optional health filtering.
- **Orbit & clock**: Kepler + harmonic perturbations + relativity, ICD half-week normalisation and GEO rotation (PRN 1..5 and BDS-3 GEO 59..63), verified against a fork of RTKLIB `eph2pos()` (3.0e-7 m worst on 100 synthetic cases, **1.25e-7 m worst on 185 real IGS BRDC ephemeris cases**).
- **RINEX 3 NAV reader**: `parse_rinex_nav`, `parse_rinex_iono` (BDSA/BDSB Klobuchar), `civil_to_bdt`, `select_rinex_by_prn`; a real 37-satellite IGS BRDC BDS excerpt is bundled as `sample_rinex_text()`.
- **Protocol extras**: almanac pages (satellites 1..63) and coarse orbits (WNa-aware `almanac_position_w`), health pages (SF5 p7/p8/p24), URA bounds, UTC parameter page and BDT→UTC leap-second conversion.
- **Geometry, DOP and positioning**: CGCS2000 transformations, look angles, (weighted) DOP, Klobuchar ionosphere model and Gauss-Newton single point positioning (`solve_spp`).
- **Web demo**: static page (`web/`) where MoonBit compiled to JavaScript performs live D1 decoding and SPP positioning in the browser.

Requires `moonc >= 1.0.0-rc3`. Install from mooncakes with `moon add yydawx/moonsat@0.11.1`; run `moon test` for the full test and differential suite (110 MoonBit tests plus 11 offline Python unit tests). Physical-layer coding is cross-checked against standalone reference models derived solely from BDS-SIS-ICD-B1I-3.0 (Fig. 5-2 LFSR, Table 5-2 ROM and the 30-bit interleave formula).

## 更多文档与引用

- 设计与架构：[docs/design.md](docs/design.md) · 验证方法学：[docs/conformance.md](docs/conformance.md)
- 申报书：[docs/proposal.md](docs/proposal.md) · 验收对照：[docs/submission.md](docs/submission.md) · 演示脚本：[docs/demo-script.md](docs/demo-script.md)
- BDS B1I SIS ICD 3.0（2019-02）：<http://www.beidou.gov.cn/xt/gfxz/201902/P020190227592987952674.pdf>
- RTKLIB：<https://github.com/tomojitakasu/RTKLIB> · gnss-sdr：<https://github.com/gnss-sdr/gnss-sdr>

## License and attribution

- 本项目：**Apache-2.0**（见根目录 `LICENSE`）。
- `vendor/rtklib_ref`：RTKLIB `eph2pos()` 最小改造 fork，BSD-2-Clause，Copyright (c) 2007-2021 T. Takasu，许可证见 `vendor/rtklib_ref/LICENSE.rtklib`，改动处以 `[moonsat]` 标注。
- 位域交叉核对参考 gnss-sdr（GPL-3.0，仅读取公开字段位置表核对 ICD 位号，未复制其代码）；物理层编码对拍模型全部按公开 BDS-SIS-ICD-B1I-3.0 规范公式与表格独立编写。
- 溯源说明：早期开发曾查阅 SignalSim（仓库未附开源许可证，标注 `Copyright (C) 2020-2029 by Jun Mo, All rights reserved`）的公开编码约定做交叉核对；自 `0.11.1` 起测试已改为纯 ICD 独立参考模型，仓库不包含任何 SignalSim 移植代码。
- 真实星历测试样本（`testdata/rinex_bds_sample.rnx`）来自 **IGS 国际 GNSS 服务**公开每日广播星历汇总文件 `BRDC00IGS_R`（经德国联邦测绘与地理信息局 BKG 公开 HTTPS 镜像 `igs.bkg.bund.de` 获取），仅截取其中 37 条北斗记录与头部长度用于离线测试与演示，使用请遵循 IGS 数据政策。
