#!/usr/bin/env python3
"""Offline unit tests for fetch_nrt_bds.py (no network access required)."""

import datetime as dt
import json
import os
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

import fetch_nrt_bds as m  # noqa: E402


def read_text(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def write_text(path, text):
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


def iono_test_line(label, vals, tag):
    line = label.ljust(5) + "".join(v.rjust(12) for v in vals) + " " + tag
    return line.ljust(80)


def sample_record():
    lines = read_text(os.path.join(ROOT, "testdata", "rinex_bds_sample.rnx")).splitlines()
    for i, l in enumerate(lines):
        if l.startswith("C"):
            return lines[i:i + 8]
    raise AssertionError("no BDS record in sample fixture")


def set19(line, start, val):
    return line[:start] + val.rjust(19) + line[start + 19:]


class TestFetchNrtBds(unittest.TestCase):
    def test_baseline_sample_record_valid(self):
        self.assertTrue(m.is_valid_record(sample_record()))

    def test_invalid_calendar_dates_rejected_without_raising(self):
        for epoch in ("C01 2026 13 40 00 00 00", "C01 2026 02 30 00 00 00", "C01 2026 12 18 25 00 00"):
            rec = sample_record()
            rec[0] = epoch + rec[0][23:]
            self.assertFalse(m.is_valid_record(rec), epoch)
            with self.assertRaises(ValueError):
                m.bdt_of(rec)

    def test_nonfinite_and_unphysical_fields_rejected(self):
        rec = sample_record()
        rec[3] = set19(rec[3], 4, "NaN")
        self.assertFalse(m.is_valid_record(rec))
        with self.assertRaises(ValueError):
            m.week_toe_abs(rec)
        for v in ("NaN", "1.0", "Infinity"):
            rec = sample_record()
            rec[2] = set19(rec[2], 61, v)
            self.assertFalse(m.is_valid_record(rec), v)
        rec = sample_record()
        rec[0] = set19(rec[0], 23, "Infinity")
        self.assertFalse(m.is_valid_record(rec))
        for v in ("-0.01", "0.8"):
            rec = sample_record()
            rec[2] = set19(rec[2], 23, v)
            self.assertFalse(m.is_valid_record(rec), v)

    def test_prn_range_and_continuation_prefix(self):
        for prefix in ("C00", "C64", "C-1"):
            rec = sample_record()
            rec[0] = prefix + rec[0][3:]
            self.assertFalse(m.is_valid_record(rec), prefix)
        rec = sample_record()
        rec[3] = "J01" + rec[3][3:]
        self.assertFalse(m.is_valid_record(rec))
        rec = sample_record()
        rec[2] = "G01" + rec[2][3:]
        self.assertFalse(m.is_valid_record(rec))
        self.assertFalse(m.is_valid_record(sample_record()[:4]))

    def test_week_toe_abs_cross_week_both_directions(self):
        rec = sample_record()
        rec[0] = "C01 2026 12 20 00 00 05" + rec[0][23:]
        rec[3] = set19(rec[3], 4, "604700.0")
        self.assertTrue(m.is_valid_record(rec))
        abs_clk, _w, _s = m.bdt_of(rec)
        self.assertAlmostEqual(m.week_toe_abs(rec), abs_clk - 105.0, places=6)

        rec2 = sample_record()
        rec2[0] = "C01 2026 12 19 23 59 55" + rec2[0][23:]
        rec2[3] = set19(rec2[3], 4, "100.0")
        self.assertTrue(m.is_valid_record(rec2))
        abs_clk2, _w2, _s2 = m.bdt_of(rec2)
        self.assertAlmostEqual(m.week_toe_abs(rec2), abs_clk2 + 105.0, places=6)

    def test_iono_pairing_never_mixes_tags(self):
        a_w = iono_test_line("BDSA", ["1.0D-08", "0.0D+00", "0.0D+00", "0.0D+00"], "W 02")
        b_w = iono_test_line("BDSB", ["1.0D+05", "0.0D+00", "0.0D+00", "0.0D+00"], "W 02")
        b_m = iono_test_line("BDSB", ["2.0D+05", "0.0D+00", "0.0D+00", "0.0D+00"], "M 05")
        self.assertEqual(m.pick_iono_lines({"W 02": a_w}, {"M 05": b_m}), (None, None))
        self.assertEqual(m.pick_iono_lines({"W 02": a_w}, {"W 02": b_w}), (a_w, b_w))
        self.assertEqual(m.pick_iono_lines({"": a_w[:53]}, {"": b_w[:53]}), (a_w[:53], b_w[:53]))

    def test_iono_lowercase_d_and_nonfinite(self):
        l_ok = iono_test_line("BDSA", ["1.0d-08", "2.0d-08", "3.0D-08", "4.0D-08"], "W 02")
        vals = m.parse_iono4(l_ok)
        self.assertIsNotNone(vals)
        self.assertAlmostEqual(vals[0], 1.0e-8, places=20)
        self.assertTrue(m.good_alpha(l_ok))
        l_nan = iono_test_line("BDSA", ["NaN", "2.0D-08", "3.0D-08", "4.0D-08"], "W 02")
        self.assertIsNone(m.parse_iono4(l_nan))
        self.assertFalse(m.good_alpha(l_nan))

    def test_station_file_selection_prefers_cn_and_blocks_traversal(self):
        html = """
        <a href="ABCD_R_20263590000_01H_CN.rnx.gz">cn</a>
        <a href="ABCD_R_20263590000_01H_MN.rnx.gz">mn</a>
        <a href="ABCD_R_20263590030_01H_MN.rnx.gz">mn2</a>
        <a href="EFGH_R_20263590000_01H_MN.rnx.gz">only mn</a>
        <a href="../evil_R_20263590000_01H_CN.rnx.gz">evil</a>
        <a href="https://evil.example/x_CN.rnx.gz">abs</a>
        """
        names = m.select_station_files(html)
        self.assertEqual(len(names), 2)
        self.assertTrue(any(n.startswith("ABCD") and n.endswith("_CN.rnx.gz") for n in names))
        self.assertTrue(any(n.startswith("EFGH") and n.endswith("_MN.rnx.gz") for n in names))
        for n in names:
            self.assertNotIn("..", n)
            self.assertNotIn("/", n)

    def test_merge_health_thresholds_consistent(self):
        self.assertFalse(m.merge_is_healthy(list(range(1, 25))))
        no_geo = list(range(20, 45))
        self.assertFalse(m.merge_is_healthy(no_geo))
        ok = [1, 2, 3] + list(range(10, 32))
        self.assertTrue(m.merge_is_healthy(ok))

    def _run_main(self, fetch_fn, extra_args):
        orig_scan, orig_fetch, orig_argv = m.scan_hour, m.fetch_one, sys.argv
        try:
            m.scan_hour = lambda doy, hour: [("https://example.invalid/fake.rnx.gz", "fake.rnx.gz")]
            m.fetch_one = fetch_fn
            sys.argv = ["fetch_nrt_bds.py"] + extra_args
            m.main()
        finally:
            m.scan_hour, m.fetch_one, sys.argv = orig_scan, orig_fetch, orig_argv

    def test_allow_stale_survives_poison_upstream_and_keeps_snapshot(self):
        hdr = "     3.04           N: GNSS NAV DATA    C                   RINEX VERSION / TYPE\n"
        hdr += iono_test_line("BDSA", ["1.0D-08", "0.0D+00", "0.0D+00", "0.0D+00"], "W 02") + "\n"
        hdr += "                                                            END OF HEADER\n"
        r_bad_date = sample_record()
        r_bad_date[0] = "C02 2026 13 40 99 99 99" + r_bad_date[0][23:]
        r_nan_toe = sample_record()
        r_nan_toe[0] = "C03" + r_nan_toe[0][3:]
        r_nan_toe[3] = set19(r_nan_toe[3], 4, "NaN")
        text = hdr + "\n".join(r_bad_date + r_nan_toe) + "\n"
        with tempfile.TemporaryDirectory() as d:
            rnx_p = os.path.join(d, "brdc_latest.rnx")
            meta_p = os.path.join(d, "brdc_meta.js")
            write_text(rnx_p, "OLD_SNAPSHOT_RNX")
            write_text(meta_p, "OLD_SNAPSHOT_META")
            self._run_main(lambda u: (u, text), ["--allow-stale", "--out-dir", d])
            self.assertEqual(read_text(rnx_p), "OLD_SNAPSHOT_RNX")
            self.assertEqual(read_text(meta_p), "OLD_SNAPSHOT_META")

    def test_main_happy_path_offline_outputs_matched_iono_and_valid_records(self):
        now_bdt = (dt.datetime.now(dt.timezone.utc).replace(tzinfo=None) + dt.timedelta(seconds=4))
        epoch_str = now_bdt.strftime("%Y %m %d %H %M %S")
        parts = epoch_str.split()
        dt_epoch = dt.datetime(*[int(x) for x in parts])
        sow_now = int((dt_epoch - m.BDT_EPOCH).total_seconds()) % 604800
        a_orphan = iono_test_line("BDSA", ["9.9D-08", "0.0D+00", "0.0D+00", "0.0D+00"], "M 05")
        a_w = iono_test_line("BDSA", ["2.0D-08", "0.0D+00", "0.0D+00", "0.0D+00"], "W 02")
        b_w = iono_test_line("BDSB", ["1.2D+05", "0.0D+00", "0.0D+00", "0.0D+00"], "W 02")
        hdr = ("     3.04           N: GNSS NAV DATA    C                   RINEX VERSION / TYPE\n" +
               a_orphan + "\n" + a_w + "\n" + b_w + "\n" +
               "                                                            END OF HEADER\n")
        all_lines = []
        prns = [1, 2, 3, 4] + list(range(10, 36))
        for prn in prns:
            rec = sample_record()
            rec[0] = f"C{prn:02d} " + epoch_str + rec[0][23:]
            rec[3] = set19(rec[3], 4, f"{sow_now:.1f}")
            self.assertTrue(m.is_valid_record(rec), f"generated rec {prn} invalid")
            all_lines.extend(rec)
        text = hdr + "\n".join(all_lines) + "\n"
        with tempfile.TemporaryDirectory() as d:
            self._run_main(lambda u: (u, text), ["--out-dir", d])
            out_lines = read_text(os.path.join(d, "brdc_latest.rnx")).splitlines()
            iono_a = [l for l in out_lines if l.startswith("BDSA")]
            iono_b = [l for l in out_lines if l.startswith("BDSB")]
            self.assertEqual(len(iono_a), 1)
            self.assertEqual(len(iono_b), 1)
            self.assertEqual(iono_a[0][53:60].strip(), "W 02")
            self.assertEqual(iono_b[0][53:60].strip(), "W 02")
            out_recs = [out_lines[i:i + 8] for i, l in enumerate(out_lines) if l.startswith("C")]
            self.assertEqual(len(out_recs), len(prns))
            self.assertTrue(all(m.is_valid_record(r) for r in out_recs))
            meta_js = read_text(os.path.join(d, "brdc_meta.js"))
            meta = json.loads(meta_js.strip()[len("window.BRDC_META="):].rstrip(";"))
            self.assertEqual(meta["prnCount"], len(prns))


if __name__ == "__main__":
    unittest.main()
