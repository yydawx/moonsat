#!/usr/bin/env bash
# Serve the static web demo on http://127.0.0.1:8765
set -euo pipefail
cd "$(dirname "$0")/../web"
exec python3 -m http.server "${PORT:-8765}" --bind 127.0.0.1
