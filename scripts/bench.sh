#!/usr/bin/env bash
# Run the micro-benchmarks in release mode.
set -euo pipefail
cd "$(dirname "$0")/.."
MOON="${MOON:-$HOME/.moon/bin/moon}"
exec "$MOON" run --release cmd/bench
