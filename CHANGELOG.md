# Changelog

## 0.11.1

Acceptance-readiness, provenance and packaging hygiene release (no breaking
library API changes from `0.11.0`).

- **Toolchain baseline `moonc >= 1.0.0-rc3`**: README and English summary now
  state the minimum compiler version; CI asserts `moonc -v` >= `1.0.0-rc3` in
  every job that installs MoonBit. Verified locally and in CI on
  `moonc v1.0.0-rc3+59b6157b9 (2026-12-22)`. (Note: do not run `moon fmt` from
  this toolchain on the tree — its formatter rewrites `Int` to `Int32`.)
- **License/provenance cleanup for physical-layer cross-check**: removed
  `src/bds/signalsim_crosscheck_wbtest.mbt`. It contained routines translated
  line-by-line from SignalSim's `Interleave`/`GetBCH` masks, while SignalSim
  ships no open-source license (`Copyright (C) 2020-2029 by Jun Mo, All rights
  reserved`, commercial licensing in README) and was inaccurately described in
  docs as an open-source simulator. Replaced with
  `src/bds/icd_spec_crosscheck_wbtest.mbt`, derived solely from
  BDS-SIS-ICD-B1I-3.0:
  - Fig. 5-2 4-stage LFSR BCH encoder (`g(X) = 1 + X + X^4`) matches
    `bch15_encode` on all 2048 messages;
  - 图 5-4 syndrome LFSR + 表 5-2 official 16-entry correction ROM matches
    `bch15_syndrome` / `bch15_is_valid` / `bch15_correct` **exhaustively across
    all 32,768 possible 15-bit words**;
  - the doc p.15 `X1^1 X2^1 ... P1^4 P2^4` bit-by-bit interleave formula (no
    magic masks) matches library air words for 2000 seeded pairs and 200 full
    subframes, and recovers exact data order for single-bit errors at every
    transmitted position of words 2..10; word 1 ICD header/SOW split and
    unprotected/non-interleaved layout locked separately.
  - Docs (`README.md`, `docs/conformance.md`, `docs/design.md`,
    `docs/proposal.md`, `docs/submission.md`, `docs/demo-script.md`) updated
    accordingly, with an explicit provenance note in `docs/conformance.md` and
    README. No SignalSim code remains in the repository.
- **Clean mooncakes package contents**: `.moonignore` now excludes `build/`,
  `__pycache__/` and `*.pyc` (in addition to showcase PNGs). `moon package` does
  not apply `.gitignore`, so `0.11.0` inadvertently shipped local
  `build/ref_oracle` (a Mach-O arm64 binary), `build/webapi.core`, `demo.out`
  and Python bytecode caches. Those are now excluded; source scripts, tests,
  `vendor/rtklib_ref/LICENSE.rtklib` and docs remain included.
- **CI coverage of check / build / test**: added explicit `moon build` step,
  Linux `moon test --release`, Linux `moon test --target wasm-gc -p src/bds`,
  and the `moonc >= 1.0.0-rc3` version gate alongside the existing dual-OS
  check/test, Python tests, fixture-sync check, RTKLIB differential job and
  dual (committed + rebuilt) JS bridge smoke tests.
- **Tests and README example**: added black-box test
  `src/bds/readme_example_test.mbt` keeping the README minimal orbit example
  compiled and executed on every `moon test` (README comment now names the
  `SatelliteState` fields `x/y/z`, `vx/vy/vz`, `clock_bias`), plus targeted
  boundary/error-path tests (`src/bds/boundary_wbtest.mbt` and extra `webapi`
  negative cases). MoonBit tests go from 100 to **110** (104 `src/bds` + 6
  `webapi`, all passing on native, JS and core wasm-gc). Measured line coverage
  rises from 91.39% → **94.85%** on `src/bds` and 90.69% → **92.49%** on
  `webapi`.
- **Docs and light theme**: `docs/submission.md` rewritten as a 1-to-1 mapping
  to the official 9 December acceptance criteria with verification commands.
  `cmd/demo` ground-track and sky-plot SVGs (`demo/ground_track.svg`,
  `demo/skyplot.svg`) switched to a white background with dark grid/text and a
  legend backdrop, matching the light-theme web screenshots. Web top chips
  updated to `mooncakes 0.11.1` and `110 tests · CI`.

## 0.11.0

Breaking API cleanup release (early-stage project: remove compatibility shims
and unify contracts, plus strict JS boundary validation). Carries all `0.10.3`
correctness fixes (`two_n43_pi`, SPP transmit epochs, modulo `wrap_tk`, RINEX
and DOP hardening, differential gates).

### Breaking changes (migration from `0.10.3`)

- **All public subframe/header decoders take raw on-air subframes**:
  `decode_header`, `decode_sf1`, `decode_sf2`, `decode_sf3`, `decode_d2_header`
  now apply `normalize_subframe` internally, matching `decode_d1`,
  `decode_utc_params`, `decode_almanac` and `decode_almanac_health`.
  - Removed the `0.10.3` transitional `decode_header_raw` / `decode_sf*_raw`
    wrappers — call `decode_sf1(raw)` etc. directly.
  - Previously-normalized hot paths (`decode_d1`, `D1Assembler`, `D2Assembler`,
    internal page decoders) call package-private `*_norm` helpers so frames are
    normalized once, preserving decode throughput.
  - `D1Error` adds `BadField(String)` for out-of-range values: header SOW
    `>= 604800` (D1 and D2 `decode_header*`) and UTC `DN` outside `0..6`
    (`decode_utc_params` now rejects BCH-valid `DN=255` frames, not only encoder
    inputs). `D1Assembler` still filters non-6 s-aligned SOW subframes.
- **`RinexNav.iodc` renamed to `RinexNav.aodc`** (it holds BDS `AODC`, matching
  `D1Message.aodc`). `select_rinex_by_prn(recs, t_abs, healthy_only~ = false)`
  now selects per PRN by closest `toe` (anchored near each record's clock week
  and compared after half-week modulo normalisation) rather than closest `toc`,
  and gains optional labeled `healthy_only~`.
- **`select_ephemeris_ex` `healthy_only~` is now a labeled optional argument**
  (`healthy_only~ : Bool = false`): call
  `select_ephemeris_ex(msgs, t_abs, max_age, healthy_only=true)` or omit the
  label for `false` (previously a positional `Bool`).
- **`iono_slant_delay` arguments after `model` are labeled** to prevent
  swapping consecutive `Double`s: call
  `iono_slant_delay(m, lat=..., lon=..., az=..., el=..., t_sow=...)`.
- **Encapsulation tightened**: `BitVec`, `D1Assembler`, `D2Assembler` changed
  from `pub(all)` to `pub struct` — fields stay publicly readable, but external
  packages can no longer build them via struct literals or assign fields;
  construct via `BitVec::new`/`from_hex`/`from_string` and `*Assembler::new`.
  Internal constants/helpers `sin_5`, `cos_5`, `segs_len` are no longer `pub`.
- **Web bridge exports reduced from 8 to 6**: `decodeJson(hex, prn)` and
  `trackJson(hex, prn)` require explicit `prn` (`1..63`); `decodeJsonPrn`,
  `trackJsonPrn` and 1-argument default-PRN forms are removed. `web/moonsat.d.ts`
  and `web/live.js` updated in lockstep.

### Strict JS bridge boundary validation

- `link-core` exports pass JS values untyped (`undefined`, `null`, strings and
  fractional numbers reach MoonBit function bodies directly). New target-gated
  files `webapi/boundary_js.mbt` (`extern "js"` `Number.isFinite`,
  `Number.isInteger`, `typeof === "string"`) and `webapi/boundary_pure.mbt`
  (native/wasm pure MoonBit) wired via `webapi/moon.pkg` `options(targets:)`.
- All six exported bridge functions now never throw on hostile raw JS inputs:
  non-numeric/non-finite Doubles, non-integer/out-of-range `prn` or `trail_n`,
  non-string text, and missing arguments return valid JSON `{"ok":false,...}`
  or `-1` for `setRinexText` (previously missing `prn` threw `TypeError` inside
  `Int::to_string`, string `prn` produced invalid JSON `"prn":abc`, and `null`
  coordinates silently coerced to `0°`). `trail_n` integer values remain
  clamped to `2..120`.
- `scripts/smoke_web_bridge.mjs` now includes this hostile-input matrix and CI
  runs it against both the committed bundle and a freshly rebuilt bundle.
- 100 tests (plus 11 offline Python NRT fetcher unit tests). Browser E2E on the
  6-export bridge verified in headless Edge (decode/GEO track/SPP, zero errors).

## 0.10.3

Correctness, physical-model, input-validation and verification-gate hardening
release (public `src/bds` function signatures and enum variants unchanged).

- **Critical fix — D1/D2 ephemeris scale constant**: `to_ephemeris()` used a
  mistyped `pi * 2^-43` literal (`3.570378106954721e-13` vs correct
  `3.571577341960839e-13`, relative error `-3.36e-4`) for `delta_n`, `omega_dot`
  and `i_dot`. Now computed as `dpi / 8796093022208.0`. On real IGS BDS
  ephemerides through the D1 chain this removes mean position biases of
  0.053 / 0.106 / 0.209 m at |tk| = 1800 / 3600 / 7200 s. All 20 `to_ephemeris`
  scale factors now have non-roundtrip exact assertions.
- **SPP physical transmit-time model**: `solve_spp` previously evaluated
  satellite states once at `t - PR/c` outside Gauss-Newton and froze them, and
  tests/web demo synthesised flight time from `tau = PR/c` (hiding the model
  error). Now transmit time is refined each iteration as `t - PR/c + b_rx - b_sv`
  with satellite position and clock recomputed there; test/web/CLI forward
  models iterate geometric flight time with `R_z(-omge*tau)` frame rotation.
  Independent physical forward tests with `b_rx` up to 100 ms (which gave 55.5 m
  position error before) now converge within 0.02 m; web Node smoke corrected
  error is ~0.0002 m vs ~3.45 m without ionosphere. `solve_spp` also deduplicates
  `prn` (first kept), skips non-finite observations/orbit sentinels and returns
  `None` for non-finite times/masks or non-finite results (`t` is true BDT
  reception time in the same base as `toe`; outlier `rms` acceptance remains
  with caller).
- **Time normalisation**: `wrap_tk` now normalises modulo one week into
  `(-half_week, half_week]` for arbitrary offsets (previously subtracted a week
  only once, breaking `|tk| > 1.5` weeks and `almanac_position_w` multi-week
  `toa` differences by millions of metres). `satellite_state`/`satellite_position`
  with SOW `toe` now also accept absolute-BDT `t` consistently. `almanac_position`
  doc clarifies modulo-week normalisation.
- **D1 decoders, field specs and stream/assembler handling**:
  - `decode_sf1`/`decode_sf2`/`decode_sf3`/`decode_header` keep taking normalized
    subframes (now explicitly documented) and gain raw-frame wrappers
    `decode_sf1_raw`/`decode_sf2_raw`/`decode_sf3_raw`/`decode_header_raw` that
    normalize internally like `decode_d1`/`decode_utc_params`.
  - `d1_field_specs()` returns `.copy()` segment arrays (mutating returned
    `segs` previously corrupted global `p_*` tables used by encoders/decoders)
    and documents ICD data-order positions (header comments fixed from the
    misleading "transmitted positions" wording).
  - `split_subframes` accepts an 11-bit preamble candidate only if its 300-bit
    window also normalizes to a valid header with `0 <= SOW < 604800`, stepping
    one bit otherwise so a false preamble in noise cannot skip a real frame.
  - `D1Assembler::push` ignores SOW values `>= 604800` or not 6 s aligned, and on
    three-slot SOW mismatch keeps the largest SOW-compatible pair instead of
    dropping fresh SF1+SF2 and cascading into neighbouring groups.
- **Encoders, UTC and geometric/visibility guards**:
  - `encode_almanac` (sat_id outside 1..63), `encode_almanac_health` (page not in
    {7,8,24}) and `encode_utc_params` (`dn` outside 0..6) return a zero-length
    `BitVec` instead of truncating silently into a different valid-looking page;
    `encode_almanac_health` documents positional slot writes.
  - `utc_from_bdt` compares insertion-window bounds against continuous time
    relative to week `WN_LSF`, fixing the `DN=6` cross-Saturday-midnight window
    tail (next-week `sow` seconds right before the leap second now match ICD
    case 2 instead of jumping 1 s early to case 3).
  - `is_geo_prn` requires `prn >= 1` (0 and negative PRNs were classified GEO);
    `eph2pos_ex` guards non-finite `a`/`ecc`; `look_angle` clamps rounded `2*pi`
    azimuth back to `[0, 2*pi)`; `subpoint` returns zeros for failed zero-orbit
    sentinel; `ground_track` returns `[]` for non-positive/NaN/Inf step or bad
    bounds and breaks on non-advancing float step (no infinite loop/OOM).
  - `dop_weighted` normalises weights to mean 1 over used satellites (so it is a
    dimensionless weighted DOP invariant to uniform weight scale: uniform
    `1/URA^2` or `1e-14` weights now match `dop` instead of scaling by URA or
    failing `inv4`); skips non-positive/non-finite weights, zero-orbit sentinel
    and below-mask positions with fail-closed `>=` conditions (NaN can no longer
    pass `< mask` filters). `inv4` pivot tolerance is relative to `max_diag` and
    fails closed on NaN/Inf pivots.
- **RINEX validation and ionosphere pairing**:
  - `parse_rinex_nav` rejects `NaN`/`Infinity` (including lowercase) numeric
    fields, PRNs outside 1..63, invalid calendar dates (month/day/leap-year,
    hour/min/sec), `sqrt_a <= 2500` (including NaN) and eccentricity outside
    `[0, 1)`; continuation lines must have 4 blank leading columns (`4X`, so
    QZSS/NavIC headers cannot be swallowed). `RinexNav.iodc` documented as BDS
    AODC and `healthy` as `SatH1 == 0`.
  - `parse_rinex_iono` supports lowercase `d` exponents and non-finite filtering,
    and falls back to an untagged alpha + untagged beta pair only when tags are
    absent: explicitly mismatched non-empty tags now return `None` instead of
    mixing sets. Docs/comments now call the trailing field what RINEX 3.04
    Table A5 specifies: Time Mark + SV ID (not signal/PRN).
- **Web bridge (`webapi`) and frontend**:
  - New exported `decodeJsonPrn(hex, prn)` / `trackJsonPrn(hex, prn)` (legacy
    `decodeJson`/`trackJson` kept at default PRN 11); outputs include `prn` and
    `orbitClass`. Web decode card adds PRN input so GEO D1 frames no longer use
    non-GEO orbit rotation (previously ~2.36e6 m error for GEO C01), and CLI
    `cmd/decode` accepts optional PRN and labels it as assumed (not in D1).
  - `set_rinex_text` deduplicates by PRN keeping the latest clock epoch and
    returns unique PRN count, preventing duplicate map/DOP entries and SPP
    pseudorange-vs-ephemeris mismatch on multi-epoch RINEX.
  - `f()` formats non-finite numbers as JSON `null` (never `0`); `spp_json`
    rejects NaN/Inf out-of-range inputs, uses physical forward pseudoranges, and
    returns `ok:false` if either SPP branch fails (never `ok:true` with two
    nulls); `scene_json`/`frame_series_json` validate inputs, skip failed
    zero-orbit satellites and clamp `trail_n` to 2..120.
  - `frame_series_json` `meta` adds absolute `toeMinAbs`/`toeMaxAbs`/`tocMaxAbs`
    anchored per record week so cross-week toe labels are not shifted by 7 days.
  - `app.js` fixes 300x/900x auto-play jumping back 24 h every few minutes
    instead of advancing across midnight (verified in headless Edge from
    23:50 into next-day 00:13 monotonically); slider max 143; pause no longer
    triggers background 1 Hz SPP recomputation.
  - Fallback when `brdc_latest.rnx` fails or is rejected now explicitly labels
    the embedded 2026-12-18 sample as non-realtime fallback instead of still
    claiming a BKG nrt fetch time; footer source text updates dynamically;
    `mapTimeNote`/`dataTimeBox` docs aligned; live.js guards empty number inputs
    and null `mainSol`. Decode result displays PRN and orbit model class.
  - Frame explorer (`cmd/web` + `web/data.js`) now computes field `raw` values on
    normalized subframes with correct unsigned vs signed extraction (previously
    read normalized `segs` on raw interleaved frames with `get_signed` for all
    fields — e.g. Pre showed -238 instead of 1810 and WN 94 instead of 900) and
    labels positions accurately as data-order (not transmit positions).
- **CLIs, scripts and benchmarks**:
  - `cmd/rinex` parses PRN with error handling (`@env.exit(1)` on bad arg or
    missing PRN instead of panic exit 134 or silent exit 0) and prints zero-padded
    `C06`; `cmd/decode` exits 1 on bad hex/length/decode error, formats via
    `Int64` (no 32-bit saturation of `week*604800+toe`), labels assumed PRN and
    prints orbit class; `cmd/spp` uses physical forward pseudoranges and exits
    non-zero if unsolved; `cmd/bench` increases D1/BCH loop counts to reduce
    timer quantisation noise.
  - `fetch_nrt_bds.py`: strict non-raising `is_valid_record` (finite floats,
    calendar epoch, PRN 1..63, 4-space orbit continuation, plausible `sqrt_a`,
    eccentricity, `toe`); `week_toe_abs` wraps `toe` around clock epoch modulo
    half week (no 7-day cross-week age-filter error, and metadata toe labels use
    the same absolute toe); alpha/beta header lines paired by identical
    Time Mark + SV ID tag (never mixed, never writes half pair); `scan_hour`
    deduplicates `_CN`/`_MN` by station preferring smaller BDS-only `_CN` instead
    of downloading both (`cn | (mn - cn)` on full filenames was a no-op) and
    filters traversal filenames; download size limits; consistent overwrite
    threshold (`>= 25` fresh PRNs and `>= 3` GEO, matching early-exit target) so
    degraded partial merges keep existing files under `--allow-stale`; atomic
    writes via temp file + `os.replace`. `gen_web.sh` also writes atomically
    after JSON validation; `serve_web.sh` binds `127.0.0.1`;
    `prepare_rinex_sample.py` checks EOF record length and pairs iono by tag.
- **Verification and CI gates**:
  - Differential tests (`emit_fixture.py`, `rinex_conformance.py`) use NaN-safe
    `!(value <= tol)` assertions (previously `dp > tol` silently passed NaN!),
    assert `clock_drift` on both synthetic and RINEX suites with `1e-13` s/s
    tolerance (was `1e-9` on synthetic vs max signal `4.74e-12`, and absent on
    RINEX); RINEX generator passes clock-epoch SOW for oracle `toc`.
  - `check_reproducible.py` rejects non-finite values and checks RINEX CSV in CI
    (previously saved `rinex_expected_head.csv` but never compared it).
  - New `scripts/check_fixtures_sync.py` byte-compares committed generated
    `*_wbtest.mbt` against committed CSVs before `conformance.sh` overwrites
    them; CI behaviorally smoke-tests both the committed bridge bundle (before
    rebuild) and a freshly rebuilt bundle via `scripts/smoke_web_bridge.mjs`
    (avoiding cross-environment stdlib `.core` byte differences), runs
    `moon test --target js` for `src/bds` and `webapi`, and runs the
    new 11 offline Python unit tests (`scripts/test_fetch_nrt_bds.py`).
  - Fixed fuzz-lite test that degenerated to a single `1010...` frame rejected
    at preamble (LCG odd multiplier+increment with `& 1`): replaced with 63-bit
    high-bit LCG tests that exercise inner field decoders (450/450 normalized
    candidates) and verify 200/200 random single-bit codeword errors recover
    the exact original `D1Message`.
  - `pages.yml`: `cancel-in-progress: false` and split least-privilege `build`
    (no OIDC token on fetch step) and `deploy` (`pages`/`id-token` write) jobs.
  - Oracle attribution comments/README record shared `RTOL_KEPLER = 1E-12`,
    deterministic zero-on-overflow guards and master vs `rtklib_2.4.3` GEO
    branch difference. `.moonignore` excludes the four `demo/web_*.png` display
    screenshots from mooncakes packages (zip ~1.8 MB -> ~0.5 MB; unpacked
    package `moon check`/`moon test` verified).
  - Docs/README updated: fixed non-compiling minimal example (`@bds.` prefixes
    and `1.0e-*` literals) and `healthy_only=true` label call, closest-`toe`
    selection wording, stale `design.md`/`conformance.md` notes and explicit
    GitHub cron delay/skip caveat. Headless-Edge CDP E2E verified live/fallback
    labels, GEO PRN decode, pause freeze, midnight rollover and zero uncaught
    runtime errors.
- 97 tests (plus 11 offline Python NRT fetcher unit tests).

## 0.10.2

- `parse_rinex_iono`: pairs `BDSA`/`BDSB` header lines by matching signal/PRN
  tag (e.g. "W 02") so alpha and beta belong to the same broadcast set, and
  skips all-zero placeholder lines; falls back to first valid pair when tags
  are absent.
- RINEX parser edge tests: space-padded single-digit PRNs (`C 2`, seen in
  real hourly nrt files) and out-of-order/all-zero ionosphere header lines;
  ICD table 5-4 URA examples cross-checked.
- 74 tests.

## 0.10.1

- Near-real-time constellation in the browser demo:
  - `scripts/fetch_nrt_bds.py` merges BDS records across stations from BKG's
    IGS `nrt` hourly feed (`_CN` and `_MN` hourly RINEX files), keeps the
    record with the latest clock epoch per PRN, filters out stale ephemerides
    (`|toe - now| <= 6 h`, accommodating BDS GEO's 4-6 h ephemeris cadence)
    and broken/all-zero ionosphere header lines, and writes same-origin
    `web/brdc_latest.rnx` plus `web/brdc_meta.js`. Pinned offline test
    fixtures (`testdata/`, `sample_rinex_text`) are unchanged.
  - `webapi` live functions: `set_rinex_text` (swaps the active constellation
    source and caches parsed records + Klobuchar model), `scene_json` (exact
    MoonBit orbit positions, altitudes, look angles, 1 h trails and DOP at
    any time), and `frame_series_json` (24 h reference tracks, sky arcs and
    DOP series + ephemeris `week`/`toe`/`toc` metadata). `spp_json` now uses
    the active ephemeris set.
  - Web demo auto-plays on open from the current BDT time (default 300x
    time-lapse so satellites visibly move), with a 1x "follow real time"
    mode, 60x/900x speeds, pause and a "back to now" button. Map, sky plot,
    visibility and current DOP are computed live by MoonBit at the displayed
    SOW; explicit BDT display-time and ephemeris data-time labels (`toe`
    range, latest `toc`, fetch timestamp) are shown on the clock card and
    above the map. The SPP card refreshes once per second and labels its
    own solve time.
  - GitHub Pages workflow runs hourly (`cron "20 * * * *"`) and on
    `workflow_dispatch`, refreshing `brdc_latest.rnx` before deploying
    (`--allow-stale` keeps the committed copy if upstream is unreachable),
    without committing data churn to git.
- 72 tests.

## 0.10.0

- `rinex.mbt`: RINEX 3.x NAV reader for BDS (`C` records, 8-line records with
  19-character fields and truncated trailing lines): `parse_rinex_nav`,
  `parse_rinex_iono` (BDSA/BDSB Klobuchar coefficients), `civil_to_bdt`
  (floor-division safe for pre-epoch dates), `select_rinex_by_prn`.
  `rinex_sample.mbt` (`sample_rinex_text`) bundles a real IGS BRDC BDS
  excerpt (37 satellites at SOW 432000, 2026-12-18, plus BDSA/BDSB header
  lines), regenerable via `scripts/prepare_rinex_sample.py`.
- Real-broadcast-ephemeris conformance: 185 cases (37 real BDS satellites
  - GEO, IGSO and MEO - x 5 epochs) cross-checked against RTKLIB `eph2pos`:
  worst position difference 1.25e-7 m, velocity 3.0e-4 m/s, clock 0 s.
  Generated by `scripts/rinex_conformance.py` (part of
  `scripts/conformance.sh`, tolerance-checked in CI).
- `health_page.mbt`: subframe 5 almanac health pages 7 (Hea1..19), 8
  (Hea20..30 + WNa + toa2) and 24 (extended Hea31..43 via AmID, table 5-17)
  decode/encode, `hea_b1i_usable`; `almanac.mbt` adds `resolve_wna` and
  `almanac_position_w` (absolute BDT time anchored to WNa).
- `orbit.mbt`: `orbit_class` ("GEO"/"IGSO"/"MEO"); `cmd/rinex` CLI.
- Web demo (`web/`, `cmd/web`, `webapi`): switched to the 37-satellite real
  IGS BRDC BDS constellation (GEO/IGSO/MEO colour legend, real per-frame
  altitudes, IGSO "8" ground tracks); elevation-mask DOP now computed for
  the selected mask (previously GDOP was fixed at 5°); new browser SPP card
  (`spp_json` compiled from MoonBit to JS) comparing Klobuchar-corrected vs
  uncorrected 3D position error on identical synthetic pseudoranges.
- CI: `actions/checkout@v5` (removes Node 20 deprecation warnings); new
  GitHub Pages workflow publishing `web/` to
  <https://yydawx.github.io/moonsat/>.
- 71 tests.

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
