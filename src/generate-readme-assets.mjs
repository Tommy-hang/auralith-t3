#!/usr/bin/env node
/**
 * 灵曜 · Auralith for T3 Code — Magazine-Grade README Showcase Image Renderer
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Uses local headless Microsoft Edge / Chrome (no npm dependencies) to render crisp PNGs:
 *   - assets/screenshots/social-preview.png (1280x640)
 *   - assets/screenshots/palettes.png       (1440x860)
 *   - assets/screenshots/hero-dark.png      (1440x900)
 *   - assets/screenshots/hero-light.png     (1440x900)
 *
 * Licensed under Auralith Source-Available Non-Commercial License v1.0 (see LICENSE).
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "assets", "screenshots");
const LOGO_SVG = fs.readFileSync(path.join(ROOT, "assets", "logo.svg"), "utf8");
const BG_DARK_URL = pathToFileURL(path.join(ROOT, "themes", "auralith.png")).href;
const COMPANIONS_GIF_URL = pathToFileURL(path.join(OUT_DIR, "companions.gif")).href;

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error("No Chromium/Edge executable found for rendering screenshots.");
}

// Inline static 4-pet SVG (Frame 0, flush at bottom y=11, crisp pixelated!)
const FOUR_PETS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 82 11" shape-rendering="crispEdges">
  <!-- 偶鲸鲸 -->
  <rect x="4" y="2" width="10" height="1" fill="#4e6fff"/><rect x="3" y="3" width="12" height="5" fill="#4e6fff"/>
  <rect x="1" y="6" width="2" height="1" fill="#3450cf"/><rect x="15" y="6" width="2" height="1" fill="#3450cf"/>
  <rect x="15" y="5" width="2" height="2" fill="#4e6fff"/><rect x="16" y="3" width="2" height="2" fill="#4e6fff"/>
  <rect x="18" y="2" width="1" height="2" fill="#38bdf8"/>
  <rect x="5" y="7" width="8" height="2" fill="#e5f0ff"/><rect x="5" y="9" width="8" height="2" fill="#3450cf"/>
  <rect x="5" y="5" width="1" height="2" fill="#141413"/><rect x="11" y="5" width="1" height="2" fill="#141413"/>
  <!-- 小克 -->
  <rect x="24" y="1" width="12" height="8" fill="#d97757"/><rect x="22" y="6" width="16" height="2" fill="#d97757"/>
  <rect x="24" y="8" width="12" height="1" fill="#bf684c"/>
  <rect x="26" y="3" width="1" height="2" fill="#141413"/><rect x="33" y="3" width="1" height="2" fill="#141413"/>
  <rect x="25" y="9" width="1" height="2" fill="#d97757"/><rect x="27" y="9" width="1" height="2" fill="#d97757"/>
  <rect x="32" y="9" width="1" height="2" fill="#d97757"/><rect x="34" y="9" width="1" height="2" fill="#d97757"/>
  <!-- 哈吉米 -->
  <rect x="43" y="0" width="1" height="1" fill="#947fd6"/><rect x="54" y="0" width="1" height="1" fill="#947fd6"/>
  <rect x="43" y="1" width="2" height="1" fill="#947fd6"/><rect x="53" y="1" width="2" height="1" fill="#947fd6"/>
  <rect x="43" y="2" width="12" height="7" fill="#947fd6"/><rect x="43" y="8" width="12" height="1" fill="#735eb5"/>
  <rect x="55" y="7" width="2" height="1" fill="#947fd6"/><rect x="56" y="5" width="1" height="2" fill="#947fd6"/>
  <rect x="56" y="4" width="1" height="1" fill="#735eb5"/>
  <rect x="45" y="4" width="1" height="2" fill="#141413"/><rect x="52" y="4" width="1" height="2" fill="#141413"/>
  <rect x="44" y="9" width="1" height="2" fill="#947fd6"/><rect x="46" y="9" width="1" height="2" fill="#947fd6"/>
  <rect x="51" y="9" width="1" height="2" fill="#947fd6"/><rect x="53" y="9" width="1" height="2" fill="#947fd6"/>
  <!-- 星星龙 -->
  <rect x="63" y="0" width="1" height="1" fill="#a3a5d6"/><rect x="76" y="0" width="1" height="1" fill="#a3a5d6"/>
  <rect x="64" y="1" width="1" height="1" fill="#818ab2"/><rect x="65" y="1" width="1" height="1" fill="#a3a5d6"/>
  <rect x="74" y="1" width="1" height="1" fill="#a3a5d6"/><rect x="75" y="1" width="1" height="1" fill="#818ab2"/>
  <rect x="62" y="3" width="1" height="2" fill="#818ab2"/><rect x="63" y="4" width="1" height="1" fill="#bfbde6"/>
  <rect x="77" y="3" width="1" height="2" fill="#818ab2"/><rect x="76" y="4" width="1" height="1" fill="#bfbde6"/>
  <rect x="64" y="2" width="12" height="7" fill="#d7dfef"/>
  <rect x="67" y="6" width="6" height="1" fill="#edf1fc"/><rect x="67" y="7" width="6" height="1" fill="#bfbde6"/>
  <rect x="67" y="8" width="6" height="1" fill="#edf1fc"/>
  <rect x="66" y="4" width="1" height="2" fill="#1e1936"/><rect x="73" y="4" width="1" height="2" fill="#1e1936"/>
  <rect x="65" y="5" width="1" height="1" fill="#f5a8c4"/><rect x="74" y="5" width="1" height="1" fill="#f5a8c4"/>
  <rect x="76" y="8" width="2" height="1" fill="#d7dfef"/><rect x="78" y="8" width="1" height="1" fill="#95a1c2"/>
  <rect x="77" y="7" width="2" height="1" fill="#d7dfef"/><rect x="78" y="5" width="1" height="2" fill="#a3a5d6"/>
  <rect x="65" y="9" width="2" height="2" fill="#d7dfef"/><rect x="73" y="9" width="2" height="2" fill="#d7dfef"/>
</svg>`;

const BASE_CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: "Segoe UI Variable", "Inter", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.mono { font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace; }
`;

function heroHtml(mode) {
  const isDark = mode === "dark";
  const bgStyle = isDark
    ? `background: radial-gradient(38% 140px at 50% 100%, rgba(92,198,252,.11), transparent 74%), radial-gradient(66% 260px at 50% 100%, rgba(66,133,244,.14), rgba(155,114,203,.06) 44%, transparent 78%), url("${BG_DARK_URL}") center / cover no-repeat, #0E0E11;`
    : `background: radial-gradient(40% 140px at 50% 100%, rgba(56,189,248,.11), transparent 72%), radial-gradient(66% 260px at 50% 100%, rgba(37,99,235,.09), rgba(124,58,237,.05) 44%, transparent 78%), radial-gradient(rgba(15,23,42,.045) 1px, transparent 1px), #F4F7FB; background-size: 100% 100%, 100% 100%, 24px 24px;`;

  const t = isDark ? {
    outerBg: "radial-gradient(120% 120% at 50% 0%, #141724 0%, #07080B 100%)",
    winBorder: "rgba(218, 228, 255, 0.13)",
    winShadow: "0 36px 90px -18px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
    sidebar: "#09090B",
    sbBorder: "rgba(218, 228, 255, 0.07)",
    text: "#F2F2F5",
    sub: "#C4C4CE",
    muted: "#8A8A98",
    rowAct: "rgba(255, 255, 255, 0.072)",
    rowWash: "radial-gradient(58% 130% at 0% 50%, rgba(102,157,246,.16), transparent 68%)",
    rowShadow: "inset 0 1px 0 rgba(255,255,255,.15), inset 0 0 0 1px rgba(255,255,255,.085)",
    barGrad: "linear-gradient(180deg, #5CC6FC, #3186FF)",
    barGlow: "0 0 10px rgba(92,198,252,.72)",
    headerBg: "rgba(13, 14, 18, 0.84)",
    bubbleBg: "#131418",
    bubbleBorder: "rgba(218, 228, 255, 0.085)",
    bubbleShadow: "inset 0 1px 0 rgba(255,255,255,.07), 0 8px 24px -10px rgba(0,0,0,.55)",
    codeBg: "#0B0C10",
    codeHead: "#13141A",
    quoteBg: "linear-gradient(90deg, rgba(102,157,246,.085), rgba(255,255,255,.02) 72%, transparent)",
    quoteBar: "linear-gradient(180deg, #8AB4F8, #9B72CB)",
    composerBg: "rgba(20, 21, 26, 0.96)",
    auraConic: "conic-gradient(from 42deg, #5CC6FC 0deg, #4285F4 62deg, #A58AF8 130deg, #F472B6 192deg, #FBBC04 256deg, #34D399 306deg, #FFFFFF 338deg, #5CC6FC 360deg)",
    composerShadow: "inset 0 1px 0 rgba(196,232,255,.28), 0 0 28px -4px rgba(76,154,255,.42), 0 22px 46px -14px rgba(0,0,0,.74)",
    sendBg: "#F2F3F7",
    sendFg: "#0E0F14",
    pillBg: "rgba(28, 29, 36, 0.82)",
    codeKw: "#A58AF8",
    codeFn: "#669DF6",
    codeStr: "#50A37B",
    codeNum: "#F2B84B",
  } : {
    outerBg: "radial-gradient(120% 120% at 50% 0%, #E7EEF8 0%, #D5E0F0 100%)",
    winBorder: "rgba(15, 23, 42, 0.14)",
    winShadow: "0 30px 80px -18px rgba(30, 58, 138, 0.24), inset 0 1px 0 #FFFFFF",
    sidebar: "#E8EEF6",
    sbBorder: "rgba(15, 23, 42, 0.095)",
    text: "#0F172A",
    sub: "#334155",
    muted: "#4B5B73",
    rowAct: "#FFFFFF",
    rowWash: "radial-gradient(54% 130% at 0% 50%, rgba(37,99,235,.09), transparent 66%)",
    rowShadow: "inset 0 1px 0 #FFFFFF, inset 0 0 0 1px rgba(15,23,42,.08), 0 2px 8px -4px rgba(15,23,42,.12)",
    barGrad: "linear-gradient(180deg, #2563EB, #4F46E5)",
    barGlow: "0 0 8px rgba(37,99,235,.45)",
    headerBg: "rgba(244, 247, 251, 0.88)",
    bubbleBg: "#FFFFFF",
    bubbleBorder: "rgba(15, 23, 42, 0.095)",
    bubbleShadow: "inset 0 1px 0 #FFFFFF, 0 6px 20px -10px rgba(15,23,42,.14)",
    codeBg: "#EFF4FB",
    codeHead: "#E6EEF9",
    quoteBg: "linear-gradient(90deg, rgba(37,99,235,.065), rgba(15,23,42,.016) 72%, transparent)",
    quoteBar: "linear-gradient(180deg, #2563EB, #7C3AED)",
    composerBg: "rgba(255, 255, 255, 0.97)",
    auraConic: "conic-gradient(from 42deg, #0284C7 0deg, #2563EB 68deg, #7C3AED 138deg, #E11D48 202deg, #D97706 268deg, #059669 322deg, #0284C7 360deg)",
    composerShadow: "inset 0 1px 0 #FFFFFF, 0 0 24px -6px rgba(37,99,235,.26), 0 14px 36px -10px rgba(30,58,138,.16)",
    sendBg: "#0F172A",
    sendFg: "#FFFFFF",
    pillBg: "#EEF3FA",
    codeKw: "#7C3AED",
    codeFn: "#2563EB",
    codeStr: "#059669",
    codeNum: "#D97706",
  };

  return `<!doctype html><html><head><meta charset="utf-8"><style>
${BASE_CSS}
body {
  width: 1440px; height: 900px;
  display: flex; align-items: center; justify-content: center;
  background: ${t.outerBg};
  padding: 34px;
}
.window {
  width: 100%; height: 100%;
  border-radius: 18px;
  border: 1px solid ${t.winBorder};
  box-shadow: ${t.winShadow};
  display: flex; overflow: hidden;
  color: ${t.text};
}
.sidebar {
  width: 268px; background: ${t.sidebar};
  border-right: 1px solid ${t.sbBorder};
  padding: 16px 12px; display: flex; flex-direction: column; gap: 14px;
}
.sb-top { display: flex; align-items: center; justify-content: space-between; padding: 2px 6px; }
.dots { display: flex; gap: 7px; }
.dot { width: 11px; height: 11px; border-radius: 50%; }
.sb-brand { display: flex; align-items: center; gap: 8px; padding: 6px; font-weight: 600; font-size: 13.5px; }
.sb-brand svg { width: 22px; height: 22px; }
.sb-sec { font-size: 11px; font-weight: 600; color: ${t.muted}; padding: 0 8px; letter-spacing: .04em; text-transform: uppercase; }
.sb-list { display: flex; flex-direction: column; gap: 4px; }
.sb-item {
  position: relative; padding: 8px 10px 8px 14px; border-radius: 8px;
  font-size: 13px; color: ${t.muted}; display: flex; align-items: center; justify-content: space-between;
}
.sb-item.active {
  background-color: ${t.rowAct}; background-image: ${t.rowWash};
  box-shadow: ${t.rowShadow}; color: ${t.text}; font-weight: 500;
}
.sb-item.active::before {
  content: ""; position: absolute; left: 4px; top: 7px; bottom: 7px; width: 2.5px;
  border-radius: 999px; background: ${t.barGrad}; box-shadow: ${t.barGlow};
}
.sb-foot {
  margin-top: auto; padding: 10px 10px 4px; border-top: 1px solid ${t.sbBorder};
  display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: ${t.muted};
}
.main { flex: 1; display: flex; flex-direction: column; ${bgStyle} position: relative; }
.header {
  height: 50px; background: ${t.headerBg}; border-bottom: 1px solid ${t.sbBorder};
  padding: 0 22px; display: flex; align-items: center; justify-content: space-between;
  font-size: 13.5px; font-weight: 500;
}
.badge {
  font-size: 11px; padding: 3px 9px; border-radius: 999px;
  background: ${t.pillBg}; border: 1px solid ${t.sbBorder}; color: ${t.sub};
}
.content {
  flex: 1; padding: 28px 86px 26px; display: flex; flex-direction: column; justify-content: space-between;
}
.thread { display: flex; flex-direction: column; gap: 20px; }
.user-bubble {
  align-self: flex-end; max-width: 72%;
  padding: 12px 17px; border-radius: 16px;
  background: ${t.bubbleBg}; border: 1px solid ${t.bubbleBorder}; box-shadow: ${t.bubbleShadow};
  font-size: 14.5px; line-height: 1.62;
}
.assistant { display: flex; flex-direction: column; gap: 13px; font-size: 14.5px; line-height: 1.72; color: ${t.text}; }
.quote {
  position: relative; padding: 9px 16px; border-radius: 4px 8px 8px 4px;
  background: ${t.quoteBg}; color: ${t.sub}; font-size: 13.5px;
}
.quote::before {
  content: ""; position: absolute; left: 0; top: 3px; bottom: 3px; width: 2.5px;
  border-radius: 999px; background: ${t.quoteBar};
}
.codeblock {
  border-radius: 10px; background: ${t.codeBg}; border: 1px solid ${t.sbBorder};
  overflow: hidden; box-shadow: inset 0 1px 0 rgba(255,255,255,${isDark ? ".06" : ".8"});
}
.codehead {
  padding: 7px 14px; background: ${t.codeHead}; border-bottom: 1px solid ${t.sbBorder};
  font-size: 11.5px; color: ${t.muted}; display: flex; justify-content: space-between;
}
.codebody { padding: 14px 16px; font-size: 13px; line-height: 1.65; white-space: pre; }
.composer-wrap { position: relative; margin-top: 26px; }
.pets {
  position: absolute; right: 18px; bottom: calc(100% - 1px);
  width: 246px; height: 33px; z-index: 5;
  filter: drop-shadow(0 3px 5px rgba(0,0,0,${isDark ? ".55" : ".22"}));
}
.pets svg { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
.composer {
  position: relative; border-radius: 15px; background: ${t.composerBg};
  padding: 15px 16px 12px; box-shadow: ${t.composerShadow};
}
.composer::before {
  content: ""; position: absolute; inset: -2px; border-radius: inherit; padding: 2.2px;
  background: ${t.auraConic};
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
.comp-text { font-size: 14.5px; color: ${t.muted}; min-height: 44px; }
.comp-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; }
.comp-pills { display: flex; gap: 8px; }
.send {
  width: 31px; height: 31px; border-radius: 999px; background: ${t.sendBg}; color: ${t.sendFg};
  display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px;
}
</style></head><body>
<div class="window">
  <aside class="sidebar">
    <div class="sb-top">
      <div class="dots">
        <span class="dot" style="background:#ef4444"></span>
        <span class="dot" style="background:#f59e0b"></span>
        <span class="dot" style="background:#22c55e"></span>
      </div>
      <span class="badge mono">v1.0.0</span>
    </div>
    <div class="sb-brand">${LOGO_SVG}<span>auralith-t3</span></div>
    <div class="sb-sec">Threads</div>
    <div class="sb-list">
      <div class="sb-item active"><span>灵曜流光边框与 64 帧像素伙伴</span><span class="mono" style="font-size:11px;opacity:.7">now</span></div>
      <div class="sb-item"><span>61 项深浅双模式色彩角色适配</span></div>
      <div class="sb-item"><span>1920×1080 字符矩阵程序化壁纸</span></div>
      <div class="sb-item"><span>Windows 免环境图形化安装器</span></div>
    </div>
    <div class="sb-foot">
      <span>Auralith + Companions</span>
      <span class="mono">${isDark ? "DARK" : "LIGHT"}</span>
    </div>
  </aside>
  <main class="main">
    <div class="header">
      <span>灵曜流光边框与 64 帧像素伙伴</span>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="badge mono">61 Roles · Zero JS</span>
        <span class="badge">灵曜 · Auralith for T3 Code</span>
      </div>
    </div>
    <div class="content">
      <div class="thread">
        <div class="user-bubble">为 T3 Code 打造一套灵曜原生光学主题：支持深浅双模式、全框 360° 动态流光、字符矩阵背景，以及踩在输入框右上角边界的四只原创像素伙伴。</div>
        <div class="assistant">
          <div>已完成 <strong>灵曜 · Auralith for T3 Code</strong> 全套 6 款双模式原生主题，全部通过 T3 Code 61 项色彩角色与 CSS 安全规范校验：</div>
          <div class="quote">仅使用 T3 Code 官方稳定选择器与纯 CSS 渲染，无任何 JS 注入或后台驻留进程；输入框聚焦打字时像素伙伴自动暂停，保持极致专注。</div>
          <div class="codeblock">
            <div class="codehead"><span class="mono">src/build-themes.mjs</span><span class="mono">64-frame · 8–10 FPS</span></div>
            <div class="codebody mono"><span style="color:${t.codeKw}">const</span> <span style="color:${t.codeFn}">auraBorder</span> = <span style="color:${t.codeStr}">"conic-gradient(from var(--al-rim-angle), #5CC6FC, #4285F4, #A58AF8, #F472B6, #FBBC04)"</span>;
<span style="color:${t.codeKw}">export const</span> companions = [<span style="color:${t.codeStr}">"偶鲸鲸"</span>, <span style="color:${t.codeStr}">"小克"</span>, <span style="color:${t.codeStr}">"哈吉米"</span>, <span style="color:${t.codeStr}">"星星龙"</span>]; <span style="color:${t.muted}">// 64 frames · focus-pause</span>
<span style="color:${t.codeKw}">const</span> coverageRoles = <span style="color:${t.codeNum}">61</span> * <span style="color:${t.codeNum}">2</span>; <span style="color:${t.muted}">// Dark + Light dual-appearance parity</span></div>
          </div>
        </div>
      </div>
      <div class="composer-wrap">
        <div class="pets">${FOUR_PETS_SVG}</div>
        <div class="composer">
          <div class="comp-text">输入任何想法，聚焦瞬间全框 360° 灵曜光边加速流转，四小只安静守护...</div>
          <div class="comp-foot">
            <div class="comp-pills">
              <span class="badge">✦ 灵曜 Auralith</span>
              <span class="badge mono">64-Frame Sprite</span>
              <span class="badge">打字自动暂停</span>
            </div>
            <div class="send">↑</div>
          </div>
        </div>
      </div>
    </div>
  </main>
</div>
</body></html>`;
}

function palettesHtml() {
  const cards = [
    { name: "Auralith Dark", sub: "深空灵曜 · 钴蓝", sb: "#09090B", cv: "#0E0E11", card: "#141418", fg: "#F2F2F5", mut: "#8A8A98", acc: "#669DF6", rim: "conic-gradient(from 35deg,#5CC6FC,#4285F4,#A58AF8,#F472B6,#FBBC04,#5CC6FC)", dark: true },
    { name: "Crystal Light", sub: "白昼冷晶 · 钴蓝", sb: "#E8EEF6", cv: "#F4F7FB", card: "#FFFFFF", fg: "#0F172A", mut: "#4B5B73", acc: "#2563EB", rim: "conic-gradient(from 35deg,#0284C7,#2563EB,#7C3AED,#E11D48,#D97706,#0284C7)", dark: false },
    { name: "Warm Basalt", sub: "暖炭玄岩 · 陶土暖橙", sb: "#10100F", cv: "#141413", card: "#1B1A18", fg: "#F2EFE9", mut: "#A39E93", acc: "#D97757", rim: "conic-gradient(from 35deg,#F6BD60,#F0A37E,#D97757,#EA580C,#FDE68A,#F6BD60)", dark: true },
    { name: "Alabaster Light", sub: "暖白画册 · 陶土暖橙", sb: "#EBE6DC", cv: "#F6F4EE", card: "#FFFFFF", fg: "#1C1814", mut: "#574F45", acc: "#C25934", rim: "conic-gradient(from 35deg,#D97706,#EA580C,#C25934,#9A3412,#F59E0B,#D97706)", dark: false },
    { name: "Iris Violet", sub: "深空灵曜 · 鸢尾紫晶", sb: "#09090B", cv: "#0E0E11", card: "#141418", fg: "#F2F2F5", mut: "#8A8A98", acc: "#A58AF8", rim: "conic-gradient(from 35deg,#C4B5FD,#A58AF8,#8B5CF6,#E879F9,#38BDF8,#C4B5FD)", dark: true },
    { name: "Amber & Mono", sub: "琥珀流金 · 纯银钛单色", sb: "#09090B", cv: "#0E0E11", card: "#141418", fg: "#F2F2F5", mut: "#8A8A98", acc: "#F2B84B", rim: "conic-gradient(from 35deg,#FDE68A,#FBBF24,#F59E0B,#CBD5E1,#FFFFFF,#FDE68A)", dark: true },
  ];

  const cardMarkup = cards.map((c) => `
    <div class="pcard" style="background:${c.cv};color:${c.fg};border-color:${c.dark ? "rgba(218,228,255,.12)" : "rgba(15,23,42,.12)"}">
      <div class="psb" style="background:${c.sb};border-color:${c.dark ? "rgba(218,228,255,.07)" : "rgba(15,23,42,.08)"}">
        <div class="prow act" style="background:${c.dark ? "rgba(255,255,255,.08)" : "#fff"}">
          <span class="pbar" style="background:${c.acc};box-shadow:0 0 8px ${c.acc}"></span>
          <span class="pline" style="background:${c.fg};width:56%"></span>
        </div>
        <div class="prow"><span class="pline" style="background:${c.mut};width:70%;opacity:.55"></span></div>
        <div class="prow"><span class="pline" style="background:${c.mut};width:48%;opacity:.45"></span></div>
        <div class="swatch mono" style="color:${c.mut}">${c.cv}</div>
      </div>
      <div class="pmain" style="background:radial-gradient(70% 90px at 50% 100%, ${c.acc}22, transparent 78%), ${c.cv}">
        <div class="phead">
          <div>
            <div class="pname">${c.name}</div>
            <div class="psub" style="color:${c.mut}">${c.sub}</div>
          </div>
          <span class="pdot" style="background:${c.acc};box-shadow:0 0 10px ${c.acc}"></span>
        </div>
        <div class="pbub" style="background:${c.card};border-color:${c.dark ? "rgba(218,228,255,.09)" : "rgba(15,23,42,.09)"}">
          <span class="pline" style="background:${c.fg};width:78%;opacity:.82"></span>
          <span class="pline" style="background:${c.mut};width:54%;opacity:.5"></span>
        </div>
        <div class="pcomp" style="background:${c.card}">
          <div class="pcomp-rim" style="background:${c.rim}"></div>
          <span class="pline" style="background:${c.mut};width:46%;opacity:.55"></span>
          <span class="psend" style="background:${c.acc}"></span>
        </div>
      </div>
    </div>
  `).join("");

  return `<!doctype html><html><head><meta charset="utf-8"><style>
${BASE_CSS}
body {
  width: 1440px; height: 860px; padding: 38px 44px;
  background: radial-gradient(80% 340px at 50% 100%, rgba(66,133,244,.14), rgba(155,114,203,.06) 46%, transparent 80%), #08090C;
  color: #F2F2F5; display: flex; flex-direction: column; gap: 24px;
}
.top { display: flex; align-items: baseline; justify-content: space-between; }
.top h1 { font-size: 26px; font-weight: 650; letter-spacing: -.02em; }
.top p { font-size: 14px; color: #8A8A98; }
.grid { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.pcard {
  border-radius: 16px; border: 1px solid; overflow: hidden; display: flex;
  box-shadow: 0 22px 46px -14px rgba(0,0,0,.68);
}
.psb { width: 108px; padding: 14px 10px; border-right: 1px solid; display: flex; flex-direction: column; gap: 8px; }
.prow { position: relative; height: 26px; border-radius: 6px; display: flex; align-items: center; padding: 0 8px 0 11px; }
.pbar { position: absolute; left: 3px; top: 5px; bottom: 5px; width: 2.5px; border-radius: 99px; }
.pline { display: block; height: 6px; border-radius: 99px; }
.swatch { margin-top: auto; font-size: 10.5px; }
.pmain { flex: 1; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; }
.phead { display: flex; align-items: center; justify-content: space-between; }
.pname { font-size: 16px; font-weight: 650; }
.psub { font-size: 12px; margin-top: 2px; }
.pdot { width: 12px; height: 12px; border-radius: 999px; }
.pbub { padding: 12px; border-radius: 11px; border: 1px solid; display: flex; flex-direction: column; gap: 7px; }
.pcomp {
  position: relative; height: 42px; border-radius: 10px; padding: 0 12px;
  display: flex; align-items: center; justify-content: space-between;
}
.pcomp-rim {
  position: absolute; inset: -1.5px; border-radius: inherit; padding: 1.8px;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
.psend { width: 18px; height: 18px; border-radius: 999px; }
</style></head><body>
  <div class="top">
    <h1>灵曜 · Auralith for T3 Code · 六套深浅双模式配色</h1>
    <p class="mono">61 Color Roles × Dark/Light Parity · 360° Aura Border</p>
  </div>
  <div class="grid">${cardMarkup}</div>
</body></html>`;
}

function socialPreviewHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
${BASE_CSS}
body {
  width: 1280px; height: 640px; padding: 54px 62px;
  background:
    radial-gradient(50% 240px at 72% 85%, rgba(66,133,244,.22), rgba(155,114,203,.10) 48%, transparent 78%),
    radial-gradient(36% 180px at 20% 20%, rgba(92,198,252,.10), transparent 72%),
    url("${BG_DARK_URL}") center / cover no-repeat, #08090C;
  color: #F2F2F5; display: flex; align-items: center; justify-content: space-between; gap: 46px;
}
.left { width: 520px; display: flex; flex-direction: column; gap: 18px; }
.logo-box { width: 72px; height: 72px; filter: drop-shadow(0 10px 26px rgba(66,133,244,.42)); }
.logo-box svg { width: 100%; height: 100%; }
h1 {
  font-size: 52px; font-weight: 750; line-height: 1.06; letter-spacing: -.03em;
  background: linear-gradient(180deg, #FFFFFF 28%, #C4D4F4 100%);
  -webkit-background-clip: text; color: transparent;
}
.cn { font-size: 22px; font-weight: 500; letter-spacing: .24em; color: #A6B0C8; }
.desc { font-size: 16px; line-height: 1.6; color: #9EA4B8; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
.tag {
  font-size: 12px; padding: 5px 11px; border-radius: 999px;
  background: rgba(255,255,255,.05); border: 1px solid rgba(218,228,255,.14); color: #DCE6FF;
}
.right {
  flex: 1; height: 470px; border-radius: 18px; overflow: hidden;
  border: 1px solid rgba(218,228,255,.15);
  box-shadow: 0 34px 80px -16px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.16);
  transform: perspective(1100px) rotateY(-8deg) rotateX(2deg);
  background: #0E0E11; display: flex; flex-direction: column; justify-content: space-between;
  padding: 22px 24px 24px;
}
.r-top { display: flex; justify-content: space-between; align-items: center; color: #8A8A98; font-size: 12px; }
.r-bub {
  align-self: flex-end; max-width: 82%; padding: 11px 15px; border-radius: 14px;
  background: #131418; border: 1px solid rgba(218,228,255,.09); font-size: 13.5px; color: #F2F2F5;
}
.r-code {
  padding: 13px 15px; border-radius: 10px; background: #0B0C10;
  border: 1px solid rgba(218,228,255,.08); font-size: 12px; line-height: 1.65; color: #C4C4CE;
}
.r-comp-wrap { position: relative; margin-top: 24px; }
.r-pets { position: absolute; right: 14px; bottom: calc(100% - 1px); width: 220px; height: 29.5px; }
.r-pets svg { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
.r-comp {
  position: relative; border-radius: 13px; background: rgba(20,21,26,.96);
  padding: 14px 16px; display: flex; justify-content: space-between; align-items: center;
  box-shadow: 0 0 28px -4px rgba(76,154,255,.46);
}
.r-comp::before {
  content: ""; position: absolute; inset: -2px; border-radius: inherit; padding: 2.2px;
  background: conic-gradient(from 40deg, #5CC6FC, #4285F4, #A58AF8, #F472B6, #FBBC04, #34D399, #FFFFFF, #5CC6FC);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
</style></head><body>
  <div class="left">
    <div class="logo-box">${LOGO_SVG}</div>
    <div>
      <h1>灵曜 · Auralith</h1>
      <div class="cn" style="margin-top:6px">AURALITH · FOR T3 CODE</div>
    </div>
    <p class="desc">Zero-JS native optical theme suite for T3 Code by Tommy-hang — 6 dual-appearance palettes, 360° dynamic aura border, procedural character-matrix wallpapers &amp; 64-frame original pixel companions.</p>
    <div class="tags mono">
      <span class="tag">FREE · NON-COMMERCIAL</span>
      <span class="tag">ZERO JS</span>
      <span class="tag">61 COLOR ROLES</span>
      <span class="tag">© TOMMY-HANG</span>
    </div>
  </div>
  <div class="right">
    <div class="r-top mono"><span>T3 Code · Auralith + Companions</span><span>64-Frame · 8 FPS</span></div>
    <div class="r-bub">为 T3 Code 带来灵曜光学质感与四只原创像素伙伴！</div>
    <div class="r-code mono">
      <span style="color:#A58AF8">theme</span>: <span style="color:#50A37B">"Auralith + Companions"</span>,<br>
      <span style="color:#669DF6">palettes</span>: [<span style="color:#50A37B">"Auralith"</span>, <span style="color:#50A37B">"Crystal"</span>, <span style="color:#50A37B">"Warm"</span>, <span style="color:#50A37B">"Alabaster"</span>],<br>
      <span style="color:#669DF6">companions</span>: [<span style="color:#38BDF8">"偶鲸鲸"</span>, <span style="color:#D97757">"小克"</span>, <span style="color:#A58AF8">"哈吉米"</span>, <span style="color:#D7DFEF">"星星龙"</span>]
    </div>
    <div class="r-comp-wrap">
      <div class="r-pets">${FOUR_PETS_SVG}</div>
      <div class="r-comp">
        <span style="font-size:13px;color:#8A8A98">打字自动停止 · 全框 360° 灵曜流光</span>
        <span style="width:26px;height:26px;border-radius:99px;background:#F2F3F7;color:#0E0F14;display:inline-flex;align-items:center;justify-content:center;font-weight:700">↑</span>
      </div>
    </div>
  </div>
</body></html>`;
}

const browser = findBrowser();
fs.mkdirSync(OUT_DIR, { recursive: true });
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "al-t3-render-"));

const JOBS = [
  { name: "social-preview.png", w: 1280, h: 640, html: socialPreviewHtml() },
  { name: "palettes.png", w: 1440, h: 860, html: palettesHtml() },
  { name: "hero-dark.png", w: 1440, h: 900, html: heroHtml("dark") },
  { name: "hero-light.png", w: 1440, h: 900, html: heroHtml("light") },
];

try {
  for (const job of JOBS) {
    const htmlPath = path.join(tmpDir, `${job.name}.html`);
    const outPath = path.join(OUT_DIR, job.name);
    fs.writeFileSync(htmlPath, job.html, "utf8");
    execFileSync(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        `--window-size=${job.w},${job.h}`,
        `--screenshot=${outPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: "pipe", timeout: 25000 }
    );
    const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`Rendered assets/screenshots/${job.name} (${job.w}x${job.h}, ${kb} KB)`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
