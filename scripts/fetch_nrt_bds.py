#!/usr/bin/env python3
"""Fetch near-real-time BDS broadcast ephemerides from BKG's IGS nrt feed.

BKG serves per-station hourly RINEX files under
  https://igs.bkg.bund.de/root_ftp/IGS/nrt/<doy>/<HH>/
Named `<STA>_R_YYYYDDDHHMM_01H_CN.rnx.gz` (BDS-only). A single station only
logs satellites above its own horizon, so we merge several consecutive
hours (newest first) and keep, for each PRN, the record with the latest
BDT clock epoch - the same principle as IGS MergeMN.

Outputs:
  <out>/brdc_latest.rnx   normalized RINEX 3 BDS text (same-origin for Pages)
  <out>/brdc_meta.js      window.BRDC_META = {...} with data-time labels

With --allow-stale, a network failure leaves existing files untouched and
exits 0 (so GitHub Pages deployment never breaks on an upstream outage).
"""

import concurrent.futures
import datetime as dt
import gzip
import json
import os
import re
import sys
import urllib.request

BDT_EPOCH = dt.datetime(2006, 1, 1)
MAX_TOE_AGE_S = 21600  # |toe - now| <= 6 h (BDS GEO ephemeris updates every ~4-6 h)
NRT_ROOT = "https://igs.bkg.bund.de/root_ftp/IGS/nrt"
UTC = dt.timezone.utc


def bdt_of(rec):
    """BDT clock epoch in seconds since BDT epoch from line 0 timestamp."""
    l = rec[0]
    parts = l[3:23].split()
    y, mo, d = int(parts[0]), int(parts[1]), int(parts[2])
    h, mi, s = int(float(parts[3])), int(parts[4]), int(float(parts[5]))
    delta = dt.datetime(y, mo, d, h, mi, int(s)) - BDT_EPOCH
    secs = int(delta.total_seconds())
    week, sow = divmod(secs, 604800)
    return week * 604800 + sow, week, sow


def week_toe_abs(rec):
    abs_s, week, _ = bdt_of(rec)
    toe_s = float(rec[3][4:23].strip().replace("D", "E"))
    return week * 604800 + toe_s


def fmt_bdt_from_abs(abs_s):
    t = BDT_EPOCH + dt.timedelta(seconds=int(round(abs_s)))
    return t.strftime("%Y-%m-%d %H:%M")


def is_valid_record(rec):
    if len(rec) != 8:
        return False
    l0 = rec[0]
    if len(l0) < 23 or not l0.startswith("C"):
        return False
    try:
        int(l0[1:3].strip())
    except ValueError:
        return False
    for k in range(1, 8):
        nl = rec[k]
        if nl.startswith(("G", "R", "E", "S", "C")):
            return False
    # Every non-blank 19-char numeric field must parse as a float.
    fields = []
    for c in range(3):
        fields.append(l0[23 + 19 * c:23 + 19 * (c + 1)])
    for li in range(1, 7):
        for ci in range(4):
            fields.append(rec[li][4 + 19 * ci:4 + 19 * (ci + 1)])
    for li in (7,):
        for ci in range(2):
            fields.append(rec[li][4 + 19 * ci:4 + 19 * (ci + 1)])
    try:
        for f in fields:
            s = f.strip().replace("D", "E").replace("d", "e")
            if s:
                float(s)
    except ValueError:
        return False
    try:
        sqrt_a = float(rec[2][61:80].strip().replace("D", "E"))
    except ValueError:
        return False
    return sqrt_a > 0.0


def parse_iono4(l):
    vals = []
    for i in range(4):
        s = l[5 + 12 * i:17 + 12 * i].strip().replace("D", "E").replace("e", "E")
        try:
            vals.append(float(s))
        except ValueError:
            return None
    return vals


def good_alpha(l):
    v = parse_iono4(l)
    return v is not None and any(x != 0.0 for x in v) and all(abs(x) < 1e-4 for x in v)


def good_beta(l):
    v = parse_iono4(l)
    return v is not None and any(x != 0.0 for x in v) and all(abs(x) < 1e8 for x in v)


def fetch_one(url):
    try:
        raw = urllib.request.urlopen(url, timeout=25).read()
        text = gzip.decompress(raw).decode("utf-8", errors="replace")
        return url, text
    except Exception:
        return url, None


def scan_hour(doy, hour):
    url = f"{NRT_ROOT}/{doy:03d}/{hour:02d}/"
    try:
        html = urllib.request.urlopen(url, timeout=15).read().decode("utf-8", errors="replace")
    except Exception:
        return []
    cn = set(re.findall(r'href="([^"]+_CN\.rnx\.gz)"', html))
    mn = set(re.findall(r'href="([^"]+_MN\.rnx\.gz)"', html))
    names = sorted(cn | (mn - cn))
    return [(url + n, n) for n in names]


def main():
    args = sys.argv[1:]
    out_dir = "web"
    allow_stale = "--allow-stale" in args
    if "--out-dir" in args:
        out_dir = args[args.index("--out-dir") + 1]
    rnx_path = os.path.join(out_dir, "brdc_latest.rnx")
    meta_path = os.path.join(out_dir, "brdc_meta.js")

    now = dt.datetime.now(UTC).replace(minute=0, second=0, microsecond=0)
    # Latest hour that has just ended is now - 1h.
    hours = []
    for back in range(1, 6):
        t = now - dt.timedelta(hours=back)
        doy = int(t.strftime("%j"))
        hours.append((doy, t.hour, t))

    merged = {}
    iono_a = iono_b = None
    used_sources = []
    files_ok = 0

    for doy, hour, t in hours[:4]:
        entries = scan_hour(doy, hour)
        if not entries:
            continue
        batch = []
        with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
            for u, text in ex.map(lambda e: fetch_one(e[0]), entries):
                if text is None:
                    continue
                files_ok += 1
                lines = text.splitlines()
                hdr_idx = None
                for k, l in enumerate(lines):
                    if "END OF HEADER" in l:
                        hdr_idx = k
                        break
                if hdr_idx is None:
                    continue
                for l in lines[:hdr_idx]:
                    if iono_a is None and l.startswith("BDSA") and good_alpha(l):
                        iono_a = l
                    if iono_b is None and l.startswith("BDSB") and good_beta(l):
                        iono_b = l
                i = hdr_idx + 1
                while i < len(lines):
                    l = lines[i]
                    if l.startswith("C") and len(l) >= 23:
                        rec = lines[i:i + 8]
                        if is_valid_record(rec):
                            batch.append(rec)
                            i += 8
                            continue
                    i += 1
        if batch:
            used_sources.append(f"{doy:03d}/{hour:02d}")
            for rec in batch:
                prn = int(rec[0][1:3].strip())
                abs_s, _, _ = bdt_of(rec)
                if prn not in merged or abs_s > merged[prn][0]:
                    merged[prn] = (abs_s, rec)
        cur_bdt = (dt.datetime.now(UTC).replace(tzinfo=None) - BDT_EPOCH).total_seconds() + 4.0
        fresh_prns = [
            p for p, (abs_s, rec) in merged.items()
            if abs(week_toe_abs(rec) - cur_bdt) <= MAX_TOE_AGE_S
        ]
        n_geo = sum(1 for p in fresh_prns if p <= 5 or 59 <= p <= 63)
        if len(fresh_prns) >= 25 and n_geo >= 3 and len(used_sources) >= 2:
            break

    if len(merged) < 10:
        msg = f"nrt merge produced too few PRNs ({len(merged)})"
        if allow_stale and os.path.exists(rnx_path) and os.path.exists(meta_path):
            print("WARN: " + msg + "; keeping existing files", file=sys.stderr)
            return
        raise SystemExit(msg)

    def hdr_line(body, label):
        return body[:60].ljust(60) + label

    header = [
        hdr_line("     3.04           N: GNSS NAV DATA".ljust(40) + "C", "RINEX VERSION / TYPE"),
        hdr_line("moonsat fetch_nrt_bds.py   BKG IGS nrt hourly merge", "PGM / RUN BY / DATE"),
    ]
    if iono_a:
        header.append(iono_a[:80])
    if iono_b:
        header.append(iono_b[:80])
    header.append(hdr_line("", "END OF HEADER"))

    cur_bdt = (dt.datetime.now(UTC).replace(tzinfo=None) - BDT_EPOCH).total_seconds() + 4.0
    fresh = []
    dropped = 0
    for prn in sorted(merged):
        rec = merged[prn][1]
        if abs(week_toe_abs(rec) - cur_bdt) > MAX_TOE_AGE_S:
            dropped += 1
            continue
        fresh.append((prn, rec))
    if len(fresh) < 10:
        msg = f"only {len(fresh)} fresh BDS ephemerides after age filter"
        if allow_stale and os.path.exists(rnx_path) and os.path.exists(meta_path):
            print("WARN: " + msg + "; keeping existing files", file=sys.stderr)
            return
        raise SystemExit(msg)

    out_recs = []
    tocs = []
    toes = []
    for prn, r_orig in fresh:
        rec = list(r_orig)
        rec[0] = f"C{prn:02d}" + rec[0][3:]
        out_recs.extend(r[:80] for r in rec)
        abs_s, week, sow = bdt_of(rec)
        toe_s = float(rec[3][4:23].strip().replace("D", "E"))
        tocs.append(abs_s)
        toes.append(week * 604800 + int(round(toe_s)))

    rnx_text = "\n".join(header + out_recs) + "\n"
    os.makedirs(out_dir, exist_ok=True)
    open(rnx_path, "w", encoding="utf-8").write(rnx_text)

    prns = [p for p, _ in fresh]
    n_geo = sum(1 for p in prns if p <= 5 or 59 <= p <= 63)
    toe_min_bdt = fmt_bdt_from_abs(min(toes))
    toe_max_bdt = fmt_bdt_from_abs(max(toes))
    toc_max_bdt = fmt_bdt_from_abs(max(tocs))
    fetched_at = dt.datetime.now(UTC).strftime("%Y-%m-%d %H:%M:%S")
    meta = {
        "source": "BKG IGS nrt hourly multi-station merge",
        "sourceHours": used_sources,
        "sourceUrl": f"{NRT_ROOT}/",
        "fetchedAtUtc": fetched_at,
        "prnCount": len(prns),
        "recordCount": len(prns),
        "filesMerged": files_ok,
        "droppedStale": dropped,
        "maxToeAgeHours": 6,
        "toeMinBdt": toe_min_bdt,
        "toeMaxBdt": toe_max_bdt,
        "tocMaxBdt": toc_max_bdt,
        "dataTimeLabel": f"轨道参考历元 toe {toe_min_bdt} ~ {toe_max_bdt} BDT",
    }
    with open(meta_path, "w", encoding="utf-8") as f:
        f.write("window.BRDC_META=" + json.dumps(meta, ensure_ascii=False) + ";\n")

    print(f"nrt merge OK: {len(prns)} fresh PRNs ({n_geo} GEO), dropped {dropped} stale, toc latest {toc_max_bdt} BDT, "
          f"toe range {toe_min_bdt} .. {toe_max_bdt} BDT, from hours {used_sources}, {files_ok} files")


if __name__ == "__main__":
    main()
