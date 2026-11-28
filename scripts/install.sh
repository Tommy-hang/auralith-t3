#!/usr/bin/env bash
# 灵曜 · Auralith for T3 Code — Shell Installer
# Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
set -euo pipefail

THEMES_DIR="${T3_THEMES_DIR:-$HOME/.t3/userdata/themes}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SOURCE_DIR="$(cd "$SCRIPT_DIR/.." && pwd)/themes"

mkdir -p "$THEMES_DIR"
for f in "$SOURCE_DIR"/auralith*.json "$SOURCE_DIR"/auralith*.png; do
  [ -e "$f" ] || continue
  cp -f "$f" "$THEMES_DIR/$(basename "$f")"
  echo "Installed $(basename "$f") -> $THEMES_DIR"
done

echo ""
echo "Done! Open T3 Code Settings -> Appearance -> Theme to select Auralith."
