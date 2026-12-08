# moonsat

**BDS (北斗) broadcast ephemeris and orbit computation — in pure MoonBit.**

`moonsat` takes BDS broadcast ephemeris parameters and computes satellite
ECEF position, velocity and clock state, with results verified **value-for-value
against RTKLIB** in a seeded differential conformance suite.

> 中文摘要：输入北斗星历参数（或后续的 B1I 导航电文），输出卫星 ECEF
> 位置/速度/钟差。与 RTKLIB 做差分对拍，100 个种子化用例最差位置误差
> 3.0e-7 m。纯 MoonBit 实现，零依赖（仅用标准库）。

## Status

| Milestone | Content | Status |
|---|---|---|
| M0 | Broadcast ephemeris → position / velocity / clock (RTKLIB-conformant) | ✅ |
| M1 | B1I D1 navigation decoding: preamble sync, BCH(15,11) + interleaving, field extraction, encoder round-trip | ✅ |
| M2 | Visibility / GDOP and sub-satellite track SVG demo | planned |
| M3 | Real captured B1I bit-stream fixtures; D2 (GEO) message decoding | planned |

## Conformance

The oracle is a minimally adapted fork of RTKLIB `eph2pos()`
([vendor/rtklib_ref](vendor/rtklib_ref), BSD-2-Clause). Fixtures are
regenerated deterministically (seed `20261208`, 20 satellites × 5 epochs):

```
worst |Δposition| = 3.0e-7 m
worst |Δvelocity| = 3.2e-4 m/s   (forward-difference scheme amplifies ulp noise)
worst |Δclock|    = 0 s
```

See [docs/conformance.md](docs/conformance.md) for methodology, tolerances and
how to regenerate.

## Quick start

```bash
# requires MoonBit CLI (https://cli.moonbitlang.com/install/unix.sh)
moon test                 # unit tests + conformance suite
./scripts/conformance.sh  # regenerate fixtures from the C oracle, then test
```

```moonbit
let eph : Ephemeris = {
  prn: 11, a: 27906.1e3, ecc: 0.0002, i0: 0.96, omega0: 1.2, omega: 0.5,
  m0: 0.3, delta_n: 1e-10, omega_dot: -2.6e-9, i_dot: 1e-11,
  cuc: 1e-6, cus: 1e-6, crc: 200.0, crs: 200.0, cic: 1e-6, cis: 1e-6,
  toe: 3600.0, toes: 3600.0, toc: 3600.0, af0: 1e-5, af1: 0.0, af2: 0.0,
}
let st = satellite_state(eph, 3600.0)   // ECEF m / m/s / s
```

D1 navigation message decoding (subframe level):

```moonbit
let msg = decode_d1(sf1_bits, sf2_bits, sf3_bits, prn=11)  // Result[D1Message, D1Error]
let eph = msg.to_ephemeris()                                // ICD scale factors applied
// or scan a raw stream for preambles first:
let subframes = split_subframes(raw_bits)
```

> `Ephemeris::a` is the semi-major axis in metres. The transmitted `sqrtA`
> field must be squared before filling it (matching RTKLIB's convention).

## Scope and non-goals

- Scope: BDS broadcast ephemeris orbit/clock model, B1I D1 message decoding.
- GEO satellites follow the ICD special rotation (PRN 1..5, same rule as
  RTKLIB).
- Non-goals: precise products (IGS/PPP), RTK positioning, other constellations
  (helpers are constellation-agnostic but only BDS constants are wired up).

## Roadmap details

See [docs/design.md](docs/design.md) for architecture, the M1 frame-decoding
plan (D1 superframe/mainframe/subframe/word layout per the public B1I ICD), and
the demo plan.

## License and attribution

- This project: Apache-2.0.
- `vendor/rtklib_ref`: fork of RTKLIB `eph2pos()`, BSD-2-Clause,
  Copyright (c) 2007-2021 T. Takasu. See
  [vendor/rtklib_ref/LICENSE.rtklib](vendor/rtklib_ref/LICENSE.rtklib).

## References

- BDS B1I SIS ICD: <http://www.beidou.gov.cn/xt/gfxz/201902/P020190227592987952674.pdf>
- RTKLIB: <https://github.com/tomojitakasu/RTKLIB>
