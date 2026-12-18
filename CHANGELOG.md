# Changelog

## 0.9.0

- `d2.mbt`: D2 (GEO) navigation message, subframe 1 pages 1..10 (basic
  navigation message of the broadcasting satellite): `decode_d2_header`,
  `decode_d2_sf1` (10-page cycle -> `D1Message`, fields split MSB/LSB
  across adjacent pages combined with sign extension),
  `D2Assembler` (streaming page cycle, SOW +3 s steps, restarts on gaps)
  and `encode_d2_sf1_page` for round-trip tests. Bit layouts
  cross-checked against ICD figures 5-14-1..10 and gnss-sdr's `D2_*`
  tables. D2 subframes 2..4 (integrity/differential) and subframe 5
  (ionosphere grid, almanac, time offsets) remain out of scope.
- `D1Error`: `BadD2Page`.
- 62 tests.

## 0.8.0

- `utc.mbt`: BDT-to-UTC parameters (subframe 5 page 10, ICD 5.2.4.18):
  `decode_utc_params` / `encode_utc_params` (A0UTC, A1UTC, dt_LS, dt_LSF,
  WN_LSF, DN) and `utc_from_bdt` implementing all three leap-second cases,
  including the insertion window (day DN + 2/3 .. DN + 5/4) and WN_LSF
  modulo 256.
- `almanac.mbt`: extended almanac pages (subframe 5 pages 11..23, AmID at
  bits 291..292, table 5-13) cover satellites 31..63 in decode and encode.
- `select.mbt`: `select_ephemeris_ex(..., healthy_only)` skips messages
  flagged unhealthy by SatH1; `select_ephemeris` keeps its behaviour.
- 57 tests.

## 0.7.0

- `almanac.mbt`: D1 almanac pages (subframe 4 pages 1..24 -> satellites
  1..24, subframe 5 pages 1..6 -> satellites 25..30): decode/encode with
  BCH + de-interleave, and `almanac_position` per ICD table 5-15
  (i0 = 0.30*pi MEO/IGSO, 0 for GEO; half-week normalised).
- `quality.mbt`: `ura_from_index` (ICD table 5-4), `D1Message::ura`,
  `D1Message::is_healthy`; weighted DOP (`dop_weighted`, unit weights
  reproduce `dop` exactly).
- 51 tests.

## 0.6.0

- `iono.mbt`: ICD 5.2.4.7 Klobuchar-type B1I ionosphere model
  (`IonoModel::from_d1`, `iono_slant_delay`), reference-vector tested
  (including the A2/A4 clamps).
- `spp.mbt`: `solve_spp` Gauss-Newton single point positioning (ECEF +
  receiver clock) from pseudoranges: transmission-time satellite states,
  Sagnac term, satellite clock + TGD, optional ionosphere correction,
  elevation mask, post-fit residual RMS; returns None for <4 sats or
  singular geometry.
- `cmd/spp` demo: synthetic constellation, solved position vs truth
  (0 m at display precision; 4.4 m bias if the ionosphere is ignored).
- 45 tests.

## 0.5.2

- Deeper correctness audit: D1 field tables (39/39) and BCH single-error
  correction cross-checked against gnss-sdr's implementation; de-interleave
  grouping confirmed by gnss-sdr `decode_word`.
- New test: geodetic roundtrip at MEO/IGSO/GEO altitudes (< 1 mm);
  conformance doc records the cross-checks. 39 tests.

## 0.5.1

- orbit: mirror RTKLIB's Kepler-overflow rule (non-converged solve returns
  zeros); document the two ICD extensions vs the oracle in the header
- README/doc polish (test counts, positional decode_d1 example, further
  reading links); web chip 38 tests

## 0.5.0

- GEO: BDS-3 GEO PRN 59..63 now use the ICD special rotation by default
  (`is_geo_prn`: 1..5 or 59..63); `satellite_state_ex(..., geo)` exposes an
  explicit override (RTKLIB's `prn <= 5` rule is reproduced with geo=false).
- Web demo: word-level interleave/de-interleave visual in the frame
  explorer (on-air X1/X2/parity order vs restored D1..D22 data order).
- `cmd/bench` + `scripts/bench.sh`: release-mode micro-benchmarks (orbit
  state ~2.1M/s, D1 decode ~600k frames/s, BCH encode ~430M words/s on
  Apple silicon).
- `docs/demo-script.md`: 5-minute acceptance demo walkthrough.
- 38 tests.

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
