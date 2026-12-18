# 参赛与验收说明（2026 MoonBit 黑客松 · 十二月赛）

官方流程：报名申报 → 资格审核 → 集中开发 → 项目验收 → 季度评选。
本文件把官方口径对应到本仓库的现成材料，方便报名填写与验收复核。

- 赛事主页：<https://moonbitlang.github.io/Hackathon2026/>
- 赛事章程：<https://bxup9uklfcb.feishu.cn/wiki/Dx4Bwd6D1i3GfHkajQCcF7SznEd>
- 报名表单（飞书）：<https://bxup9uklfcb.feishu.cn/share/base/form/shrcnWUMlgpbwHaXgzV7HmNhNhg>
- Token 领取（初审通过次日）：<https://seekmoon.moonbitlang.com/cloud>
- 参赛后请加入赛事群并把昵称改为自己的 GitHub ID（影响奖金发放）。

## 报名表单速填（项目相关字段）

| 字段 | 建议填写 |
|---|---|
| 参赛方向 | 新项目申报-参与季度评选 |
| 项目名称 | moonsat |
| 项目的 GitHub 仓库链接 | https://github.com/yydawx/moonsat |
| 备注（可选） | 见下方「备注文案」 |
| GitHub ID | 必须是报名者本人 GitHub 账号（用于领取 MoonBit365 Token） |

> 姓名 / 邮箱 / 电话 / 身份证 / 银行卡等个人字段请本人如实填写，
> 不要写入仓库或发给他人。

备注文案（可整段粘贴）：

```text
moonsat —— 用纯 MoonBit 实现的北斗 B1I 星历/电文/轨道工具链。
包含：D1 导航电文解码（BCH(15,11,1) 交织纠错、子帧字段提取、编解码往返测试）、
广播星历轨道与钟差计算（Kepler 迭代 + 摄动 + GEO 特殊旋转，与 RTKLIB 差分对拍
100 例，最差位置误差 3.0e-7 m），以及几何/DOP/可见性、星下点轨迹 SVG 与静态交互
网页 demo。物理层约定另经 SignalSim 独立实现交叉验证（BCH 2048/2048、交织
2000/2000 一致）。已发布 mooncakes：yydawx/moonsat@0.7.0；仓库 Apache-2.0，
GitHub Actions 双平台（ubuntu/macOS）全绿。
```

## 验收标准对照（官方六条）

| 官方标准 | 本仓库对应材料 |
|---|---|
| MoonBit 为主 | `src/bds/` 全部为 MoonBit；C 代码仅存在于测试 oracle（`vendor/rtklib_ref`，BSD-2） |
| 仓库公开 | https://github.com/yydawx/moonsat ，提交历史连续（约定式提交，含 `v0.0.1` / `v0.1.0` / `v0.2.0` 标签） |
| 能够运行 | `moon test` 一键运行 51 个测试；`scripts/conformance.sh` 生成差分夹具；`scripts/serve_web.sh` 启动网页 demo |
| 工作有效 | 十二月赛期间从零完成 M0–M3 全部实现（见提交历史与 tag） |
| 开源合规 | Apache-2.0（根 LICENSE）；RTKLIB oracle 的 BSD-2 许可证与改动说明见 `vendor/rtklib_ref/` |
| AI 可解释 | 目标/路径/验证方法由参赛者掌握，文档见 `docs/design.md`、`docs/conformance.md` |

另：已发布 mooncakes 包 **yydawx/moonsat@0.7.0**
（<https://mooncakes.io/docs/yydawx/moonsat>），可直接 `moon add yydawx/moonsat@0.7.0`。

## 复现步骤（验收复核用）

```bash
# 0) 端到端：D1 电文 hex → 星历 → ECEF（内置样例或自带 hex）
moon run cmd/decode
moon run cmd/spp               # 伪距 → 接收机位置（SPP，含电离层/TGD 改正）

# 1) 单元测试 + 差分一致性（需要 MoonBit CLI）
moon test

# 2) 重新生成 RTKLIB 差分夹具并验证（需要 cc；夹具入库且 CI 校验可复现）
./scripts/conformance.sh

# 3) 生成演示产物（SVG 轨迹/天顶图）
./scripts/gen_demo.sh

# 4) 网页 demo（零依赖静态页；含浏览器内 MoonBit 实时解码）
./scripts/serve_web.sh          # http://127.0.0.1:8765
./scripts/build_web_bridge.sh   # 重新构建 web/moonsat.js（MoonBit → ESM）
./scripts/bench.sh              # release 基准（轨道/解码吞吐）
```

现场演示动线见 `docs/demo-script.md`（约 5 分钟，页面 + 命令行）。

## 演示说明（网页 demo）

`web/` 为内置静态演示：24 星（3 面 × 8）星下点轨迹动画、北京观测点天顶图与
GDOP 时间轴（截止角可调）、D1 电文位级浏览器（原始值 → 物理量、BCH 校验位
可视化）。数据由 `cmd/web` 用本库预计算生成，页面无任何第三方依赖。

## 诚实边界

- M3 的真实空口采样未在公开渠道找到（figshare/Zenodo 检索无果），物理层约定
  通过 **SignalSim 独立实现对拍**（BCH 全 2048 码字、交织 2000 组随机码字一致）
  验证；真实采样的 NH 二次编码/极性验证超出位流解码器范围。
- BDS 广播星历精度等级为米级（与 RTKLIB 数值一致），不涉及精密星历/RTK。
