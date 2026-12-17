# Conformance methodology

## Oracle

`vendor/rtklib_ref/ref.c` is a minimally adapted fork of RTKLIB's
`eph2pos()` (`src/ephemeris.c`, BSD-2-Clause, Copyright (c) 2007-2021
T. Takasu). Adaptations are marked `[moonsat]` in the source: BDS-only system
selection, variance output dropped, standalone type definitions. The
constants, Kepler iteration, harmonic corrections, GEO rotation and
relativity term are kept identical.

Velocity and clock drift use the same forward-difference scheme as RTKLIB
`ephpos()` (`tt = 1e-3 s`).

## Fixtures

- `scripts/gen_cases.py` emits seeded, physically plausible ephemeris:
  20 satellites (PRN 1-5 GEO, 6-10 IGSO, 11-20 MEO) × 5 epochs
  (-1800 s, -900 s, 0, +900 s, +1800 s around `toe`), seed `20261208`.
- `testdata/conformance_cases.csv` — the inputs (checked in).
- `testdata/conformance_expected.csv` — oracle outputs (checked in).
- `src/bds/conformance_generated_wbtest.mbt` — generated MoonBit test
  embedding both (do not edit by hand).

Regenerate everything with:

```bash
./scripts/conformance.sh
```

## Cross-platform reproducibility

The oracle calls the platform `libm`; glibc (Linux) and macOS libm produce
trig values that differ at the ulp level, so byte-identical output is only
expected on the fixture-generation platform (macOS). CI therefore regenerates
the fixtures and verifies them with `scripts/check_reproducible.py`:

| Column | Cross-platform tolerance |
|---|---|
| x, y, z | 1e-4 m |
| vx, vy, vz | 1e-2 m/s |
| clock bias / drift | 1e-12 s / 1e-12 s/s |

This gate is for detecting logical or parameter drift, not ulp noise. The
tighter numerical agreement is enforced by `moon test` itself against the
freshly regenerated oracle values (see tolerances below).

## Tolerances and observed worst cases

| Quantity | Tolerance | Observed worst | Rationale |
|---|---|---|---|
| Position | 1e-3 m | 3.0e-7 m | mm floor; observed sub-µm from libm vs pure-MoonBit trig ulp differences |
| Velocity | 1e-3 m/s | 3.2e-4 m/s | forward difference (1 ms) amplifies sub-µm position noise ×1000 |
| Clock bias | 1e-12 s | 0 s | same arithmetic path on both sides |
| Clock drift | 1e-9 s/s | 0 s/s | same arithmetic path on both sides |

The velocity tolerance is intentionally one order of magnitude above the
worst observed value; it still constrains velocity to better than 1 mm/s on
~3 km/s orbits (~3e-7 relative).

## D1 physical-layer cross-check (M3, partial)

Real captured B1I bit streams were not found in public data repositories
(figshare/Zenodo searches returned no IF or nav-bit datasets), so the D1
coding conventions are instead cross-checked against an **independent
implementation**: SignalSim (`github.com/globsky/SignalSim`,
`D1D2NavBit::GetBCH`/`Interleave`), an open-source BDS signal simulator whose
D1/D2 messages are used to generate standards-compliant IF test data.

- BCH(15,11,1) parity: our polynomial-remainder encoder equals SignalSim's
  parity-mask encoder for **all 2048 codewords**.
- Word interleaving: the 22 information bits are grouped **11+11 in order**
  (ICD 5.1.3), each group is BCH-coded, and the two codewords are interleaved
  bit-by-bit. Our encoder's on-air word equals SignalSim's
  `GetBCH`+`Interleave` pipeline for 2000 seeded random data words, and the
  decoder restores the data order (D1..D11, D12..D22) before field
  extraction. (An earlier revision validated only the bit placement using
  arbitrary codeword pairs and missed the grouping semantics; the semantic
  test now guards it.)
- Word 1 layout: preamble (11100010010), reserved-zero bits and FraID nibble
  match SignalSim's serialization; the SOW field follows the ICD figure
  (SOW[19:12] in word 1, SOW[11:0] in word 2) and the gnss-sdr field tables.

Remaining gap: a real over-the-air capture would also pin any residual
ambiguity in symbol-level framing (NH-code secondary coding, bit polarity),
which is out of scope for the bit-stream decoder exercised here.

## GEO PRN numbering note

RTKLIB applies the BDS GEO rotation only to `prn <= 5`. All conformance
fixtures stay in PRN 1..20, so the comparison is unaffected. moonsat also
rotates BDS-3 GEO (PRN 59..63) per the ICD; `satellite_state_ex` with
`geo=false` reproduces the RTKLIB rule explicitly.

### gnss-sdr cross-checks

- Field positions: all 39 D1 field layouts used by the decoder equal the
  gnss-sdr `Beidou_DNAV.h` tables (checked mechanically, 0 mismatches).
- BCH correction: our single-error correction matches gnss-sdr's
  `decode_bch15_11_01` (LFSR + errind table) at all 15 error positions.
- De-interleaving: gnss-sdr's `decode_word` splits odd/even transmitted
  bits into two 15-bit codewords and writes branch-0 information as data
  bits 1..11 and branch-1 information as bits 12..22 — exactly our
  data-order restore.
- Geometry: ECEF/geodetic roundtrip at MEO/IGSO/GEO altitudes stays below
  1 mm (locked by a test); only points within a few arc-seconds of the
  pole at orbital height degrade to ~0.3 m (irrelevant for sub-satellite
  points).

## ICD time normalisation

`satellite_state` normalises the time differences (tk/tck) to half a week
per ICD table 5-11 before evaluating the orbit model. All conformance
fixtures stay within +/-1800 s of `toe`, where the normalisation is inert,
so the RTKLIB comparison remains value-exact; a dedicated test checks that
the state repeats across a week boundary.

## Adding cases

1. Extend `scripts/gen_cases.py` (keep the seed deterministic or bump it
   intentionally).
2. Run `./scripts/conformance.sh`.
3. Commit `testdata/*.csv` and the regenerated
   `src/bds/conformance_generated_wbtest.mbt` together.
