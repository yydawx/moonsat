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

## Adding cases

1. Extend `scripts/gen_cases.py` (keep the seed deterministic or bump it
   intentionally).
2. Run `./scripts/conformance.sh`.
3. Commit `testdata/*.csv` and the regenerated
   `src/bds/conformance_generated_wbtest.mbt` together.
