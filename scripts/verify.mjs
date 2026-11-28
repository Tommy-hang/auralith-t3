#!/usr/bin/env node
/**
 * 灵曜 · Auralith for T3 Code — Theme Schema & IP Integrity Validator
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Validates all generated theme JSON files against T3 Code's schema, color roles,
 * CSS safety rules, Tommy-hang copyright headers, anti-resell notices, and brand hygiene.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const THEMES_DIR = path.join(ROOT, "themes");

const EXPECTED_THEMES = [
  "auralith.json",
  "auralith-amber.json",
  "auralith-companions.json",
  "auralith-iris.json",
  "auralith-mono.json",
  "auralith-warm.json",
];

const FORBIDDEN_PATTERNS = [
  /obsidian[\s_-]?prism/i,
  /黑曜棱镜/,
  /RMvdesi/i,
  /GPL-3\.0/i,
  /\bDeepy\b/i,
  /\bClawd\b/i,
];

const ALLOWED_ROLES = new Set([
  "canvas", "chrome", "toolbar", "toolbarForeground", "toolbarBorder",
  "toolbarControl", "toolbarControlForeground", "toolbarControlHover",
  "surface", "surfaceRaised", "surfaceOverlay", "text", "textMuted",
  "border", "input", "focus", "accent", "accentForeground",
  "secondary", "secondaryForeground", "muted", "mutedForeground",
  "placeholder", "secondaryLabel", "iconMuted",
  "error", "errorForeground", "errorSurface",
  "warning", "warningForeground", "warningSurface",
  "update", "updateForeground", "updateSurface",
  "accentSurface", "accentSurfaceForeground",
  "messageSurface", "messageForeground", "messageAction",
  "messageActionForeground", "messageActionHover",
  "codeBackground", "codeForeground",
  "searchMatchBackground", "searchMatchForeground",
  "searchMatchActiveBackground", "searchMatchActiveForeground",
  "sidebar", "sidebarForeground", "sidebarMutedForeground",
  "sidebarControlSurface", "sidebarRowHover", "sidebarRowActive",
  "sidebarRowSelected", "sidebarBorder",
  "terminalBackground", "terminalForeground", "terminalCursor",
  "terminalSelection", "terminalScrollbar", "terminalScrollbarHover",
]);

const HEX_RE = /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;
const files = fs.readdirSync(THEMES_DIR).filter((f) => f.endsWith(".json")).sort();

let errors = 0;

if (files.length === 0) {
  console.error("No theme JSON files found in themes/");
  process.exit(1);
}

for (const expected of EXPECTED_THEMES) {
  if (!files.includes(expected)) {
    console.error(`[FAIL] Missing expected theme file: themes/${expected}`);
    errors += 1;
  }
}

function checkPalette(file, label, obj) {
  for (const [key, val] of Object.entries(obj || {})) {
    if (!ALLOWED_ROLES.has(key)) {
      console.error(`[FAIL] ${file} (${label}): unknown color role "${key}"`);
      errors += 1;
    }
    if (typeof val !== "string" || !HEX_RE.test(val)) {
      console.error(`[FAIL] ${file} (${label}): invalid hex color for "${key}": ${val}`);
      errors += 1;
    }
  }
  for (const role of ALLOWED_ROLES) {
    if (!(role in (obj || {}))) {
      console.error(`[FAIL] ${file} (${label}): missing color role "${role}"`);
      errors += 1;
    }
  }
}

for (const file of files) {
  const fullPath = path.join(THEMES_DIR, file);
  const raw = fs.readFileSync(fullPath, "utf8");
  const data = JSON.parse(raw);

  if (!data.name || !["dark", "light"].includes(data.appearance)) {
    console.error(`[FAIL] ${file}: missing valid name/appearance`);
    errors += 1;
  }
  if (!HEX_RE.test(data.canvas || "") || !HEX_RE.test(data.accent || "")) {
    console.error(`[FAIL] ${file}: invalid canvas or accent hex`);
    errors += 1;
  }

  checkPalette(file, "colors", data.colors);
  if (data.variants?.light) {
    checkPalette(file, "variants.light", data.variants.light);
  }
  if (data.variants?.dark) {
    checkPalette(file, "variants.dark", data.variants.dark);
  }

  const css = data.css || "";
  if (css.length > 100000) {
    console.error(`[FAIL] ${file}: CSS length ${css.length} exceeds 100,000 limit`);
    errors += 1;
  }
  if (/@import\b/i.test(css)) {
    console.error(`[FAIL] ${file}: CSS contains disallowed @import`);
    errors += 1;
  }
  if (/image-set\(/i.test(css)) {
    console.error(`[FAIL] ${file}: CSS contains disallowed image-set()`);
    errors += 1;
  }
  if (/url\(\s*(?:"(?!data:|#)|'(?!data:|#)|(?![\s"'#]|data:))/i.test(css)) {
    console.error(`[FAIL] ${file}: CSS contains external url()`);
    errors += 1;
  }

  const pngPath = fullPath.replace(/\.json$/i, ".png");
  const hasPng = fs.existsSync(pngPath);
  const pngSizeKb = hasPng ? (fs.statSync(pngPath).size / 1024).toFixed(1) : "none";
  if (!hasPng) {
    console.error(`[FAIL] ${file}: missing paired background PNG`);
    errors += 1;
  } else if (fs.statSync(pngPath).size > 16 * 1024 * 1024) {
    console.error(`[FAIL] ${file}: background PNG exceeds 16 MB limit`);
    errors += 1;
  }

  console.log(`[OK] ${file} — ${data.name} (roles: ${Object.keys(data.colors).length} dark + ${Object.keys(data.variants?.light || {}).length} light, css: ${css.length} chars, bg: ${pngSizeKb} KB)`);
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

// Verify Tommy-hang copyright headers on all source files
const allFiles = walkFiles(ROOT);
const srcFiles = allFiles.filter((f) => /\.(mjs|cs|ps1|sh)$/i.test(f));
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (!content.includes("Copyright (C) 2026 Tommy-hang")) {
    console.error(`[FAIL] Missing Tommy-hang copyright header in ${path.relative(ROOT, file)}`);
    errors += 1;
  }
}
console.log(`[OK] Verified Tommy-hang copyright header on ${srcFiles.length} source/script files`);

// Verify required IP & documentation files
for (const reqFile of ["LICENSE", "NOTICE", "README.md", "README.en.md", "CITATION.cff", "installer/AuralithT3Installer.cs"]) {
  if (!fs.existsSync(path.join(ROOT, reqFile))) {
    console.error(`[FAIL] Missing required file: ${reqFile}`);
    errors += 1;
  }
}

const installerText = fs.readFileSync(path.join(ROOT, "installer", "AuralithT3Installer.cs"), "utf8");
if (!installerText.includes("Tommy-hang") || !installerText.includes("严禁倒卖")) {
  console.error("[FAIL] installer/AuralithT3Installer.cs must include Tommy-hang copyright and anti-resell notice");
  errors += 1;
}

// Verify zero forbidden legacy strings across all text files
const textExts = new Set([".mjs", ".js", ".cs", ".ps1", ".sh", ".json", ".md", ".svg", ".yml", ".yaml", ".cff", ""]);
for (const file of allFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  if (rel === "scripts/verify.mjs") continue;
  const ext = path.extname(file).toLowerCase();
  if (!textExts.has(ext) && !["LICENSE", "NOTICE"].includes(path.basename(file))) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const pat of FORBIDDEN_PATTERNS) {
    if (pat.test(text)) {
      console.error(`[FAIL] Legacy/forbidden term (${pat}) detected in ${rel}`);
      errors += 1;
    }
  }
}
console.log("[OK] Zero legacy brand, license, or third-party mascot leakage detected");

if (errors > 0) {
  console.error(`\nVerification failed with ${errors} error(s).`);
  process.exit(1);
}
console.log(`\nAll ${files.length} Auralith themes & IP integrity checks passed with 0 errors!`);
