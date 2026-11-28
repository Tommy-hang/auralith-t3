# 灵曜 · Auralith for T3 Code — Windows PowerShell Installer
# Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
$ErrorActionPreference = "Stop"
$ThemesDir = if ($env:T3_THEMES_DIR) { $env:T3_THEMES_DIR } else { Join-Path $HOME ".t3\userdata\themes" }
$SourceDir = Join-Path (Split-Path -Parent $PSScriptRoot) "themes"

New-Item -ItemType Directory -Force -Path $ThemesDir | Out-Null
Get-ChildItem -Path $SourceDir -Include "auralith*.json","auralith*.png" -File | ForEach-Object {
  Copy-Item -Path $_.FullName -Destination (Join-Path $ThemesDir $_.Name) -Force
  Write-Host "Installed $($_.Name) -> $ThemesDir"
}
Write-Host "`nDone! Open T3 Code Settings -> Appearance -> Theme to select Auralith."
