#!/usr/bin/env node
/**
 * 灵曜 · Auralith for T3 Code — Theme Generator
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Generates 6 dual-appearance native T3 Code themes (61 dark + 61 light color roles + pure CSS).
 * Licensed under Auralith Source-Available Non-Commercial License v1.0 (see LICENSE).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  FRAME_COUNT,
  DISPLAY_W,
  DISPLAY_H,
  buildCompanionSpriteDataUri,
} from "./build-companion-sprite.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const THEMES_DIR = path.join(ROOT_DIR, "themes");

/**
 * Base Dark Palette: 深空灵曜 (Auralith Neutral Dark)
 */
function makeAuralithDark(accent) {
  return {
    canvas: "#0E0E11",
    chrome: "#09090B",
    toolbar: "#0D0E12",
    toolbarForeground: "#F2F2F5",
    toolbarBorder: "#1A1C24",
    toolbarControl: "#16171E",
    toolbarControlForeground: "#C4C4CE",
    toolbarControlHover: "#20222C",
    surface: "#141418",
    surfaceRaised: "#191A21",
    surfaceOverlay: "#131419",
    text: "#F2F2F5",
    textMuted: "#8A8A98",
    border: "#1F212B",
    input: "#0A0B0F",
    focus: accent.dark,
    accent: accent.dark,
    accentForeground: accent.darkForeground,
    secondary: "#1C1C22",
    secondaryForeground: "#C4C4CE",
    muted: "#141418",
    mutedForeground: "#8A8A98",
    placeholder: "#626270",
    secondaryLabel: "#C4C4CE",
    iconMuted: "#8A8A98",
    error: "#E5534B",
    errorForeground: "#FFFFFF",
    errorSurface: "#271518",
    warning: "#F2B84B",
    warningForeground: "#14120E",
    warningSurface: "#261F14",
    update: "#50A37B",
    updateForeground: "#FFFFFF",
    updateSurface: "#13231D",
    accentSurface: accent.darkSurface,
    accentSurfaceForeground: accent.darkSurfaceForeground,
    messageSurface: "#131418",
    messageForeground: "#F2F2F5",
    messageAction: "#1C1D24",
    messageActionForeground: "#C4C4CE",
    messageActionHover: "#262832",
    codeBackground: "#0B0C10",
    codeForeground: "#E6E8F0",
    searchMatchBackground: accent.darkSearchBg,
    searchMatchForeground: "#F2F2F5",
    searchMatchActiveBackground: accent.darkSearchActiveBg,
    searchMatchActiveForeground: accent.darkForeground,
    sidebar: "#09090B",
    sidebarForeground: "#F2F2F5",
    sidebarMutedForeground: "#8A8A98",
    sidebarControlSurface: "#141418",
    sidebarRowHover: "#15161B",
    sidebarRowActive: "#1C1D24",
    sidebarRowSelected: "#1C1D24",
    sidebarBorder: "#191B22",
    terminalBackground: "#08090C",
    terminalForeground: "#E8EAF0",
    terminalCursor: accent.dark,
    terminalSelection: accent.darkTerminalSelection,
    terminalScrollbar: "#2D313D",
    terminalScrollbarHover: "#484F63",
  };
}

/**
 * Base Light Palette: 白昼冷晶 (Crystal Daylight)
 */
function makeCrystalLight(accent) {
  return {
    canvas: "#F4F7FB",
    chrome: "#E8EEF6",
    toolbar: "#F0F4FA",
    toolbarForeground: "#0F172A",
    toolbarBorder: "#D7E0EC",
    toolbarControl: "#FFFFFF",
    toolbarControlForeground: "#334155",
    toolbarControlHover: "#E6EDF7",
    surface: "#FFFFFF",
    surfaceRaised: "#FFFFFF",
    surfaceOverlay: "#FCFDFF",
    text: "#0F172A",
    textMuted: "#4B5B73",
    border: "#D6DFEC",
    input: "#EEF3FA",
    focus: accent.light,
    accent: accent.light,
    accentForeground: accent.lightForeground,
    secondary: "#E9EFF8",
    secondaryForeground: "#334155",
    muted: "#ECF1F9",
    mutedForeground: "#4B5B73",
    placeholder: "#596880",
    secondaryLabel: "#334155",
    iconMuted: "#556682",
    error: "#DC2626",
    errorForeground: "#FFFFFF",
    errorSurface: "#FEE2E2",
    warning: "#D97706",
    warningForeground: "#FFFFFF",
    warningSurface: "#FEF3C7",
    update: "#059669",
    updateForeground: "#FFFFFF",
    updateSurface: "#D1FAE5",
    accentSurface: accent.lightSurface,
    accentSurfaceForeground: accent.lightSurfaceForeground,
    messageSurface: "#FFFFFF",
    messageForeground: "#0F172A",
    messageAction: "#EEF3FA",
    messageActionForeground: "#334155",
    messageActionHover: "#E1E9F6",
    codeBackground: "#EFF4FB",
    codeForeground: "#0F172A",
    searchMatchBackground: accent.lightSearchBg,
    searchMatchForeground: "#0F172A",
    searchMatchActiveBackground: accent.light,
    searchMatchActiveForeground: accent.lightForeground,
    sidebar: "#E8EEF6",
    sidebarForeground: "#0F172A",
    sidebarMutedForeground: "#4B5B73",
    sidebarControlSurface: "#FFFFFF",
    sidebarRowHover: "#DDE5F0",
    sidebarRowActive: "#FFFFFF",
    sidebarRowSelected: "#FFFFFF",
    sidebarBorder: "#D5DFEC",
    terminalBackground: "#E6EDF7",
    terminalForeground: "#0F172A",
    terminalCursor: accent.light,
    terminalSelection: accent.lightTerminalSelection,
    terminalScrollbar: "#B8C5D8",
    terminalScrollbarHover: "#8EA0BA",
  };
}

/**
 * Warm Dark Palette: 暖炭玄岩 (Warm Basalt Dark)
 */
function makeWarmDark() {
  return {
    canvas: "#141413",
    chrome: "#10100F",
    toolbar: "#131211",
    toolbarForeground: "#F2EFE9",
    toolbarBorder: "#23211E",
    toolbarControl: "#1C1B18",
    toolbarControlForeground: "#CEC8BC",
    toolbarControlHover: "#262420",
    surface: "#1B1A18",
    surfaceRaised: "#23201D",
    surfaceOverlay: "#181614",
    text: "#F2EFE9",
    textMuted: "#A39E93",
    border: "#282521",
    input: "#0E0D0C",
    focus: "#D97757",
    accent: "#D97757",
    accentForeground: "#FFFFFF",
    secondary: "#22201D",
    secondaryForeground: "#CEC8BC",
    muted: "#1B1A18",
    mutedForeground: "#A39E93",
    placeholder: "#6E6A61",
    secondaryLabel: "#CEC8BC",
    iconMuted: "#A39E93",
    error: "#E5534B",
    errorForeground: "#FFFFFF",
    errorSurface: "#291817",
    warning: "#E5A93B",
    warningForeground: "#14120E",
    warningSurface: "#292114",
    update: "#56A87E",
    updateForeground: "#FFFFFF",
    updateSurface: "#15251E",
    accentSurface: "#2B1D17",
    accentSurfaceForeground: "#E59377",
    messageSurface: "#1A1917",
    messageForeground: "#F2EFE9",
    messageAction: "#24221F",
    messageActionForeground: "#CEC8BC",
    messageActionHover: "#2E2B27",
    codeBackground: "#100F0E",
    codeForeground: "#EDE9E0",
    searchMatchBackground: "#442C22",
    searchMatchForeground: "#F2EFE9",
    searchMatchActiveBackground: "#B85C3D",
    searchMatchActiveForeground: "#FFFFFF",
    sidebar: "#10100F",
    sidebarForeground: "#F2EFE9",
    sidebarMutedForeground: "#A39E93",
    sidebarControlSurface: "#1B1A18",
    sidebarRowHover: "#1A1917",
    sidebarRowActive: "#23211E",
    sidebarRowSelected: "#23211E",
    sidebarBorder: "#22201D",
    terminalBackground: "#0E0D0C",
    terminalForeground: "#EDE9E0",
    terminalCursor: "#D97757",
    terminalSelection: "#442B21",
    terminalScrollbar: "#3A3631",
    terminalScrollbarHover: "#565048",
  };
}

/**
 * Warm Light Palette: 暖白画册 (Alabaster Paper Light)
 */
function makeAlabasterLight() {
  return {
    canvas: "#F6F4EE",
    chrome: "#EBE6DC",
    toolbar: "#F2EEE6",
    toolbarForeground: "#1C1814",
    toolbarBorder: "#DCD4C6",
    toolbarControl: "#FFFFFF",
    toolbarControlForeground: "#3F3830",
    toolbarControlHover: "#ECE6DA",
    surface: "#FFFFFF",
    surfaceRaised: "#FFFFFF",
    surfaceOverlay: "#FDFBF7",
    text: "#1C1814",
    textMuted: "#574F45",
    border: "#DBD4C7",
    input: "#F1EEE6",
    focus: "#C25934",
    accent: "#C25934",
    accentForeground: "#FFFFFF",
    secondary: "#EFECE3",
    secondaryForeground: "#3F3830",
    muted: "#F1EEE6",
    mutedForeground: "#574F45",
    placeholder: "#645B50",
    secondaryLabel: "#3F3830",
    iconMuted: "#665C4E",
    error: "#DC2626",
    errorForeground: "#FFFFFF",
    errorSurface: "#FEE2E2",
    warning: "#D97706",
    warningForeground: "#FFFFFF",
    warningSurface: "#FEF3C7",
    update: "#15803D",
    updateForeground: "#FFFFFF",
    updateSurface: "#DCFCE7",
    accentSurface: "#F8E6DE",
    accentSurfaceForeground: "#B54D28",
    messageSurface: "#FFFFFF",
    messageForeground: "#1C1814",
    messageAction: "#F2EFE7",
    messageActionForeground: "#3F3830",
    messageActionHover: "#E7E1D5",
    codeBackground: "#F1ECE2",
    codeForeground: "#1C1814",
    searchMatchBackground: "#F7DFD3",
    searchMatchForeground: "#1C1814",
    searchMatchActiveBackground: "#C25934",
    searchMatchActiveForeground: "#FFFFFF",
    sidebar: "#EBE6DC",
    sidebarForeground: "#1C1814",
    sidebarMutedForeground: "#574F45",
    sidebarControlSurface: "#FFFFFF",
    sidebarRowHover: "#E2DBD0",
    sidebarRowActive: "#FFFFFF",
    sidebarRowSelected: "#FFFFFF",
    sidebarBorder: "#DDD6C8",
    terminalBackground: "#EAE4D8",
    terminalForeground: "#1C1814",
    terminalCursor: "#C25934",
    terminalSelection: "#F2D4C6",
    terminalScrollbar: "#C8BFAE",
    terminalScrollbarHover: "#A89E8B",
  };
}

const PIXEL_COMPANIONS_DATA_URI = buildCompanionSpriteDataUri();
const SPRITE_TOTAL_W = DISPLAY_W * FRAME_COUNT;

/**
 * Generates the Auralith optical CSS layer using ONLY T3 Code's stable selectors.
 */
function buildCss(cfg) {
  const d = cfg.darkOptics;
  const l = cfg.lightOptics;
  const companionCss = cfg.companions ? `
/* ── 4-Pet Choreographed Original Pixel Companions (偶鲸鲸 + 小克 + 哈吉米 + 星星龙) ── */
/* Anchored strictly ON the top-right border of composer with full !important resets against Tailwind after:inset-0 */
[data-chat-composer-form],
[data-slot="composer-host"] {
  position: relative !important;
  overflow: visible !important;
}

[data-slot="composer-host"]::after {
  content: "" !important;
  display: block !important;
  position: absolute !important;
  inset: auto !important;
  top: auto !important;
  left: auto !important;
  right: 16px !important;
  bottom: calc(100% - 1px) !important;
  width: ${DISPLAY_W}px !important;
  height: ${DISPLAY_H}px !important;
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  background-image: url("${PIXEL_COMPANIONS_DATA_URI}") !important;
  background-size: ${SPRITE_TOTAL_W}px ${DISPLAY_H}px !important;
  background-repeat: no-repeat !important;
  background-position: 0px 0px;
  image-rendering: pixelated !important;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.48)) !important;
  pointer-events: none !important;
  z-index: 30 !important;
  transform: none !important;
  animation: al-pet-story 8s steps(${FRAME_COUNT}, end) infinite !important;
}

/* Auto-pause companions while typing inside the composer for distraction-free focus */
[data-slot="composer-host"]:focus-within::after {
  animation-play-state: paused !important;
}
` : "";
  return `/* 灵曜 · Auralith for T3 Code — ${cfg.label}
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * Pure optical CSS targeting T3 Code stable selectors only.
 */

@property --al-rim-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

:root {
  --al-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --al-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
  --al-font-sans: "Google Sans Flex", "Google Sans", "Google Sans Text", "Inter", "Segoe UI Variable", "PingFang SC", "Noto Sans SC", "Microsoft YaHei UI", system-ui, sans-serif;
  --al-font-mono: "JetBrains Mono", "Cascadia Code", "Fira Code", "Google Sans Code", Consolas, ui-monospace, monospace;
}

.dark {
  --al-canvas: ${d.canvas};
  --al-sidebar: ${d.sidebar};
  --al-card: ${d.card};
  --al-bubble: ${d.bubble};
  --al-bubble-sheen: ${d.bubbleSheen};
  --al-composer-bg: ${d.composerBg};
  --al-composer-sheen: ${d.composerSheen};
  --al-popover-bg: ${d.popoverBg};
  --al-popover-sheen: ${d.popoverSheen};
  --al-dialog-bg: ${d.dialogBg};
  --al-code-bg: ${d.codeBg};
  --al-code-header: ${d.codeHeader};
  --al-well-bg: ${d.wellBg};
  --al-border-1: ${d.border1};
  --al-border-2: ${d.border2};
  --al-menu-border: ${d.menuBorder};
  --al-specular: ${d.specular};
  --al-specular-strong: ${d.specularStrong};
  --al-shadow-bubble: ${d.shadowBubble};
  --al-shadow-composer: ${d.shadowComposer};
  --al-shadow-composer-focus: ${d.shadowComposerFocus};
  --al-shadow-popover: ${d.shadowPopover};
  --al-shadow-dialog: ${d.shadowDialog};
  --al-shadow-card: ${d.shadowCard};
  --al-shadow-well: ${d.shadowWell};
  --al-accent: ${d.accent};
  --al-link: ${d.link};
  --al-row-hover: ${d.rowHover};
  --al-row-active: ${d.rowActive};
  --al-row-active-shadow: ${d.rowActiveShadow};
  --al-row-active-wash: ${d.rowActiveWash};
  --al-bar-grad: ${d.barGrad};
  --al-bar-glow: ${d.barGlow};
  --al-rim-grad: ${d.auraRim};
  --al-focus-border: ${d.focusBorder};
  --al-focus-ring: ${d.focusRing};
  --al-aura-horizon: ${d.auraHorizon};
  --al-aura-core: ${d.auraCore};
  --al-aura-zenith: ${d.auraZenith};
  --al-grid-dot: ${d.gridDot};
  --al-quote-bar: ${d.quoteBar};
  --al-quote-glow: ${d.quoteGlow};
  --al-quote-wash: ${d.quoteWash};
  --al-table-head: ${d.tableHead};
  --al-table-hover: ${d.tableHover};
  --al-kbd-bg: ${d.kbdBg};
  --al-kbd-shadow: ${d.kbdShadow};
  --al-scroll: ${d.scroll};
  --al-scroll-hover: ${d.scrollHover};
  --al-selection: ${d.selection};
  --al-header-bg: ${d.headerBg};
}

:root:not(.dark) {
  --al-canvas: ${l.canvas};
  --al-sidebar: ${l.sidebar};
  --al-card: ${l.card};
  --al-bubble: ${l.bubble};
  --al-bubble-sheen: ${l.bubbleSheen};
  --al-composer-bg: ${l.composerBg};
  --al-composer-sheen: ${l.composerSheen};
  --al-popover-bg: ${l.popoverBg};
  --al-popover-sheen: ${l.popoverSheen};
  --al-dialog-bg: ${l.dialogBg};
  --al-code-bg: ${l.codeBg};
  --al-code-header: ${l.codeHeader};
  --al-well-bg: ${l.wellBg};
  --al-border-1: ${l.border1};
  --al-border-2: ${l.border2};
  --al-menu-border: ${l.menuBorder};
  --al-specular: ${l.specular};
  --al-specular-strong: ${l.specularStrong};
  --al-shadow-bubble: ${l.shadowBubble};
  --al-shadow-composer: ${l.shadowComposer};
  --al-shadow-composer-focus: ${l.shadowComposerFocus};
  --al-shadow-popover: ${l.shadowPopover};
  --al-shadow-dialog: ${l.shadowDialog};
  --al-shadow-card: ${l.shadowCard};
  --al-shadow-well: ${l.shadowWell};
  --al-accent: ${l.accent};
  --al-link: ${l.link};
  --al-row-hover: ${l.rowHover};
  --al-row-active: ${l.rowActive};
  --al-row-active-shadow: ${l.rowActiveShadow};
  --al-row-active-wash: ${l.rowActiveWash};
  --al-bar-grad: ${l.barGrad};
  --al-bar-glow: ${l.barGlow};
  --al-rim-grad: ${l.auraRim};
  --al-focus-border: ${l.focusBorder};
  --al-focus-ring: ${l.focusRing};
  --al-aura-horizon: ${l.auraHorizon};
  --al-aura-core: ${l.auraCore};
  --al-aura-zenith: ${l.auraZenith};
  --al-grid-dot: ${l.gridDot};
  --al-quote-bar: ${l.quoteBar};
  --al-quote-glow: ${l.quoteGlow};
  --al-quote-wash: ${l.quoteWash};
  --al-table-head: ${l.tableHead};
  --al-table-hover: ${l.tableHover};
  --al-kbd-bg: ${l.kbdBg};
  --al-kbd-shadow: ${l.kbdShadow};
  --al-scroll: ${l.scroll};
  --al-scroll-hover: ${l.scrollHover};
  --al-selection: ${l.selection};
  --al-header-bg: ${l.headerBg};
}

/* ── Global Typography, Selection & Lucide Optical Stroke ── */
body {
  font-family: var(--al-font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

::selection {
  background-color: var(--al-selection);
  color: inherit;
}

svg.lucide {
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ── Native & Overlay Scrollbars ── */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--al-scroll);
  border-radius: 999px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--al-scroll-hover);
}

[data-slot="scroll-area-scrollbar"] {
  padding: 2px;
}

[data-slot="scroll-area-thumb"] {
  background-color: var(--al-scroll) !important;
  border-radius: 999px !important;
  transition: background-color 140ms ease !important;
}

[data-slot="scroll-area-scrollbar"]:hover [data-slot="scroll-area-thumb"],
[data-slot="scroll-area-thumb"]:hover {
  background-color: var(--al-scroll-hover) !important;
}

/* ── App Sidebar & Luminous Thread Rail ── */
[data-slot="sidebar"],
[data-slot="sidebar-inner"] {
  background-color: var(--al-sidebar) !important;
}

[data-slot="sidebar-inner"] {
  border-right-color: var(--al-border-1) !important;
}

[data-slot="project-monogram"] {
  border-radius: 7px !important;
  box-shadow: inset 0 1px 0 var(--al-specular), 0 1px 3px rgba(0, 0, 0, 0.24) !important;
}

[data-thread-item] {
  position: relative !important;
  border-radius: 7px !important;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 140ms ease, box-shadow 160ms ease !important;
}

[data-thread-item]:hover:not([data-active="true"]):not([data-selected="true"]):not([aria-current="page"]):not([aria-selected="true"]) {
  background-color: var(--al-row-hover) !important;
}

[data-thread-item]:is([data-active="true"], [data-selected="true"], [aria-current="page"], [aria-selected="true"], [data-state="active"]) {
  background-color: var(--al-row-active) !important;
  background-image: var(--al-row-active-wash) !important;
  box-shadow: var(--al-row-active-shadow) !important;
}

[data-thread-item]:is([data-active="true"], [data-selected="true"], [aria-current="page"], [aria-selected="true"], [data-state="active"])::before {
  content: "";
  position: absolute;
  left: 3px;
  top: 6px;
  bottom: 6px;
  width: 2.5px;
  border-radius: 999px;
  background: var(--al-bar-grad);
  box-shadow: var(--al-bar-glow);
  pointer-events: none;
}

/* ── Chat Header (Frosted Optical Bar) ── */
[data-chat-header] {
  background-color: var(--al-header-bg) !important;
  backdrop-filter: blur(14px) saturate(135%);
  border-bottom: 1px solid var(--al-border-1) !important;
}

/* ── Conversation Canvas & Ambient Horizon Optical Aura ── */
.dark [data-workspace-area="conversation"] {
  background-color: var(--al-canvas) !important;
  background-image:
    var(--al-aura-core),
    var(--al-aura-horizon),
    var(--theme-background-image) !important;
  background-size: 100% 100%, 100% 100%, cover !important;
  background-position: center bottom, center bottom, center center !important;
  background-repeat: no-repeat, no-repeat, no-repeat !important;
}

:root:not(.dark) [data-workspace-area="conversation"] {
  background-color: var(--al-canvas) !important;
  background-image:
    var(--al-aura-core),
    var(--al-aura-horizon),
    var(--al-aura-zenith),
    var(--al-grid-dot) !important;
  background-size: 100% 100%, 100% 100%, 100% 100%, 24px 24px !important;
  background-repeat: no-repeat, no-repeat, no-repeat, repeat !important;
}

.messages-timeline-scroll {
  scroll-behavior: smooth;
}

[data-timeline-row-kind="message"] {
  animation: al-msg-in 210ms var(--al-ease-out) both;
}

/* ── Deep Space Auralith User Message Bubble ── */
[data-user-message-bubble] {
  border-radius: 16px !important;
  background-color: var(--al-bubble) !important;
  background-image: var(--al-bubble-sheen) !important;
  border: 1px solid var(--al-border-1) !important;
  box-shadow: var(--al-shadow-bubble) !important;
  transition: border-color 140ms ease, box-shadow 160ms ease !important;
}

[data-message-role="user"] [data-user-message-bubble]:hover {
  border-color: var(--al-border-2) !important;
}

/* ── Assistant Prose, Code Wells, Quotes, Tables & Graphite Keycaps ── */
.chat-markdown {
  line-height: 1.72;
  letter-spacing: 0.004em;
}

.chat-markdown :is(p, li) {
  line-height: 1.72;
}

.chat-markdown a {
  color: var(--al-link);
  text-decoration-color: color-mix(in srgb, var(--al-link) 52%, transparent);
  text-underline-offset: 2.5px;
  transition: color 120ms ease, text-decoration-color 120ms ease;
}

.chat-markdown a:hover {
  text-decoration-color: var(--al-link);
}

.chat-markdown :is(code, pre) {
  font-family: var(--al-font-mono);
  font-variant-ligatures: contextual common-ligatures;
  font-feature-settings: "calt" 1, "liga" 1;
}

.chat-markdown-codeblock {
  border-radius: 9px !important;
  background-color: var(--al-code-bg) !important;
  border: 1px solid var(--al-border-1) !important;
  box-shadow: inset 0 1px 0 var(--al-specular) !important;
  overflow: hidden;
}

.chat-markdown blockquote {
  position: relative;
  margin: 10px 0 !important;
  padding: 8px 16px 8px 15px !important;
  border: 0 !important;
  border-left: 0 !important;
  border-radius: 4px 8px 8px 4px !important;
  background-color: transparent !important;
  background-image: var(--al-quote-wash) !important;
}

.chat-markdown blockquote::before {
  content: "";
  position: absolute;
  left: 0;
  top: 3px;
  bottom: 3px;
  width: 2px;
  border-radius: 999px;
  background: var(--al-quote-bar);
  box-shadow: var(--al-quote-glow);
  pointer-events: none;
}

.chat-markdown hr {
  border: 0 !important;
  height: 1px !important;
  background: linear-gradient(90deg, transparent, var(--al-border-2) 16%, var(--al-border-2) 84%, transparent) !important;
}

.chat-markdown table {
  border-collapse: separate !important;
  border-spacing: 0 !important;
  border: 1px solid var(--al-border-1) !important;
  border-radius: 8px !important;
  overflow: hidden;
  font-variant-numeric: tabular-nums;
}

.chat-markdown thead th {
  background-color: var(--al-table-head) !important;
  border-bottom: 1px solid var(--al-border-2) !important;
  font-weight: 500;
}

.chat-markdown tbody tr + tr td {
  border-top: 1px solid var(--al-border-1) !important;
}

.chat-markdown tbody tr:hover td {
  background-color: var(--al-table-hover) !important;
  transition: background-color 100ms ease;
}

.chat-markdown kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 19px;
  height: 19px;
  padding: 0 5px;
  border-radius: 4px !important;
  border: 1px solid var(--al-border-2) !important;
  background-color: var(--al-kbd-bg) !important;
  box-shadow: var(--al-kbd-shadow) !important;
  font-family: var(--al-font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
}

/* ── Work / Tool Activity Rows ── */
[data-timeline-row-kind="work"] {
  font-variant-numeric: tabular-nums;
}

/* ── Floating Optical Aura Composer Island (Full 360° Dynamic Luminous Border) ── */
[data-slot="composer-host"] {
  position: relative !important;
  border-radius: 14px !important;
  background-color: var(--al-composer-bg) !important;
  background-image: var(--al-composer-sheen) !important;
  border: 1.5px solid transparent !important;
  box-shadow: var(--al-shadow-composer) !important;
  transition: box-shadow 220ms var(--al-ease-out) !important;
}

[data-slot="composer-host"]::before {
  content: "" !important;
  position: absolute !important;
  inset: -1.5px !important;
  border-radius: inherit !important;
  padding: 1.75px !important;
  background: var(--al-rim-grad) !important;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0) !important;
  -webkit-mask-composite: xor !important;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0) !important;
  opacity: 0.78 !important;
  pointer-events: none !important;
  z-index: 3 !important;
  animation: al-rim-spin 5.4s linear infinite !important;
  transition: opacity 200ms var(--al-ease-out), padding 180ms ease !important;
}

[data-slot="composer-host"]:hover::before {
  opacity: 0.94 !important;
  animation-duration: 3.6s !important;
}

[data-slot="composer-host"]:focus-within {
  box-shadow: var(--al-shadow-composer-focus) !important;
}

[data-slot="composer-host"]:focus-within::before {
  padding: 2px !important;
  opacity: 1 !important;
  animation-duration: 2.6s !important;
}

.composer-tiptap {
  font-size: 14px;
  line-height: 1.58;
}

/* ── Thread Details Card & Terminal Drawer ── */
[data-thread-details-card] {
  border-radius: 12px !important;
  background-color: var(--al-bubble) !important;
  background-image: var(--al-bubble-sheen) !important;
  border: 1px solid var(--al-border-1) !important;
  box-shadow: var(--al-shadow-card) !important;
}

[data-thread-terminal-drawer] {
  border-top: 1px solid var(--al-border-1) !important;
}

[data-settings-page-scroll] {
  background-color: var(--al-canvas) !important;
}

/* ── Glassmorphic Dialogs, Popovers, Menus & Tooltips ── */
[data-slot="popover-popup"],
[data-slot="menu-popup"] {
  border-radius: 13px !important;
  background-color: var(--al-popover-bg) !important;
  background-image: var(--al-popover-sheen) !important;
  backdrop-filter: blur(18px) saturate(145%);
  border: 1px solid var(--al-menu-border) !important;
  box-shadow: var(--al-shadow-popover) !important;
  animation: al-lens-in 175ms var(--al-ease-spring) backwards;
}

[data-slot="dialog-popup"] {
  border-radius: 16px !important;
  background-color: var(--al-dialog-bg) !important;
  background-image: var(--al-popover-sheen) !important;
  backdrop-filter: blur(20px) saturate(145%);
  border: 1px solid var(--al-menu-border) !important;
  box-shadow: var(--al-shadow-dialog) !important;
  animation: al-dialog-in 165ms var(--al-ease-out) backwards;
}

[data-slot="tooltip-popup"] {
  border-radius: 8px !important;
  background-color: var(--al-popover-bg) !important;
  background-image: var(--al-popover-sheen) !important;
  border: 1px solid var(--al-menu-border) !important;
  box-shadow: var(--al-shadow-card) !important;
  font-size: 11.5px;
  animation: al-dialog-in 120ms var(--al-ease-out) backwards;
}

/* ── Tactile Controls: Buttons, Inputs, Selects, Switches ── */
[data-slot="button"] {
  transition: background-color 130ms ease, border-color 130ms ease, color 130ms ease, box-shadow 150ms ease, transform 120ms var(--al-ease-spring) !important;
}

[data-slot="button"]:active:not(:disabled) {
  transform: scale(0.97);
}

[data-slot="input"],
[data-slot="select-trigger"] {
  border-radius: 8px !important;
  border-color: var(--al-border-1) !important;
  box-shadow: var(--al-shadow-well) !important;
  transition: border-color 130ms ease, box-shadow 140ms ease, background-color 130ms ease !important;
}

[data-slot="input"]:focus,
[data-slot="input"]:focus-visible,
[data-slot="select-trigger"]:focus-visible,
[data-slot="select-trigger"][aria-expanded="true"] {
  border-color: var(--al-focus-border) !important;
  box-shadow: var(--al-focus-ring) !important;
}

[data-slot="switch"] {
  border: 1px solid var(--al-border-1) !important;
  box-shadow: var(--al-shadow-well) !important;
  transition: background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease !important;
}

[data-slot="switch"]:focus-visible {
  box-shadow: var(--al-focus-ring) !important;
}
${companionCss}
/* ── Optical Motion Keyframes & Reduced-Motion Safeguard ── */
@keyframes al-rim-spin {
  0% { --al-rim-angle: 0deg; }
  100% { --al-rim-angle: 360deg; }
}

@keyframes al-lens-in {
  0% { opacity: 0; transform: scale(0.955) translateY(-3px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}

@keyframes al-dialog-in {
  0% { opacity: 0; transform: translateY(4px) scale(0.985); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes al-msg-in {
  0% { opacity: 0; transform: translateY(6px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes al-pet-story {
  from { background-position: 0px 0px; }
  to { background-position: -${SPRITE_TOTAL_W}px 0px; }
}

@media (prefers-reduced-motion: reduce) {
  [data-slot="composer-host"]::before,
  [data-slot="composer-host"]::after,
  [data-slot="popover-popup"],
  [data-slot="menu-popup"],
  [data-slot="dialog-popup"],
  [data-slot="tooltip-popup"],
  [data-timeline-row-kind="message"] {
    animation: none !important;
    transition: none !important;
  }
}
`;
}

// ── Shared Auralith + Crystal optics builder parameterized by accent ──
function makeAuralithOptics(o) {
  return {
    darkOptics: {
      canvas: "#0E0E11",
      sidebar: "#09090B",
      card: "#141418",
      bubble: "#131418",
      bubbleSheen: "linear-gradient(180deg, rgba(255, 255, 255, 0.028), transparent 55%)",
      composerBg: "rgba(20, 21, 26, 0.96)",
      composerSheen: "linear-gradient(172deg, rgba(255, 255, 255, 0.046), rgba(160, 185, 245, 0.014) 36%, rgba(10, 11, 16, 0.2))",
      popoverBg: "rgba(13, 14, 18, 0.94)",
      popoverSheen: "linear-gradient(180deg, rgba(182, 206, 255, 0.052), rgba(255, 255, 255, 0.012) 24%, transparent 54%)",
      dialogBg: "rgba(17, 18, 23, 0.97)",
      codeBg: "#0B0C10",
      codeHeader: "#13141A",
      wellBg: "#090A0D",
      border1: "rgba(218, 228, 255, 0.068)",
      border2: "rgba(218, 228, 255, 0.105)",
      menuBorder: "rgba(220, 230, 255, 0.115)",
      specular: "rgba(255, 255, 255, 0.085)",
      specularStrong: "rgba(255, 255, 255, 0.15)",
      shadowBubble: "inset 0 1px 0 rgba(255, 255, 255, 0.064), 0 6px 20px -10px rgba(0, 0, 0, 0.48)",
      shadowComposer: `inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 0 18px -6px ${o.darkFocusGlow}, 0 1px 2px rgba(0, 0, 0, 0.44), 0 10px 24px -6px rgba(0, 0, 0, 0.52), 0 20px 44px -14px rgba(0, 0, 0, 0.64)`,
      shadowComposerFocus: `inset 0 1px 0 ${o.darkFocusSpec}, 0 0 0 1px ${o.darkFocusHalo}, 0 0 26px -4px ${o.darkFocusGlow}, 0 16px 38px -10px ${o.darkFocusGlow}, 0 20px 44px -14px rgba(0, 0, 0, 0.72)`,
      shadowPopover: "inset 0 1px 0 rgba(235, 243, 255, 0.12), 0 20px 46px -14px rgba(0, 0, 0, 0.72)",
      shadowDialog: "inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 24px 60px -16px rgba(0, 0, 0, 0.76)",
      shadowCard: "inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 4px 14px -6px rgba(0, 0, 0, 0.48)",
      shadowWell: "inset 0 1px 2px rgba(0, 0, 0, 0.46)",
      accent: o.darkAccent,
      link: o.darkLink,
      rowHover: "rgba(255, 255, 255, 0.044)",
      rowActive: "rgba(255, 255, 255, 0.072)",
      rowActiveShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.085), 0 2px 10px -4px rgba(0, 0, 0, 0.52)",
      rowActiveWash: `radial-gradient(58% 130% at 0% 50%, ${o.darkRowWash}, transparent 68%)`,
      barGrad: o.darkBarGrad,
      barGlow: o.darkBarGlow,
      auraRim: o.darkAuraRim,
      focusBorder: o.darkFocusBorder,
      focusRing: `0 0 0 2px ${o.darkFocusHalo}, 0 0 0 4px ${o.darkFocusOuter}`,
      auraHorizon: o.darkAuraHorizon,
      auraCore: o.darkAuraCore,
      auraZenith: o.darkAuraZenith,
      gridDot: "radial-gradient(rgba(218, 228, 255, 0.038) 1px, transparent 1px)",
      quoteBar: o.darkQuoteBar,
      quoteGlow: o.darkQuoteGlow,
      quoteWash: o.darkQuoteWash,
      tableHead: "#181B24",
      tableHover: o.darkTableHover,
      kbdBg: "#1A1E29",
      kbdShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 1px 3px rgba(0, 0, 0, 0.45)",
      scroll: "rgba(242, 242, 245, 0.16)",
      scrollHover: "rgba(242, 242, 245, 0.32)",
      selection: o.darkSelection,
      headerBg: "rgba(13, 14, 18, 0.84)",
    },
    lightOptics: {
      canvas: "#F4F7FB",
      sidebar: "#E8EEF6",
      card: "#FFFFFF",
      bubble: "#FFFFFF",
      bubbleSheen: "linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(244, 248, 255, 0.45))",
      composerBg: "rgba(255, 255, 255, 0.96)",
      composerSheen: "linear-gradient(176deg, rgba(255, 255, 255, 0.98), rgba(241, 246, 255, 0.56))",
      popoverBg: "rgba(252, 253, 255, 0.95)",
      popoverSheen: "linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.34) 32%, transparent 62%)",
      dialogBg: "rgba(255, 255, 255, 0.975)",
      codeBg: "#EFF4FB",
      codeHeader: "#E8EFF9",
      wellBg: "#EEF3FA",
      border1: "rgba(15, 23, 42, 0.095)",
      border2: "rgba(15, 23, 42, 0.145)",
      menuBorder: "rgba(15, 23, 42, 0.11)",
      specular: "rgba(255, 255, 255, 0.92)",
      specularStrong: "#FFFFFF",
      shadowBubble: "inset 0 1px 0 #FFFFFF, 0 4px 16px -10px rgba(15, 23, 42, 0.12)",
      shadowComposer: "inset 0 1px 0 rgba(255, 255, 255, 0.96), 0 1px 3px rgba(15, 23, 42, 0.06), 0 10px 28px -6px rgba(30, 58, 138, 0.10)",
      shadowComposerFocus: `inset 0 1px 0 #FFFFFF, 0 0 0 1px ${o.lightFocusHalo}, 0 10px 30px -8px ${o.lightFocusGlow}`,
      shadowPopover: "inset 0 1px 0 rgba(255, 255, 255, 0.96), 0 0 0 1px rgba(15, 23, 42, 0.05), 0 18px 38px -12px rgba(15, 23, 42, 0.14)",
      shadowDialog: "0 2px 6px rgba(15, 23, 42, 0.06), 0 24px 56px -14px rgba(15, 23, 42, 0.20)",
      shadowCard: "inset 0 1px 0 #FFFFFF, 0 2px 8px -3px rgba(15, 23, 42, 0.08)",
      shadowWell: "inset 0 1px 2px rgba(15, 23, 42, 0.06)",
      accent: o.lightAccent,
      link: o.lightLink,
      rowHover: "rgba(15, 23, 42, 0.048)",
      rowActive: "#FFFFFF",
      rowActiveShadow: "inset 0 1px 0 #FFFFFF, inset 0 0 0 1px rgba(15, 23, 42, 0.09), 0 2px 8px -4px rgba(15, 23, 42, 0.12)",
      rowActiveWash: `radial-gradient(54% 130% at 0% 50%, ${o.lightRowWash}, transparent 66%)`,
      barGrad: o.lightBarGrad,
      barGlow: o.lightBarGlow,
      auraRim: o.lightAuraRim,
      focusBorder: o.lightFocusBorder,
      focusRing: `0 0 0 2px ${o.lightFocusHalo}, 0 0 0 4px ${o.lightFocusOuter}`,
      auraHorizon: o.lightAuraHorizon,
      auraCore: o.lightAuraCore,
      auraZenith: "radial-gradient(80% 180px at 50% 0%, rgba(255, 255, 255, 0.72) 0%, transparent 70%)",
      gridDot: "radial-gradient(rgba(15, 23, 42, 0.042) 1px, transparent 1px)",
      quoteBar: o.lightQuoteBar,
      quoteGlow: o.lightQuoteGlow,
      quoteWash: o.lightQuoteWash,
      tableHead: "#E9F0FA",
      tableHover: o.lightTableHover,
      kbdBg: "#FFFFFF",
      kbdShadow: "inset 0 -1px 0 rgba(15, 23, 42, 0.12), 0 1px 2px rgba(15, 23, 42, 0.05)",
      scroll: "rgba(15, 23, 42, 0.16)",
      scrollHover: "rgba(15, 23, 42, 0.30)",
      selection: o.lightSelection,
      headerBg: "rgba(244, 247, 251, 0.86)",
    },
  };
}

const THEME_SPECS = [
  {
    id: "auralith",
    name: "Auralith",
    label: "Flagship (Auralith Dark + Crystal Light · Cobalt)",
    canvas: "#0E0E11",
    accent: "#669DF6",
    darkColors: makeAuralithDark({
      dark: "#669DF6",
      darkForeground: "#FFFFFF",
      darkSurface: "#172236",
      darkSurfaceForeground: "#8AB4F8",
      darkSearchBg: "#28395C",
      darkSearchActiveBg: "#3B67B5",
      darkTerminalSelection: "#263B5E",
    }),
    lightColors: makeCrystalLight({
      light: "#2563EB",
      lightForeground: "#FFFFFF",
      lightSurface: "#E3EDFD",
      lightSurfaceForeground: "#1D4ED8",
      lightSearchBg: "#DBEAFE",
      lightTerminalSelection: "#BFDBFE",
    }),
    optics: makeAuralithOptics({
      darkAccent: "#669DF6",
      darkLink: "#8AB4F8",
      darkRowWash: "rgba(102, 157, 246, 0.15)",
      darkBarGrad: "linear-gradient(180deg, #5CC6FC, #3186FF)",
      darkBarGlow: "0 0 9px rgba(92, 198, 252, 0.65), 0 0 3px rgba(255, 255, 255, 0.35)",
      darkAuraRim: "conic-gradient(from var(--al-rim-angle), #5CC6FC 0deg, #4285F4 62deg, #A58AF8 130deg, #F472B6 192deg, #FBBC04 256deg, #34D399 306deg, #FFFFFF 338deg, #5CC6FC 360deg)",
      darkFocusBorder: "rgba(102, 157, 246, 0.62)",
      darkFocusSpec: "rgba(196, 232, 255, 0.36)",
      darkFocusHalo: "rgba(102, 157, 246, 0.42)",
      darkFocusOuter: "rgba(102, 157, 246, 0.16)",
      darkFocusGlow: "rgba(76, 154, 255, 0.42)",
      darkAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(66, 133, 244, 0.105) 0%, rgba(155, 114, 203, 0.052) 44%, transparent 78%)",
      darkAuraCore: "radial-gradient(34% 115px at 50% 100%, rgba(92, 198, 252, 0.075) 0%, transparent 72%)",
      darkAuraZenith: "radial-gradient(76% 170px at 50% 0%, rgba(138, 180, 248, 0.032) 0%, transparent 70%)",
      darkQuoteBar: "linear-gradient(180deg, #8AB4F8, #9B72CB)",
      darkQuoteGlow: "0 0 6px rgba(102, 157, 246, 0.32)",
      darkQuoteWash: "linear-gradient(90deg, rgba(102, 157, 246, 0.065) 0%, rgba(255, 255, 255, 0.022) 72%, transparent 98%)",
      darkTableHover: "rgba(102, 157, 246, 0.08)",
      darkSelection: "rgba(102, 157, 246, 0.26)",
      lightAccent: "#2563EB",
      lightLink: "#1D4ED8",
      lightRowWash: "rgba(37, 99, 235, 0.09)",
      lightBarGrad: "linear-gradient(180deg, #2563EB, #4F46E5)",
      lightBarGlow: "0 0 8px rgba(37, 99, 235, 0.45)",
      lightAuraRim: "conic-gradient(from var(--al-rim-angle), #0284C7 0deg, #2563EB 68deg, #7C3AED 138deg, #E11D48 202deg, #D97706 268deg, #059669 322deg, #0284C7 360deg)",
      lightFocusBorder: "rgba(37, 99, 235, 0.52)",
      lightFocusHalo: "rgba(37, 99, 235, 0.30)",
      lightFocusOuter: "rgba(37, 99, 235, 0.12)",
      lightFocusGlow: "rgba(37, 99, 235, 0.24)",
      lightAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(37, 99, 235, 0.072) 0%, rgba(124, 58, 237, 0.042) 44%, transparent 78%)",
      lightAuraCore: "radial-gradient(36% 115px at 50% 100%, rgba(56, 189, 248, 0.065) 0%, transparent 72%)",
      lightQuoteBar: "linear-gradient(180deg, #2563EB, #7C3AED)",
      lightQuoteGlow: "0 0 5px rgba(37, 99, 235, 0.22)",
      lightQuoteWash: "linear-gradient(90deg, rgba(37, 99, 235, 0.055) 0%, rgba(15, 23, 42, 0.018) 72%, transparent 98%)",
      lightTableHover: "rgba(37, 99, 235, 0.065)",
      lightSelection: "rgba(37, 99, 235, 0.18)",
    }),
  },
  {
    id: "auralith-warm",
    name: "Auralith Warm",
    label: "Warm Editorial (Warm Basalt Dark + Alabaster Paper Light · Terracotta)",
    canvas: "#141413",
    accent: "#D97757",
    darkColors: makeWarmDark(),
    lightColors: makeAlabasterLight(),
    optics: {
      darkOptics: {
        canvas: "#141413",
        sidebar: "#10100F",
        card: "#1B1A18",
        bubble: "#1A1917",
        bubbleSheen: "linear-gradient(180deg, rgba(255, 248, 236, 0.028), transparent 55%)",
        composerBg: "rgba(28, 27, 25, 0.97)",
        composerSheen: "linear-gradient(172deg, rgba(255, 248, 236, 0.042), rgba(217, 119, 87, 0.014) 38%, rgba(16, 15, 13, 0.2))",
        popoverBg: "rgba(24, 22, 20, 0.95)",
        popoverSheen: "linear-gradient(180deg, rgba(240, 180, 140, 0.055), rgba(255, 248, 236, 0.012) 24%, transparent 54%)",
        dialogBg: "rgba(23, 21, 19, 0.97)",
        codeBg: "#100F0E",
        codeHeader: "#191715",
        wellBg: "#0E0D0C",
        border1: "rgba(245, 240, 230, 0.072)",
        border2: "rgba(245, 240, 230, 0.115)",
        menuBorder: "rgba(245, 235, 220, 0.12)",
        specular: "rgba(255, 248, 236, 0.085)",
        specularStrong: "rgba(255, 248, 236, 0.14)",
        shadowBubble: "inset 0 1px 0 rgba(255, 248, 236, 0.06), 0 6px 20px -10px rgba(0, 0, 0, 0.48)",
        shadowComposer: "inset 0 1px 0 rgba(255, 248, 236, 0.10), 0 0 18px -6px rgba(217, 119, 87, 0.34), 0 1px 2px rgba(0, 0, 0, 0.44), 0 10px 28px -6px rgba(0, 0, 0, 0.54)",
        shadowComposerFocus: "inset 0 1px 0 rgba(255, 214, 182, 0.34), 0 0 0 1px rgba(217, 119, 87, 0.38), 0 0 26px -4px rgba(217, 119, 87, 0.40), 0 16px 38px -10px rgba(217, 119, 87, 0.34), 0 20px 44px -14px rgba(0, 0, 0, 0.68)",
        shadowPopover: "inset 0 1px 0 rgba(255, 244, 232, 0.11), 0 20px 46px -14px rgba(0, 0, 0, 0.68)",
        shadowDialog: "inset 0 1px 0 rgba(255, 244, 232, 0.085), 0 24px 60px -16px rgba(0, 0, 0, 0.72)",
        shadowCard: "inset 0 1px 0 rgba(255, 248, 236, 0.065), 0 4px 14px -6px rgba(0, 0, 0, 0.46)",
        shadowWell: "inset 0 1px 2px rgba(0, 0, 0, 0.46)",
        accent: "#D97757",
        link: "#E59377",
        rowHover: "rgba(245, 240, 230, 0.045)",
        rowActive: "rgba(245, 240, 230, 0.075)",
        rowActiveShadow: "inset 0 1px 0 rgba(255, 248, 236, 0.14), inset 0 0 0 1px rgba(245, 240, 230, 0.09), 0 2px 10px -4px rgba(0, 0, 0, 0.52)",
        rowActiveWash: "radial-gradient(58% 130% at 0% 50%, rgba(217, 119, 87, 0.15), transparent 68%)",
        barGrad: "linear-gradient(180deg, #F0A37E, #D97757)",
        barGlow: "0 0 9px rgba(217, 119, 87, 0.62), 0 0 3px rgba(255, 255, 255, 0.28)",
        auraRim: "conic-gradient(from var(--al-rim-angle), #F6BD60 0deg, #F0A37E 78deg, #D97757 156deg, #EA580C 228deg, #FDE68A 300deg, #FFF7ED 338deg, #F6BD60 360deg)",
        focusBorder: "rgba(217, 119, 87, 0.48)",
        focusRing: "0 0 0 2px rgba(217, 119, 87, 0.34), 0 0 0 4px rgba(217, 119, 87, 0.14)",
        auraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(217, 119, 87, 0.10) 0%, rgba(246, 189, 96, 0.045) 46%, transparent 78%)",
        auraCore: "radial-gradient(34% 115px at 50% 100%, rgba(240, 163, 126, 0.068) 0%, transparent 72%)",
        auraZenith: "radial-gradient(76% 170px at 50% 0%, rgba(240, 180, 140, 0.028) 0%, transparent 70%)",
        gridDot: "radial-gradient(rgba(245, 236, 224, 0.034) 1px, transparent 1px)",
        quoteBar: "linear-gradient(180deg, #F0A37E, #D97757)",
        quoteGlow: "0 0 6px rgba(217, 119, 87, 0.30)",
        quoteWash: "linear-gradient(90deg, rgba(217, 119, 87, 0.068) 0%, rgba(255, 248, 236, 0.02) 72%, transparent 98%)",
        tableHead: "#23201D",
        tableHover: "rgba(217, 119, 87, 0.08)",
        kbdBg: "#23201D",
        kbdShadow: "inset 0 1px 0 rgba(255, 248, 236, 0.10), 0 1px 3px rgba(0, 0, 0, 0.45)",
        scroll: "rgba(242, 239, 233, 0.16)",
        scrollHover: "rgba(242, 239, 233, 0.32)",
        selection: "rgba(217, 119, 87, 0.26)",
        headerBg: "rgba(19, 18, 17, 0.85)",
      },
      lightOptics: {
        canvas: "#F6F4EE",
        sidebar: "#EBE6DC",
        card: "#FFFFFF",
        bubble: "#FFFFFF",
        bubbleSheen: "linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(250, 246, 238, 0.5))",
        composerBg: "rgba(255, 255, 255, 0.96)",
        composerSheen: "linear-gradient(176deg, rgba(255, 255, 255, 0.98), rgba(250, 246, 238, 0.58))",
        popoverBg: "rgba(253, 251, 247, 0.96)",
        popoverSheen: "linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(250, 246, 238, 0.34) 32%, transparent 62%)",
        dialogBg: "rgba(255, 255, 255, 0.975)",
        codeBg: "#F1ECE2",
        codeHeader: "#EAE4D8",
        wellBg: "#F1EEE6",
        border1: "rgba(42, 32, 20, 0.105)",
        border2: "rgba(42, 32, 20, 0.155)",
        menuBorder: "rgba(42, 32, 20, 0.115)",
        specular: "rgba(255, 255, 255, 0.94)",
        specularStrong: "#FFFFFF",
        shadowBubble: "inset 0 1px 0 #FFFFFF, 0 4px 16px -10px rgba(42, 32, 20, 0.11)",
        shadowComposer: "inset 0 1px 0 rgba(255, 255, 255, 0.96), 0 1px 3px rgba(42, 32, 20, 0.06), 0 10px 26px -6px rgba(68, 52, 32, 0.10)",
        shadowComposerFocus: "inset 0 1px 0 #FFFFFF, 0 0 0 1px rgba(194, 89, 52, 0.26), 0 10px 28px -8px rgba(194, 89, 52, 0.16)",
        shadowPopover: "inset 0 1px 0 rgba(255, 255, 255, 0.96), 0 0 0 1px rgba(42, 32, 20, 0.06), 0 18px 36px -12px rgba(42, 32, 20, 0.14)",
        shadowDialog: "0 2px 6px rgba(42, 32, 20, 0.06), 0 24px 56px -14px rgba(42, 32, 20, 0.18)",
        shadowCard: "inset 0 1px 0 #FFFFFF, 0 2px 8px -3px rgba(42, 32, 20, 0.08)",
        shadowWell: "inset 0 1px 2px rgba(42, 32, 20, 0.06)",
        accent: "#C25934",
        link: "#B54D28",
        rowHover: "rgba(42, 32, 20, 0.05)",
        rowActive: "#FFFFFF",
        rowActiveShadow: "inset 0 1px 0 #FFFFFF, inset 0 0 0 1px rgba(42, 32, 20, 0.095), 0 2px 8px -4px rgba(42, 32, 20, 0.12)",
        rowActiveWash: "radial-gradient(54% 130% at 0% 50%, rgba(194, 89, 52, 0.085), transparent 66%)",
        barGrad: "linear-gradient(180deg, #D97757, #B54D28)",
        barGlow: "0 0 8px rgba(194, 89, 52, 0.44)",
        auraRim: "conic-gradient(from var(--al-rim-angle), #D97706 0deg, #EA580C 92deg, #C25934 184deg, #9A3412 268deg, #F59E0B 328deg, #D97706 360deg)",
        focusBorder: "rgba(194, 89, 52, 0.44)",
        focusRing: "0 0 0 2px rgba(194, 89, 52, 0.25), 0 0 0 4px rgba(194, 89, 52, 0.10)",
        auraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(194, 89, 52, 0.065) 0%, rgba(217, 119, 6, 0.038) 46%, transparent 78%)",
        auraCore: "radial-gradient(36% 115px at 50% 100%, rgba(224, 122, 86, 0.058) 0%, transparent 72%)",
        auraZenith: "radial-gradient(80% 180px at 50% 0%, rgba(255, 255, 255, 0.72) 0%, transparent 70%)",
        gridDot: "radial-gradient(rgba(42, 32, 20, 0.042) 1px, transparent 1px)",
        quoteBar: "linear-gradient(180deg, #D97757, #B54D28)",
        quoteGlow: "0 0 5px rgba(194, 89, 52, 0.22)",
        quoteWash: "linear-gradient(90deg, rgba(194, 89, 52, 0.055) 0%, rgba(42, 32, 20, 0.018) 72%, transparent 98%)",
        tableHead: "#EDE8DC",
        tableHover: "rgba(194, 89, 52, 0.06)",
        kbdBg: "#FFFFFF",
        kbdShadow: "inset 0 -1px 0 rgba(42, 32, 20, 0.12), 0 1px 2px rgba(42, 32, 20, 0.05)",
        scroll: "rgba(42, 32, 20, 0.16)",
        scrollHover: "rgba(42, 32, 20, 0.30)",
        selection: "rgba(194, 89, 52, 0.18)",
        headerBg: "rgba(246, 244, 238, 0.88)",
      },
    },
  },
  {
    id: "auralith-iris",
    name: "Auralith Iris",
    label: "Iris Violet Accent (Auralith Dark + Crystal Light)",
    canvas: "#0E0E11",
    accent: "#A58AF8",
    darkColors: makeAuralithDark({
      dark: "#A58AF8",
      darkForeground: "#FFFFFF",
      darkSurface: "#211B36",
      darkSurfaceForeground: "#C4B5FD",
      darkSearchBg: "#362B5C",
      darkSearchActiveBg: "#6D4ED8",
      darkTerminalSelection: "#32275A",
    }),
    lightColors: makeCrystalLight({
      light: "#7C3AED",
      lightForeground: "#FFFFFF",
      lightSurface: "#EDE9FE",
      lightSurfaceForeground: "#6D28D9",
      lightSearchBg: "#EDE9FE",
      lightTerminalSelection: "#DDD6FE",
    }),
    optics: makeAuralithOptics({
      darkAccent: "#A58AF8",
      darkLink: "#BBA6FF",
      darkRowWash: "rgba(165, 138, 248, 0.15)",
      darkBarGrad: "linear-gradient(180deg, #C4B5FD, #8B5CF6)",
      darkBarGlow: "0 0 9px rgba(165, 138, 248, 0.62), 0 0 3px rgba(255, 255, 255, 0.32)",
      darkAuraRim: "conic-gradient(from var(--al-rim-angle), #C4B5FD 0deg, #A58AF8 78deg, #8B5CF6 154deg, #E879F9 224deg, #38BDF8 296deg, #FFFFFF 338deg, #C4B5FD 360deg)",
      darkFocusBorder: "rgba(165, 138, 248, 0.58)",
      darkFocusSpec: "rgba(233, 224, 255, 0.36)",
      darkFocusHalo: "rgba(165, 138, 248, 0.42)",
      darkFocusOuter: "rgba(165, 138, 248, 0.16)",
      darkFocusGlow: "rgba(147, 112, 252, 0.42)",
      darkAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(139, 92, 246, 0.11) 0%, rgba(192, 132, 252, 0.05) 45%, transparent 78%)",
      darkAuraCore: "radial-gradient(34% 115px at 50% 100%, rgba(196, 181, 253, 0.07) 0%, transparent 72%)",
      darkAuraZenith: "radial-gradient(76% 170px at 50% 0%, rgba(167, 139, 250, 0.032) 0%, transparent 70%)",
      darkQuoteBar: "linear-gradient(180deg, #C4B5FD, #8B5CF6)",
      darkQuoteGlow: "0 0 6px rgba(165, 138, 248, 0.32)",
      darkQuoteWash: "linear-gradient(90deg, rgba(165, 138, 248, 0.068) 0%, rgba(255, 255, 255, 0.022) 72%, transparent 98%)",
      darkTableHover: "rgba(165, 138, 248, 0.08)",
      darkSelection: "rgba(165, 138, 248, 0.26)",
      lightAccent: "#7C3AED",
      lightLink: "#6D28D9",
      lightRowWash: "rgba(124, 58, 237, 0.09)",
      lightBarGrad: "linear-gradient(180deg, #8B5CF6, #6D28D9)",
      lightBarGlow: "0 0 8px rgba(124, 58, 237, 0.42)",
      lightAuraRim: "conic-gradient(from var(--al-rim-angle), #7C3AED 0deg, #9333EA 88deg, #EC4899 180deg, #4F46E5 272deg, #7C3AED 360deg)",
      lightFocusBorder: "rgba(124, 58, 237, 0.44)",
      lightFocusHalo: "rgba(124, 58, 237, 0.25)",
      lightFocusOuter: "rgba(124, 58, 237, 0.10)",
      lightFocusGlow: "rgba(124, 58, 237, 0.16)",
      lightAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(124, 58, 237, 0.072) 0%, rgba(168, 85, 247, 0.04) 44%, transparent 78%)",
      lightAuraCore: "radial-gradient(36% 115px at 50% 100%, rgba(167, 139, 250, 0.06) 0%, transparent 72%)",
      lightQuoteBar: "linear-gradient(180deg, #8B5CF6, #6D28D9)",
      lightQuoteGlow: "0 0 5px rgba(124, 58, 237, 0.22)",
      lightQuoteWash: "linear-gradient(90deg, rgba(124, 58, 237, 0.055) 0%, rgba(15, 23, 42, 0.018) 72%, transparent 98%)",
      lightTableHover: "rgba(124, 58, 237, 0.065)",
      lightSelection: "rgba(124, 58, 237, 0.18)",
    }),
  },
  {
    id: "auralith-amber",
    name: "Auralith Amber",
    label: "Amber Gold Accent (Auralith Dark + Crystal Light)",
    canvas: "#0E0E11",
    accent: "#F2B84B",
    darkColors: makeAuralithDark({
      dark: "#F2B84B",
      darkForeground: "#14120E",
      darkSurface: "#292214",
      darkSurfaceForeground: "#F6CB75",
      darkSearchBg: "#4B3B1A",
      darkSearchActiveBg: "#D99726",
      darkTerminalSelection: "#463718",
    }),
    lightColors: makeCrystalLight({
      light: "#D97706",
      lightForeground: "#FFFFFF",
      lightSurface: "#FEF3C7",
      lightSurfaceForeground: "#B45309",
      lightSearchBg: "#FEF3C7",
      lightTerminalSelection: "#FDE68A",
    }),
    optics: makeAuralithOptics({
      darkAccent: "#F2B84B",
      darkLink: "#F6CB75",
      darkRowWash: "rgba(242, 184, 75, 0.14)",
      darkBarGrad: "linear-gradient(180deg, #FDE68A, #F59E0B)",
      darkBarGlow: "0 0 9px rgba(242, 184, 75, 0.58), 0 0 3px rgba(255, 255, 255, 0.28)",
      darkAuraRim: "conic-gradient(from var(--al-rim-angle), #FDE68A 0deg, #FBBF24 78deg, #F59E0B 154deg, #FB7185 224deg, #F97316 296deg, #FFFBEB 338deg, #FDE68A 360deg)",
      darkFocusBorder: "rgba(242, 184, 75, 0.58)",
      darkFocusSpec: "rgba(254, 240, 172, 0.36)",
      darkFocusHalo: "rgba(242, 184, 75, 0.40)",
      darkFocusOuter: "rgba(242, 184, 75, 0.15)",
      darkFocusGlow: "rgba(245, 158, 11, 0.38)",
      darkAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(245, 158, 11, 0.095) 0%, rgba(234, 88, 12, 0.042) 46%, transparent 78%)",
      darkAuraCore: "radial-gradient(34% 115px at 50% 100%, rgba(251, 191, 36, 0.065) 0%, transparent 72%)",
      darkAuraZenith: "radial-gradient(76% 170px at 50% 0%, rgba(251, 191, 36, 0.026) 0%, transparent 70%)",
      darkQuoteBar: "linear-gradient(180deg, #FDE68A, #F59E0B)",
      darkQuoteGlow: "0 0 6px rgba(242, 184, 75, 0.30)",
      darkQuoteWash: "linear-gradient(90deg, rgba(242, 184, 75, 0.062) 0%, rgba(255, 255, 255, 0.02) 72%, transparent 98%)",
      darkTableHover: "rgba(242, 184, 75, 0.075)",
      darkSelection: "rgba(242, 184, 75, 0.24)",
      lightAccent: "#D97706",
      lightLink: "#B45309",
      lightRowWash: "rgba(217, 119, 6, 0.085)",
      lightBarGrad: "linear-gradient(180deg, #F59E0B, #B45309)",
      lightBarGlow: "0 0 8px rgba(217, 119, 6, 0.42)",
      lightAuraRim: "conic-gradient(from var(--al-rim-angle), #D97706 0deg, #F59E0B 90deg, #EA580C 182deg, #B45309 272deg, #D97706 360deg)",
      lightFocusBorder: "rgba(217, 119, 6, 0.44)",
      lightFocusHalo: "rgba(217, 119, 6, 0.24)",
      lightFocusOuter: "rgba(217, 119, 6, 0.10)",
      lightFocusGlow: "rgba(217, 119, 6, 0.15)",
      lightAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(217, 119, 6, 0.065) 0%, rgba(245, 158, 11, 0.036) 46%, transparent 78%)",
      lightAuraCore: "radial-gradient(36% 115px at 50% 100%, rgba(251, 191, 36, 0.055) 0%, transparent 72%)",
      lightQuoteBar: "linear-gradient(180deg, #F59E0B, #B45309)",
      lightQuoteGlow: "0 0 5px rgba(217, 119, 6, 0.22)",
      lightQuoteWash: "linear-gradient(90deg, rgba(217, 119, 6, 0.055) 0%, rgba(15, 23, 42, 0.018) 72%, transparent 98%)",
      lightTableHover: "rgba(217, 119, 6, 0.06)",
      lightSelection: "rgba(217, 119, 6, 0.18)",
    }),
  },
  {
    id: "auralith-mono",
    name: "Auralith Mono",
    label: "Pure Silver Titanium Monochrome (Auralith Dark + Crystal Light)",
    canvas: "#0E0E11",
    accent: "#D4D7E0",
    darkColors: makeAuralithDark({
      dark: "#D4D7E0",
      darkForeground: "#0E0F14",
      darkSurface: "#22242C",
      darkSurfaceForeground: "#E2E5EE",
      darkSearchBg: "#353846",
      darkSearchActiveBg: "#9BA3B4",
      darkTerminalSelection: "#343845",
    }),
    lightColors: makeCrystalLight({
      light: "#334155",
      lightForeground: "#F8FAFC",
      lightSurface: "#E2E8F0",
      lightSurfaceForeground: "#1E293B",
      lightSearchBg: "#E2E8F0",
      lightTerminalSelection: "#CBD5E1",
    }),
    optics: makeAuralithOptics({
      darkAccent: "#D4D7E0",
      darkLink: "#E2E5EE",
      darkRowWash: "rgba(212, 215, 224, 0.10)",
      darkBarGrad: "linear-gradient(180deg, #F2F4F8, #9BA3B4)",
      darkBarGlow: "0 0 7px rgba(212, 215, 224, 0.34)",
      darkAuraRim: "conic-gradient(from var(--al-rim-angle), #F8FAFC 0deg, #CBD5E1 80deg, #64748B 165deg, #E2E8F0 245deg, #94A3B8 310deg, #FFFFFF 342deg, #F8FAFC 360deg)",
      darkFocusBorder: "rgba(226, 232, 240, 0.52)",
      darkFocusSpec: "rgba(255, 255, 255, 0.32)",
      darkFocusHalo: "rgba(212, 215, 224, 0.34)",
      darkFocusOuter: "rgba(212, 215, 224, 0.12)",
      darkFocusGlow: "rgba(226, 232, 240, 0.26)",
      darkAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(203, 213, 225, 0.065) 0%, rgba(148, 163, 184, 0.03) 46%, transparent 78%)",
      darkAuraCore: "radial-gradient(34% 115px at 50% 100%, rgba(241, 245, 249, 0.045) 0%, transparent 72%)",
      darkAuraZenith: "radial-gradient(76% 170px at 50% 0%, rgba(226, 232, 240, 0.024) 0%, transparent 70%)",
      darkQuoteBar: "linear-gradient(180deg, #F2F4F8, #94A3B8)",
      darkQuoteGlow: "0 0 5px rgba(212, 215, 224, 0.22)",
      darkQuoteWash: "linear-gradient(90deg, rgba(212, 215, 224, 0.055) 0%, rgba(255, 255, 255, 0.018) 72%, transparent 98%)",
      darkTableHover: "rgba(212, 215, 224, 0.065)",
      darkSelection: "rgba(212, 215, 224, 0.22)",
      lightAccent: "#334155",
      lightLink: "#1E293B",
      lightRowWash: "rgba(51, 65, 85, 0.075)",
      lightBarGrad: "linear-gradient(180deg, #475569, #0F172A)",
      lightBarGlow: "0 0 6px rgba(51, 65, 85, 0.26)",
      lightAuraRim: "conic-gradient(from var(--al-rim-angle), #334155 0deg, #64748B 90deg, #0F172A 180deg, #94A3B8 270deg, #334155 360deg)",
      lightFocusBorder: "rgba(51, 65, 85, 0.42)",
      lightFocusHalo: "rgba(51, 65, 85, 0.22)",
      lightFocusOuter: "rgba(51, 65, 85, 0.09)",
      lightFocusGlow: "rgba(51, 65, 85, 0.12)",
      lightAuraHorizon: "radial-gradient(64% 240px at 50% 100%, rgba(51, 65, 85, 0.052) 0%, rgba(100, 116, 139, 0.025) 46%, transparent 78%)",
      lightAuraCore: "radial-gradient(36% 115px at 50% 100%, rgba(148, 163, 184, 0.048) 0%, transparent 72%)",
      lightQuoteBar: "linear-gradient(180deg, #64748B, #1E293B)",
      lightQuoteGlow: "0 0 4px rgba(51, 65, 85, 0.18)",
      lightQuoteWash: "linear-gradient(90deg, rgba(51, 65, 85, 0.05) 0%, rgba(15, 23, 42, 0.016) 72%, transparent 98%)",
      lightTableHover: "rgba(51, 65, 85, 0.055)",
      lightSelection: "rgba(51, 65, 85, 0.16)",
    }),
  },
];

THEME_SPECS.splice(1, 0, {
  ...THEME_SPECS[0],
  id: "auralith-companions",
  name: "Auralith + Companions",
  label: "Flagship + Original Pixel Companions (偶鲸鲸 · 小克 · 哈吉米 · 星星龙)",
  companions: true,
});

fs.mkdirSync(THEMES_DIR, { recursive: true });

for (const spec of THEME_SPECS) {
  const css = buildCss({
    label: spec.label,
    darkOptics: spec.optics.darkOptics,
    lightOptics: spec.optics.lightOptics,
    companions: Boolean(spec.companions),
  });

  if (css.length > 100000) {
    throw new Error(`CSS for ${spec.id} exceeds T3 Code 100,000 char limit (${css.length})`);
  }

  const theme = {
    version: 1,
    name: spec.name,
    appearance: "dark",
    canvas: spec.canvas,
    accent: spec.accent,
    colors: spec.darkColors,
    variants: {
      light: spec.lightColors,
    },
    css,
  };

  const outPath = path.join(THEMES_DIR, `${spec.id}.json`);
  fs.writeFileSync(outPath, `${JSON.stringify(theme, null, 2)}\n`, "utf8");
  console.log(`Built ${path.relative(ROOT_DIR, outPath)} (css: ${css.length} chars)`);
}
