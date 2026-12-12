#!/usr/bin/env bash
# Build the browser bridge: MoonBit library -> ESM (JS backend).
set -euo pipefail
cd "$(dirname "$0")/.."

MOON="${MOON:-$HOME/.moon/bin/moon}"
MOONC="${MOONC:-$HOME/.moon/bin/moonc}"
B="${CORE_JS_BUNDLE:-$HOME/.moon/lib/core/_build/js/release/bundle}"

mkdir -p build

"$MOON" build --release --target js >/dev/null
CORE_DIR=_build/js/release/build/src/bds

"$MOONC" build-package webapi/api.mbt \
    -target js -pkg webapi -pkg-type library \
    -std-path "$B" -i "$CORE_DIR/bds.mi" -o build/webapi.core

"$MOONC" link-core build/webapi.core "$CORE_DIR/bds.core" \
    "$B/builtin/builtin.core" "$B/math/math.core" "$B/double/double.core" \
    "$B/float/float.core" "$B/bigint/bigint.core" "$B/random/random.core" \
    -main webapi -target js -js-format esm \
    -exported_functions decode_json:decodeJson,track_json:trackJson \
    -o web/moonsat.js

node - "$(pwd)/web/moonsat.js" <<'JS'
const path = process.argv[2];
const m = await import(path);
const hex = (await import('fs')).readFileSync('web/data.js', 'utf8');
const json = JSON.parse(hex.slice(hex.indexOf('=') + 1).replace(/;\s*$/, ''));
const r = JSON.parse(m.decodeJson(json.d1.hex));
if (!r.ok) throw new Error('decode failed: ' + r.error);
const t = JSON.parse(m.trackJson(json.d1.hex));
if (!t.ok) throw new Error('track failed: ' + t.error);
console.log(`web/moonsat.js OK: a=${r.a} m, x=${r.x}, track=${t.track.length} pts`);
JS
