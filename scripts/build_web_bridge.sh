#!/usr/bin/env bash
# Build the browser bridge: MoonBit library -> ESM (JS backend).
set -euo pipefail
cd "$(dirname "$0")/.."

MOON="${MOON:-$HOME/.moon/bin/moon}"
MOONC="${MOONC:-$HOME/.moon/bin/moonc}"
B="${CORE_JS_BUNDLE:-$HOME/.moon/lib/core/_build/js/release/bundle}"

mkdir -p build

# Build only the bridge packages for the JS target (cmd/bench is native-only).
"$MOON" build --release --target js webapi >/dev/null

"$MOONC" link-core \
    _build/js/release/build/webapi/webapi.core \
    _build/js/release/build/src/bds/bds.core \
    "$B/builtin/builtin.core" "$B/math/math.core" "$B/double/double.core" \
    "$B/float/float.core" "$B/bigint/bigint.core" "$B/random/random.core" \
    "$B/string/string.core" "$B/strconv/strconv.core" "$B/internal/strconv/strconv.core" \
    "$B/abort/abort.core" "$B/error/error.core" "$B/result/result.core" \
    -main yydawx/moonsat/webapi -target js -js-format esm \
    -exported_functions decode_json:decodeJson,track_json:trackJson,decode_json_prn:decodeJsonPrn,track_json_prn:trackJsonPrn,spp_json:sppJson,set_rinex_text:setRinexText,scene_json:sceneJson,frame_series_json:frameSeriesJson \
    -o web/moonsat.js

node scripts/smoke_web_bridge.mjs web/moonsat.js
