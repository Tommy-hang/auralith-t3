<div align="center">
  <img src="assets/logo.svg" alt="Auralith for T3 Code" width="96" height="96" />

  <h1>Auralith for T3 Code (灵曜)</h1>
  <p><strong>Zero-JS Native Optical Theme Suite for T3 Code</strong></p>
  <p>6 Dual-Appearance Palettes · 61 Official Color Roles · 360° Dynamic Aura Border · Procedural 1920×1080 Character-Matrix Wallpapers · 64-Frame Original Pixel Companions (Oujingjing, Xiaoke, Hajimi &amp; Starry Dragon)</p>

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
    <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://github.com/Tommy-hang/auralith-web">Auralith Browser Extension (ChatGPT / Gemini / DeepSeek / T3 Web)</a>
  </p>
</div>

---

> [!IMPORTANT]
> **Official Free Release & Intellectual Property Notice**
> - **Sole Official Author & Publisher**: **[@Tommy-hang](https://github.com/Tommy-hang)**. Built exclusively with T3 Code's official declarative JSON + pure-CSS theme schema (**zero JS injection, no background processes, no host patching**).
> - **100% Free · Anti-Resale Protection**: Publicly auditable and free for personal non-commercial use. **Commercial use, paid resale, paid installation services, and unauthorized third-party redistribution or mirroring are strictly prohibited** (see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE)).

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.png" />
    <img src="assets/screenshots/hero-dark.png" alt="Auralith for T3 Code Hero Preview" width="100%" />
  </picture>
  <sub>▲ Adapts automatically to your GitHub theme: <strong>Auralith Dark</strong> / <strong>Crystal Light</strong></sub>
</div>

---

## Visual Highlights

### 1. 64-Frame Original Pixel Companions (Top-Right Composer Rim · Auto-Pause on Typing)

Four original pixel companions perch directly on top of the composer's top-right border, driven purely by an inline SVG CSS spritesheet (`64 frames · 8 FPS`, zero JavaScript) with strict 4-layer Z-ordering:

<div align="center">
  <img src="assets/screenshots/companions.gif" alt="Auralith 64-Frame Pixel Companions Animation" width="760" />
</div>

- **Oujingjing (偶鲸鲸 · Blue Whale)**: Spouts animated pixel water fountains and teams up with Xiaoke for water-fountain surfing.
- **Xiaoke (小克 · Coral Buddy)**: Surfs Oujingjing's fountain and forms the sturdy base of the companion tower.
- **Hajimi (哈吉米 · Violet Cat)**: Leaps cleanly onto Xiaoke's head for a two-tier stack.
- **Starry Dragon (星星龙 · Silver-White Dragon)**: Takes flight onto Hajimi's head for a three-tier stack, breathes a tiny pixel flame, and glides smoothly back down.
- **Focus-Pause While Typing**: Whenever the composer receives focus (`[data-slot="composer-host"]:focus-within`), the animation pauses automatically so you stay completely focused while writing.

### 2. Full-Perimeter 360° Dynamic Aura Border & Optical Surfaces

- **360° Rotating Aura Rim**: Built with CSS Houdini `@property --al-rim-angle`, high-luminance `conic-gradient`, and `mask-composite: exclude` — softly breathing at rest and accelerating on focus.
- **Deep Space & Crystal Surfaces**: Calibrated elevation across user bubbles, popovers, dialogs, glowing sidebar indicators, and hairline borders in both dark and light appearances.
- **Procedural 1920×1080 Character-Matrix Wallpapers**: Zero-dependency Node PNG generator producing micro-dithered optical horizon backdrops mounted natively in dark mode via `var(--theme-background-image)`.

### 3. Six Dual-Appearance Editions

Every theme covers all **61 dark + 61 light official T3 Code color roles** with full dark/light/system parity:

<div align="center">
  <img src="assets/screenshots/palettes.png" alt="Auralith for T3 Code 6 Palettes" width="100%" />
</div>

| Theme ID | Display Name | Dark Base | Light Base | Accent | Notes |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `auralith-companions` | **Auralith + Companions** | `#0E0E11` | `#F4F7FB` | Cobalt | **Recommended flagship**: 360° aura rim + 64-frame pixel companions + auto-pause on typing |
| `auralith` | **Auralith** | `#0E0E11` | `#F4F7FB` | Cobalt | Clean distraction-free flagship edition |
| `auralith-warm` | **Auralith Warm** | `#141413` | `#F6F4EE` | Terracotta | Warm Basalt dark + Alabaster Paper light |
| `auralith-iris` | **Auralith Iris** | `#0E0E11` | `#F4F7FB` | Iris Violet | Deep space dark canvas with Iris Violet accents |
| `auralith-amber` | **Auralith Amber** | `#0E0E11` | `#F4F7FB` | Amber Gold | Precision Amber Gold highlights |
| `auralith-mono` | **Auralith Mono** | `#0E0E11` | `#F4F7FB` | Pure Silver | Minimal monochrome titanium-silver palette |

---

## Official Installation

### Option 1: Windows Zero-Dependency GUI Installer (Recommended)

1. Download `auralith-t3-installer.exe` exclusively from [**Releases**](https://github.com/Tommy-hang/auralith-t3/releases/latest).
2. Double-click to run (**no Node.js, no administrator privileges required**):
   - Auto-detects `%USERPROFILE%\.t3\userdata\themes`;
   - Select any combination of the 6 themes and optional 1920×1080 wallpapers;
   - Includes one-click Uninstall and silent CLI flags (`/silent`, `/uninstall`, `/dir="path"`).
3. Open **T3 Code → Settings → Appearance → Theme** and select **Auralith + Companions**.

> [!TIP]
> **Windows SmartScreen Notice**: Because this is an unsigned indie binary, Windows SmartScreen may show a warning on first launch. Click **More info → Run anyway**, verify its hash against `SHA256SUMS.txt` from the same release, or use the PowerShell one-liner below.

### Option 2: Windows PowerShell One-Liner (SHA-256 Verified)

```powershell
irm https://raw.githubusercontent.com/Tommy-hang/auralith-t3/main/scripts/install-remote.ps1 | iex
```

### Option 3: macOS / Linux One-Liner (SHA-256 Verified)

```bash
curl -fsSL https://raw.githubusercontent.com/Tommy-hang/auralith-t3/main/scripts/install-remote.sh | bash
```

#### Uninstall

Use the Uninstall button in the Windows GUI installer, or remove `auralith*.json` and `auralith*.png` from `~/.t3/userdata/themes/`.

---

## Copyright, License & Non-Affiliation

- **Copyright**: **Copyright © 2026 [@Tommy-hang](https://github.com/Tommy-hang). All Rights Reserved.**
- **License**: Distributed under the **[Auralith Source-Available Non-Commercial License v1.0](LICENSE)** (see also [`NOTICE`](NOTICE)). Free for personal non-commercial use and public source auditing; commercial resale and unauthorized third-party redistribution are strictly prohibited.
- **Non-Affiliation**: Independent original project by Tommy-hang; not affiliated with or endorsed by T3 Code.
