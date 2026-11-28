# 灵曜 · Auralith for T3 Code — Remote One-Line Installer (Windows PowerShell)
# Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
# All Rights Reserved. 100% Free — Sole Official Publisher: Tommy-hang.
#
# Usage:
#   irm https://raw.githubusercontent.com/Tommy-hang/auralith-t3/main/scripts/install-remote.ps1 | iex
# Optional environment variables:
#   $env:AURALITH_VERSION = "v1.0.0"   # Pin a specific release tag (default: latest)
#   $env:T3_THEMES_DIR    = "..."      # Custom T3 Code themes directory

$ErrorActionPreference = "Stop"

$Repo = "Tommy-hang/auralith-t3"
$Version = if ($env:AURALITH_VERSION) { $env:AURALITH_VERSION } else { "latest" }
$BaseUrl = if ($Version -eq "latest") {
  "https://github.com/$Repo/releases/latest/download"
} else {
  "https://github.com/$Repo/releases/download/$Version"
}

$ThemesDir = if ($env:T3_THEMES_DIR) { $env:T3_THEMES_DIR } else { Join-Path $HOME ".t3\userdata\themes" }
$TempDir = Join-Path ([System.IO.Path]::GetTempPath()) ("auralith-t3-" + [guid]::NewGuid().ToString("N"))

try {
  New-Item -ItemType Directory -Force -Path $TempDir | Out-Null
  $ZipPath = Join-Path $TempDir "auralith-t3-themes.zip"
  $SumsPath = Join-Path $TempDir "SHA256SUMS.txt"

  Write-Host "Downloading 灵曜 · Auralith for T3 Code ($Version)..." -ForegroundColor Cyan
  Invoke-WebRequest -Uri "$BaseUrl/auralith-t3-themes.zip" -OutFile $ZipPath -UseBasicParsing
  Invoke-WebRequest -Uri "$BaseUrl/SHA256SUMS.txt" -OutFile $SumsPath -UseBasicParsing

  $ExpectedLine = Get-Content $SumsPath | Where-Object { $_ -match "auralith-t3-themes\.zip$" } | Select-Object -First 1
  if (-not $ExpectedLine) {
    throw "SHA256SUMS.txt does not contain an entry for auralith-t3-themes.zip."
  }
  $ExpectedHash = ($ExpectedLine -split "\s+")[0].ToLowerInvariant()
  $ActualHash = (Get-FileHash -Path $ZipPath -Algorithm SHA256).Hash.ToLowerInvariant()

  if ($ExpectedHash -ne $ActualHash) {
    throw "SHA-256 verification failed! Expected $ExpectedHash, got $ActualHash."
  }
  Write-Host "SHA-256 verified ($ActualHash)." -ForegroundColor Green

  $ExtractDir = Join-Path $TempDir "extracted"
  Expand-Archive -Path $ZipPath -DestinationPath $ExtractDir -Force

  New-Item -ItemType Directory -Force -Path $ThemesDir | Out-Null
  $SourceThemes = Join-Path $ExtractDir "themes"
  $Count = 0
  Get-ChildItem -Path $SourceThemes -Include "auralith*.json","auralith*.png" -File | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination (Join-Path $ThemesDir $_.Name) -Force
    Write-Host "  + $($_.Name)"
    $Count++
  }

  Write-Host "`nInstalled $Count files to $ThemesDir" -ForegroundColor Green
  Write-Host "Open T3 Code -> Settings -> Appearance -> Theme and pick 'Auralith + Companions'!"
}
finally {
  if (Test-Path $TempDir) {
    Remove-Item -Recurse -Force $TempDir -ErrorAction SilentlyContinue
  }
}
