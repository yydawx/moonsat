// RINEX 3.x broadcast navigation (NAV) reader for BDS (`C` records) and
// BDS Klobuchar header coefficients (`BDSA` / `BDSB`).
//
// RINEX BDS records are 8 lines: line 0 holds the clock reference epoch
// (BDT, columns 4..23) plus a0/a1/a2 at 19-character field boundaries from
// column 23; lines 1..6 each hold four 19-character fields starting at
// column 4 (blank/short trailing fields are read as zero); line 7 holds
// the transmission time and AODC. Only BDS (`C`) records are returned.

///|
pub(all) enum RinexError {
  NoHeaderEnd
  BadRecord(String)
  BadNumber(String)
  BadSemiMajorAxis(Int)
}

///|
pub fn RinexError::to_text(self : RinexError) -> String {
  match self {
    NoHeaderEnd => "RINEX END OF HEADER marker not found"
    BadRecord(msg) => "bad RINEX record: \{msg}"
    BadNumber(tok) => "bad RINEX number: \{tok}"
    BadSemiMajorAxis(prn) => "non-positive semi-major axis for PRN \{prn}"
  }
}

///|
/// Days since 1970-01-01 from a proleptic Gregorian date (H. Hinnant's
/// integer algorithm).
fn days_from_civil(y : Int, m : Int, d : Int) -> Int64 {
  let y2 = if m <= 2 { y - 1 } else { y }
  let era = (if y2 >= 0 { y2 } else { y2 - 399 }) / 400
  let yoe = y2 - era * 400
  let mp = m + (if m > 2 { -3 } else { 9 })
  let doy = (153 * mp + 2) / 5 + d - 1
  let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy
  (era * 146097 + doe - 719468).to_int64()
}

///|
/// Convert a BDT calendar date/time (UTC+8-free BDT civil time, seconds as
/// integer) to (BDT week number, seconds of week).
pub fn civil_to_bdt(
  year : Int,
  month : Int,
  day : Int,
  hour : Int,
  minute : Int,
  second : Int,
) -> (Int, Double) {
  let bdt_epoch_days = days_from_civil(2006, 1, 1)
  let secs = (days_from_civil(year, month, day) - bdt_epoch_days) * 86400L +
    (hour * 3600 + minute * 60 + second).to_int64()
  let week = (if secs >= 0L { secs / 604800L } else { (secs - 604799L) / 604800L }).to_int()
  let sow = (secs - week.to_int64() * 604800L).to_double()
  (week, sow)
}

///|
/// One decoded BDS broadcast ephemeris record from a RINEX NAV file.
pub(all) struct RinexNav {
  prn : Int
  week : Int
  /// Clock reference time (SOW seconds, equal to `eph.toc`).
  toc : Double
  eph : Ephemeris
  /// SV user range accuracy in metres (RINEX field, not the 4-bit URAI).
  ura : Double
  /// True when BDS `SatH1` is zero (healthy).
  healthy : Bool
  tgd1 : Double
  tgd2 : Double
  aode : Int
  /// BDS AODC (age of data clock, line 8 field 2, ICD table 5-6).
  aodc : Int
}

///|
fn strip_cr(s : StringView) -> StringView {
  if s.length() > 0 && s[s.length() - 1] == '\r' {
    s[:s.length() - 1]
  } else {
    s
  }
}

///|
fn rnx_slice(s : StringView, start : Int, end : Int) -> StringView {
  if start >= s.length() {
    ""
  } else {
    let e = if end > s.length() { s.length() } else { end }
    s[start:e]
  }
}

///|
fn rnx_field(line : StringView, row : Int, col : Int) -> StringView {
  if row == 0 {
    rnx_slice(line, 23 + 19 * col, 23 + 19 * (col + 1))
  } else {
    rnx_slice(line, 4 + 19 * col, 4 + 19 * (col + 1))
  }
}

///|
fn rnx_parse_f(s : StringView) -> Result[Double, RinexError] {
  let t = s.trim().replace_all(old="D", new="E").replace_all(old="d", new="e")
  if t.length() == 0 {
    return Ok(0.0)
  }
  try @string.parse_double(t) catch {
    _ => Err(BadNumber("\{t}"))
  } noraise {
    v =>
      if v.is_nan() || v.is_inf() {
        Err(BadNumber("\{t}"))
      } else {
        Ok(v)
      }
  }
}

///|
fn days_in_month(y : Int, m : Int) -> Int {
  if m == 4 || m == 6 || m == 9 || m == 11 {
    30
  } else if m == 2 {
    let leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0
    if leap { 29 } else { 28 }
  } else {
    31
  }
}

///|
fn rnx_parse_i(s : StringView) -> Result[Int, RinexError] {
  match rnx_parse_f(s) {
    Err(e) => Err(e)
    Ok(v) => Ok(v.to_int())
  }
}

///|
fn rnx_get(lines : Array[StringView], base : Int, idx : Int) -> StringView {
  let li = if idx < 3 {
    0
  } else if idx < 27 {
    1 + (idx - 3) / 4
  } else {
    7
  }
  let col = if idx < 3 {
    idx
  } else if idx < 27 {
    (idx - 3) % 4
  } else {
    idx - 27
  }
  rnx_field(lines[base + li], li, col)
}

///|
/// Parse all BDS (`C`) broadcast ephemeris records from RINEX 3.x text.
/// Records of other constellations are skipped. `eph.toc` is the clock
/// reference time in SOW seconds derived from the BDT epoch on line 0.
pub fn parse_rinex_nav(text : String) -> Result[Array[RinexNav], RinexError] {
  let lines : Array[StringView] = []
  for raw in text.split("\n") {
    let s = strip_cr(raw)
    lines.push(s)
  }
  let mut hdr_end = -1
  for i, l in lines {
    if l.contains("END OF HEADER") {
      hdr_end = i
      break
    }
  }
  if hdr_end < 0 {
    return Err(NoHeaderEnd)
  }
  let out : Array[RinexNav] = []
  let mut i = hdr_end + 1
  while i < lines.length() {
    let l = lines[i]
    if l.length() < 3 || l[0:1] != "C" || l.has_prefix("COMMENT") {
      i = i + 1
      continue
    }
    if i + 8 > lines.length() {
      return Err(BadRecord("truncated 8-line record at line \{i + 1}"))
    }
    let prn_s = rnx_slice(l, 1, 3).trim()
    let prn = try @string.parse_int(prn_s) catch {
      _ => return Err(BadRecord("bad PRN field"))
    } noraise {
      v => v
    }
    if prn < 1 || prn > 63 {
      return Err(BadRecord("BDS PRN out of range 1..63: \{prn}"))
    }
    let y = match rnx_parse_i(rnx_slice(l, 4, 8)) {
      Err(e) => return Err(e)
      Ok(v) => v
    }
    let mo = match rnx_parse_i(rnx_slice(l, 9, 11)) {
      Err(e) => return Err(e)
      Ok(v) => v
    }
    let d = match rnx_parse_i(rnx_slice(l, 12, 14)) {
      Err(e) => return Err(e)
      Ok(v) => v
    }
    let hh = match rnx_parse_i(rnx_slice(l, 15, 17)) {
      Err(e) => return Err(e)
      Ok(v) => v
    }
    let mm = match rnx_parse_i(rnx_slice(l, 18, 20)) {
      Err(e) => return Err(e)
      Ok(v) => v
    }
    let ss = match rnx_parse_i(rnx_slice(l, 21, 23)) {
      Err(e) => return Err(e)
      Ok(v) => v
    }
    if y < 1 || y > 9999 || mo < 1 || mo > 12 || d < 1 ||
      d > days_in_month(y, mo) || hh < 0 || hh > 23 || mm < 0 || mm > 59 ||
      ss < 0 || ss > 60 {
      return Err(BadRecord("invalid BDT epoch fields on line \{i + 1}"))
    }
    // RINEX orbit continuation lines start with 4X (4 blank columns 1..4),
    // regardless of which GNSS letter follows (G/R/E/S/C/J/I/...).
    for k in 1..<8 {
      let nl = lines[i + k]
      if rnx_slice(nl, 0, 4).trim().length() > 0 {
        return Err(BadRecord("expected continuation line for C\{prn}"))
      }
    }
    let v : Array[Double] = []
    for idx in 0..<29 {
      match rnx_parse_f(rnx_get(lines, i, idx)) {
        Err(e) => return Err(e)
        Ok(x) => v.push(x)
      }
    }
    let sqrt_a = v[10]
    // sqrt_a > 2500 m^0.5 => a > 6.25e6 m (above Earth surface, rejects NaN too).
    if !(sqrt_a > 2500.0) || sqrt_a.is_inf() {
      return Err(BadSemiMajorAxis(prn))
    }
    if !(v[8] >= 0.0 && v[8] < 1.0) {
      return Err(BadRecord("eccentricity out of range for C\{prn}"))
    }
    let (week, sow_clock) = civil_to_bdt(y, mo, d, hh, mm, ss)
    let eph : Ephemeris = {
      prn,
      a: sqrt_a * sqrt_a,
      ecc: v[8],
      i0: v[15],
      omega0: v[13],
      omega: v[17],
      m0: v[6],
      delta_n: v[5],
      omega_dot: v[18],
      i_dot: v[19],
      cuc: v[7],
      cus: v[9],
      crc: v[16],
      crs: v[4],
      cic: v[12],
      cis: v[14],
      toe: v[11],
      toes: v[11],
      toc: sow_clock,
      af0: v[0],
      af1: v[1],
      af2: v[2],
    }
    out.push({
      prn,
      week,
      toc: sow_clock,
      eph,
      ura: v[23],
      healthy: v[24] == 0.0,
      tgd1: v[25],
      tgd2: v[26],
      aode: v[3].to_int(),
      aodc: v[28].to_int(),
    })
    i = i + 8
  }
  Ok(out)
}

///|
fn header_iono_vals(l : StringView) -> Array[Double]? {
  let vals : Array[Double] = []
  for i in 0..<4 {
    let s = rnx_slice(l, 5 + 12 * i, 17 + 12 * i).trim()
    let x = match rnx_parse_f(s) {
      Ok(v) => v
      Err(_) => return None
    }
    vals.push(x)
  }
  Some(vals)
}

fn non_zero_iono(l : StringView) -> Array[Double]? {
  match header_iono_vals(l) {
    None => None
    Some(v) =>
      if v[0] == 0.0 && v[1] == 0.0 && v[2] == 0.0 && v[3] == 0.0 {
        None
      } else {
        Some(v)
      }
  }
}

///|
/// Read BDSA/BDSB Klobuchar coefficients from the RINEX header (physical
/// units, compatible with `IonoModel`). Pairs alpha and beta lines by the
/// RINEX trailing tag (Time Mark + SV ID, e.g. "W 02"), skips all-zero and
/// non-finite lines, and only falls back to an untagged alpha + untagged beta
/// pair when tags are absent. Explicitly mismatched non-empty tags (e.g.
/// "W 02" alpha with "M 05" beta) return None rather than mixing sets.
/// Note: with multiple time-mark groups present, the first matching pair is
/// returned and Time Mark / SV ID selection by epoch is left to the caller.
pub fn parse_rinex_iono(text : String) -> IonoModel? {
  let alphas : Array[(String, Array[Double])] = []
  let betas : Array[(String, Array[Double])] = []
  for raw in text.split("\n") {
    let l = strip_cr(raw)
    if l.contains("END OF HEADER") {
      break
    }
    let tag = rnx_slice(l, 53, 60).trim().to_owned()
    if l.has_prefix("BDSA") {
      match non_zero_iono(l) {
        Some(v) => alphas.push((tag, v))
        None => ()
      }
    } else if l.has_prefix("BDSB") {
      match non_zero_iono(l) {
        Some(v) => betas.push((tag, v))
        None => ()
      }
    }
  }
  if alphas.length() == 0 || betas.length() == 0 {
    return None
  }
  let mut ai = -1
  let mut bi = -1
  for i, a in alphas {
    for j, b in betas {
      if a.0.length() > 0 && a.0 == b.0 {
        ai = i
        bi = j
        break
      }
    }
    if ai >= 0 {
      break
    }
  }
  if ai < 0 {
    // Only fall back when tags are absent on both sides.
    let mut ua = -1
    let mut ub = -1
    for i, a in alphas {
      if a.0.length() == 0 {
        ua = i
        break
      }
    }
    for j, b in betas {
      if b.0.length() == 0 {
        ub = j
        break
      }
    }
    if ua < 0 || ub < 0 {
      return None
    }
    ai = ua
    bi = ub
  }
  let a = alphas[ai].1
  let b = betas[bi].1
  Some({
    alpha0: a[0],
    alpha1: a[1],
    alpha2: a[2],
    alpha3: a[3],
    beta0: b[0],
    beta1: b[1],
    beta2: b[2],
    beta3: b[3],
  })
}

///|
/// Absolute BDT time of a record's `toe`, anchored near its clock epoch via
/// half-week wrap so adjacent-week toe values resolve to the right week.
fn rinex_toe_abs(r : RinexNav) -> Double {
  bdt_seconds(r.week, r.toc) + wrap_tk(r.eph.toe - r.toc)
}

///|
/// Pick, for each PRN, the healthy-eligible record whose `toe` is closest to
/// `t_abs` (absolute BDT seconds) after half-week modulo normalisation,
/// deduplicating by PRN. `healthy_only~` defaults to `false`; when true,
/// records with `SatH1 != 0` are skipped. Ephemeris age limits are left to
/// the caller.
pub fn select_rinex_by_prn(
  recs : Array[RinexNav],
  t_abs : Double,
  healthy_only~ : Bool = false,
) -> Array[RinexNav] {
  let out : Array[RinexNav] = []
  for r in recs {
    if healthy_only && !r.healthy {
      continue
    }
    let mut found = -1
    for j, old in out {
      if old.prn == r.prn {
        found = j
        break
      }
    }
    if found < 0 {
      out.push(r)
    } else {
      let d_old = wrap_tk(t_abs - rinex_toe_abs(out[found])).abs()
      let d_new = wrap_tk(t_abs - rinex_toe_abs(r)).abs()
      if d_new < d_old {
        out[found] = r
      }
    }
  }
  out
}
