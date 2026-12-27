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
| Position | 1e-3 m | 3.05e-7 m | mm floor; observed sub-µm from libm vs pure-MoonBit trig ulp differences |
| Velocity | 1e-3 m/s | 3.2e-4 m/s | forward difference (1 ms) amplifies sub-µm position noise ×1000 |
| Clock bias | 1e-12 s | 0 s | same arithmetic path on both sides |
| Clock drift | 1e-13 s/s | 0 s/s (synthetic), ≤1.36e-17 s/s (real BRDC) | tightened from old 1e-9 s/s (which was 211× the max 4.74e-12 signal) and also asserted on RINEX cases |

The velocity tolerance (1 mm/s) is about 3.1× the worst observed discrepancy
(0.32 mm/s); it still constrains velocity to better than 1 mm/s on ~3 km/s
orbits (~3e-7 relative).

Since v0.10.3 all differential checks are **NaN-safe**: generated MoonBit tests
fail on `!(dp <= tol) || !(dv <= tol) || !(dc <= tol) || !(dd <= tol)` (previously
`dp > tol` was false for NaN and could pass non-finite outputs), and
`check_reproducible.py` rejects non-finite CSV values explicitly. CI checks both
synthetic and RINEX expectation CSVs against committed baselines with
`check_reproducible.py`, and runs `scripts/check_fixtures_sync.py` (pure CSV
rendering, byte-exact) before `conformance.sh` overwrites generated tests.

## D1 physical-layer cross-check (M3, partial)

Real captured B1I bit streams were not found in public data repositories
(figshare/Zenodo searches returned no IF or nav-bit datasets), so the D1
coding conventions are cross-checked against **standalone reference models
written directly from BDS-SIS-ICD-B1I-3.0** (`src/bds/icd_spec_crosscheck_wbtest.mbt`):

- **BCH encoding (ICD 5.1.3, 图 5-2)**: `g(X) = 1 + X + X^4` (ICD p.12). The
  reference model runs the 4-stage shift-register division circuit (11 info
  shifts followed by 4 shifts flushing parity), independent in structure from
  the positional XOR-shift `poly_rem` used in `src/bds/bch.mbt`. Our
  `bch15_encode` matches this LFSR for **all 2048 messages**.
- **BCH decoding (ICD 图 5-4 / 表 5-2, doc p.14)**: after all 15 received bits
  enter the division circuit, state `D3D2D1D0` indexes the ICD's official
  16-entry ROM error-signal table. Tested **exhaustively over all 32,768
  possible 15-bit words**: `bch15_syndrome`, `bch15_is_valid` and `bch15_correct`
  match the LFSR syndrome + `r ^ ROM[syndrome]` circuit for every input, and
  every corrected word is a valid multiple of `g(X)` within Hamming distance ≤ 1.
- **11+11 interleaving (ICD 5.1.3, doc p.15)**: the reference 30-bit word is
  assembled bit-by-bit in the exact ICD order
  `X1^1 X2^1 ... X1^11 X2^11 P1^1 P2^1 P1^2 P2^2 P1^3 P2^3 P1^4 P2^4`
  (two groups of 11 info bits in order, then their 4 parity bits, interleaved
  1 bit at a time between group 1 and group 2). The reference model uses no
  bit-twiddling masks. For 2000 seeded random `(d1, d2)` pairs across words
  2..10 and 200 random full subframes, our on-air words equal the ICD formula,
  and `normalize_subframe` restores data bits `D1..D11` and `D12..D22` in data
  order. Every single-bit error injected at **all 30 transmitted positions of
  every word 2..10** recovers the exact normalized subframe and agrees with an
  independent ICD-based odd/even split + ROM decoder.
- **Word 1 layout (ICD 5.2 图 5-7)**: preamble `11100010010` unprotected at
  positions 1..11, 3-bit FraID at data positions 16..18, `SOW[19:12]` at data
  positions 19..26 and `SOW[11:0]` at data positions 31..42 (start of word 2's
  22 data positions), and a single non-interleaved BCH codeword at positions
  16..30 matching the ICD LFSR; all 15 protected positions correct single-bit
  errors back to the exact frame.

Provenance note (updated in `0.11.1`): earlier revisions cross-checked BCH and
interleaving against SignalSim (`github.com/globsky/SignalSim`). SignalSim's
repository has **no open-source license** (its header states
`Copyright (C) 2020-2029 by Jun Mo, All rights reserved`, with commercial
licensing described in its README), so describing it as an open-source
simulator was inaccurate and embedding translated mask routines in tests
created provenance risk. In `0.11.1` those routines were deleted and replaced
entirely by the ICD-derived reference models above; no SignalSim code remains
in this repository.

Remaining gap: a real over-the-air capture would also pin any residual
ambiguity in symbol-level framing (NH-code secondary coding, bit polarity),
which is out of scope for the bit-stream decoder exercised here.

## GEO PRN numbering and oracle parameter note

Upstream RTKLIB master applies the BDS GEO rotation only to `prn <= 5`, whereas
the upstream `rtklib_2.4.3` release branch already uses `prn <= 5 || prn >= 59`.
`vendor/rtklib_ref/ref.c` mirrors the master `prn <= 5` rule and also sets
`RTOL_KEPLER = 1E-12` shared with the MoonBit library (upstream master uses
`1E-14`, `rtklib_2.4.3` uses `1E-13` — documented in
`vendor/rtklib_ref/README.md`, so Kepler tolerance itself is shared rather than
independently cross-checked). Synthetic fixtures stay in PRN 1..20 and the real
sample has PRNs ≤ 42, so BDS-3 GEO PRN 59–63 rotation is covered by dedicated
tests (PRN 60 classification/default-rotation ground-track test) plus explicit
`satellite_state_ex(..., geo=false)` override tests rather than C-oracle diff.

`to_ephemeris()` physical scale factors (including `π·2^-43` for `delta_n`,
`omega_dot`, `i_dot`) are locked by non-roundtrip ICD LSB assertions; the C
orbit conformance suites construct `Ephemeris` inputs directly and therefore
do not replace that parameter-scaling coverage. The RINEX oracle generator
passes clock-epoch SOW as oracle `toc` (BDS RINEX has one `toe`, mapped to both
`toe` and `toes`); the pinned 37 sample records all have `toc == toe` at SOW
432000, so a dedicated RINEX unit test locks `toc ≠ toe` parsing separately.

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

Real-ephemeris cases (`testdata/rinex_bds_sample.rnx`) are refreshed
offline with `scripts/rinex_conformance.py`; commit
`testdata/rinex_oracle_{cases,expected}.csv` together with
`src/bds/rinex_real_generated_wbtest.mbt`. To draw from a newer day of IGS
BRDC, run `scripts/prepare_rinex_sample.py <BRDC.rnx>` (needs network only
for that manual download step) and then re-run `conformance.sh`.


## Real broadcast ephemeris conformance (RINEX / IGS BRDC)

In addition to synthetic ephemerides, we cross-check real BDS broadcast
parameters from the International GNSS Service (IGS) daily merged broadcast
navigation product `BRDC00IGS_R` (RINEX 3.04), obtained over HTTPS without
authentication from the public BKG mirror:

```
https://igs.bkg.bund.de/root_ftp/IGS/BRDC/2026/352/BRDC00IGS_R_20263520000_01D_MN.rnx.gz
```

`scripts/prepare_rinex_sample.py` extracts the 37 BDS (`C`) records whose
clock epoch and `toe` both equal SOW 432000 s (2026-12-18 00:00 BDT, BDT
week 1093), plus the version header line and the first `BDSA`/`BDSB`
Klobuchar header pair. The result is committed as
`testdata/rinex_bds_sample.rnx` (300 lines, offline CI-friendly) and
embedded for demos as `sample_rinex_text()` in `src/bds/rinex_sample.mbt`.
PRNs present: GEO C01–C04 (4), IGSO C06–C10 (5) and 28 MEO satellites.

`scripts/rinex_conformance.py` (invoked by `scripts/conformance.sh`) then:

1. Independently parses the sample in Python (fixed 19-character fields)
   and writes `testdata/rinex_oracle_cases.csv` with 5 epochs per satellite
   (`toe + {-3600, -1800, 0, 1800, 3600}` s), 185 rows total.
2. Runs the C oracle (`build/ref_oracle`) and stores its 8-column outputs
   in `testdata/rinex_oracle_expected.csv`. CI regenerates this file on
   Ubuntu glibc and checks it against the checked-in copy with
   `scripts/check_reproducible.py` (the same numerical tolerances as the
   synthetic oracle table above).
3. Emits `src/bds/rinex_real_generated_wbtest.mbt`, which calls the
   **MoonBit RINEX parser** (`parse_rinex_nav(sample_rinex_text())`),
   checks the 37-record count and uniqueness of PRNs, and compares
   `satellite_state(rec.eph, t)` against the oracle values within
   position 1e-3 m, velocity 1e-3 m/s, clock 1e-11 s and clock drift 1e-13 s/s
   (all NaN-safe comparisons).

Observed worst discrepancies on macOS (libm ulp differences between C and
pure MoonBit trig):

```
position: 1.25e-7 m
velocity: 3.00e-4 m/s   (1 ms forward difference)
clock   : 0 s
```

Scope note: RINEX contains already-decoded broadcast ephemeris parameters,
not raw over-the-air BCH/interleaved symbols. This suite validates the
RINEX parser + parameter scaling + orbit/clock pipeline on real BDS data;
the word-level coding and 11+11 interleaving are verified by the
ICD reference-model cross-checks and the golden D1 frame lock. IGS broadcast
products are freely distributed by the IGS; this repository includes only
37 records for reproducible offline testing and cites the IGS/BKG source.
