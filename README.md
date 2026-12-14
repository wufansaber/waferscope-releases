# WaferScope

WaferScope 是 Windows x64 晶圆缺陷暗场光学仿真软件，可比较裸晶圆与含颗粒样品的近场、远场、三路像面功率和相机灰度。

**[打开中文介绍页 · 功能截图与仿真案例](https://wufansaber.github.io/waferscope-releases/)** · [下载最新便携版](https://github.com/wufansaber/waferscope-releases/releases/latest)

[![WaferScope 周期图案设置与三路相机界面](docs/assets/pattern-ui.png)](https://wufansaber.github.io/waferscope-releases/#interface)

## [v2026.12.14-r2 · 本地 API 与 MCP](https://github.com/wufansaber/waferscope-releases/releases/tag/v2026.12.14-r2)

[下载 Windows x64 完整包](https://github.com/wufansaber/waferscope-releases/releases/download/v2026.12.14-r2/WaferScope-v2026.12.14-r2-win64.zip) · [已有 v2026.12.14 时仅下载接口包](https://github.com/wufansaber/waferscope-releases/releases/download/v2026.12.14-r2/WaferScope-API-v1.0.0-win64.zip) · [API 与 AI 接入手册](https://github.com/wufansaber/waferscope-releases/releases/download/v2026.12.14-r2/WaferScope-API-MCP-CN.pdf)

完整包包含主程序和本地 API 1.0。可通过 HTTP 或 9 个 MCP 工具调用 28 个缺陷模板、11 个周期图案工程和 1 个三路 NA 工程。支持输入校验、任务提交与取消、读取场数组及三路成像结果。

- HTTP 服务运行 `WaferScope_API/WaferScope_API.exe http`，仅监听本机，窗口显示临时令牌。[OpenAPI 3.1](https://github.com/wufansaber/waferscope-releases/releases/download/v2026.12.14-r2/openapi.json)
- AI 客户端可以用 `stdio` 启动同一程序，或使用带令牌的 Streamable HTTP。请把 [MCP 示例配置](https://github.com/wufansaber/waferscope-releases/releases/download/v2026.12.14-r2/mcp.json) 中的路径改成实际安装位置。

## [v2026.12.14 更新](https://github.com/wufansaber/waferscope-releases/releases/tag/v2026.12.14)

在「工程 → 缺陷库」选择 15 个裸片模板或 13 个图形片模板，比较缺陷前后的近场、远场、三路像元功率和信噪比。新建工程默认使用二阶有限元。三阶精算、网格加密和弱信号的适用范围见包内 `docs/DEFECT_PRECISION_CN.md`。

本版还支持矩形、十字周期图案的二维 RCWA 自动加阶，以及裸硅 PSL 的三路 NA 比较。工程文件随 Windows 便携包提供。

## 仿真案例

| 案例 | 展示结果 |
| --- | --- |
| 100 nm 接触颗粒与周期光栅 | 266 nm 斜入射，比较裸光栅、含颗粒超胞与差值场的 XY 近场和离散衍射级。 |
| 40× 三路相机 | 5,000 对模拟帧的 ROI 灰度统计，三路 SNR 分别为 28.65、29.22、7.46。 |
| 355 nm 平面反射基准 | 对 42° 入射的高斯束逐波矢计算菲涅耳反射，1 W 入射对应 26.62472 mW 总反射功率。 |

[查看案例图、参数与复核方法](https://wufansaber.github.io/waferscope-releases/#cases) · [读取数值摘要](docs/case-results.json)

## 安装与许可

新用户请完整解压 Windows 完整包，双击其中的 `WaferScope.exe`。便携包自带运行库与求解器。发行页提供中文手册和 SHA-256 校验清单。本版沿用 [v2026.12.14 主程序对应源码与构建材料](https://github.com/wufansaber/waferscope-releases/releases/download/v2026.12.14/WaferScope-v2026.12.14-license-materials.zip)，新增接口源码在包内 `WaferScope_API/WaferScope_API_source.zip`。

Copyright © 2026 wufansaber。版权与许可证说明见 [COPYRIGHT.md](COPYRIGHT.md)。完整开发历史和本地计算档案保存在私有工程仓库。
