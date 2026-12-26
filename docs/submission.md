# 参赛与验收说明（2026 MoonBit 黑客松 · 十二月赛）

官方流程：报名申报 → 资格审核（已通过初审） → 集中开发 → 项目验收 → 季度评选。
本文件把官方口径对应到本仓库现成材料，便于验收复核。

- 赛事主页：<https://moonbitlang.github.io/Hackathon2026/>
- GitHub 仓库：<https://github.com/yydawx/moonsat>
- 在线演示（GitHub Pages，点开即看）：<https://yydawx.github.io/moonsat/>
- mooncakes 包：<https://mooncakes.io/docs/yydawx/moonsat>（`yydawx/moonsat@0.11.0`）

## 验收标准对照

| 官方标准 | 本仓库对应材料 |
|---|---|
| MoonBit 为主 | 库 `src/bds/`、网页桥 `webapi/`、全部 `cmd/*` 均为纯 MoonBit，仅用标准库；C 代码只存在于测试 oracle `vendor/rtklib_ref`（BSD-2），Python 仅用于测试夹具生成与脚本胶水 |
| 仓库公开 | https://github.com/yydawx/moonsat ，约定式提交、线性历史，tag `v0.0.1` 至 `v0.11.0` 完整，GitHub Actions 每次 push 跑双平台测试、差分复现与生成物/JS 桥行为与敌意输入冒烟 |
| 能够运行 | `moon test` 一键运行 100 个测试（含 185 例真实北斗星历对拍、100 例合成差分、单比特精确恢复与非零钟差物理 SPP），另有 11 个离线 Python 单测；在线 demo <https://yydawx.github.io/moonsat/> 直接可用 |
| 工作有效 | 从星历轨道一路做到电文解码、RINEX 读取、定位求解与网页演示；结果经 RTKLIB、SignalSim、gnss-sdr 三路独立核对 |
| 开源合规 | Apache-2.0（根 `LICENSE`）；RTKLIB BSD-2 许可证与改动说明在 `vendor/rtklib_ref/`；测试样本标注 IGS/BKG 来源 |
| AI 可解释 | 设计、验证方法、边界与非目标均有独立文档：`docs/design.md`、`docs/conformance.md`、`docs/proposal.md`、本文件 |

## 复现步骤（验收复核用）

```bash
# 0) 端到端 CLI
moon run cmd/decode           # D1 电文 900-bit hex → 字段/星历/ECEF + 位精确重编码报告
moon run cmd/rinex            # 真实 RINEX 北斗星历解析概览 + Klobuchar 延迟
moon run cmd/rinex -- 6       # C06（IGSO）在多个历元的 ECEF、星下点经纬度和北京仰角
moon run cmd/spp              # 合成伪距 → 接收机位置（对比忽略电离层的米级误差）

# 1) 测试与差分一致性
moon test                     # 100 个测试，含 185 例真实星历对拍
python3 scripts/test_fetch_nrt_bds.py  # 11 个 NRT 抓取合并离线单测（无网络）
./scripts/conformance.sh      # 离线用 C oracle 重生成全部差分夹具并测试（需 cc）

# 2) 演示产物与网页
./scripts/gen_demo.sh         # 生成真实 37 星轨迹/天顶图 SVG 与 DOP 表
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
5. **D1 帧浏览器与解交织可视化**：39 个字段的归一化数据序位级布局、正确原始值（无符号/有符号区分）→物理量，以及字 2 的发射位序 vs 数据顺序对照。

## 诚实边界

- **真实数据口径**：本项目已通过 RINEX 在真实北斗广播星历（IGS BRDC）上完成 185 例轨道/钟差对拍（最差位置差 1.25e-7 m）；但 RINEX 是解码后的参数而非空中比特。公开渠道未检索到可自由下载的真实 B1I 空口比特流，D1/D2 物理层编码约定通过 SignalSim 独立实现对拍与金标准帧回归保证；真实采样的 NH 二次编码/极性验证不在本期范围。
- **D2 覆盖**：实现子帧 1 基本导航（GEO 星历），子帧 2–4（完好性/差分）与子帧 5（电离层格网/历书/时间偏移）未实现。
- 精度等级为广播星历等级（米级定位），不涉及精密星历、PPP 或 RTK。
