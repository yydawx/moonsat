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

## M1: B1I D1 navigation message decoding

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

Planned modules:

```
frame.mbt     bit reader, preamble search, word parity, field extraction
ephemeris.mbt raw fields -> physical units (scale factors) -> Ephemeris
time.mbt      BDT week/second-of-week, toe matching (ICD selection rules)
almanac.mbt   almanac decoding (lower priority)
```

## M2: demo

- Satellite visibility / GDOP over a user location and time span.
- Sub-satellite track SVG (star ground path) as the visual demo artifact.

## M3: real data

- Fixtures from a captured B1I bit stream (source to be confirmed); until
  then the conformance of the numerical model plus a self-written ICD
  encoder/decoder round-trip is the quality gate.
