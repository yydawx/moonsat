# RTKLIB reference oracle

`ref.c` contains a minimally adapted fork of `eph2pos()` from
[RTKLIB](https://github.com/tomojitakasu/RTKLIB) (`src/ephemeris.c`), used
exclusively to generate and verify conformance fixtures for the MoonBit
implementation.

- Upstream: RTKLIB, Copyright (c) 2007-2021, T. Takasu
- License: BSD 2-Clause (see `LICENSE.rtklib`)
- Upstream version note: extracted from upstream master (`eph2pos` GEO rule
  `prn <= 5`); the historical extraction did not record a commit hash. Note
  that upstream's `rtklib_2.4.3` release branch already applies GEO rotation
  to `prn <= 5 || prn >= 59`.
- Adaptations (marked `[moonsat]` in source):
  - BDS-only system selection (`prn <= 5` GEO rule as in upstream master),
    variance output dropped, minimal standalone types, times as plain double
    seconds (`toe`/`toes`/`toc` in caller-supplied BDT SOW base);
  - `RTOL_KEPLER` set to `1E-12` (shared with the MoonBit library's
    `rtol_kepler`; upstream master uses `1E-14` and `rtklib_2.4.3` uses
    `1E-13` — differential tests share this tolerance by design);
  - non-positive `A` or non-converged Kepler solve (>= 30 iterations) returns
    zeroed position and clock deterministically instead of leaving `rs`
    unspecified. Shared zero outputs on non-convergence are an explicit
    boundary convention, not independent cross-validation of overflow cases.
- C oracle itself does not half-week-normalise `tk`/`tck`; conformance cases
  stay within ±1800 s (synthetic) or ±3600 s (real BRDC) of `toe`/`toc`, while
  MoonBit's ICD modulo-week normalisation is inert there.

Do not use this directory as production code; it is a test oracle.
