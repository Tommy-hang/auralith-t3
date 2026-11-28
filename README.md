<div align="center">
  <img src="assets/logo.svg" alt="灵曜 · Auralith for T3 Code" width="96" height="96" />

  <h1>灵曜 · Auralith for T3 Code</h1>
  <p><strong>T3 Code 桌面端原生光学主题套件（零 JS · 纯 CSS）</strong></p>
  <p>6 套深浅双模式配色 · 61 项官方色彩角色全覆盖 · 全框 360° 灵曜流光 · 1920×1080 字符矩阵程序化壁纸 · 64 帧四只原创像素伙伴（偶鲸鲸 · 小克 · 哈吉米 · 星星龙）</p>

  <p>
    <a href="https://github.com/Tommy-hang/auralith-t3/releases/latest">
      <img src="https://img.shields.io/github/v/release/Tommy-hang/auralith-t3?style=flat-square&color=5B9BFF&label=Release" alt="Latest Release" />
    </a>
    <a href="https://github.com/Tommy-hang/auralith-t3/actions/workflows/ci.yml">
      <img src="https://img.shields.io/github/actions/workflow/status/Tommy-hang/auralith-t3/ci.yml?style=flat-square&label=CI" alt="CI Status" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-Source--Available%20Non--Commercial-A58AF8?style=flat-square" alt="Source-Available Non-Commercial" />
    </a>
    <img src="https://img.shields.io/badge/Runtime-Zero%20JS%20Native%20CSS-22C55E?style=flat-square" alt="Zero JS Native CSS" />
    <img src="https://img.shields.io/badge/T3%20Code-61%20Color%20Roles-FBBC04?style=flat-square" alt="61 Color Roles" />
  </p>

  <p>
    <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://github.com/Tommy-hang/auralith-web">灵曜浏览器光学插件版（ChatGPT / Gemini / DeepSeek / T3 Web）</a>
  </p>
</div>

---

> [!IMPORTANT]
> **官方免费声明与知识产权保护（必读）**
> - **唯一官方作者与发布者**：**[@Tommy-hang](https://github.com/Tommy-hang)**，本仓库 [`Tommy-hang/auralith-t3`](https://github.com/Tommy-hang/auralith-t3) 为**唯一官方发布渠道**。全部主题严格使用 T3 Code 官方声明式 JSON + 纯 CSS 规范构建，**零 JS 注入、无后台驻留进程、不修改宿主程序**。
> - **永久免费 · 严禁倒卖**：源码公开透明，供个人免费下载使用与安全审计；**未经作者书面许可，严禁任何形式的收费倒卖、付费代装、商业使用，严禁任何第三方二次打包上传至软件下载站或网盘分发**（详见 [`LICENSE`](LICENSE) 与 [`NOTICE`](NOTICE)）。
> - 如果你在闲鱼、淘宝、小红书或任何付费群花钱买到了本主题包，请**立即申请退款并举报卖家**！

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.png" />
    <img src="assets/screenshots/hero-dark.png" alt="灵曜 · Auralith for T3 Code Hero Preview" width="100%" />
  </picture>
  <sub>▲ 自动随 GitHub 深浅主题切换预览：<strong>Auralith Dark 深空灵曜</strong> / <strong>Crystal Light 白昼冷晶</strong></sub>
</div>

---

## 核心视觉特性

### 1. 64 帧四只原创像素伙伴（贴合输入框右上角边界 · 打字自动暂停）

四只原创像素伙伴稳稳踩在输入框右上角边界上，全程纯 CSS 内联 SVG 精灵帧驱动（`64 帧 · 8 FPS`，零 JS 开销），采用严格的 4 层 Z-Order 绘制确保五官与腮红在任意动作下清晰锐利：

<div align="center">
  <img src="assets/screenshots/companions.gif" alt="灵曜 64 帧四只原创像素伙伴动画" width="760" />
</div>

- **偶鲸鲸（蔚蓝小鲸）**：喷出像素水柱，与小克互动触发「鲸克冲浪喷泉」联动。
- **小克（暖橘小萌宠）**：可乘上偶鲸鲸水柱冲浪，也可作为稳固底座承接伙伴叠叠乐。
- **哈吉米（暮紫小猫）**：蓄力纵身跳到小克头顶，完成二层叠叠乐。
- **星星龙（银白小飞龙）**：展翅起飞落到哈吉米头顶，完成三层高塔合体并喷吐像素火苗，随后优雅滑翔落地。
- **专注打字自动暂停**：当你点击输入框开始打字时（`[data-slot="composer-host"]:focus-within`），动画自动静默暂停，让注意力完全回到代码与对话本身；失焦后自动恢复活力。

### 2. 全框 360° 动态灵曜流光与光学材质

- **360° 全框动态灵曜边框**：基于 CSS Houdini `@property --al-rim-angle` + 高亮度 `conic-gradient` + `mask-composite: exclude` 构建，空闲时柔和呼吸流转，聚焦输入瞬间平滑提速。
- **深空灵曜 / 冷晶磨砂层次**：用户气泡、弹出菜单、对话框、侧边栏高亮指示灯与微光分隔线均经过深浅双模式精细校准。
- **1920×1080 字符矩阵程序化壁纸**：由零依赖 Node PNG 生成器预渲染的微抖动字符矩阵 + 地平线光晕壁纸，通过 T3 Code 官方 `var(--theme-background-image)` 在暗色模式原生挂载，绝不出现色带断层。

### 3. 六套深浅双模式主题全家桶

每套主题均完整覆盖 T3 Code 全部 **61 项深色 + 61 项浅色官方色彩角色**，支持在 T3 Code 内随时切换 `Dark` / `Light` / `System`：

<div align="center">
  <img src="assets/screenshots/palettes.png" alt="灵曜 · Auralith 6 套配色" width="100%" />
</div>

| 主题 ID | 显示名称 | 深色基底 | 浅色基底 | 强调色 | 特色说明 |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `auralith-companions` | **Auralith + Companions** | `#0E0E11` | `#F4F7FB` | 灵曜钴蓝 | **旗舰推荐**：360° 流光边框 + 64 帧四像素伙伴（偶鲸鲸/小克/哈吉米/星星龙）+ 打字暂停 |
| `auralith` | **Auralith** | `#0E0E11` | `#F4F7FB` | 灵曜钴蓝 | 纯净旗舰版，无宠物装饰，极致克制的深空光学质感 |
| `auralith-warm` | **Auralith Warm** | `#141413` | `#F6F4EE` | 陶土暖橙 | 暖炭玄岩深色 + 暖白画册浅色，长时间阅读护眼温润 |
| `auralith-iris` | **Auralith Iris** | `#0E0E11` | `#F4F7FB` | 鸢尾紫晶 | 深空冷调底色配鸢尾紫晶光学高亮 |
| `auralith-amber` | **Auralith Amber** | `#0E0E11` | `#F4F7FB` | 琥珀流金 | 工业精密仪器风琥珀暖金高亮 |
| `auralith-mono` | **Auralith Mono** | `#0E0E11` | `#F4F7FB` | 纯银钛金 | 零彩度纯银钛灰度单色极简美学 |

---

## 官方免费安装指南

### 方式一：Windows 图形化安装器（推荐 · 免环境）

1. 仅前往作者唯一官方 [**Releases 页面**](https://github.com/Tommy-hang/auralith-t3/releases/latest) 下载 `auralith-t3-installer.exe`。
2. 双击运行（**无需 Node.js，无需管理员权限**）：
   - 自动识别 `%USERPROFILE%\.t3\userdata\themes` 目录；
   - 可自由勾选要安装的灵曜主题与 1920×1080 壁纸；
   - 支持一键安装/更新、一键卸载与静默命令行参数（`/silent`、`/uninstall`、`/dir="路径"`）。
3. 打开 **T3 Code → Settings → Appearance → Theme**，选择 **Auralith + Companions** 即可立即生效。

> [!TIP]
> **关于 Windows SmartScreen 提示**：独立开发者的未签名 `.exe` 首次下载时，Windows Defender SmartScreen 可能会弹出提示。你可以点击 **更多信息 → 仍要运行**，并用官方 Release 附带的 `SHA256SUMS.txt` 校验哈希，或改用下方 PowerShell 一行远程安装命令。

### 方式二：Windows PowerShell 一行远程安装（自动校验 SHA-256）

```powershell
irm https://raw.githubusercontent.com/Tommy-hang/auralith-t3/main/scripts/install-remote.ps1 | iex
```

### 方式三：macOS / Linux 一行远程安装（自动校验 SHA-256）

```bash
curl -fsSL https://raw.githubusercontent.com/Tommy-hang/auralith-t3/main/scripts/install-remote.sh | bash
```

#### 卸载主题

直接打开 Windows 安装器点击「卸载全部灵曜主题」，或删除 `~/.t3/userdata/themes/` 目录下的 `auralith*.json` 与 `auralith*.png`，不会影响你的其他 T3 Code 主题或配置。

---

## 技术实现与安全合规说明

<details>
<summary>展开查看架构细节与 T3 Code 规范校验项</summary>

- **零依赖原生构建流水线**：
  - [`src/build-themes.mjs`](src/build-themes.mjs)：生成 6 套包含 `colors` + `variants.light`（共 122 个语义化色彩角色）与纯 CSS 规则的官方 T3 Code 主题 JSON。
  - [`src/build-companion-sprite.mjs`](src/build-companion-sprite.mjs)：通过 4 层 Z-Order（身体 → 阴影/肚皮 → 眼睛/腮红 → 水花/火苗特效）合成 64 帧像素精灵表，并经由紧凑 SVG Data URI 编码压缩，确保整套旗舰主题 CSS 严格低于 T3 Code 的 100,000 字符上限。
  - [`src/generate-backgrounds.mjs`](src/generate-backgrounds.mjs)：纯 Node 内置 `zlib` 生成 1920×1080 无损 PNG 字符矩阵光学壁纸。
  - [`scripts/verify.mjs`](scripts/verify.mjs)：CI 自动校验每套 JSON 的 61 项色彩角色完整性、禁止外部 `url()` / `@import` / `image-set()`、CSS 体积上限以及版权与品牌完整性。
- **官方稳定选择器**：仅使用 T3 Code 文档公开的 `[data-slot="composer-host"]`、`[data-chat-composer-form]`、`[data-workspace-area="conversation"]`、`[data-thread-item]` 等稳定语义钩子，不依赖编译哈希类名。
- **无障碍动效尊重**：完整支持 `@media (prefers-reduced-motion: reduce)`，在系统开启减弱动态效果时自动停用边框旋转与精灵动画。

</details>

---

## 版权、许可与非官方声明

- **著作权所有**：**Copyright © 2026 [@Tommy-hang](https://github.com/Tommy-hang). All Rights Reserved.**
- **许可协议**：本项目采用 **[灵曜 · Auralith 源码可见 · 非商业防倒卖许可协议 v1.0](LICENSE)** 发布：
  - ✅ 允许公开审计源码、个人免费下载使用及个人本地学习调试；
  - ❌ **严禁任何商业用途、付费倒卖、收费代装、付费群分发**；
  - ❌ **严禁任何第三方二次打包上传至第三方软件站、主题站或公开网盘分发**。
- 完整版权归属与品牌声明见 [`NOTICE`](NOTICE)。
- **第三方商标免责声明**：灵曜 · Auralith 为 Tommy-hang 独立原创作品，与 T3 Code 官方无任何隶属或背书关系。
