# Changelog

## 0.4.0

- `webapi/`: browser bridge package (JS backend). `decodeJson` decodes a
  900-bit D1 frame into ephemeris fields + ECEF state; `trackJson`
  returns the 24 h ground track. Both run in the page — the web demo now
  performs live decoding/orbit computation with MoonBit, not only
  precomputed data.
- `scripts/build_web_bridge.sh`: builds `web/moonsat.js` (ESM) from the
  library and smoke-tests it with Node; CI runs it on Linux.
- Web demo: new "现场解码" card (paste any frame, decode, overlay the
  24 h track on the ground-track map); Int64-based number formatting
  avoids 32-bit overflow in the JS backend.

## 0.3.0

- `assembler.mbt`: streaming `D1Assembler` — feed raw subframes, get a
  message once SF1/2/3 with 6 s SOW steps are collected; tolerates
  out-of-order and corrupt subframes, resets on SOW discontinuities,
  handles the week wrap.
- `select.mbt`: `select_ephemeris` — closest-toe selection with ICD
  half-week normalisation and a max-age bound.
- `BitVec::from_hex`; `D1Message::with_sow` / `with_ephemeris_time`
  helpers.
- Tests: golden 900-bit frame lock (decodes to the expected ephemeris and
  re-encodes bit-exact) and a fuzz-lite guard (random frames never
  panic); 36 tests.
- `cmd/decode` reuses the library hex parser.

## 0.2.2

- `time.mbt`: BDT week/second-of-week conversions and ICD half-week
  normalisation (`wrap_tk`); the orbit model now normalises tk/tck per
  ICD table 5-11 (inert inside the RTKLIB conformance window).
- `cmd/decode`: end-to-end CLI — 900-bit D1 hex (argv or built-in sample)
  to ephemeris fields, ECEF position/velocity/clock, and a bit-exact
  re-encode report; `D1Error::to_text` for diagnostics.
- Fix `BitVec::to_hex`: nibbles were rendered as Char code points
  (`'0'` -> "48"); added regression tests.
- 26 tests.

## 0.2.1

- Fix D1 de-interleaving: the 22 information bits are grouped 11+11 in
  order (ICD 5.1.3); decoding now restores data order before field
  extraction instead of reading on-air positions. Semantic SignalSim
  cross-check test added (data word -> groups -> BCH -> interleave).

## 0.2.0

- M2: geometry (CGCS2000), DOP, visibility, ground tracks, SVG demo and
  interactive static web demo.

## 0.1.0

- M1: B1I D1 navigation decoding (BCH, subframes, encoder round-trip).

## 0.0.1

- M0: broadcast ephemeris orbit/clock core with RTKLIB differential
  conformance.
