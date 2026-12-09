# Changelog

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
