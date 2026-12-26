# Design

## Goals

Given BDS broadcast ephemeris parameters (and, from M1 on, raw B1I D1
navigation bits), compute the satellite ECEF state (position, velocity, clock)
in pure MoonBit, with numerical behaviour that can be diffed against RTKLIB.

## Non-goals (for now)

- Precise/realtime products (IGS, PPP, RTK)
- Other constellations (constants are BDS-only; the model is GPS-like)
- Receiver-side signal processing (acquisition, tracking)

## Architecture

```
src/bds/
  types.mbt       Ephemeris, SatelliteState, BDS constants (ICD values)
  orbit.mbt       eph2pos equivalent: Kepler iteration, harmonic
                  corrections, GEO special rotation, relativity clock term;
                  velocity via RTKLIB's forward-difference scheme (1 ms)
  time.mbt        BDT week/SOW conversions, ICD half-week normalisation
  assembler.mbt   streaming subframe -> message assembly (SOW 6 s steps)
  select.mbt      closest-toe ephemeris selection (week-normalised,
                  optional SatH1 health filter)
  iono.mbt        ICD Klobuchar B1I ionosphere delay model
  spp.mbt         Gauss-Newton single point positioning solver
  almanac.mbt     D1 almanac pages (satellites 1..63): decode/encode +
                  coarse almanac orbit (incl. WNa-anchored variant)
  health_page.mbt SF5 p7/p8/p24 almanac health (Hea) + WNa/toa2 pages
  utc.mbt         BDT-to-UTC parameters (SF5 p10) + leap-second conversion
  d2.mbt          D2 (GEO) subframe 1 pages 1..10: decode/encode +
                  streaming page-cycle assembler
  rinex.mbt       RINEX 3.x BDS NAV reader, BDSA/BDSB ionosphere header
  rinex_sample.mbt  Bundled real IGS BRDC excerpt (37 BDS records)
  quality.mbt     URA bounds, health helpers (weighted DOP lives in
                  visibility.mbt)
  orbit_wbtest.mbt          analytic sanity tests
  conformance_generated_wbtest.mbt   generated differential suite (do not edit)

vendor/rtklib_ref/   RTKLIB eph2pos fork used as the conformance oracle (C)
scripts/             deterministic case generator + oracle runner + fixture emitter
testdata/            seeded cases and oracle expectations (checked in)
```

Data flow for the conformance suite:

```
gen_cases.py (seed) ──► testdata/conformance_cases.csv
                              │
vendor/rtklib_ref (C) ────────┴──► testdata/conformance_expected.csv
                                          │
emit_fixture.py ──► src/bds/conformance_generated_wbtest.mbt
                                          │
                                    moon test (diff both implementations)
```

## Numerical model

- Time base: BDT seconds; query time `t` and `toe`/`toc` share the same base.
  `tk = t - toe` (callers are expected to keep |tk| within half a week, as
  RTKLIB does).
- Constants: `mu = 3.986004418e14`, `omega_e = 7.292115e-5`,
  `c = 299792458.0` (BDS ICD / RTKLIB `MU_CMP`, `OMGE_CMP`).
- Kepler iteration: Newton, tolerance 1e-12, max 30 iterations.
- GEO: PRN 1..5 use the ICD special rotation (tilt + earth-rotation term with
  `toes`). Rule mirrors RTKLIB (`prn <= 5`).
- Velocity/clock drift: forward difference with `tt = 1e-3 s`, identical to
  RTKLIB `ephpos()`, so the oracle and we share the same definition.

## M1: B1I D1 navigation message decoding (implemented)

Public ICD: <http://www.beidou.gov.cn/xt/gfxz/201902/P020190227592987952674.pdf>
(verify every structure detail against the ICD text before implementing).

Working notes (to be re-verified against the ICD during M1):

- D1: superframe 36000 bit / 12 min → 24 main frames (1500 bit / 30 s) →
  subframes (300 bit / 6 s) → words (30 bit: information bits + parity).
- Subframe 1 carries basic navigation info (week number, URAI, satellite
  health, ionosphere corrections, ephemeris parameters); subframes 2-5 carry
  almanac and other pages.
- Bit ordering, preamble, parity/encoding must follow the ICD exactly; the
  decoder should be round-trip tested against an encoder that we also write.

Implemented modules:

```
bits.mbt      MSB-first bit vector, ICD 1-based positions, signed/unsigned fields
bch.mbt       BCH(15,11,1): polynomial encode/syndrome/single-bit correction
d1.mbt        preamble sync, word de-interleaving, SF1/SF2/SF3 field extraction,
              D1Message assembly, raw-stream subframe splitting
d1_encode.mbt inverse encoder (round-trip tests) and raw -> physical units
```

Verification: all 2048 codewords × 15 error positions for BCH; encoder/decoder
round-trip for every field; single-bit error correction; preamble / FraID /
length rejection; prefix-junk stream splitting. Field positions are
cross-checked against the ICD layout figures (5-8/5-9/5-10) and the public
gnss-sdr D1 field tables. The parity convention is the polynomial remainder
definition of the ICD divider; a real captured bit stream (M3) will pin any
remaining physical-layer ambiguity.

D2 (GEO navigation message) is out of scope for M1; the orbit model already
handles GEO satellites (PRN 1..5) for positioning.

## M2: geometry, DOP and demo (implemented)

Implemented modules:

```
geometry.mbt    CGCS2000 ellipsoid, ECEF <-> geodetic, local ENU, look angles
visibility.mbt  DOP from a 4x4 normal-matrix inversion (Gauss-Jordan),
                visibility filtering, sub-satellite points, ground tracks
cmd/demo/       demo CLI: 24-sat MEO shell, ground tracks + sky plot + DOP table
scripts/gen_demo.sh + scripts/split_demo.py  artifact generation
```

The constellation panels use a synthetic BDS-3-like MEO shell (3 planes x 8
slots); the live-decode card runs the real D1 pipeline on any pasted frame.

## Web demo (implemented)

`webapi/` is compiled with the JS backend (`scripts/build_web_bridge.sh`)
into `web/moonsat.js`, so the "live decode" card runs decoding, orbit and
ground-track computation in the browser. `cmd/web` precomputes the rest of
the page data (145 frames x 24
satellites of ground tracks and sky arcs, a DOP series, and the D1 sample
frame with field layouts) and emits `web/data.js`; `web/` is plain
HTML/CSS/JS with no dependencies. Regenerate with `scripts/gen_web.sh`,
serve with `scripts/serve_web.sh`.

## M9: UTC, extended almanac, health-aware selection (implemented)

`utc.mbt` decodes/encodes subframe 5 page 10 and converts BDT to UTC
following ICD 5.2.4.18 (three leap-second cases, insertion window between
day DN + 2/3 and DN + 5/4 of week WN_LSF, WN_LSF modulo 256).
`decode_almanac`/`encode_almanac` also handle subframe 5 pages 11..23
(extended almanac, AmID at bits 291..292, table 5-13: satellites 31..43,
44..56, 57..63; reserved combinations rejected). `select_ephemeris_ex`
adds an optional SatH1 health filter.

## M10: D2 (GEO) navigation message, subframe 1 (implemented)

D2 shares the word-level BCH(15,11) + 11+11 interleaving with D1 (ICD
5.3.1), so `normalize_subframe` is reused. Subframe 1 pages 1..10 carry the
broadcasting satellite's basic navigation information, 150 bits per 3 s
page, with several fields split MSB/LSB across adjacent pages (a1, Cuc, e,
Cic, i0, omega_dot, omega). `d2.mbt` decodes a contiguous page cycle
(page step +1, SOW step +3 s) into a `D1Message` so the whole downstream
pipeline (ephemeris scaling, orbit, ionosphere, selection) applies
unchanged. Bit layouts were checked against ICD figures 5-14-1..10 and
gnss-sdr's `D2_*` tables. D2 subframes 2..4 and subframe 5 are out of
scope.

## M11: RINEX, real broadcast ephemeris, health pages and web SPP (implemented)

`rinex.mbt` parses RINEX 3.x BDS (`C`) records using fixed 19-character
field columns (handling trailing-truncated lines and CRLF) into `RinexNav`
and BDSA/BDSB Klobuchar header lines into `IonoModel`; `civil_to_bdt`
converts BDT civil dates to week/SOW with integer floor division.
`sample_rinex_text()` carries a 37-satellite real IGS BRDC excerpt
(2026-12-18 00:00 BDT = week 1093, SOW 432000) generated by
`scripts/prepare_rinex_sample.py` and committed offline.

Real-data conformance (`scripts/rinex_conformance.py`, hooked into
`conformance.sh` and CI tolerance checks) runs the C oracle on the real
records and emits `rinex_real_generated_wbtest.mbt`, which parses the RINEX
text with the MoonBit parser and compares `satellite_state` on 185 cases.
Health pages (SF5 p7/p8/p24) and `resolve_wna` / `almanac_position_w` close
the WNa base-time ambiguity.

The web demo uses these same 37 real satellites (grouped GEO/IGSO/MEO for
colour), computes DOP for the selected elevation mask in JS from the
MoonBit-precomputed look angles using the same `G^T G` model, and runs
`solve_spp` in the browser via `webapi`'s `spp_json` (synthetic pseudoranges
from real ephemerides + real Klobuchar coefficients, comparing corrected
vs uncorrected solutions on identical observations). `web/` is published
to GitHub Pages by `.github/workflows/pages.yml`.

## M3: real data (partial)

- Real captured B1I bit streams were not found in public data repositories.
  Physical-layer conventions are instead verified against SignalSim (BCH
  parity 2048/2048, 11+11 interleaving 2000/2000) plus the 900-bit golden
  frame lock and a fuzz-lite guard.
- Open: over-the-air bit capture (NH secondary coding / polarity) and D2
  subframes 2..4 (integrity / differential) and subframe 5 (ionosphere
  grid, almanac, time offsets). Real broadcast *parameters* are now
  covered by the IGS BRDC conformance suite (M11).
