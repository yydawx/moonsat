#!/usr/bin/env python3
"""Verify committed generated *_wbtest.mbt files match committed CSV inputs.

Pure string rendering from committed CSVs (no oracle/libm invocation), so the
comparison is exact across platforms. Catches hand-edited or stale generated
tests before conformance.sh overwrites them.
"""

import contextlib
import difflib
import io
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

import emit_fixture  # noqa: E402
import rinex_conformance  # noqa: E402


def read_text(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def csv_lines(text):
    return [l.strip() for l in text.splitlines() if l.strip() and not l.startswith("#")]


def check_one(label, expected_text, actual_text):
    if expected_text == actual_text:
        print(f"{label}: in sync with committed CSVs")
        return True
    diff = list(difflib.unified_diff(
        actual_text.splitlines(), expected_text.splitlines(),
        fromfile=label + " (committed)", tofile=label + " (regenerated from CSV)",
        lineterm="", n=2,
    ))
    sys.stderr.write("\n".join(diff[:60]) + "\n")
    sys.stderr.write(f"FAIL: {label} is not in sync with committed CSVs\n")
    return False


def main():
    os.chdir(ROOT)
    ok = True

    orig_argv = sys.argv
    buf = io.StringIO()
    try:
        sys.argv = [
            "emit_fixture.py",
            "testdata/conformance_cases.csv",
            "testdata/conformance_expected.csv",
        ]
        with contextlib.redirect_stdout(buf):
            emit_fixture.main()
    finally:
        sys.argv = orig_argv
    ok &= check_one(
        "src/bds/conformance_generated_wbtest.mbt",
        buf.getvalue(),
        read_text("src/bds/conformance_generated_wbtest.mbt"),
    )

    case_lines = csv_lines(read_text("testdata/rinex_oracle_cases.csv"))
    exp_lines = csv_lines(read_text("testdata/rinex_oracle_expected.csv"))
    rnx_src = rinex_conformance.render_test_source(case_lines, exp_lines)
    ok &= check_one(
        "src/bds/rinex_real_generated_wbtest.mbt",
        rnx_src,
        read_text("src/bds/rinex_real_generated_wbtest.mbt"),
    )

    if not ok:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
