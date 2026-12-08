#!/usr/bin/env python3
"""Generate seeded, physically plausible BDS ephemeris cases (CSV stdout).

Columns:
  prn,toe,toes,toc,a,e,i0,omega0,omega,m0,delta_n,omega_dot,i_dot,
  cuc,cus,crc,crs,cic,cis,af0,af1,af2,t
"""

import math
import random

SEED = 20261208
EPOCH_OFFSETS = (-1800.0, -900.0, 0.0, 900.0, 1800.0)

COLS = [
    "prn", "toe", "toes", "toc", "a", "e", "i0", "omega0", "omega", "m0",
    "delta_n", "omega_dot", "i_dot", "cuc", "cus", "crc", "crs", "cic", "cis",
    "af0", "af1", "af2",
]


def gen_sat(rng, prn):
    if prn <= 5:  # GEO
        a = 42164.0e3 + rng.uniform(-1e4, 1e4)
        e = rng.uniform(1e-6, 3e-3)
        i0 = rng.uniform(0.0, 0.02)
    elif prn <= 10:  # IGSO
        a = 42164.0e3 + rng.uniform(-1e4, 1e4)
        e = rng.uniform(1e-4, 1e-2)
        i0 = 0.9599 + rng.uniform(-0.01, 0.01)
    else:  # MEO
        a = 27906.1e3 + rng.uniform(-1e4, 1e4)
        e = rng.uniform(1e-4, 1.5e-2)
        i0 = 0.9599 + rng.uniform(-0.01, 0.01)
    two_pi = 2.0 * math.pi
    toe = float(rng.randrange(0, 604800 - 7200, 60))
    return {
        "prn": prn,
        "toe": toe,
        "toes": toe,
        "toc": toe + rng.uniform(-120.0, 120.0),
        "a": a,
        "e": e,
        "i0": i0,
        "omega0": rng.uniform(0.0, two_pi),
        "omega": rng.uniform(0.0, two_pi),
        "m0": rng.uniform(0.0, two_pi),
        "delta_n": rng.uniform(-2e-9, 2e-9),
        "omega_dot": rng.uniform(-3e-9, -2e-9),
        "i_dot": rng.uniform(-2e-10, 2e-10),
        "cuc": rng.uniform(-2e-5, 2e-5),
        "cus": rng.uniform(-2e-5, 2e-5),
        "crc": rng.uniform(-300.0, 300.0),
        "crs": rng.uniform(-300.0, 300.0),
        "cic": rng.uniform(-2e-5, 2e-5),
        "cis": rng.uniform(-2e-5, 2e-5),
        "af0": rng.uniform(-2e-4, 2e-4),
        "af1": rng.uniform(-2e-12, 2e-12),
        "af2": rng.uniform(-1e-19, 1e-19),
    }


def fmt(v):
    if isinstance(v, int):
        return str(v)
    return repr(float(v))


def main():
    rng = random.Random(SEED)
    print(f"# moonsat conformance cases, seed={SEED}")
    print("# " + ",".join(COLS + ["t"]))
    for prn in range(1, 21):
        p = gen_sat(rng, prn)
        for off in EPOCH_OFFSETS:
            row = [p[c] for c in COLS] + [p["toe"] + off]
            print(",".join(fmt(v) for v in row))


if __name__ == "__main__":
    main()
