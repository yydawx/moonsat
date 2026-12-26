#!/usr/bin/env bash
# Regenerate web/data.js from the MoonBit library (cmd/web generator).
set -euo pipefail
cd "$(dirname "$0")/.."

if command -v moon >/dev/null 2>&1; then
  MOON="${MOON:-moon}"
else
  MOON="${MOON:-$HOME/.moon/bin/moon}"
fi

"$MOON" run cmd/web > web/data.js
python3 - <<'PY'
import json
s = open('web/data.js', encoding='utf-8').read()
d = json.loads(s[len('window.MOONSAT='):].rstrip().rstrip(';'))
print(f"web/data.js OK: {len(d['sats'])} real sats, {d['meta']['n']} frames, "
      f"{len(d['d1']['fields'])} fields, {len(s)//1024} KB")
PY
