#!/usr/bin/env bash
# Generate demo artifacts (SVG ground tracks / sky plot, DOP table).
set -euo pipefail
cd "$(dirname "$0")/.."

if command -v moon >/dev/null 2>&1; then
  MOON="${MOON:-moon}"
else
  MOON="${MOON:-$HOME/.moon/bin/moon}"
fi

mkdir -p build demo
"$MOON" run cmd/demo > build/demo.out
python3 scripts/split_demo.py build/demo.out
