#!/usr/bin/env node
/**
 * 灵曜 · Auralith for T3 Code — Official Release Artifact Builder (Author Use Only)
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Outputs:
 *  - dist/auralith-t3-themes.zip     (Cross-platform offline theme bundle + legal notices)
 *  - dist/auralith-t3-installer.exe  (Windows zero-dependency WinForms GUI installer)
 *  - dist/SHA256SUMS.txt             (SHA-256 verification checksums)
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const THEMES_DIR = path.join(ROOT, "themes");
const DIST_DIR = path.join(ROOT, "dist");
const STAGE_ZIP_DIR = path.join(DIST_DIR, "_stage_release_zip");
const STAGE_PAYLOAD_DIR = path.join(DIST_DIR, "_stage_payload");

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function sha256File(filePath) {
  const hash = crypto.createHash("sha256");
  hash.update(fs.readFileSync(filePath));
  return hash.digest("hex");
}

function createZipFromDir(sourceDir, zipPath) {
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  if (process.platform === "win32") {
    const ps = [
      "Add-Type -AssemblyName System.IO.Compression.FileSystem;",
      `[System.IO.Compression.ZipFile]::CreateFromDirectory('${sourceDir.replace(/'/g, "''")}', '${zipPath.replace(/'/g, "''")}', [System.IO.Compression.CompressionLevel]::Optimal, $false);`,
    ].join(" ");
    execFileSync("powershell", ["-NoProfile", "-Command", ps], { stdio: "inherit" });
  } else {
    execFileSync("zip", ["-rq", zipPath, "."], { cwd: sourceDir, stdio: "inherit" });
  }
}

function findCscExe() {
  const candidates = [
    path.join(process.env.WINDIR || "C:\\Windows", "Microsoft.NET", "Framework64", "v4.0.30319", "csc.exe"),
    path.join(process.env.WINDIR || "C:\\Windows", "Microsoft.NET", "Framework", "v4.0.30319", "csc.exe"),
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function main() {
  const themeFiles = fs
    .readdirSync(THEMES_DIR)
    .filter((f) => f.startsWith("auralith") && (f.endsWith(".json") || f.endsWith(".png")))
    .sort();

  const jsonCount = themeFiles.filter((f) => f.endsWith(".json")).length;
  const pngCount = themeFiles.filter((f) => f.endsWith(".png")).length;
  if (jsonCount === 0) {
    throw new Error("No built theme JSON files found in themes/. Run `npm run build` first.");
  }

  fs.mkdirSync(DIST_DIR, { recursive: true });
  cleanDir(STAGE_ZIP_DIR);
  cleanDir(STAGE_PAYLOAD_DIR);

  // 1. Stage cross-platform release ZIP (preserves themes/, scripts/, and Tommy-hang legal files)
  fs.mkdirSync(path.join(STAGE_ZIP_DIR, "themes"), { recursive: true });
  fs.mkdirSync(path.join(STAGE_ZIP_DIR, "scripts"), { recursive: true });

  for (const file of themeFiles) {
    fs.copyFileSync(path.join(THEMES_DIR, file), path.join(STAGE_ZIP_DIR, "themes", file));
    fs.copyFileSync(path.join(THEMES_DIR, file), path.join(STAGE_PAYLOAD_DIR, file));
  }

  for (const scriptFile of ["install.ps1", "install.sh", "install.mjs"]) {
    const src = path.join(ROOT, "scripts", scriptFile);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(STAGE_ZIP_DIR, "scripts", scriptFile));
    }
  }

  for (const legalFile of ["LICENSE", "NOTICE", "README.md", "README.en.md"]) {
    const src = path.join(ROOT, legalFile);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(STAGE_ZIP_DIR, legalFile));
    }
  }

  const releaseZipPath = path.join(DIST_DIR, "auralith-t3-themes.zip");
  const payloadZipPath = path.join(DIST_DIR, "themes-payload.zip");

  createZipFromDir(STAGE_ZIP_DIR, releaseZipPath);
  createZipFromDir(STAGE_PAYLOAD_DIR, payloadZipPath);

  console.log(
    `Packed dist/auralith-t3-themes.zip (${jsonCount} JSON + ${pngCount} PNG, ${(
      fs.statSync(releaseZipPath).size /
      1024 /
      1024
    ).toFixed(2)} MB)`
  );

  // 2. Compile Windows zero-dependency GUI installer (.exe)
  const releaseArtifacts = [releaseZipPath];
  const cscExe = process.platform === "win32" ? findCscExe() : null;

  if (cscExe) {
    const csFile = path.join(ROOT, "installer", "AuralithT3Installer.cs");
    const exePath = path.join(DIST_DIR, "auralith-t3-installer.exe");
    if (fs.existsSync(exePath)) fs.unlinkSync(exePath);

    execFileSync(
      cscExe,
      [
        "/nologo",
        "/target:winexe",
        "/optimize+",
        "/utf8output",
        "/r:System.dll",
        "/r:System.Drawing.dll",
        "/r:System.Windows.Forms.dll",
        "/r:System.IO.Compression.dll",
        "/r:System.IO.Compression.FileSystem.dll",
        `/resource:${payloadZipPath},themes-payload.zip`,
        `/out:${exePath}`,
        csFile,
      ],
      { stdio: "inherit" }
    );

    releaseArtifacts.push(exePath);
    console.log(
      `Built  dist/auralith-t3-installer.exe (${(fs.statSync(exePath).size / 1024 / 1024).toFixed(2)} MB)`
    );
  } else {
    console.log("Skipped .exe compilation (csc.exe not available on this OS).");
  }

  // 3. Cleanup temporary staging artifacts
  fs.rmSync(STAGE_ZIP_DIR, { recursive: true, force: true });
  fs.rmSync(STAGE_PAYLOAD_DIR, { recursive: true, force: true });
  fs.rmSync(payloadZipPath, { force: true });

  // 4. Write SHA256SUMS.txt
  const checksumLines = releaseArtifacts.map((filePath) => `${sha256File(filePath)}  ${path.basename(filePath)}`);
  const sumsPath = path.join(DIST_DIR, "SHA256SUMS.txt");
  fs.writeFileSync(sumsPath, checksumLines.join("\n") + "\n", "utf8");
  console.log(`Wrote  dist/SHA256SUMS.txt:\n${checksumLines.map((l) => "  " + l).join("\n")}`);
}

main();
