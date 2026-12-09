# WaferScope

WaferScope 是 Windows x64 晶圆缺陷暗场光学仿真软件，可比较裸晶圆与含颗粒样品的近场、远场、三路像面功率和相机灰度。

**[打开中文介绍页 · 功能截图与仿真案例](https://wufansaber.github.io/waferscope-releases/)** · [下载最新便携版](https://github.com/wufansaber/waferscope-releases/releases/latest)

[![WaferScope 周期图案设置与三路相机界面](docs/assets/pattern-ui.png)](https://wufansaber.github.io/waferscope-releases/#interface)

## 仿真案例

| 案例 | 展示结果 |
| --- | --- |
| 100 nm 接触颗粒与周期光栅 | 266 nm 斜入射，比较裸光栅、含颗粒超胞与差值场的 XY 近场和离散衍射级。 |
| 40× 三路相机 | 5,000 对模拟帧的 ROI 灰度统计，三路 SNR 分别为 28.65、29.22、7.46。 |
| 355 nm 平面反射基准 | 对 42° 入射的高斯束逐波矢计算菲涅耳反射，1 W 入射对应 26.62472 mW 总反射功率。 |

[查看案例图、参数与复核方法](https://wufansaber.github.io/waferscope-releases/#cases) · [读取数值摘要](docs/case-results.json)

## 安装与许可

下载 `WaferScope-*-win64.zip`，完整解压后双击其中的 `WaferScope.exe`。便携包自带运行库与求解器。发行页另提供中文手册、SHA-256 校验清单和 GPL 对应源码与构建材料。

Copyright © 2026 wufansaber。版权与许可证说明见 [COPYRIGHT.md](COPYRIGHT.md)。完整开发历史和本地计算档案保存在私有工程仓库。
