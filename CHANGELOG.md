# Changelog

All notable changes to **灵曜 · Auralith for T3 Code (`auralith-t3`)** by **Tommy-hang** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-11-27

### Added
- **6 Dual-Appearance Native T3 Code Themes (`src/build-themes.mjs`)**: Full 61-role dark + light native palettes for **Auralith + Companions (灵曜伙伴旗舰版)**, **Auralith (灵曜钴蓝纯净版)**, **Auralith Warm (暖炭陶橙)**, **Auralith Iris (鸢尾紫晶)**, **Auralith Amber (琥珀流金)**, and **Auralith Mono (纯银钛金)**.
- **360° Pure-CSS Dynamic Optical Rim**: Smooth continuous rotating border with focus acceleration and zero JavaScript injection.
- **Procedural 1920×1080 Character-Matrix Optical Wallpapers (`src/generate-backgrounds.mjs`)**: Zero-dependency Node PNG renderer producing micro-dithered horizon nebulae and FBM character-matrix backdrops for all 6 themes.
- **64-Frame Pure-CSS Original Pixel Companion Sprite (`src/build-companion-sprite.mjs`)**: Features **偶鲸鲸 (Oujingjing)**, **小克 (Xiaoke)**, **哈吉米 (Hajimi)**, and **星星龙 (Starry Dragon)** perched directly on the composer border with automatic focus-pause while typing.
- **Zero-Dependency Windows GUI Installer (`installer/AuralithT3Installer.cs`) & Cross-Platform Installers**: One-click install/uninstall with SHA-256 checksums (`SHA256SUMS.txt`) and visible Tommy-hang official free & anti-resell notices.
- **Source-Available Non-Commercial IP Protection (`LICENSE` / `NOTICE` / `scripts/verify.mjs`)**: Automated schema, copyright header, and brand-integrity checks.
