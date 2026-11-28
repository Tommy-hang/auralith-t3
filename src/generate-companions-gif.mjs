#!/usr/bin/env node
/**
 * 灵曜 · Auralith for T3 Code — 64-Frame Animated GIF Showcase Generator (Zero Dependencies)
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Renders assets/screenshots/companions.gif directly from the 4 original pixel companions
 * (偶鲸鲸 + 小克 + 哈吉米 + 星星龙) perched ON a glowing 360° Auralith composer rim!
 *
 * Licensed under Auralith Source-Available Non-Commercial License v1.0 (see LICENSE).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, "..", "assets", "screenshots");

const FRAME_COUNT = 64;
const SCALE = 4; // Crisp 4x pixel scale
const W = 408; // 102 logical px * 4
const H = 188; // 47 logical px * 4
const DELAY_CS = 12; // 120ms per frame (~8.3 FPS)

// Fixed 32-color global palette (5-bit, covers all 4 companions + FX + Auralith dark composer + 360° optical rim)
const PALETTE_HEX = [
  "#0e0e11", // 0: deep-space canvas
  "#14151b", // 1: composer dark fill
  "#1c1e27", // 2: composer sheen / inner pill
  "#2a2e3d", // 3: muted UI text / keycap
  "#d97757", // 4: xiaoke body
  "#bf684c", // 5: xiaoke shade
  "#141413", // 6: dark eyes
  "#947fd6", // 7: hajimi body
  "#735eb5", // 8: hajimi shade
  "#d7dfef", // 9: starry dragon body
  "#edf1fc", // 10: starry dragon belly
  "#bfbde6", // 11: starry dragon band
  "#a3a5d6", // 12: starry dragon horn
  "#818ab2", // 13: starry dragon wing frame
  "#95a1c2", // 14: starry dragon shade
  "#1e1936", // 15: starry dragon eyes
  "#f5a8c4", // 16: starry dragon blush
  "#4e6fff", // 17: oujingjing body
  "#3450cf", // 18: oujingjing shade
  "#e5f0ff", // 19: oujingjing belly
  "#38bdf8", // 20: oujingjing cyan / rim cyan
  "#bae6fd", // 21: oujingjing foam
  "#f43f5e", // 22: heart / rim rose
  "#fbbf24", // 23: flame gold / rim amber
  "#fef08a", // 24: flame bright
  "#f97316", // 25: flame orange
  "#ef4444", // 26: flame tip
  "#c4b5fd", // 27: iris sparkle
  "#4285f4", // 28: rim cobalt
  "#a58af8", // 29: rim iris
  "#34d399", // 30: rim emerald
  "#ffffff", // 31: specular white
];

const COLOR_IDX = new Map(PALETTE_HEX.map((h, i) => [h.toLowerCase(), i]));

function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

// ── Minimal GIF89a LZW Encoder (zero dependencies) ──
function lzwEncode(indices, minCodeSize) {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  const out = [];
  let bitBuf = 0;
  let bitCount = 0;

  function pushCode(code, size) {
    bitBuf |= code << bitCount;
    bitCount += size;
    while (bitCount >= 8) {
      out.push(bitBuf & 0xff);
      bitBuf >>>= 8;
      bitCount -= 8;
    }
  }

  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;
  let dict = new Map();

  function resetDict() {
    dict = new Map();
    codeSize = minCodeSize + 1;
    nextCode = eoiCode + 1;
  }

  pushCode(clearCode, codeSize);
  let prefix = indices[0];

  for (let i = 1; i < indices.length; i += 1) {
    const k = indices[i];
    const key = (prefix << 8) | k;
    const found = dict.get(key);
    if (found !== undefined) {
      prefix = found;
    } else {
      pushCode(prefix, codeSize);
      if (nextCode < 4096) {
        dict.set(key, nextCode++);
        if (nextCode > (1 << codeSize) && codeSize < 12) {
          codeSize += 1;
        }
      } else {
        pushCode(clearCode, codeSize);
        resetDict();
      }
      prefix = k;
    }
  }
  pushCode(prefix, codeSize);
  pushCode(eoiCode, codeSize);
  if (bitCount > 0) out.push(bitBuf & 0xff);

  // Split into GIF sub-blocks (max 255 bytes each)
  const blocks = [minCodeSize];
  for (let i = 0; i < out.length; i += 255) {
    const slice = out.slice(i, i + 255);
    blocks.push(slice.length, ...slice);
  }
  blocks.push(0);
  return Buffer.from(blocks);
}

function buildGif(width, height, frames, delayCs) {
  const parts = [];
  // Header + Logical Screen Descriptor (32 colors -> colorTableFlag=1, size=4 -> 2^(4+1)=32)
  const header = Buffer.alloc(13);
  header.write("GIF89a", 0, "ascii");
  header.writeUInt16LE(width, 6);
  header.writeUInt16LE(height, 8);
  header[10] = 0b10110100; // GCT flag=1, colorRes=3, sort=0, size=4 (32 colors)
  header[11] = 0;
  header[12] = 0;
  parts.push(header);

  // Global Color Table (32 * 3 = 96 bytes)
  const gct = Buffer.alloc(32 * 3);
  for (let i = 0; i < 32; i += 1) {
    const [r, g, b] = hexToRgb(PALETTE_HEX[i]);
    gct[i * 3] = r;
    gct[i * 3 + 1] = g;
    gct[i * 3 + 2] = b;
  }
  parts.push(gct);

  // NETSCAPE2.0 Infinite Loop Extension
  parts.push(Buffer.from([
    0x21, 0xff, 0x0b,
    0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30,
    0x03, 0x01, 0x00, 0x00, 0x00,
  ]));

  for (const frame of frames) {
    // Graphic Control Extension
    const gce = Buffer.alloc(8);
    gce[0] = 0x21;
    gce[1] = 0xf9;
    gce[2] = 0x04;
    gce[3] = 0x04; // disposal=1 (do not dispose)
    gce.writeUInt16LE(delayCs, 4);
    gce[6] = 0;
    gce[7] = 0;
    parts.push(gce);

    // Image Descriptor
    const imgDesc = Buffer.alloc(10);
    imgDesc[0] = 0x2c;
    imgDesc.writeUInt16LE(0, 1);
    imgDesc.writeUInt16LE(0, 3);
    imgDesc.writeUInt16LE(width, 5);
    imgDesc.writeUInt16LE(height, 7);
    imgDesc[9] = 0;
    parts.push(imgDesc);

    parts.push(lzwEncode(frame, 5));
  }

  parts.push(Buffer.from([0x3b])); // Trailer
  return Buffer.concat(parts);
}

// ── Pixel Rasterizer onto indexed frame buffer ──
function fillRectPx(buf, x, y, w, h, colorHex) {
  const ci = COLOR_IDX.get(colorHex.toLowerCase()) ?? 0;
  const x0 = Math.max(0, Math.round(x));
  const y0 = Math.max(0, Math.round(y));
  const x1 = Math.min(W, Math.round(x + w));
  const y1 = Math.min(H, Math.round(y + h));
  for (let py = y0; py < y1; py += 1) {
    const row = py * W;
    for (let px = x0; px < x1; px += 1) {
      buf[row + px] = ci;
    }
  }
}

function drawCell(buf, gx, gy, gw, gh, colorHex) {
  fillRectPx(buf, gx * SCALE, gy * SCALE, gw * SCALE, gh * SCALE, colorHex);
}

function drawEyes(buf, ox, oy, x1, x2, y, fill, expr) {
  if (expr === "blink") {
    drawCell(buf, ox + x1, oy + y + 1, 1, 1, fill);
    drawCell(buf, ox + x2, oy + y + 1, 1, 1, fill);
  } else if (expr === "happy") {
    drawCell(buf, ox + x1, oy + y, 1, 1, fill);
    drawCell(buf, ox + x1 - 1, oy + y + 1, 1, 1, fill);
    drawCell(buf, ox + x1 + 1, oy + y + 1, 1, 1, fill);
    drawCell(buf, ox + x2, oy + y, 1, 1, fill);
    drawCell(buf, ox + x2 - 1, oy + y + 1, 1, 1, fill);
    drawCell(buf, ox + x2 + 1, oy + y + 1, 1, 1, fill);
  } else {
    drawCell(buf, ox + x1, oy + y, 1, 2, fill);
    drawCell(buf, ox + x2, oy + y, 1, 2, fill);
  }
}

function drawXiaoke(buf, ox, oy, { expr = "open", wave = false, squash = false } = {}) {
  const s = squash ? 1 : 0;
  drawCell(buf, ox + 2, oy + 1 + s, 12, 8 - s, "#d97757");
  if (wave) {
    drawCell(buf, ox + 0, oy + 5 + s, 2, 2, "#d97757");
    drawCell(buf, ox + 14, oy + 3 + s, 2, 2, "#d97757");
  } else {
    drawCell(buf, ox + 0, oy + 6 + s, 2, 2, "#d97757");
    drawCell(buf, ox + 14, oy + 6 + s, 2, 2, "#d97757");
  }
  drawCell(buf, ox + 3, oy + 9, 1, 2, "#d97757");
  drawCell(buf, ox + 5, oy + 9, 1, 2, "#d97757");
  drawCell(buf, ox + 10, oy + 9, 1, 2, "#d97757");
  drawCell(buf, ox + 12, oy + 9, 1, 2, "#d97757");
  drawCell(buf, ox + 2, oy + 8, 12, 1, "#bf684c");
  drawEyes(buf, ox, oy, 4, 11, 3 + s, "#141413", expr);
}

function drawCat(buf, ox, oy, { expr = "open", tailSway = false, squash = false, jump = false } = {}) {
  const s = squash ? 1 : 0;
  drawCell(buf, ox + 2, oy + s, 1, 1, "#947fd6");
  drawCell(buf, ox + 13, oy + s, 1, 1, "#947fd6");
  drawCell(buf, ox + 2, oy + 1 + s, 2, 1, "#947fd6");
  drawCell(buf, ox + 12, oy + 1 + s, 2, 1, "#947fd6");
  drawCell(buf, ox + 2, oy + 2 + s, 12, 7 - s, "#947fd6");
  drawCell(buf, ox + 14, oy + 7, 2, 1, "#947fd6");
  drawCell(buf, ox + (tailSway ? 14 : 15), oy + 5, 1, 2, "#947fd6");
  const lh = jump ? 1 : 2;
  drawCell(buf, ox + 3, oy + 9, 1, lh, "#947fd6");
  drawCell(buf, ox + 5, oy + 9, 1, lh, "#947fd6");
  drawCell(buf, ox + 10, oy + 9, 1, lh, "#947fd6");
  drawCell(buf, ox + 12, oy + 9, 1, lh, "#947fd6");
  drawCell(buf, ox + 2, oy + 8, 12, 1, "#735eb5");
  drawCell(buf, ox + (tailSway ? 14 : 15), oy + 4, 1, 1, "#735eb5");
  drawEyes(buf, ox, oy, 4, 11, 4 + s, "#141413", expr);
}

function drawDragon(buf, ox, oy, { expr = "open", wingUp = false, tailWag = false, flame = 0, jump = false } = {}) {
  drawCell(buf, ox + 3, oy + 2, 12, 7, "#d7dfef");
  if (wingUp) {
    drawCell(buf, ox + 0, oy + 1, 2, 1, "#818ab2");
    drawCell(buf, ox + 0, oy + 2, 1, 2, "#818ab2");
    drawCell(buf, ox + 1, oy + 2, 2, 2, "#bfbde6");
    drawCell(buf, ox + 16, oy + 1, 2, 1, "#818ab2");
    drawCell(buf, ox + 17, oy + 2, 1, 2, "#818ab2");
    drawCell(buf, ox + 15, oy + 2, 2, 2, "#bfbde6");
  } else {
    drawCell(buf, ox + 1, oy + 3, 1, 2, "#818ab2");
    drawCell(buf, ox + 2, oy + 4, 1, 1, "#bfbde6");
    drawCell(buf, ox + 2, oy + 5, 1, 1, "#818ab2");
    drawCell(buf, ox + 16, oy + 3, 1, 2, "#818ab2");
    drawCell(buf, ox + 15, oy + 4, 1, 1, "#bfbde6");
    drawCell(buf, ox + 15, oy + 5, 1, 1, "#818ab2");
  }
  drawCell(buf, ox + 15, oy + 8, 2, 1, "#d7dfef");
  drawCell(buf, ox + 17, oy + 8, 1, 1, "#95a1c2");
  drawCell(buf, ox + 16, oy + 7, 2, 1, "#d7dfef");
  drawCell(buf, ox + (tailWag ? 17 : 16), oy + 6, 1, 1, "#818ab2");
  drawCell(buf, ox + (tailWag ? 18 : 17), oy + 4, 1, 2, "#a3a5d6");
  const lh = jump ? 1 : 2;
  drawCell(buf, ox + 4, oy + 9, 2, lh, "#d7dfef");
  drawCell(buf, ox + 12, oy + 9, 2, lh, "#d7dfef");
  drawCell(buf, ox + 2, oy + 0, 1, 1, "#a3a5d6");
  drawCell(buf, ox + 15, oy + 0, 1, 1, "#a3a5d6");
  drawCell(buf, ox + 3, oy + 1, 1, 1, "#818ab2");
  drawCell(buf, ox + 4, oy + 1, 1, 1, "#a3a5d6");
  drawCell(buf, ox + 13, oy + 1, 1, 1, "#a3a5d6");
  drawCell(buf, ox + 14, oy + 1, 1, 1, "#818ab2");
  drawCell(buf, ox + 6, oy + 6, 6, 1, "#edf1fc");
  drawCell(buf, ox + 6, oy + 7, 6, 1, "#bfbde6");
  drawCell(buf, ox + 6, oy + 8, 6, 1, "#edf1fc");
  drawEyes(buf, ox, oy, 5, 12, 4, "#1e1936", expr);
  drawCell(buf, ox + 4, oy + 5, 1, 1, "#f5a8c4");
  drawCell(buf, ox + 13, oy + 5, 1, 1, "#f5a8c4");
  if (flame === 1) {
    drawCell(buf, ox + 16, oy + 4, 1, 2, "#fef08a");
    drawCell(buf, ox + 17, oy + 3, 1, 3, "#fbbf24");
  } else if (flame === 2) {
    drawCell(buf, ox + 16, oy + 4, 1, 2, "#fef08a");
    drawCell(buf, ox + 17, oy + 3, 1, 3, "#fbbf24");
    drawCell(buf, ox + 18, oy + 4, 1, 2, "#f97316");
    drawCell(buf, ox + 19, oy + 3, 1, 1, "#ef4444");
  }
}

function drawWhale(buf, ox, oy, { expr = "open", finUp = false, spout = 0 } = {}) {
  drawCell(buf, ox + 3, oy + 2, 10, 1, "#4e6fff");
  drawCell(buf, ox + 2, oy + 3, 12, 5, "#4e6fff");
  const fy = finUp ? 6 : 7;
  drawCell(buf, ox + 0, oy + fy, 2, 1, "#3450cf");
  drawCell(buf, ox + 14, oy + fy, 2, 1, "#3450cf");
  drawCell(buf, ox + 14, oy + 5, 2, 2, "#4e6fff");
  drawCell(buf, ox + 15, oy + 3, 2, 2, "#4e6fff");
  drawCell(buf, ox + 17, oy + 2, 1, 2, "#38bdf8");
  drawCell(buf, ox + 4, oy + 7, 8, 2, "#e5f0ff");
  drawCell(buf, ox + 4, oy + 9, 8, 2, "#3450cf");
  drawEyes(buf, ox, oy, 4, 10, 5, "#141413", expr);
  if (spout === 1) {
    drawCell(buf, ox + 7, oy + 0, 2, 2, "#38bdf8");
    drawCell(buf, ox + 6, oy - 1, 1, 1, "#bae6fd");
    drawCell(buf, ox + 9, oy - 1, 1, 1, "#bae6fd");
  } else if (spout === 2) {
    drawCell(buf, ox + 7, oy - 1, 2, 3, "#38bdf8");
    drawCell(buf, ox + 5, oy - 2, 2, 1, "#bae6fd");
    drawCell(buf, ox + 9, oy - 2, 2, 1, "#bae6fd");
    drawCell(buf, ox + 4, oy - 1, 1, 1, "#38bdf8");
    drawCell(buf, ox + 11, oy - 1, 1, 1, "#38bdf8");
  }
}

function drawHeart(buf, ox, oy) {
  drawCell(buf, ox, oy, 2, 2, "#f43f5e");
  drawCell(buf, ox + 3, oy, 2, 2, "#f43f5e");
  drawCell(buf, ox + 1, oy + 2, 3, 1, "#f43f5e");
  drawCell(buf, ox + 2, oy + 3, 1, 1, "#f43f5e");
}

function drawSpark(buf, ox, oy, color) {
  drawCell(buf, ox + 1, oy, 1, 3, color);
  drawCell(buf, ox, oy + 1, 3, 1, color);
}

const AURA_RING_COLORS = ["#38bdf8", "#4285f4", "#a58af8", "#f43f5e", "#fbbf24", "#34d399", "#ffffff"];

function drawComposerBase(buf, frameIdx) {
  // Subtle micro-dot background
  for (let gy = 2; gy < 34; gy += 6) {
    for (let gx = 4; gx < 100; gx += 6) {
      fillRectPx(buf, gx * SCALE, gy * SCALE, 2, 2, "#1c1e27");
    }
  }

  // Composer card positioned at y = 34*SCALE .. H - 10, x = 16 .. W - 16
  const cx0 = 16;
  const cy0 = 34 * SCALE;
  const cw = W - 32;
  const ch = H - cy0 - 12;

  // Inner Auralith dark composer fill
  fillRectPx(buf, cx0 + 2, cy0 + 2, cw - 4, ch - 4, "#14151b");
  fillRectPx(buf, cx0 + 14, cy0 + 14, 150, 6, "#2a2e3d");
  fillRectPx(buf, cx0 + 14, cy0 + 26, 92, 5, "#1c1e27");
  // Send button circle on bottom right of composer
  fillRectPx(buf, cx0 + cw - 30, cy0 + ch - 22, 16, 14, "#ffffff");
  fillRectPx(buf, cx0 + cw - 24, cy0 + ch - 18, 4, 6, "#141413");

  // Animated 360° rotating full-perimeter optical border!
  const perim = (cw + ch) * 2;
  const phase = (frameIdx / FRAME_COUNT) * perim;
  function colorAt(dist) {
    const t = (((dist + phase) % perim) + perim) % perim / perim;
    const idx = Math.floor(t * AURA_RING_COLORS.length) % AURA_RING_COLORS.length;
    return AURA_RING_COLORS[idx];
  }

  for (let x = 0; x < cw; x += 2) {
    fillRectPx(buf, cx0 + x, cy0, 2, 3, colorAt(x)); // top rim
    fillRectPx(buf, cx0 + x, cy0 + ch - 3, 2, 3, colorAt(cw + ch + (cw - x))); // bottom rim
  }
  for (let y = 0; y < ch; y += 2) {
    fillRectPx(buf, cx0 + cw - 3, cy0 + y, 3, 2, colorAt(cw + y)); // right rim
    fillRectPx(buf, cx0, cy0 + y, 3, 2, colorAt(cw * 2 + ch + (ch - y))); // left rim
  }
}

const frames = [];
const OX_BASE = 14; // Align companions cleanly on top-right side of composer
const GY = 34 - 11; // 23 -> feet sit flush at y = 34*SCALE (right ON the glowing optical border!)
const S1 = GY - 9;
const S2 = S1 - 9;

for (let f = 0; f < FRAME_COUNT; f += 1) {
  const buf = new Uint8Array(W * H); // initialized to 0 (#0e0e11)
  drawComposerBase(buf, f);

  let wx = 1, wy = GY, wOpt = { expr: "open", finUp: (f % 8) < 4, spout: 0 };
  let cx = 22, cy = GY, cOpt = { expr: "open", wave: false, squash: false };
  let kx = 41, ky = GY, kOpt = { expr: "open", tailSway: (f % 6) < 3, squash: false, jump: false };
  let dx = 61, dy = GY, dOpt = { expr: "open", wingUp: false, tailWag: (f % 6) < 3, flame: 0, jump: false };
  const fxList = [];

  if (f <= 7) {
    if (f === 3 || f === 4) kOpt.expr = "blink";
    if (f === 6 || f === 7) { cOpt.expr = "blink"; dOpt.expr = "blink"; }
    if (f === 2 || f === 3) dOpt.wingUp = true;
    if (f >= 4 && f <= 6) wOpt.spout = 1;
  } else if (f <= 21) {
    if (f === 8) { cOpt.squash = true; wOpt.expr = "happy"; }
    else if (f <= 11) {
      const p = (f - 8) / 3;
      cx = Math.round(22 + (3 - 22) * p);
      cy = Math.round(GY + (12 - GY) * p - Math.sin(p * Math.PI) * 6);
      cOpt.expr = "happy"; cOpt.wave = true; wOpt.expr = "happy"; wOpt.spout = 1;
    } else if (f <= 17) {
      cx = 3; cy = 10 + (f % 2);
      cOpt.expr = "happy"; cOpt.wave = f % 2 === 0;
      wOpt.expr = "happy"; wOpt.finUp = f % 2 === 0; wOpt.spout = 2;
      kOpt.expr = "happy"; dOpt.wingUp = f % 2 === 0; dOpt.expr = "happy";
      if (f % 2 === 0) fxList.push(["spark", 17, 9, "#38bdf8"]);
      if (f === 14 || f === 15) fxList.push(["heart", 8, 4]);
    } else {
      const p = (f - 17) / 4;
      cx = Math.round(3 + (22 - 3) * p);
      cy = Math.round(11 + (GY - 11) * p - Math.sin(p * Math.PI) * 7);
      cOpt.expr = "happy"; if (f === 21) cOpt.squash = true;
      wOpt.spout = f === 18 ? 1 : 0;
    }
  } else if (f <= 33) {
    if (f <= 23) kOpt.squash = true;
    else if (f <= 29) {
      const p = (f - 23) / 7;
      kx = Math.round(41 + (22 - 41) * p);
      ky = Math.round(GY + (S1 - GY) * p - Math.sin(p * Math.PI) * 10);
      kOpt.expr = "happy"; kOpt.jump = true;
      if (f <= 26) fxList.push(["spark", 44, 24 - (f - 24), "#c4b5fd"]);
    } else {
      kx = 22; ky = S1; kOpt.expr = f <= 32 ? "happy" : "open";
      if (f === 30) { cOpt.squash = true; cOpt.expr = "happy"; }
      else if (f <= 32) { cOpt.expr = "happy"; cOpt.wave = f % 2 === 0; }
      if (f >= 30 && f <= 33) fxList.push(["heart", 28, 8 - (f - 30)]);
      if (f >= 31) { dOpt.wingUp = f % 2 === 1; dOpt.expr = "happy"; }
    }
  } else if (f <= 43) {
    kx = 22; ky = S1; kOpt.expr = f >= 40 ? "happy" : "open";
    if (f === 34) { dOpt.wingUp = true; fxList.push(["spark", 60, 21, "#fbbf24"]); }
    else if (f <= 41) {
      const p = (f - 34) / 8;
      dx = Math.round(61 + (21 - 61) * p);
      dy = Math.round(GY + (S2 - GY) * p - Math.sin(p * Math.PI) * 8);
      dOpt.expr = "happy"; dOpt.wingUp = f % 2 === 0; dOpt.jump = true;
      fxList.push(["spark", Math.min(78, dx + 14), Math.min(30, dy + 9), f % 2 === 0 ? "#c4b5fd" : "#fbbf24"]);
    } else {
      dx = 21; dy = S2; dOpt.expr = "happy"; dOpt.wingUp = f % 2 === 0;
      if (f === 42) { cOpt.squash = true; kOpt.squash = true; cOpt.expr = "happy"; }
      else { cOpt.expr = "happy"; cOpt.wave = true; }
      wOpt.expr = "happy"; wOpt.spout = 2;
    }
  } else if (f <= 51) {
    kx = 22; ky = S1; dx = 21; dy = S2;
    cOpt.expr = "happy"; cOpt.wave = f % 2 === 0;
    kOpt.expr = f === 47 ? "blink" : "happy";
    dOpt.expr = "happy"; dOpt.wingUp = f % 2 === 0; dOpt.flame = f % 2 === 0 ? 2 : 1;
    wOpt.expr = "happy"; wOpt.spout = f % 2 === 0 ? 2 : 1;
    if (f % 4 < 2) fxList.push(["heart", 43, 14 - (f % 4)]);
    fxList.push(["spark", 15, 3 + (f % 3), f % 2 === 0 ? "#fbbf24" : "#c4b5fd"]);
  } else if (f <= 56) {
    kx = 22; ky = S1;
    const p = (f - 51) / 5;
    dx = Math.round(21 + (61 - 21) * p);
    dy = Math.round(S2 + (GY - S2) * p - Math.sin(p * Math.PI) * 5);
    dOpt.wingUp = f % 2 === 0; dOpt.jump = f < 56; dOpt.expr = "happy";
  } else if (f <= 61) {
    dx = 61; dy = GY;
    const p = (f - 56) / 5;
    kx = Math.round(22 + (41 - 22) * p);
    ky = Math.round(S1 + (GY - S1) * p - Math.sin(p * Math.PI) * 8);
    kOpt.expr = "happy"; kOpt.jump = f < 61;
    if (f === 61) { kOpt.squash = true; fxList.push(["heart", 46, 17]); }
    cOpt.wave = f === 58 || f === 59;
  } else if (f === 62) {
    kOpt.expr = "blink";
  }

  drawWhale(buf, OX_BASE + wx, wy, wOpt);
  drawXiaoke(buf, OX_BASE + cx, cy, cOpt);
  drawCat(buf, OX_BASE + kx, ky, kOpt);
  drawDragon(buf, OX_BASE + dx, dy, dOpt);
  for (const fx of fxList) {
    if (fx[0] === "heart") drawHeart(buf, OX_BASE + fx[1], fx[2]);
    else drawSpark(buf, OX_BASE + fx[1], fx[2], fx[3]);
  }
  frames.push(buf);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const gifBuf = buildGif(W, H, frames, DELAY_CS);
const outPath = path.join(OUT_DIR, "companions.gif");
fs.writeFileSync(outPath, gifBuf);
console.log(`Generated ${path.relative(path.resolve(__dirname, ".."), outPath)} (${(gifBuf.length / 1024).toFixed(1)} KB, ${FRAME_COUNT} frames)`);
