// Behavioral + boundary smoke test for a MoonBit -> JS browser bridge bundle.
// Usage: node scripts/smoke_web_bridge.mjs [path/to/moonsat.js]
// Used both on the committed bundle (before rebuild) and after link-core,
// avoiding byte-level diffs across stdlib .core build variants.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const bundlePath = path.resolve(process.argv[2] || 'web/moonsat.js');
const dataUrl = new URL('../web/data.js', import.meta.url);
const m = await import(pathToFileURL(bundlePath).href);
const hexText = fs.readFileSync(dataUrl, 'utf8');
const json = JSON.parse(hexText.slice(hexText.indexOf('=') + 1).replace(/;\s*$/, ''));

const r = JSON.parse(m.decodeJson(json.d1.hex, 11));
if (!r.ok || r.prn !== 11) throw new Error('decodeJson failed: ' + JSON.stringify(r));
const rp = JSON.parse(m.decodeJson(json.d1.hex, 1));
if (!rp.ok || rp.prn !== 1 || rp.orbitClass !== 'GEO') throw new Error('decodeJson GEO failed: ' + JSON.stringify(rp));
if (rp.x === r.x && rp.y === r.y && rp.z === r.z) throw new Error('decodeJson PRN 1 and 11 gave identical ECEF');
const rg0 = JSON.parse(m.decodeJson(json.d1.hex, 0));
if (rg0.ok) throw new Error('decodeJson accepted prn=0');
const t = JSON.parse(m.trackJson(json.d1.hex, 11));
if (!t.ok || t.prn !== 11) throw new Error('trackJson failed: ' + t.error);
const tp = JSON.parse(m.trackJson(json.d1.hex, 1));
if (!tp.ok || tp.prn !== 1) throw new Error('trackJson GEO failed');
const s = JSON.parse(m.sppJson(39.9042, 116.4074, 432000, 10, 0));
if (!s.ok || !s.iono || s.iono.err3d > 0.05) throw new Error('spp failed: ' + JSON.stringify(s));
if (!s.noIono || s.noIono.err3d < 1.0) throw new Error('noIono baseline implausible: ' + JSON.stringify(s.noIono));
if (s.iono.errH > 0.05 || s.iono.errV > 0.05) throw new Error('spp ENU components inconsistent with err3d: ' + JSON.stringify(s.iono));
if (m.setRinexText('garbage') !== -1) throw new Error('setRinexText accepted garbage');
const sc = JSON.parse(m.sceneJson(432000, 39.9042, 116.4074, 3600, 12, 5));
if (!sc.ok || sc.sats.length !== 37 || sc.dop.gdop == null) throw new Error('sceneJson failed: ' + JSON.stringify(sc.dop));
const fs2 = JSON.parse(m.frameSeriesJson(432000, 39.9042, 116.4074, 5));
if (!fs2.ok || fs2.tracks.length !== 37 || fs2.dop.length !== 145 || fs2.meta.week !== 1093) throw new Error('frameSeriesJson failed');
if (!Number.isFinite(fs2.meta.toeMinAbs)) throw new Error('frameSeriesJson missing toeMinAbs');

// Hostile raw JS boundary values: link-core passes JS values untyped, so every
// export must never throw and must return valid JSON (ok:false) or -1.
function checkRejected(label, fn) {
  let out;
  try {
    out = fn();
  } catch (e) {
    throw new Error(`${label} threw on hostile JS input: ${e}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(out);
  } catch (e) {
    throw new Error(`${label} returned non-JSON output: ${String(out).slice(0, 120)}`);
  }
  if (parsed.ok !== false) {
    throw new Error(`${label} accepted invalid value: ${String(out).slice(0, 120)}`);
  }
}

const badDoubles = [undefined, null, NaN, Infinity, 'abc', '39.9'];
for (const v of badDoubles) {
  checkRejected(`sppJson lat (${String(v)})`, () => m.sppJson(v, 116.4, 432000, 10, 0));
  checkRejected(`sppJson lon (${String(v)})`, () => m.sppJson(39.9, v, 432000, 10, 0));
  checkRejected(`sppJson sow (${String(v)})`, () => m.sppJson(39.9, 116.4, v, 10, 0));
  checkRejected(`sppJson mask (${String(v)})`, () => m.sppJson(39.9, 116.4, 432000, v, 0));
  checkRejected(`sppJson noise (${String(v)})`, () => m.sppJson(39.9, 116.4, 432000, 10, v));
  checkRejected(`sceneJson t_sow (${String(v)})`, () => m.sceneJson(v, 39.9, 116.4, 3600, 4, 5));
  checkRejected(`sceneJson lat (${String(v)})`, () => m.sceneJson(432000, v, 116.4, 3600, 4, 5));
  checkRejected(`sceneJson lon (${String(v)})`, () => m.sceneJson(432000, 39.9, v, 3600, 4, 5));
  checkRejected(`sceneJson trail_span (${String(v)})`, () => m.sceneJson(432000, 39.9, 116.4, v, 4, 5));
  checkRejected(`sceneJson mask (${String(v)})`, () => m.sceneJson(432000, 39.9, 116.4, 3600, 4, v));
  checkRejected(`frameSeriesJson day (${String(v)})`, () => m.frameSeriesJson(v, 39.9, 116.4, 5));
}

const badPrns = [undefined, null, NaN, Infinity, 'abc', '1', 2.5, 0, 64];
for (const v of badPrns) {
  checkRejected(`decodeJson prn (${String(v)})`, () => m.decodeJson(json.d1.hex, v));
  checkRejected(`trackJson prn (${String(v)})`, () => m.trackJson(json.d1.hex, v));
}
const badTrailN = [undefined, null, NaN, Infinity, 'abc', '4', 2.5, -1];
for (const v of badTrailN) {
  checkRejected(`sceneJson trail_n (${String(v)})`, () => m.sceneJson(432000, 39.9, 116.4, 3600, v, 5));
}

for (const v of [undefined, null, 123, {}]) {
  checkRejected('decodeJson non-string hex', () => m.decodeJson(v, 11));
  checkRejected('trackJson non-string hex', () => m.trackJson(v, 11));
  if (m.setRinexText(v) !== -1) throw new Error(`setRinexText accepted non-string ${String(v)}`);
}
checkRejected('decodeJson missing prn', () => m.decodeJson(json.d1.hex));
checkRejected('trackJson missing prn', () => m.trackJson(json.d1.hex));
checkRejected('sppJson missing args', () => m.sppJson());
if (m.setRinexText() !== -1) throw new Error('setRinexText without args accepted');

console.log(`bridge smoke OK (${bundlePath}): a=${r.a} m, track=${t.track.length} pts, spp err=${s.iono.err3d} m vs no-iono ${s.noIono.err3d} m, scene sats=${sc.sats.length} gdop=${sc.dop.gdop}, hostile JS inputs all rejected cleanly`);
