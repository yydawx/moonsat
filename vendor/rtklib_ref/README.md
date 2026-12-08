# RTKLIB reference oracle

`ref.c` contains a minimally adapted fork of `eph2pos()` from
[RTKLIB](https://github.com/tomojitakasu/RTKLIB) (`src/ephemeris.c`), used
exclusively to generate and verify conformance fixtures for the MoonBit
implementation.

- Upstream: RTKLIB, Copyright (c) 2007-2021, T. Takasu
- License: BSD 2-Clause (see `LICENSE.rtklib`)
- Adaptations (marked `[moonsat]` in source): BDS-only system selection,
  variance output dropped, standalone type definitions

Do not use this directory as production code; it is a test oracle.
