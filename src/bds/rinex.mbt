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
  /// True when the RINEX SV health flag is zero.
  healthy : Bool
  tgd1 : Double
  tgd2 : Double
  aode : Int
  iodc : Int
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
    v => Ok(v)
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
    // ensure the next 7 lines are continuation lines (blank or leading space)
    for k in 1..<8 {
      let nl = lines[i + k]
      if nl.has_prefix("G") ||
        nl.has_prefix("R") ||
        nl.has_prefix("E") ||
        nl.has_prefix("S") ||
        nl.has_prefix("C") {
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
    if sqrt_a <= 0.0 {
      return Err(BadSemiMajorAxis(prn))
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
      iodc: v[28].to_int(),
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
    let x = try @string.parse_double(s.replace_all(old="D", new="E")) catch {
      _ => return None
    } noraise {
      v => v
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
/// units, compatible with `IonoModel`). Prefers an alpha/beta pair carrying
/// the same signal/PRN tag (e.g. "W 02") so alpha and beta belong to the same
/// broadcast set, skips all-zero placeholder lines, and falls back to the
/// first valid BDSA/BDSB pair when tags are absent.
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
  let a = if ai >= 0 { alphas[ai].1 } else { alphas[0].1 }
  let b = if bi >= 0 { betas[bi].1 } else { betas[0].1 }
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
/// Pick, for each PRN, the record whose clock epoch `week*604800 + toc` is
/// closest to `t_abs` (BDT seconds), deduplicating by PRN.
pub fn select_rinex_by_prn(recs : Array[RinexNav], t_abs : Double) -> Array[RinexNav] {
  let out : Array[RinexNav] = []
  let keys : Array[Int] = []
  for r in recs {
    let mut found = -1
    for j, k in keys {
      if k == r.prn {
        found = j
        break
      }
    }
    if found < 0 {
      keys.push(r.prn)
      out.push(r)
    } else {
      let old = out[found]
      let d_old = (bdt_seconds(old.week, old.toc) - t_abs).abs()
      let d_new = (bdt_seconds(r.week, r.toc) - t_abs).abs()
      if d_new < d_old {
        out[found] = r
      }
    }
  }
  out
}
