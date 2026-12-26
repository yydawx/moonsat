#!/usr/bin/env python3
"""Compare two oracle expectation CSVs within numerical tolerance.

The C oracle calls the platform libm, whose trig functions differ between
glibc and macOS at the ulp level, so byte-identical regeneration is only
expected on the fixture-generation platform. In CI we instead verify that
regenerated expectations stay within tight numerical tolerances.

Usage: check_reproducible.py <expected_a.csv> <expected_b.csv>
Columns: x, y, z, vx, vy, vz, clock_bias, clock_drift
"""

import math
import sys

TOLS = [
    1e-4,   # x (m)
    1e-4,   # y (m)
    1e-4,   # z (m)
    1e-2,   # vx (m/s)
    1e-2,   # vy (m/s)
    1e-2,   # vz (m/s)
    1e-12,  # clock bias (s)
    1e-12,  # clock drift (s/s)
]


def rows(path):
    out = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            out.append([float(x) for x in line.split(",")])
    return out


def main():
    a_path, b_path = sys.argv[1], sys.argv[2]
    a, b = rows(a_path), rows(b_path)
    for label, table in (("a", a), ("b", b)):
        for i, r in enumerate(table):
            if len(r) != len(TOLS):
                raise SystemExit(f"{label} row {i}: unexpected column count")
            if not all(math.isfinite(v) for v in r):
                raise SystemExit(f"{label} row {i}: non-finite value {r}")
    if len(a) != len(b):
        raise SystemExit(f"row count mismatch: {len(a)} vs {len(b)}")
    worst = [0.0] * len(TOLS)
    for i, (ra, rb) in enumerate(zip(a, b)):
        if len(ra) != len(TOLS) or len(rb) != len(TOLS):
            raise SystemExit(f"row {i}: unexpected column count")
        for j, (va, vb) in enumerate(zip(ra, rb)):
            d = abs(va - vb)
            if not math.isfinite(d) or d > TOLS[j]:
                raise SystemExit(
                    f"row {i} col {j}: non-finite or out-of-tolerance |{va} - {vb}| = {d} > tol {TOLS[j]}"
                )
            if d > worst[j]:
                worst[j] = d
    print(
        "reproducible within tolerance; worst deltas: "
        + ", ".join(f"{w:.3g}" for w in worst)
    )


if __name__ == "__main__":
    main()
