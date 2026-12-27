# 参赛与验收说明（2026 MoonBit 黑客松 · 十二月赛）

官方流程：报名申报 → 资格审核（已通过初审） → 集中开发 → 项目验收（以 2026-12-31 23:59 仓库快照为准） → 季度评选。
本文件把十二月赛官方验收 9 条逐项对应到本仓库现成材料与可复核命令，便于验收复核。

- 赛事主页：<https://moonbitlang.github.io/Hackathon2026/>
- GitHub 仓库：<https://github.com/yydawx/moonsat>
- 在线演示（GitHub Pages，点开即看）：<https://yydawx.github.io/moonsat/>
- mooncakes 包：<https://mooncakes.io/docs/yydawx/moonsat>（`yydawx/moonsat@0.11.1`）

## 十二月赛验收 9 条标准对照

| # | 官方验收标准 | 本仓库对应材料与实测证据 |
|---|---|---|
| 1 | MoonBit 为主要实现语言，`moonc` 版本不低于 `1.0.0-rc3` | 核心库 `src/bds/`、网页桥 `webapi/`、全部 `cmd/*` 共 51 个 `.mbt` 纯 MoonBit（核心仅用标准库，零第三方依赖）；C 仅存在于测试 oracle `vendor/rtklib_ref`（BSD-2），Python/JS 仅用于离线夹具脚本与网页壳。CI（`.github/workflows/ci.yml`）两个 job 均带 `moonc >= 1.0.0-rc3` 强制版本断言步骤；当前 CI 与本地验证工具链均为 **`moonc v1.0.0-rc3+59b6157b9 (2026-12-22)`**，已在 native / js / wasm / wasm-gc 后端实测通过。 |
| 2 | GitHub 仓库公开可访问，提交记录清晰 | <https://github.com/yydawx/moonsat> 为 `PUBLIC`、默认分支 `main`；约定式线性提交（`feat` / `fix` / `refactor!` / `ci` / `chore(release)` 等），tag `v0.0.1` 至 `v0.11.1` 连续完整；根目录 `LICENSE` 被 GitHub 自动识别为 Apache-2.0；`ci` 与 `pages` 徽章见 README 顶部。 |
| 3 | 源代码结构清晰，能够完成声明的核心功能 | `src/bds/`（20 个模块源文件：BCH/位向量/字段/编码器/流式组装/D2/RINEX/轨道/钟差/历书/健康页/UTC/电离层/几何/DOP/SPP）、`webapi/`（6 个浏览器 ESM 导出 + JS 边界严格校验）、`cmd/{decode,rinex,spp,demo,web,bench}`（CLI 与演示生成器）、`vendor/rtklib_ref/`（差分测试 oracle）、`testdata/`（离线夹具）、`docs/`（设计/验证/验收/演示文档）。核心链路 `B1I D1/D2 电文 → BCH+11+11 解交织 → 星历/钟差/电离层/历书/UTC → CGCS2000 轨道与钟差 → 可见性/DOP/SPP` 完整实现：185 例真实 IGS BRDC 星历与 RTKLIB `eph2pos` 对拍最差位置差 **1.25e-7 m**、钟差差 **0 s**，100 例合成差分最差 **3.05e-7 m**。 |
| 4 | 提供 README，说明项目目标、安装方式、使用方法和示例，并可复现 | [README.md](../README.md) 包含目标与链路概览、验证强度表、浅色主题功能截图、安装（要求 `moonc >= 1.0.0-rc3` + `moon add yydawx/moonsat@0.11.1`）、本地开发与 CLI 用法、最小轨道示例、核心模块 API 说明、网页 demo、性能、非目标边界与英文摘要。最小轨道示例由包外黑盒测试 `src/bds/readme_example_test.mbt` 逐字同步编译运行，不会随 API 漂移失效。差分 CSV 复现经 `scripts/conformance.sh` 重生成后由 `scripts/check_reproducible.py` 按容差比对（NaN 判失败）。 |
| 5 | 使用持续集成工具并且覆盖检查、构建、测试流程 | `.github/workflows/ci.yml`：① `test` job 在 `ubuntu-latest` + `macos-latest` 执行 `moon version --all` 与 `moonc >= 1.0.0-rc3` 断言、`moon update`、`moon check --deny-warn`（检查）、`moon build`（构建）、`moon test`（测试），Linux 另跑 `moon test --release`、11 个 Python 单测、`check_fixtures_sync.py` 同步门禁、已提交与重编浏览器 JS 桥两次 Node 冒烟（含敌意 JS 输入拒绝）、JS 后端测试（`src/bds` 与 `webapi`）、`wasm-gc` 后端测试；② `conformance` job 在 Linux 用 `cc` 重编 RTKLIB C oracle 并重生成差分夹具后测试并做容差复现校验。另 `pages.yml` 拆分最小权限 `build` / `deploy` 自动发布网页并定时刷新近实时星历。 |
| 6 | 提供至少一个可运行示例或最小使用样例 | CLI 示例（均实测退出码 0）：`moon run cmd/decode`（D1 hex 解码+轨道+位精确重编码）、`moon run cmd/rinex`（真实 37 星 RINEX 概览+Klobuchar）、`moon run cmd/rinex -- 6`（单星多历元位置与仰角）、`moon run cmd/spp`（合成伪距 SPP 有/无电离层对比）；库调用最小示例见 README「快速开始」与黑盒测试 `src/bds/readme_example_test.mbt`；网页示例 <https://yydawx.github.io/moonsat/> 点开即用。 |
| 7 | 提供完整测试，覆盖核心功能路径 | `moon test` 共 **110 个 MoonBit 测试**（`src/bds` 104 + `webapi` 6，全部 110 个在 native 与 JS 后端运行通过，`wasm-gc` 下 `src/bds` 104 个通过），外加 **11 个离线 Python 单测**。覆盖链路：BCH 全空间纠错（含按 ICD 表 5-2 ROM 对全部 32768 个 15-bit 输入穷尽对拍）、11+11 解交织与编码往返、流式组装乱序/迟到/断序/跨周恢复、D2 十页周期、RINEX 合法/非法日历/非有限值/混 tag/截断拒绝、星历/钟差/电离层/历书（1..63）/健康页/UTC 闰秒三情形、轨道 GEO/IGSO/MEO 与 185 例真实星历对拍、几何/DOP/SPP 非零钟差物理正演、JS 桥 6 导出与敌意输入。实测行覆盖率（`moon test --enable-coverage` 后 `moon coverage report -f full_summary`）：核心库 **`src/bds` 94.85%**（1344/1417）、**`webapi` 92.49%**（308/333），剩余未覆盖主要为 BCH 完备码语义下不可达的 `BchUncorrectable` 防御分支等。 |
| 8 | 发布到 mooncakes.io | <https://mooncakes.io/docs/yydawx/moonsat>，当前发布 `yydawx/moonsat@0.11.1`（`moon add yydawx/moonsat@0.11.1` 直接安装引用，`moon.mod` `version = "0.11.1"`、README 徽章与网页顶部 chip 同步）。`.moonignore` 排除展示 PNG、`build/`、`__pycache__/`、`*.pyc`，发布包只含源码、测试、文档、脚本与合规声明，不夹带本地编译二进制或 `.pyc`。 |
| 9 | 采用 OSI 认可的开源许可证；参考或移植其他开源项目符合原项目许可证 | 项目许可证 **Apache-2.0**（OSI 认可）：根 `LICENSE`（Apache-2.0 全文）、`moon.mod` `license = "Apache-2.0"`。移植参考部分：`vendor/rtklib_ref/ref.c` 移植自 RTKLIB `eph2pos`（BSD-2-Clause，同为 OSI 认可），完整保留原版权与 BSD-2 许可证全文 `vendor/rtklib_ref/LICENSE.rtklib`，所有改动以 `[moonsat]` 标注并在 `vendor/rtklib_ref/README.md` 说明，许可证文件包含在 mooncakes 发布包内。gnss-sdr（GPL-3.0）仅用于核对公开 ICD 位号表位置，未复制其代码。物理层对拍模型全部按公开 BDS-SIS-ICD-B1I-3.0 独立编写；早期参考过的 SignalSim 未附开源许可证，其相关代码自 `0.11.1` 起已全部移除（溯源见 `docs/conformance.md` 与 README 末尾）。 |

## 复现步骤（验收复核用）

环境：`moonc >= 1.0.0-rc3`（`moonc -v` 查看）、`python3`（可选差分复现需 `cc` 与 `node`）。

```bash
# 0) 工具链与构建检查
moon version --all            # moonc 不低于 1.0.0-rc3
moon check --deny-warn        # 类型与告警检查（告警视为错误）
moon build                    # 构建全部原生可执行目标

# 1) 端到端 CLI 示例
moon run cmd/decode           # D1 电文 900-bit hex → 字段/星历/ECEF + 位精确重编码报告
moon run cmd/rinex            # 真实 RINEX 北斗星历解析概览 + Klobuchar 延迟
moon run cmd/rinex -- 6       # C06（IGSO）在多个历元的 ECEF、星下点经纬度和北京仰角
moon run cmd/spp              # 合成伪距 → 接收机位置（对比忽略电离层的米级误差）

# 2) 测试、覆盖率与差分一致性
moon test                     # 110 个测试，含 185 例真实星历对拍与全 32768 字 BCH ROM 对拍
moon test --release           # release 优化构建下的同一套测试
python3 scripts/test_fetch_nrt_bds.py  # 11 个 NRT 抓取合并离线单测（无网络）
python3 scripts/check_fixtures_sync.py # 已提交生成测试与 CSV 精确同步（纯字符串）
./scripts/conformance.sh      # 离线用 C oracle 重生成全部差分夹具并测试（需 cc）

# 覆盖率报告（行覆盖点统计，详见 moon coverage report --help）
moon test --enable-coverage
moon coverage report -f full_summary

# 3) 演示产物与网页
./scripts/gen_demo.sh         # 生成浅色底真实 37 星轨迹/天顶图 SVG 与 DOP 表
./scripts/serve_web.sh        # 本地 http://127.0.0.1:8765
./scripts/build_web_bridge.sh # 重建 web/moonsat.js（MoonBit → ESM）并跑 Node 冒烟
./scripts/bench.sh            # release 吞吐基准
```

现场演示动线见 `docs/demo-script.md`（约 5–6 分钟，网页 + 命令行）。

## 网页 demo 功能清单

1. **实时星下点地图**：打开即自动播放（默认从当前 BDT 时刻 300× 加速、跨午夜连续进入下一日，可切 1× 实时跟随或回到此刻）；星历来自按小时计划刷新的 BKG IGS `nrt` 近实时合并（过滤 `|toe − now| ≤ 6 h` 陈旧星历；GitHub cron 可能延迟/跳过，页面以实际抓取时间标注为准，拉取失败回退内嵌样本时明确标注「非实时回退」）；轨道点、拖尾与 DOP 由浏览器里的 MoonBit 按显示时刻现算。
2. **天顶图 & GDOP**：北京观测点，截止仰角 0°/5°/10° 切换时可见星数、GDOP/HDOP/VDOP 与 GDOP 曲线同步重算。
3. **实时 SPP 定位**：6 城市预设或手动经纬度，截止仰角与伪距噪声可调；由浏览器内的 MoonBit（`solve_spp`）用物理飞行时延正演伪距并解算（迭代精化发射历元），对比有/无电离层改正的定位误差。
4. **现场解码**：粘贴任意 900-bit D1 电文并指定轨道模型 PRN（GEO 填 1–5/59–63），浏览器内完成 BCH 单比特纠错、11+11 解交织、字段提取与对应模型轨道计算，可一键叠加 24 h 轨迹。
5. **D1 帧浏览器与解交织可视化**：39 个字段的归一化数据序位级布局、原始值→物理量，以及字 2 的发射位序 vs 数据顺序对照。

## 诚实边界

- **真实数据口径**：本项目已通过 RINEX 在真实北斗广播星历（IGS BRDC）上完成 185 例轨道/钟差对拍（最差位置差 1.25e-7 m）；但 RINEX 是解码后的参数而非空中比特。公开渠道未检索到可自由下载的真实 B1I 空口比特流，D1/D2 物理层编码约定按 ICD 5.1.3 图 5-2 LFSR、表 5-2 纠错 ROM 与第 15 页交织公式独立参考模型对拍及金标准帧回归保证；真实采样的 NH 二次编码/极性验证不在本期范围。
- **D2 覆盖**：实现子帧 1 基本导航（GEO 星历），子帧 2–4（完好性/差分）与子帧 5（电离层格网/历书/时间偏移）未实现。
- 精度等级为广播星历等级（米级定位），不涉及精密星历、PPP 或 RTK。
