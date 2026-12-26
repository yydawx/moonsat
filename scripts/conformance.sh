#!/usr/bin/env bash
# Regenerate conformance fixtures from the RTKLIB oracle and run moon test.
set -euo pipefail
cd "$(dirname "$0")/.."

CC="${CC:-cc}"
if command -v moon >/dev/null 2>&1; then
  MOON="${MOON:-moon}"
else
  MOON="${MOON:-$HOME/.moon/bin/moon}"
fi

mkdir -p build

echo "== gen cases =="
python3 scripts/gen_cases.py > testdata/conformance_cases.csv

echo "== build oracle =="
"$CC" -O2 -std=c99 -Wall -Wextra -o build/ref_oracle \
  vendor/rtklib_ref/ref.c vendor/rtklib_ref/ref_main.c -lm

echo "== run oracle =="
build/ref_oracle < testdata/conformance_cases.csv > testdata/conformance_expected.csv

echo "== emit fixture =="
python3 scripts/emit_fixture.py \
  testdata/conformance_cases.csv testdata/conformance_expected.csv \
  > src/bds/conformance_generated_wbtest.mbt

echo "== real BRDC RINEX fixture =="
python3 scripts/rinex_conformance.py testdata/rinex_bds_sample.rnx build/ref_oracle

echo "== moon test =="
"$MOON" test
