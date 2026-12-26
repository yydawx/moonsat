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
    -exported_functions decode_json:decodeJson,track_json:trackJson,spp_json:sppJson,set_rinex_text:setRinexText,scene_json:sceneJson,frame_series_json:frameSeriesJson \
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
const s = JSON.parse(m.sppJson(39.9042, 116.4074, 432000, 10, 0));
if (!s.ok || !s.iono || s.iono.err3d > 0.05) throw new Error('spp failed: ' + JSON.stringify(s));
if (!s.noIono || s.noIono.err3d < 1.0) throw new Error('noIono baseline implausible: ' + JSON.stringify(s.noIono));
if (s.iono.errH > 0.05 || s.iono.errV > 0.05) throw new Error('spp ENU components inconsistent with err3d: ' + JSON.stringify(s.iono));
if (m.setRinexText('garbage') !== -1) throw new Error('setRinexText accepted garbage');
const sc = JSON.parse(m.sceneJson(432000, 39.9042, 116.4074, 3600, 12, 5));
if (!sc.ok || sc.sats.length !== 37 || sc.dop.gdop == null) throw new Error('sceneJson failed: ' + JSON.stringify(sc.dop));
const fs2 = JSON.parse(m.frameSeriesJson(432000, 39.9042, 116.4074, 5));
if (!fs2.ok || fs2.tracks.length !== 37 || fs2.dop.length !== 145 || fs2.meta.week !== 1093) throw new Error('frameSeriesJson failed');
console.log(`web/moonsat.js OK: a=${r.a} m, x=${r.x}, track=${t.track.length} pts, spp err=${s.iono.err3d} m vs no-iono ${s.noIono.err3d} m, scene sats=${sc.sats.length} gdop=${sc.dop.gdop}`);
JS
