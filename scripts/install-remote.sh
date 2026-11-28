#!/usr/bin/env bash
# 灵曜 · Auralith for T3 Code — Remote One-Line Installer (macOS / Linux)
# Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
# All Rights Reserved. 100% Free — Sole Official Publisher: Tommy-hang.
#
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/Tommy-hang/auralith-t3/main/scripts/install-remote.sh | bash
# Optional environment variables:
#   AURALITH_VERSION="v1.0.0"  # Pin a specific release tag (default: latest)
#   T3_THEMES_DIR="..."        # Custom T3 Code themes directory

set -euo pipefail

REPO="Tommy-hang/auralith-t3"
VERSION="${AURALITH_VERSION:-latest}"
if [[ "$VERSION" == "latest" ]]; then
  BASE_URL="https://github.com/${REPO}/releases/latest/download"
else
  BASE_URL="https://github.com/${REPO}/releases/download/${VERSION}"
fi

THEMES_DIR="${T3_THEMES_DIR:-$HOME/.t3/userdata/themes}"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "Downloading 灵曜 · Auralith for T3 Code (${VERSION})..."
curl -fsSL "${BASE_URL}/auralith-t3-themes.zip" -o "${TMP_DIR}/auralith-t3-themes.zip"
curl -fsSL "${BASE_URL}/SHA256SUMS.txt" -o "${TMP_DIR}/SHA256SUMS.txt"

EXPECTED="$(grep 'auralith-t3-themes\.zip$' "${TMP_DIR}/SHA256SUMS.txt" | awk '{print tolower($1)}' | head -n 1)"
if [[ -z "$EXPECTED" ]]; then
  echo "ERROR: SHA256SUMS.txt missing auralith-t3-themes.zip entry." >&2
  exit 1
fi

if command -v sha256sum >/dev/null 2>&1; then
  ACTUAL="$(sha256sum "${TMP_DIR}/auralith-t3-themes.zip" | awk '{print tolower($1)}')"
elif command -v shasum >/dev/null 2>&1; then
  ACTUAL="$(shasum -a 256 "${TMP_DIR}/auralith-t3-themes.zip" | awk '{print tolower($1)}')"
else
  echo "ERROR: Neither sha256sum nor shasum found." >&2
  exit 1
fi

if [[ "$EXPECTED" != "$ACTUAL" ]]; then
  echo "ERROR: SHA-256 mismatch! Expected ${EXPECTED}, got ${ACTUAL}." >&2
  exit 1
fi
echo "SHA-256 verified (${ACTUAL})."

unzip -qo "${TMP_DIR}/auralith-t3-themes.zip" -d "${TMP_DIR}/extracted"
mkdir -p "$THEMES_DIR"

COUNT=0
for f in "${TMP_DIR}"/extracted/themes/auralith*.json "${TMP_DIR}"/extracted/themes/auralith*.png; do
  [[ -e "$f" ]] || continue
  cp -f "$f" "$THEMES_DIR/"
  echo "  + $(basename "$f")"
  COUNT=$((COUNT + 1))
done

echo ""
echo "Installed ${COUNT} files to ${THEMES_DIR}"
echo "Open T3 Code -> Settings -> Appearance -> Theme and pick 'Auralith + Companions'!"
