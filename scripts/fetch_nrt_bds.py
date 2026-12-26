#!/usr/bin/env python3
"""Fetch near-real-time BDS broadcast ephemerides from BKG's IGS nrt feed.

BKG serves per-station hourly RINEX files under
  https://igs.bkg.bund.de/root_ftp/IGS/nrt/<doy>/<HH>/
Named `<STA>_R_YYYYDDDHHMM_01H_CN.rnx.gz` (BDS-only) or `..._MN.rnx.gz` (multi-GNSS).
A single station only logs satellites above its own horizon, so we merge
several consecutive hours (newest first) and keep, for each PRN, the record
with the latest BDT clock epoch - the same principle as IGS MergeMN.

Outputs:
  <out>/brdc_latest.rnx   normalized RINEX 3 BDS text (same-origin for Pages)
  <out>/brdc_meta.js      window.BRDC_META = {...} with data-time labels

With --allow-stale, network failure, invalid upstream data or an incomplete
merge (< MIN_FRESH_PRNS fresh PRNs or < MIN_GEO_PRNS GEO) leaves existing files
untouched and exits 0 (so GitHub Pages deployment never breaks or degrades on
an upstream outage).
"""

import concurrent.futures
import datetime as dt
import gzip
import json
import math
import os
import re
import sys
import urllib.request
from urllib.parse import urljoin

BDT_EPOCH = dt.datetime(2006, 1, 1)
MAX_TOE_AGE_S = 21600  # |toe - now| <= 6 h (BDS GEO ephemeris updates every ~4-6 h)
MIN_FRESH_PRNS = 25
MIN_GEO_PRNS = 3
MAX_HTML_BYTES = 4 * 1024 * 1024
MAX_GZ_BYTES = 16 * 1024 * 1024
MAX_TEXT_CHARS = 128 * 1024 * 1024
NRT_ROOT = "https://igs.bkg.bund.de/root_ftp/IGS/nrt"
UTC = dt.timezone.utc


def bdt_of(rec):
    """BDT clock epoch in seconds since BDT epoch from line 0 timestamp."""
    l = rec[0]
    parts = l[3:23].split()
    if len(parts) != 6:
        raise ValueError(f"bad epoch field count: {parts}")
    y, mo, d = int(parts[0]), int(parts[1]), int(parts[2])
    h, mi = int(parts[3]), int(parts[4])
    s_f = float(parts[5])
    if not math.isfinite(s_f):
        raise ValueError("non-finite epoch second")
    s = int(s_f)
    epoch = dt.datetime(y, mo, d, h, mi, s)  # raises ValueError on bad calendar
    delta = epoch - BDT_EPOCH
    secs = int(delta.total_seconds())
    week, sow = divmod(secs, 604800)
    return week * 604800 + sow, week, sow


def week_toe_abs(rec):
    """Absolute BDT toe anchored to the record's clock week via half-week wrap."""
    abs_s, _week, sow_clk = bdt_of(rec)
    toe_s = float(rec[3][4:23].strip().replace("D", "E").replace("d", "e"))
    if not math.isfinite(toe_s):
        raise ValueError("non-finite toe")
    d = (toe_s - sow_clk + 302400.0) % 604800.0 - 302400.0
    return abs_s + d


def fmt_bdt_from_abs(abs_s):
    t = BDT_EPOCH + dt.timedelta(seconds=int(round(abs_s)))
    return t.strftime("%Y-%m-%d %H:%M")


def _num_field(field):
    s = field.strip().replace("D", "E").replace("d", "e")
    if not s:
        return None
    v = float(s)
    return v if math.isfinite(v) else None


def is_valid_record(rec):
    """Pure, non-raising validator for an 8-line BDS RINEX record."""
    try:
        if not isinstance(rec, list) or len(rec) != 8:
            return False
        l0 = rec[0]
        if len(l0) < 23 or not l0.startswith("C"):
            return False
        try:
            prn = int(l0[1:3].strip())
        except ValueError:
            return False
        if prn < 1 or prn > 63:
            return False
        # Orbit continuation lines begin with 4X (4 blank columns); reject next
        # satellite headers of ANY constellation (G/R/E/S/C/J/I/...) or garbage.
        for k in range(1, 8):
            if rec[k][:4].strip():
                return False
        fields = []
        for c in range(3):
            fields.append(l0[23 + 19 * c:23 + 19 * (c + 1)])
        for li in range(1, 7):
            for ci in range(4):
                fields.append(rec[li][4 + 19 * ci:4 + 19 * (ci + 1)])
        for ci in range(2):
            fields.append(rec[7][4 + 19 * ci:4 + 19 * (ci + 1)])
        for f in fields:
            s = f.strip().replace("D", "E").replace("d", "e")
            if s and _num_field(f) is None:
                return False
        # Calendar epoch validity (raises ValueError on impossible dates).
        bdt_of(rec)
        sqrt_a = _num_field(rec[2][61:80])
        if sqrt_a is None or sqrt_a <= 2500.0 or sqrt_a >= 9000.0:
            return False
        ecc = _num_field(rec[2][23:42])
        if ecc is None or ecc < 0.0 or ecc >= 0.5:
            return False
        toe_s = _num_field(rec[3][4:23])
        if toe_s is None or toe_s < 0.0 or toe_s > 604800.0:
            return False
        week_toe_abs(rec)
        return True
    except (ValueError, TypeError, IndexError, OverflowError):
        return False


def parse_iono4(l):
    vals = []
    for i in range(4):
        s = l[5 + 12 * i:17 + 12 * i].strip().replace("D", "E").replace("d", "E")
        try:
            v = float(s)
        except ValueError:
            return None
        if not math.isfinite(v):
            return None
        vals.append(v)
    return vals


def good_alpha(l):
    v = parse_iono4(l)
    return v is not None and any(x != 0.0 for x in v) and all(abs(x) < 1e-4 for x in v)


def good_beta(l):
    v = parse_iono4(l)
    return v is not None and any(x != 0.0 for x in v) and all(abs(x) < 1e8 for x in v)


def pick_iono_lines(iono_a_by_tag, iono_b_by_tag):
    """Pick a matched (alpha, beta) line pair by identical Time Mark+SV ID tag.

    Never mixes alpha from one tag with beta from another tag. Untagged lines
    only pair with other untagged lines (dict key ""). Returns (None, None)
    when no matching pair exists.
    """
    for tag in iono_a_by_tag:
        if tag in iono_b_by_tag:
            return iono_a_by_tag[tag], iono_b_by_tag[tag]
    return None, None


def read_limited(url, timeout, max_bytes):
    with urllib.request.urlopen(url, timeout=timeout) as resp:
        raw = resp.read(max_bytes + 1)
    if len(raw) > max_bytes:
        return None
    return raw


def fetch_one(url):
    try:
        raw = read_limited(url, 25, MAX_GZ_BYTES)
        if raw is None:
            return url, None
        data = gzip.decompress(raw)
        if len(data) > MAX_TEXT_CHARS:
            return url, None
        return url, data.decode("utf-8", errors="replace")
    except Exception:
        return url, None


def valid_nrt_name(n):
    if not re.fullmatch(r"[A-Za-z0-9_.-]+_(?:CN|MN)\.rnx\.gz", n):
        return False
    return ".." not in n and "/" not in n and "\\" not in n


def select_station_files(html):
    """Choose at most one RINEX file per station: prefer BDS-only _CN, fill _MN.

    Filename sets contain full names with different suffixes, so set difference
    on full names never deduplicates stations; group by station prefix instead.
    """
    cn = set(n for n in re.findall(r'href="([^"]+_CN\.rnx\.gz)"', html) if valid_nrt_name(n))
    mn = set(n for n in re.findall(r'href="([^"]+_MN\.rnx\.gz)"', html) if valid_nrt_name(n))
    chosen = {}
    for n in sorted(mn, reverse=True):
        chosen.setdefault(n.split("_")[0], n)
    for n in sorted(cn, reverse=True):
        chosen[n.split("_")[0]] = n
    return sorted(chosen.values())


def scan_hour(doy, hour):
    url = f"{NRT_ROOT}/{doy:03d}/{hour:02d}/"
    try:
        raw = read_limited(url, 15, MAX_HTML_BYTES)
        if raw is None:
            return []
        html = raw.decode("utf-8", errors="replace")
    except Exception:
        return []
    names = select_station_files(html)
    return [(urljoin(url + "/", n), n) for n in names]


def atomic_write(path, text):
    tmp = f"{path}.tmp.{os.getpid()}"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(text)
    os.replace(tmp, path)


def is_geo_prn(prn):
    return 1 <= prn <= 5 or 59 <= prn <= 63


def cur_bdt_seconds():
    now_utc = dt.datetime.now(UTC).replace(tzinfo=None)
    return (now_utc - BDT_EPOCH).total_seconds() + 4.0  # BDT = UTC + 4 s


def merge_is_healthy(fresh_prns):
    n_geo = sum(1 for p in fresh_prns if is_geo_prn(p))
    return len(fresh_prns) >= MIN_FRESH_PRNS and n_geo >= MIN_GEO_PRNS


def select_fresh(merged, cur_bdt):
    fresh = []
    dropped = 0
    for prn in sorted(merged):
        rec = merged[prn][1]
        try:
            toe_abs = week_toe_abs(rec)
        except (ValueError, OverflowError):
            dropped += 1
            continue
        if not math.isfinite(toe_abs) or abs(toe_abs - cur_bdt) > MAX_TOE_AGE_S:
            dropped += 1
            continue
        fresh.append((prn, rec))
    return fresh, dropped


def main():
    args = sys.argv[1:]
    out_dir = "web"
    allow_stale = "--allow-stale" in args
    if "--out-dir" in args:
        out_dir = args[args.index("--out-dir") + 1]
    rnx_path = os.path.join(out_dir, "brdc_latest.rnx")
    meta_path = os.path.join(out_dir, "brdc_meta.js")

    def keep_existing_or_fail(msg):
        if allow_stale and os.path.exists(rnx_path) and os.path.exists(meta_path):
            print("WARN: " + msg + "; keeping existing files", file=sys.stderr)
            return True
        return False

    now = dt.datetime.now(UTC).replace(minute=0, second=0, microsecond=0)
    # Latest hour that has just ended is now - 1h.
    hours = []
    for back in range(1, 6):
        t = now - dt.timedelta(hours=back)
        doy = int(t.strftime("%j"))
        hours.append((doy, t.hour, t))

    merged = {}
    iono_a_by_tag = {}
    iono_b_by_tag = {}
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
                    if l.startswith("BDSA") and good_alpha(l):
                        tag = l[53:60].strip()
                        iono_a_by_tag.setdefault(tag, l)
                    if l.startswith("BDSB") and good_beta(l):
                        tag = l[53:60].strip()
                        iono_b_by_tag.setdefault(tag, l)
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
                try:
                    prn = int(rec[0][1:3].strip())
                    abs_s, _, _ = bdt_of(rec)
                except (ValueError, IndexError, OverflowError):
                    continue
                if prn not in merged or abs_s > merged[prn][0]:
                    merged[prn] = (abs_s, rec)
        fresh_now, _ = select_fresh(merged, cur_bdt_seconds())
        if len(used_sources) >= 2 and merge_is_healthy([p for p, _ in fresh_now]):
            break

    def hdr_line(body, label):
        return body[:60].ljust(60) + label

    fresh, dropped = select_fresh(merged, cur_bdt_seconds())

    fresh_prns = [p for p, _ in fresh]
    n_geo = sum(1 for p in fresh_prns if is_geo_prn(p))
    if not merge_is_healthy(fresh_prns):
        msg = (f"only {len(fresh)} fresh BDS ephemerides ({n_geo} GEO) after age filter; "
               f"need >= {MIN_FRESH_PRNS} PRNs and >= {MIN_GEO_PRNS} GEO")
        if keep_existing_or_fail(msg):
            return
        raise SystemExit(msg)

    iono_a, iono_b = pick_iono_lines(iono_a_by_tag, iono_b_by_tag)
    header = [
        hdr_line("     3.04           N: GNSS NAV DATA".ljust(40) + "C", "RINEX VERSION / TYPE"),
        hdr_line("moonsat fetch_nrt_bds.py   BKG IGS nrt hourly merge", "PGM / RUN BY / DATE"),
    ]
    if iono_a:
        header.append(iono_a[:80])
    if iono_b:
        header.append(iono_b[:80])
    header.append(hdr_line("", "END OF HEADER"))

    out_recs = []
    tocs = []
    toes = []
    for prn, r_orig in fresh:
        rec = list(r_orig)
        rec[0] = f"C{prn:02d}" + rec[0][3:]
        out_recs.extend(r[:80] for r in rec)
        abs_s, _week, _sow = bdt_of(rec)
        tocs.append(abs_s)
        toes.append(int(round(week_toe_abs(rec))))

    rnx_text = "\n".join(header + out_recs) + "\n"
    os.makedirs(out_dir, exist_ok=True)

    toe_min_bdt = fmt_bdt_from_abs(min(toes))
    toe_max_bdt = fmt_bdt_from_abs(max(toes))
    toc_max_bdt = fmt_bdt_from_abs(max(tocs))
    fetched_at = dt.datetime.now(UTC).strftime("%Y-%m-%d %H:%M:%S")
    meta = {
        "source": "BKG IGS nrt hourly multi-station merge",
        "sourceHours": used_sources,
        "sourceUrl": f"{NRT_ROOT}/",
        "fetchedAtUtc": fetched_at,
        "prnCount": len(fresh_prns),
        "recordCount": len(fresh),
        "filesMerged": files_ok,
        "droppedStale": dropped,
        "maxToeAgeHours": 6,
        "toeMinBdt": toe_min_bdt,
        "toeMaxBdt": toe_max_bdt,
        "tocMaxBdt": toc_max_bdt,
        "dataTimeLabel": f"轨道参考历元 toe {toe_min_bdt} ~ {toe_max_bdt} BDT",
    }
    atomic_write(rnx_path, rnx_text)
    atomic_write(meta_path, "window.BRDC_META=" + json.dumps(meta, ensure_ascii=False) + ";\n")

    print(f"nrt merge OK: {len(fresh_prns)} fresh PRNs ({n_geo} GEO), dropped {dropped} stale, toc latest {toc_max_bdt} BDT, "
          f"toe range {toe_min_bdt} .. {toe_max_bdt} BDT, from hours {used_sources}, {files_ok} files")


if __name__ == "__main__":
    main()
