/**
 * 灵曜 · Auralith for T3 Code — 64-Frame Pure-CSS Original Pixel Companion Spritesheet Builder
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Composes 4 original pixel-art companions:
 *   1. 偶鲸鲸 (Oujingjing    #4E6FFF — animated fins & water fountain)
 *   2. 小克   (Xiaoke        #D97757 — waving claws, squash & hearts)
 *   3. 哈吉米 (Hajimi        #947FD6 — smooth parabolic leap onto Xiaoke's head)
 *   4. 星星龙 (Starry Dragon #D7DFEF — horns, flapping wings, blush & mini dragon flame)
 *
 * Uses 4 explicit Z-layers (Body -> Shade/Belly -> Eyes/Blush -> FX) so eyes and facial details
 * ALWAYS render cleanly on top of every character body.
 *
 * 64 smooth frames (~8-10 FPS), each 82x34 pixel units, feet flush at y=34 so they stand
 * directly ON the composer top-right border.
 *
 * Licensed under Auralith Source-Available Non-Commercial License v1.0 (see LICENSE).
 */

export const FRAME_COUNT = 64;
export const FRAME_W = 82;
export const FRAME_H = 34;
export const DISPLAY_SCALE = 2.5; // 82 * 2.5 = 205px wide, 34 * 2.5 = 85px tall
export const DISPLAY_W = Math.round(FRAME_W * DISPLAY_SCALE);
export const DISPLAY_H = Math.round(FRAME_H * DISPLAY_SCALE);

function addRect(layers, layerIdx, x, y, w, h, color) {
  const map = layers[layerIdx];
  let list = map.get(color);
  if (!list) {
    list = [];
    map.set(color, list);
  }
  list.push(`M${x},${y}h${w}v${h}h-${w}z`);
}

function addEyes(layers, ox, oy, x1, x2, y, fill, expr = "open") {
  if (expr === "blink") {
    addRect(layers, 2, ox + x1, oy + y + 1, 1, 1, fill);
    addRect(layers, 2, ox + x2, oy + y + 1, 1, 1, fill);
  } else if (expr === "happy") {
    addRect(layers, 2, ox + x1, oy + y, 1, 1, fill);
    addRect(layers, 2, ox + x1 - 1, oy + y + 1, 1, 1, fill);
    addRect(layers, 2, ox + x1 + 1, oy + y + 1, 1, 1, fill);
    addRect(layers, 2, ox + x2, oy + y, 1, 1, fill);
    addRect(layers, 2, ox + x2 - 1, oy + y + 1, 1, 1, fill);
    addRect(layers, 2, ox + x2 + 1, oy + y + 1, 1, 1, fill);
  } else {
    addRect(layers, 2, ox + x1, oy + y, 1, 2, fill);
    addRect(layers, 2, ox + x2, oy + y, 1, 2, fill);
  }
}

function drawXiaoke(layers, ox, oy, { expr = "open", wave = false, squash = false } = {}) {
  const s = squash ? 1 : 0;
  const b = "#d97757";
  const sh = "#bf684c";
  const e = "#141413";
  // Layer 0: body, claws, legs
  addRect(layers, 0, ox + 2, oy + 1 + s, 12, 8 - s, b);
  if (wave) {
    addRect(layers, 0, ox + 0, oy + 5 + s, 2, 2, b);
    addRect(layers, 0, ox + 14, oy + 3 + s, 2, 2, b);
  } else {
    addRect(layers, 0, ox + 0, oy + 6 + s, 2, 2, b);
    addRect(layers, 0, ox + 14, oy + 6 + s, 2, 2, b);
  }
  addRect(layers, 0, ox + 3, oy + 9, 1, 2, b);
  addRect(layers, 0, ox + 5, oy + 9, 1, 2, b);
  addRect(layers, 0, ox + 10, oy + 9, 1, 2, b);
  addRect(layers, 0, ox + 12, oy + 9, 1, 2, b);
  // Layer 1: bottom shade
  addRect(layers, 1, ox + 2, oy + 8, 12, 1, sh);
  // Layer 2: eyes (always ON TOP!)
  addEyes(layers, ox, oy, 4, 11, 3 + s, e, expr);
}

function drawCat(layers, ox, oy, { expr = "open", tailSway = false, squash = false, jump = false } = {}) {
  const s = squash ? 1 : 0;
  const b = "#947fd6";
  const sh = "#735eb5";
  const e = "#141413";
  // Layer 0: ears, body, tail, legs
  addRect(layers, 0, ox + 2, oy + s, 1, 1, b);
  addRect(layers, 0, ox + 13, oy + s, 1, 1, b);
  addRect(layers, 0, ox + 2, oy + 1 + s, 2, 1, b);
  addRect(layers, 0, ox + 12, oy + 1 + s, 2, 1, b);
  addRect(layers, 0, ox + 2, oy + 2 + s, 12, 7 - s, b);
  addRect(layers, 0, ox + 14, oy + 7, 2, 1, b);
  addRect(layers, 0, ox + (tailSway ? 14 : 15), oy + 5, 1, 2, b);
  const lh = jump ? 1 : 2;
  addRect(layers, 0, ox + 3, oy + 9, 1, lh, b);
  addRect(layers, 0, ox + 5, oy + 9, 1, lh, b);
  addRect(layers, 0, ox + 10, oy + 9, 1, lh, b);
  addRect(layers, 0, ox + 12, oy + 9, 1, lh, b);
  // Layer 1: shade & tail tip
  addRect(layers, 1, ox + 2, oy + 8, 12, 1, sh);
  addRect(layers, 1, ox + (tailSway ? 14 : 15), oy + 4, 1, 1, sh);
  // Layer 2: eyes (always ON TOP!)
  addEyes(layers, ox, oy, 4, 11, 4 + s, e, expr);
}

function drawDragon(layers, ox, oy, { expr = "open", wingUp = false, tailWag = false, flame = 0, jump = false } = {}) {
  const b = "#d7dfef";
  const belly = "#edf1fc";
  const band = "#bfbde6";
  const horn = "#a3a5d6";
  const wf = "#818ab2";
  const sh = "#95a1c2";
  const e = "#1e1936";
  const blush = "#f5a8c4";
  // Layer 0: body, wings, tail, legs
  addRect(layers, 0, ox + 3, oy + 2, 12, 7, b);
  if (wingUp) {
    addRect(layers, 0, ox + 0, oy + 1, 2, 1, wf);
    addRect(layers, 0, ox + 0, oy + 2, 1, 2, wf);
    addRect(layers, 0, ox + 1, oy + 2, 2, 2, band);
    addRect(layers, 0, ox + 16, oy + 1, 2, 1, wf);
    addRect(layers, 0, ox + 17, oy + 2, 1, 2, wf);
    addRect(layers, 0, ox + 15, oy + 2, 2, 2, band);
  } else {
    addRect(layers, 0, ox + 1, oy + 3, 1, 2, wf);
    addRect(layers, 0, ox + 2, oy + 4, 1, 1, band);
    addRect(layers, 0, ox + 2, oy + 5, 1, 1, wf);
    addRect(layers, 0, ox + 16, oy + 3, 1, 2, wf);
    addRect(layers, 0, ox + 15, oy + 4, 1, 1, band);
    addRect(layers, 0, ox + 15, oy + 5, 1, 1, wf);
  }
  addRect(layers, 0, ox + 15, oy + 8, 2, 1, b);
  addRect(layers, 0, ox + 17, oy + 8, 1, 1, sh);
  addRect(layers, 0, ox + 16, oy + 7, 2, 1, b);
  addRect(layers, 0, ox + (tailWag ? 17 : 16), oy + 6, 1, 1, wf);
  addRect(layers, 0, ox + (tailWag ? 18 : 17), oy + 4, 1, 2, horn);
  const lh = jump ? 1 : 2;
  addRect(layers, 0, ox + 4, oy + 9, 2, lh, b);
  addRect(layers, 0, ox + 12, oy + 9, 2, lh, b);
  // Layer 1: horns & pearlescent belly
  addRect(layers, 1, ox + 2, oy + 0, 1, 1, horn);
  addRect(layers, 1, ox + 15, oy + 0, 1, 1, horn);
  addRect(layers, 1, ox + 3, oy + 1, 1, 1, wf);
  addRect(layers, 1, ox + 4, oy + 1, 1, 1, horn);
  addRect(layers, 1, ox + 13, oy + 1, 1, 1, horn);
  addRect(layers, 1, ox + 14, oy + 1, 1, 1, wf);
  addRect(layers, 1, ox + 6, oy + 6, 6, 1, belly);
  addRect(layers, 1, ox + 6, oy + 7, 6, 1, band);
  addRect(layers, 1, ox + 6, oy + 8, 6, 1, belly);
  // Layer 2: eyes & rosy blush (always ON TOP!)
  addEyes(layers, ox, oy, 5, 12, 4, e, expr);
  addRect(layers, 2, ox + 4, oy + 5, 1, 1, blush);
  addRect(layers, 2, ox + 13, oy + 5, 1, 1, blush);
  // Layer 3: mini dragon flame breath
  if (flame === 1) {
    addRect(layers, 3, ox + 16, oy + 4, 1, 2, "#fef08a");
    addRect(layers, 3, ox + 17, oy + 3, 1, 3, "#fbbf24");
  } else if (flame === 2) {
    addRect(layers, 3, ox + 16, oy + 4, 1, 2, "#fef08a");
    addRect(layers, 3, ox + 17, oy + 3, 1, 3, "#fbbf24");
    addRect(layers, 3, ox + 18, oy + 4, 1, 2, "#f97316");
    addRect(layers, 3, ox + 19, oy + 3, 1, 1, "#ef4444");
  }
}

function drawWhale(layers, ox, oy, { expr = "open", finUp = false, spout = 0 } = {}) {
  const b = "#4e6fff";
  const sh = "#3450cf";
  const belly = "#e5f0ff";
  const cyan = "#38bdf8";
  const foam = "#bae6fd";
  const e = "#141413";
  // Layer 0: body, fins, tail
  addRect(layers, 0, ox + 3, oy + 2, 10, 1, b);
  addRect(layers, 0, ox + 2, oy + 3, 12, 5, b);
  const fy = finUp ? 6 : 7;
  addRect(layers, 0, ox + 0, oy + fy, 2, 1, sh);
  addRect(layers, 0, ox + 14, oy + fy, 2, 1, sh);
  addRect(layers, 0, ox + 14, oy + 5, 2, 2, b);
  addRect(layers, 0, ox + 15, oy + 3, 2, 2, b);
  addRect(layers, 0, ox + 17, oy + 2, 1, 2, cyan);
  // Layer 1: belly & lower shadow
  addRect(layers, 1, ox + 4, oy + 7, 8, 2, belly);
  addRect(layers, 1, ox + 4, oy + 9, 8, 2, sh);
  // Layer 2: eyes (always ON TOP!)
  addEyes(layers, ox, oy, 4, 10, 5, e, expr);
  // Layer 3: water spout
  if (spout === 1) {
    addRect(layers, 3, ox + 7, oy + 0, 2, 2, cyan);
    addRect(layers, 3, ox + 6, oy - 1, 1, 1, foam);
    addRect(layers, 3, ox + 9, oy - 1, 1, 1, foam);
  } else if (spout === 2) {
    addRect(layers, 3, ox + 7, oy - 1, 2, 3, cyan);
    addRect(layers, 3, ox + 5, oy - 2, 2, 1, foam);
    addRect(layers, 3, ox + 9, oy - 2, 2, 1, foam);
    addRect(layers, 3, ox + 4, oy - 1, 1, 1, cyan);
    addRect(layers, 3, ox + 11, oy - 1, 1, 1, cyan);
  }
}

function drawHeart(layers, ox, oy) {
  const c = "#f43f5e";
  addRect(layers, 3, ox + 0, oy + 0, 2, 2, c);
  addRect(layers, 3, ox + 3, oy + 0, 2, 2, c);
  addRect(layers, 3, ox + 1, oy + 2, 3, 1, c);
  addRect(layers, 3, ox + 2, oy + 3, 1, 1, c);
}

function drawSpark(layers, ox, oy, color) {
  addRect(layers, 3, ox + 1, oy + 0, 1, 3, color);
  addRect(layers, 3, ox + 0, oy + 1, 3, 1, color);
}

function encodeSvgDataUri(svg) {
  return (
    "data:image/svg+xml," +
    svg
      .replace(/"/g, "'")
      .replace(/%/g, "%25")
      .replace(/#/g, "%23")
      .replace(/</g, "%3C")
      .replace(/>/g, "%3E")
  );
}

export function buildCompanionSpriteSvg() {
  const GY = FRAME_H - 11; // 23 -> feet sit flush at y = 34
  const S1 = GY - 9; // 14 (standing on Xiaoke's head)
  const S2 = S1 - 9; // 5  (standing on Hajimi's head -> 3-tier tower)

  const layers = [new Map(), new Map(), new Map(), new Map()];

  for (let f = 0; f < FRAME_COUNT; f += 1) {
    const ox = f * FRAME_W;

    // Default idle poses
    let wx = 1, wy = GY, wOpt = { expr: "open", finUp: (f % 8) < 4, spout: 0 };
    let cx = 22, cy = GY, cOpt = { expr: "open", wave: false, squash: false };
    let kx = 41, ky = GY, kOpt = { expr: "open", tailSway: (f % 6) < 3, squash: false, jump: false };
    let dx = 61, dy = GY, dOpt = { expr: "open", wingUp: false, tailWag: (f % 6) < 3, flame: 0, jump: false };

    if (f <= 7) {
      // Phase 1 (0..7): Side-by-side idle on top-right border
      if (f === 3 || f === 4) kOpt.expr = "blink";
      if (f === 6 || f === 7) { cOpt.expr = "blink"; dOpt.expr = "blink"; }
      if (f === 2 || f === 3) dOpt.wingUp = true;
      if (f >= 4 && f <= 6) wOpt.spout = 1;
    } else if (f <= 21) {
      // Phase 2 (8..21): 偶鲸鲸 × 小克 Water-Fountain Surfing!
      if (f === 8) {
        cOpt.squash = true;
        wOpt.expr = "happy";
      } else if (f <= 11) {
        // 小克 leaps left onto 偶鲸鲸's water spout
        const p = (f - 8) / 3;
        cx = Math.round(22 + (3 - 22) * p);
        cy = Math.round(GY + (12 - GY) * p - Math.sin(p * Math.PI) * 6);
        cOpt.expr = "happy";
        cOpt.wave = true;
        wOpt.expr = "happy";
        wOpt.spout = 1;
      } else if (f <= 17) {
        // 偶鲸鲸 blasts tall cyan fountain; 小克 surfs happily on top of the spout!
        cx = 3;
        cy = 10 + (f % 2);
        cOpt.expr = "happy";
        cOpt.wave = f % 2 === 0;
        wOpt.expr = "happy";
        wOpt.finUp = f % 2 === 0;
        wOpt.spout = 2;
        kOpt.expr = "happy";
        dOpt.wingUp = f % 2 === 0;
        dOpt.expr = "happy";
        if (f % 2 === 0) drawSpark(layers, ox + 17, 9, "#38bdf8");
        if (f === 14 || f === 15) drawHeart(layers, ox + 8, 4);
      } else {
        // 小克 arcs smoothly back to its home spot (22, GY)
        const p = (f - 17) / 4;
        cx = Math.round(3 + (22 - 3) * p);
        cy = Math.round(11 + (GY - 11) * p - Math.sin(p * Math.PI) * 7);
        cOpt.expr = "happy";
        if (f === 21) cOpt.squash = true;
        wOpt.spout = f === 18 ? 1 : 0;
      }
    } else if (f <= 33) {
      // Phase 3 (22..33): 哈吉米 crouches -> smooth parabolic jump -> lands on 小克's head!
      if (f <= 23) {
        kOpt.squash = true;
      } else if (f <= 29) {
        const p = (f - 23) / 7;
        kx = Math.round(41 + (22 - 41) * p);
        ky = Math.round(GY + (S1 - GY) * p - Math.sin(p * Math.PI) * 10);
        kOpt.expr = "happy";
        kOpt.jump = true;
        if (f <= 26) drawSpark(layers, ox + 44, 24 - (f - 24), "#c4b5fd");
      } else {
        kx = 22;
        ky = S1;
        kOpt.expr = f <= 32 ? "happy" : "open";
        if (f === 30) { cOpt.squash = true; cOpt.expr = "happy"; }
        else if (f <= 32) { cOpt.expr = "happy"; cOpt.wave = f % 2 === 0; }
        if (f >= 30 && f <= 33) drawHeart(layers, ox + 28, 8 - (f - 30));
        if (f >= 31) { dOpt.wingUp = f % 2 === 1; dOpt.expr = "happy"; }
      }
    } else if (f <= 43) {
      // Phase 4 (34..43): 星星龙 flaps wings, soars up & lands on 哈吉米 -> 3-tier tower!
      kx = 22;
      ky = S1;
      kOpt.expr = f >= 40 ? "happy" : "open";
      if (f === 34) {
        dOpt.wingUp = true;
        drawSpark(layers, ox + 60, 21, "#fbbf24");
      } else if (f <= 41) {
        const p = (f - 34) / 8;
        dx = Math.round(61 + (21 - 61) * p);
        dy = Math.round(GY + (S2 - GY) * p - Math.sin(p * Math.PI) * 8);
        dOpt.expr = "happy";
        dOpt.wingUp = f % 2 === 0;
        dOpt.jump = true;
        drawSpark(layers, ox + Math.min(78, dx + 14), Math.min(30, dy + 9), f % 2 === 0 ? "#c4b5fd" : "#fbbf24");
      } else {
        dx = 21;
        dy = S2;
        dOpt.expr = "happy";
        dOpt.wingUp = f % 2 === 0;
        if (f === 42) {
          cOpt.squash = true;
          kOpt.squash = true;
          cOpt.expr = "happy";
        } else {
          cOpt.expr = "happy";
          cOpt.wave = true;
        }
        wOpt.expr = "happy";
        wOpt.spout = 2;
      }
    } else if (f <= 51) {
      // Phase 5 (44..51): 3-tier celebration! 星星龙 breathes flame, 偶鲸鲸 spouts fountain!
      kx = 22;
      ky = S1;
      dx = 21;
      dy = S2;
      cOpt.expr = "happy";
      cOpt.wave = f % 2 === 0;
      kOpt.expr = f === 47 ? "blink" : "happy";
      dOpt.expr = "happy";
      dOpt.wingUp = f % 2 === 0;
      dOpt.flame = f % 2 === 0 ? 2 : 1;
      wOpt.expr = "happy";
      wOpt.spout = f % 2 === 0 ? 2 : 1;
      if (f % 4 < 2) drawHeart(layers, ox + 43, 14 - (f % 4));
      drawSpark(layers, ox + 15, 3 + (f % 3), f % 2 === 0 ? "#fbbf24" : "#c4b5fd");
    } else if (f <= 56) {
      // Phase 6 (52..56): 星星龙 glides smoothly back to right border!
      kx = 22;
      ky = S1;
      const p = (f - 51) / 5;
      dx = Math.round(21 + (61 - 21) * p);
      dy = Math.round(S2 + (GY - S2) * p - Math.sin(p * Math.PI) * 5);
      dOpt.wingUp = f % 2 === 0;
      dOpt.jump = f < 56;
      dOpt.expr = "happy";
    } else if (f <= 61) {
      // Phase 7 (57..61): 哈吉米 hops gracefully off 小克 back to its spot!
      dx = 61;
      dy = GY;
      const p = (f - 56) / 5;
      kx = Math.round(22 + (41 - 22) * p);
      ky = Math.round(S1 + (GY - S1) * p - Math.sin(p * Math.PI) * 8);
      kOpt.expr = "happy";
      kOpt.jump = f < 61;
      if (f === 61) {
        kOpt.squash = true;
        drawHeart(layers, ox + 46, 17);
      }
      cOpt.wave = f === 58 || f === 59;
    } else {
      // Phase 8 (62..63): Cleanly settled side-by-side on border, seamless loop into Frame 0
      if (f === 62) kOpt.expr = "blink";
    }

    drawWhale(layers, ox + wx, wy, wOpt);
    drawXiaoke(layers, ox + cx, cy, cOpt);
    drawCat(layers, ox + kx, ky, kOpt);
    drawDragon(layers, ox + dx, dy, dOpt);
  }

  const totalW = FRAME_W * FRAME_COUNT;
  let pathsMarkup = "";
  for (const layerMap of layers) {
    for (const [color, segs] of layerMap.entries()) {
      pathsMarkup += `<path fill="${color}" d="${segs.join("")}"/>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${FRAME_H}" viewBox="0 0 ${totalW} ${FRAME_H}" shape-rendering="crispEdges">${pathsMarkup}</svg>`;
}

export function buildCompanionSpriteDataUri() {
  return encodeSvgDataUri(buildCompanionSpriteSvg());
}
