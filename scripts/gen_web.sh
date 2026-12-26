#!/usr/bin/env bash
# Regenerate web/data.js from the MoonBit library (cmd/web generator).
set -euo pipefail
cd "$(dirname "$0")/.."

if command -v moon >/dev/null 2>&1; then
  MOON="${MOON:-moon}"
else
  MOON="${MOON:-$HOME/.moon/bin/moon}"
fi

tmp="web/data.js.tmp.$$"
trap 'rm -f "$tmp"' EXIT
"$MOON" run cmd/web > "$tmp"
python3 - "$tmp" <<'PY'
import json
import sys

with open(sys.argv[1], encoding="utf-8") as f:
    s = f.read()
d = json.loads(s[len("window.MOONSAT="):].strip().rstrip(";"))
print(f"web/data.js OK: {len(d['sats'])} real sats, {d['meta']['n']} frames, "
      f"{len(d['d1']['fields'])} fields, {len(s)//1024} KB")
PY
mv "$tmp" web/data.js
trap - EXIT
