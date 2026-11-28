#!/usr/bin/env node
/**
 * 灵曜 · Auralith for T3 Code — Procedural Optical Background Generator
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Generates zero-dependency 1920x1080 PNG wallpapers featuring the signature
 * Auralith character-matrix atmosphere + smooth optical horizon nebula
 * with micro-dithering (zero 8-bit banding).
 *
 * Licensed under Auralith Source-Available Non-Commercial License v1.0 (see LICENSE).
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const THEMES_DIR = path.resolve(__dirname, "..", "themes");

const WIDTH = 1920;
const HEIGHT = 1080;

// ── Minimal crisp 3x5 / 4x6 pixel glyphs for the Auralith character matrix ──
const GLYPHS = [
  ["0110", "1001", "1011", "1101", "1001", "0110"], // 0
  ["0010", "0110", "0010", "0010", "0010", "0111"], // 1
  ["0110", "1001", "0010", "0100", "1000", "1111"], // 2
  ["1110", "0001", "0110", "0001", "0001", "1110"], // 3
  ["1001", "1001", "1111", "0001", "0001", "0001"], // 4
  ["1111", "1000", "1110", "0001", "0001", "1110"], // 5
  ["0110", "1000", "1110", "1001", "1001", "0110"], // 6
  ["1111", "0001", "0010", "0100", "0100", "0100"], // 7
  ["0110", "1001", "0110", "1001", "1001", "0110"], // 8
  ["0110", "1001", "0111", "0001", "0010", "1100"], // 9
  ["0110", "1001", "1111", "1001", "1001", "1001"], // A
  ["1110", "1001", "1110", "1001", "1001", "1110"], // B
  ["0111", "1000", "1000", "1000", "1000", "0111"], // C
  ["1110", "1001", "1001", "1001", "1001", "1110"], // D
  ["1111", "1000", "1110", "1000", "1000", "1111"], // E
  ["1111", "1000", "1110", "1000", "1000", "1000"], // F
  ["0000", "0110", "0001", "0111", "1001", "0111"], // a
  ["0000", "0111", "1000", "1000", "1000", "0111"], // c
  ["0000", "0110", "1001", "1111", "1000", "0111"], // e
  ["0000", "1110", "1001", "1001", "1001", "1001"], // n
  ["0000", "0110", "1001", "1001", "1001", "0110"], // o
  ["0000", "1011", "1100", "1000", "1000", "1000"], // r
  ["0000", "0111", "1000", "0110", "0001", "1110"], // s
  ["0010", "0111", "0010", "0010", "0010", "0011"], // t
  ["0000", "1001", "1001", "0110", "1001", "1001"], // x
  ["0000", "0010", "0111", "0010", "0000", "0000"], // +
  ["0000", "0000", "0110", "0110", "0000", "0000"], // dot
  ["0000", "0010", "0000", "0000", "0010", "0000"], // :
  ["0001", "0010", "0010", "0100", "0100", "1000"], // /
  ["0000", "0000", "1111", "0000", "1111", "0000"], // =
];

function hash2d(ix, iy, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smoothNoise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2d(ix, iy, seed);
  const b = hash2d(ix + 1, iy, seed);
  const c = hash2d(ix, iy + 1, seed);
  const d = hash2d(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, seed) {
  let v = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < 3; i += 1) {
    v += amp * smoothNoise(x * freq, y * freq, seed + i * 31);
    freq *= 2.07;
    amp *= 0.48;
  }
  return v;
}

// ── Minimal PNG encoder (CRC32 + IHDR/IDAT/IEND) ──
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePngRgb(width, height, rgb) {
  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  // Use PNG Sub filter (1) for compact smooth gradients
  for (let y = 0; y < height; y += 1) {
    const rowOut = y * (stride + 1);
    const rowIn = y * stride;
    raw[rowOut] = 1; // Sub filter
    for (let x = 0; x < stride; x += 1) {
      const left = x >= 3 ? rgb[rowIn + x - 3] : 0;
      raw[rowOut + 1 + x] = (rgb[rowIn + x] - left) & 0xff;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makeChunk("IHDR", ihdr),
    makeChunk("IDAT", compressed),
    makeChunk("IEND", Buffer.alloc(0)),
  ]);
}

function clampByte(v) {
  return v <= 0 ? 0 : v >= 255 ? 255 : Math.round(v);
}

function renderWallpaper(spec) {
  const rgb = new Uint8Array(WIDTH * HEIGHT * 3);
  const [br, bg, bb] = spec.base;
  const [h1r, h1g, h1b] = spec.horizonPrimary;
  const [h2r, h2g, h2b] = spec.horizonSecondary;
  const [cr, cg, cb] = spec.coreGlow;
  const [zr, zg, zb] = spec.zenithGlow;
  const [gr, gg, gb] = spec.glyphInk;
  const [gwr, gwg, gwb] = spec.glyphWave;

  // 1. Base deep-space canvas + multi-layer optical horizon nebula + micro-dithering
  for (let y = 0; y < HEIGHT; y += 1) {
    const ny = y / HEIGHT;
    const dyBottom = 1.0 - ny;
    const dyTop = ny;

    for (let x = 0; x < WIDTH; x += 1) {
      const nx = x / WIDTH;
      const dxCenter = nx - 0.5;
      const dxLeft = nx - 0.34;
      const dxRight = nx - 0.68;

      // Primary bottom horizon optical plume
      const d1 = (dxLeft * dxLeft) / 0.25 + (dyBottom * dyBottom) / 0.145;
      const g1 = Math.exp(-d1 * 2.1) * spec.horizonStrength;

      // Secondary bottom optical plume (iris / gold / slate)
      const d2 = (dxRight * dxRight) / 0.27 + (dyBottom * dyBottom) / 0.165;
      const g2 = Math.exp(-d2 * 2.05) * (spec.horizonStrength * 0.74);

      // Tight bottom center core luminescence
      const dc = (dxCenter * dxCenter) / 0.105 + (dyBottom * dyBottom) / 0.038;
      const gc = Math.exp(-dc * 2.4) * spec.coreStrength;

      // Soft upper zenith optical wash
      const dz = (dxCenter * dxCenter) / 0.36 + (dyTop * dyTop) / 0.09;
      const gz = Math.exp(-dz * 2.2) * spec.zenithStrength;

      // Subtle vignette at outer corners
      const vx = (nx - 0.5) * 1.45;
      const vy = (ny - 0.5) * 1.35;
      const vig = Math.max(0, Math.min(1, (vx * vx + vy * vy) * 0.36));

      // Triangular micro-dither to eliminate 8-bit banding
      const dither = (hash2d(x, y, spec.seed + 99) - 0.5) * 1.1;

      let r = br * (1 - vig * 0.28) + h1r * g1 + h2r * g2 + cr * gc + zr * gz + dither;
      let g = bg * (1 - vig * 0.28) + h1g * g1 + h2g * g2 + cg * gc + zg * gz + dither;
      let b = bb * (1 - vig * 0.28) + h1b * g1 + h2b * g2 + cb * gc + zb * gz + dither;

      const idx = (y * WIDTH + x) * 3;
      rgb[idx] = clampByte(r);
      rgb[idx + 1] = clampByte(g);
      rgb[idx + 2] = clampByte(b);
    }
  }

  // 2. Auralith Character Matrix (sparse, atmospheric, ripple-modulated)
  const cellW = 10;
  const cellH = 18;
  const cols = Math.floor(WIDTH / cellW);
  const rows = Math.floor(HEIGHT / cellH);

  for (let row = 1; row < rows - 1; row += 1) {
    const cy = row * cellH + 5;
    const ny = cy / HEIGHT;
    for (let col = 1; col < cols - 1; col += 1) {
      const cx = col * cellW + 3;
      const nx = cx / WIDTH;

      // Cloud field (like ripple-core.js cloudScale & patchScale)
      const cloud = fbm(nx * 5.2, ny * 3.1, spec.seed);
      const patch = smoothNoise(nx * 14.0, ny * 8.5, spec.seed + 7);
      if (cloud < 0.34) continue;

      // Keep the center reading lane calmer & cleaner, richer near edges and horizon
      const distCenterX = Math.abs(nx - 0.5) * 2.0; // 0..1
      const horizonBoost = Math.exp(-Math.pow((1.0 - ny) / 0.38, 2)) * 0.55;
      const edgeBoost = Math.pow(distCenterX, 1.45) * 0.65 + Math.exp(-Math.pow(ny / 0.28, 2)) * 0.25;

      // Subtle concentric optical ripple wave around bottom-center & upper-right
      const r1 = Math.hypot((nx - 0.5) * 1.65, ny - 0.88);
      const wave1 = Math.exp(-Math.pow((r1 - 0.36) / 0.055, 2)) * 0.65 +
                    Math.exp(-Math.pow((r1 - 0.62) / 0.065, 2)) * 0.38;
      const r2 = Math.hypot((nx - 0.82) * 1.65, ny - 0.26);
      const wave2 = Math.exp(-Math.pow((r2 - 0.28) / 0.06, 2)) * 0.35;
      const wave = Math.min(1, wave1 + wave2);

      // Base visibility (very refined so text always reads effortlessly)
      let alpha = (cloud - 0.32) * (0.24 + edgeBoost * 0.62 + horizonBoost * 0.68) * (0.65 + patch * 0.55);
      alpha += wave * 0.14;
      // Soft edge feather
      const borderFade = Math.min(1, nx / 0.04, (1 - nx) / 0.04, ny / 0.05, (1 - ny) / 0.05);
      alpha *= borderFade * spec.matrixOpacity;
      if (alpha < 0.018) continue;
      if (alpha > 0.36) alpha = 0.36;

      // Deterministic glyph selection (30% digits like ripple-core.js)
      const h = hash2d(col, row, spec.seed + 17);
      const glyphIdx = h < 0.35
        ? Math.floor(hash2d(col, row, spec.seed + 23) * 10)
        : 10 + Math.floor(hash2d(col, row, spec.seed + 41) * (GLYPHS.length - 10));
      const glyph = GLYPHS[glyphIdx];

      // Blend ink toward accent wave color where wave / horizon is strong
      const waveMix = Math.min(1, wave * 0.85 + horizonBoost * 0.55);
      const inkR = gr + (gwr - gr) * waveMix;
      const inkG = gg + (gwg - gg) * waveMix;
      const inkB = gb + (gwb - gb) * waveMix;

      for (let gy = 0; gy < glyph.length; gy += 1) {
        const line = glyph[gy];
        const py = cy + gy;
        if (py >= HEIGHT) continue;
        for (let gx = 0; gx < line.length; gx += 1) {
          if (line[gx] !== "1") continue;
          const px = cx + gx;
          if (px >= WIDTH) continue;
          const idx = (py * WIDTH + px) * 3;
          rgb[idx] = clampByte(rgb[idx] * (1 - alpha) + inkR * alpha);
          rgb[idx + 1] = clampByte(rgb[idx + 1] * (1 - alpha) + inkG * alpha);
          rgb[idx + 2] = clampByte(rgb[idx + 2] * (1 - alpha) + inkB * alpha);
        }
      }
    }
  }

  return encodePngRgb(WIDTH, HEIGHT, rgb);
}

const WALLPAPER_SPECS = [
  {
    id: "auralith",
    seed: 101,
    base: [14, 14, 17],
    horizonPrimary: [66, 133, 244],
    horizonSecondary: [155, 114, 203],
    coreGlow: [92, 198, 252],
    zenithGlow: [120, 160, 240],
    glyphInk: [154, 162, 184],
    glyphWave: [124, 196, 255],
    horizonStrength: 0.155,
    coreStrength: 0.115,
    zenithStrength: 0.048,
    matrixOpacity: 0.48,
  },
  {
    id: "auralith-companions",
    copyFrom: "auralith",
  },
  {
    id: "auralith-warm",
    seed: 202,
    base: [20, 20, 19],
    horizonPrimary: [217, 119, 87],
    horizonSecondary: [246, 189, 96],
    coreGlow: [240, 163, 126],
    zenithGlow: [235, 182, 140],
    glyphInk: [180, 174, 162],
    glyphWave: [240, 163, 126],
    horizonStrength: 0.135,
    coreStrength: 0.095,
    zenithStrength: 0.04,
    matrixOpacity: 0.40,
  },
  {
    id: "auralith-iris",
    seed: 303,
    base: [14, 14, 17],
    horizonPrimary: [139, 92, 246],
    horizonSecondary: [192, 132, 252],
    coreGlow: [196, 181, 253],
    zenithGlow: [167, 139, 250],
    glyphInk: [156, 154, 184],
    glyphWave: [196, 181, 253],
    horizonStrength: 0.145,
    coreStrength: 0.10,
    zenithStrength: 0.045,
    matrixOpacity: 0.42,
  },
  {
    id: "auralith-amber",
    seed: 404,
    base: [14, 14, 17],
    horizonPrimary: [245, 158, 11],
    horizonSecondary: [234, 88, 12],
    coreGlow: [253, 230, 138],
    zenithGlow: [251, 191, 36],
    glyphInk: [174, 168, 152],
    glyphWave: [251, 191, 36],
    horizonStrength: 0.135,
    coreStrength: 0.09,
    zenithStrength: 0.038,
    matrixOpacity: 0.40,
  },
  {
    id: "auralith-mono",
    seed: 505,
    base: [14, 14, 17],
    horizonPrimary: [186, 196, 214],
    horizonSecondary: [148, 163, 184],
    coreGlow: [241, 245, 249],
    zenithGlow: [212, 215, 224],
    glyphInk: [162, 168, 180],
    glyphWave: [232, 238, 248],
    horizonStrength: 0.095,
    coreStrength: 0.07,
    zenithStrength: 0.035,
    matrixOpacity: 0.38,
  },
];

fs.mkdirSync(THEMES_DIR, { recursive: true });

for (const spec of WALLPAPER_SPECS) {
  const outPath = path.join(THEMES_DIR, `${spec.id}.png`);
  if (spec.copyFrom) {
    fs.copyFileSync(path.join(THEMES_DIR, `${spec.copyFrom}.png`), outPath);
    console.log(`Copied ${spec.copyFrom}.png -> themes/${spec.id}.png`);
    continue;
  }
  const png = renderWallpaper(spec);
  fs.writeFileSync(outPath, png);
  console.log(`Generated themes/${spec.id}.png (${(png.length / 1024).toFixed(1)} KB)`);
}
