#!/usr/bin/env node
/**
 * 灵曜 · Auralith for T3 Code — Cross-Platform Theme Installer
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Copies Auralith theme JSON files AND their companion procedural PNG
 * character-matrix wallpapers into T3 Code's themes directory (~/.t3/userdata/themes).
 * Zero external dependencies.
 *
 * Licensed under Auralith Source-Available Non-Commercial License v1.0 (see LICENSE).
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const SOURCE_DIR = path.join(ROOT_DIR, "themes");

const THEME_IDS = [
  "auralith",
  "auralith-companions",
  "auralith-warm",
  "auralith-iris",
  "auralith-amber",
  "auralith-mono",
];

function parseArgs(argv) {
  const opts = {
    uninstall: false,
    status: false,
    noBackground: false,
    themesDir: process.env.T3_THEMES_DIR || path.join(os.homedir(), ".t3", "userdata", "themes"),
    only: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--uninstall" || arg === "-u") {
      opts.uninstall = true;
    } else if (arg === "--status" || arg === "-s") {
      opts.status = true;
    } else if (arg === "--no-background") {
      opts.noBackground = true;
    } else if (arg === "--themes-dir" && argv[i + 1]) {
      opts.themesDir = path.resolve(argv[++i]);
    } else if (arg === "--theme" && argv[i + 1]) {
      opts.only = argv[++i].replace(/\.json$/i, "");
    } else if (arg === "--help" || arg === "-h") {
      console.log(`灵曜 · Auralith for T3 Code — Official Installer (by Tommy-hang)

Usage:
  node scripts/install.mjs [options]

Options:
  --theme <id>        Install/uninstall only one theme (e.g. auralith, auralith-companions)
  --no-background     Install theme JSON only without the character-matrix PNG wallpaper
  --themes-dir <dir>  Override T3 Code themes directory (default: ~/.t3/userdata/themes)
  --status            Show installed status
  --uninstall         Remove installed Auralith themes and wallpapers
  --help              Show this help message
`);
      process.exit(0);
    }
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));
const targetIds = opts.only ? [opts.only] : THEME_IDS;

for (const id of targetIds) {
  if (!THEME_IDS.includes(id)) {
    console.error(`Unknown theme "${id}". Available: ${THEME_IDS.join(", ")}`);
    process.exit(1);
  }
}

if (opts.status) {
  const details = targetIds.map((id) => ({
    id,
    theme: fs.existsSync(path.join(opts.themesDir, `${id}.json`)),
    background: fs.existsSync(path.join(opts.themesDir, `${id}.png`)),
  }));
  console.log(JSON.stringify({
    themesDir: opts.themesDir,
    exists: fs.existsSync(opts.themesDir),
    themes: details,
  }, null, 2));
  process.exit(0);
}

if (opts.uninstall) {
  let removed = 0;
  for (const id of targetIds) {
    for (const ext of [".json", ".png"]) {
      const dest = path.join(opts.themesDir, `${id}${ext}`);
      if (fs.existsSync(dest)) {
        fs.unlinkSync(dest);
        console.log(`Removed ${dest}`);
        removed += 1;
      }
    }
  }
  console.log(removed > 0 ? `Uninstalled ${removed} file(s).` : "No Auralith theme files found to remove.");
  process.exit(0);
}

fs.mkdirSync(opts.themesDir, { recursive: true });
for (const id of targetIds) {
  const srcJson = path.join(SOURCE_DIR, `${id}.json`);
  const destJson = path.join(opts.themesDir, `${id}.json`);
  if (!fs.existsSync(srcJson)) {
    console.error(`Missing built theme file: ${srcJson}. Run "npm run build" first.`);
    process.exit(1);
  }
  fs.copyFileSync(srcJson, destJson);
  console.log(`Installed ${id}.json -> ${destJson}`);

  const srcPng = path.join(SOURCE_DIR, `${id}.png`);
  const destPng = path.join(opts.themesDir, `${id}.png`);
  if (!opts.noBackground && fs.existsSync(srcPng)) {
    fs.copyFileSync(srcPng, destPng);
    console.log(`Installed ${id}.png  -> ${destPng}`);
  } else if (opts.noBackground && fs.existsSync(destPng)) {
    fs.unlinkSync(destPng);
  }
}
console.log(`\nDone! Open T3 Code Settings -> Appearance -> Theme and select "Auralith" or "Auralith + Companions".`);
