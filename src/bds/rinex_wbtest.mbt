///|
test "civil_to_bdt converts calendar dates across leap days and weeks" {
  let (w0, s0) = civil_to_bdt(2006, 1, 1, 0, 0, 0)
  assert_eq(w0, 0)
  assert_true(s0 == 0.0)
  let (w1, s1) = civil_to_bdt(2026, 12, 18, 0, 0, 0)
  assert_eq(w1, 1093)
  assert_true(s1 == 432000.0)
  let (w2, s2) = civil_to_bdt(2026, 12, 20, 0, 0, 0)
  assert_eq(w2, 1094)
  assert_true(s2 == 0.0)
  // 2024 is a leap year: Feb 29 to Mar 1 is one day
  let (_, a) = civil_to_bdt(2024, 2, 29, 12, 0, 0)
  let (_, b) = civil_to_bdt(2024, 3, 1, 12, 0, 0)
  assert_true((b - a - 86400.0).abs() < 1.0e-9)
  // BDT starts 2006-01-01, so 2005-12-31 00:00:00 is week -1, sow 518400
  let (wm, sm) = civil_to_bdt(2005, 12, 31, 0, 0, 0)
  assert_eq(wm, -1)
  assert_true(sm == 518400.0)
}

///|
test "RINEX parser handles CRLF, skips other GNSS and rejects bad input" {
  let text = sample_rinex_text()
  let a = match parse_rinex_nav(text) {
    Ok(v) => v
    Err(e) => fail("sample parse failed: " + e.to_text())
  }
  assert_eq(a.length(), 37)
  // CRLF line endings give identical records
  let crlf = text.replace_all(old="\n", new="\r\n")
  let b = match parse_rinex_nav(crlf) {
    Ok(v) => v
    Err(e) => fail("CRLF parse failed: " + e.to_text())
  }
  assert_eq(b.length(), a.length())
  // inject an 8-line GPS record right after END OF HEADER: must be skipped
  let lines : Array[String] = []
  for raw in text.split("\n") {
    lines.push(raw.to_owned())
  }
  let mut head = ""
  let mut tail = ""
  for l in lines {
    if l.contains("END OF HEADER") {
      head = l + "\n"
    } else if head.length() == 0 {
      head = head + l + "\n"
    } else {
      tail = tail + l + "\n"
    }
  }
  let gps_rec = "G01 2026 12 18 00 00 00 1.0D-04 0.0D+00 0.0D+00\n" +
    "     1.0D+00 1.0D+02 1.0D-09 0.5D+00\n".repeat(7)
  let mixed = head + gps_rec + tail
  match parse_rinex_nav(mixed) {
    Ok(v) => assert_eq(v.length(), 37)
    Err(e) => fail("mixed GNSS parse failed: " + e.to_text())
  }
  // missing END OF HEADER
  match parse_rinex_nav("     3.04           N: GNSS NAV DATA") {
    Ok(_) => fail("missing header end accepted")
    Err(NoHeaderEnd) => ()
    Err(_) => fail("wrong error for missing header end")
  }
  // truncated record at EOF
  let partial = head + "C01 2026 12 18 00 00 00-8.761417120700E-07 5.24D-14 0.0D+00\n     1.0D+00\n"
  match parse_rinex_nav(partial) {
    Ok(_) => fail("truncated record accepted")
    Err(BadRecord(_)) => ()
    Err(_) => fail("wrong error for truncated record")
  }
}

///|
test "RINEX real header Klobuchar coefficients produce plausible delays" {
  let m = match parse_rinex_iono(sample_rinex_text()) {
    Some(v) => v
    None => fail("BDSA/BDSB iono parameters not found in sample header")
  }
  assert_true((m.alpha0 - 2.2352e-8).abs() < 1.0e-20)
  assert_true((m.beta0 - 96256.0).abs() < 1.0e-6)
  let obs : Geodetic = { lat: deg(39.9042), lon: deg(116.4074), height: 50.0 }
  let d = iono_slant_delay(m, obs.lat, obs.lon, deg(90.0), deg(30.0), 432000.0)
  // 0.5 m .. 40 m of vertical/slant delay at 30 deg elevation
  assert_true(d > 1.0e-9 && d < 2.0e-7)
}

///|
test "RINEX field semantics and select_rinex_by_prn deduplication" {
  let recs = match parse_rinex_nav(sample_rinex_text()) {
    Ok(v) => v
    Err(_) => fail("parse failed")
  }
  let mut c01 : RinexNav? = None
  for r in recs {
    if r.prn == 1 {
      c01 = Some(r)
    }
    assert_true(r.week == 1093)
    assert_true(r.toc == 432000.0)
    assert_true(r.eph.toe == 432000.0)
    assert_true(r.eph.toc == 432000.0)
  }
  let r1 = match c01 {
    Some(v) => v
    None => fail("C01 not found")
  }
  assert_true(r1.healthy)
  assert_true((r1.ura - 2.0).abs() < 1.0e-12)
  assert_true((r1.tgd1 - 4.5e-9).abs() < 1.0e-16)
  assert_true((r1.tgd2 - 4.5e-9).abs() < 1.0e-20)
  assert_true(is_geo_prn(r1.prn))
  // C06 is IGSO and must not use the GEO rotation; C11 is MEO
  let mut found_igso = false
  for r in recs {
    if r.prn == 6 {
      found_igso = true
      assert_true(!is_geo_prn(r.prn))
      assert_true((r.eph.i0 - deg(58.95)).abs() < 0.01)
    }
  }
  assert_true(found_igso)
  // duplicate PRN with two epochs: closest to query time wins
  let r_old = { ..r1, week: 1093, toc: 1000.0 }
  let r_new = { ..r1, week: 1093, toc: 50000.0 }
  let picked = select_rinex_by_prn([r_old, r_new], bdt_seconds(1093, 49500.0))
  assert_eq(picked.length(), 1)
  assert_true(picked[0].toc == 50000.0)
}

///|
fn pad_field(s : String, width : Int) -> String {
  let mut out = s
  while out.length() < width {
    out = " " + out
  }
  out
}

///|
fn iono_line(label : String, vals : Array[String], tag : String) -> String {
  let mut s = label
  while s.length() < 5 {
    s = s + " "
  }
  for v in vals {
    s = s + pad_field(v, 12)
  }
  s + " " + tag
}

///|
test "RINEX iono header pairs alpha and beta by matching signal tag" {
  // beta for M 05 appears before W 02's pair; an all-zero BDSA precedes the real one.
  let hdr : Array[String] = [
    "     3.04           N: GNSS NAV DATA    C                   RINEX VERSION / TYPE",
    iono_line("BDSA", ["0.0D+00", "0.0D+00", "0.0D+00", "0.0D+00"], ""),
    iono_line("BDSB", ["9.0D+04", "1.0D+04", "1.0D+05", "1.0D+05"], "M 05"),
    iono_line("BDSA", ["2.0D-08", "-1.0D-08", "-4.0D-07", "8.0D-07"], "W 02"),
    iono_line("BDSB", ["1.0D+05", "-4.0D+04", "-1.0D+06", "1.1D+06"], "W 02"),
    pad_field("", 60) + "END OF HEADER",
  ]
  let text = hdr.join("\n")
  let m = match parse_rinex_iono(text) {
    Some(v) => v
    None => fail("paired iono header failed to parse")
  }
  if (m.alpha0 - 2.0e-8).abs() > 1.0e-20 {
    fail("should skip all-zero BDSA and pick W 02 alpha0: \{m.alpha0}")
  }
  if (m.beta0 - 1.0e5).abs() > 1.0e-6 {
    fail("beta0 should pair with W 02 rather than M 05: \{m.beta0}")
  }
  if (m.alpha1 - -1.0e-8).abs() > 1.0e-21 {
    fail("alpha1 mismatch: \{m.alpha1}")
  }
}

///|
test "RINEX parser accepts space-padded single-digit PRNs (C 2)" {
  let full = sample_rinex_text().split("\n").to_array()
  let mut c01_line = 0
  for i, l in full {
    if l.has_prefix("C01 ") {
      c01_line = i
      break
    }
  }
  let rec_lines : Array[String] = []
  for k in 0..<8 {
    rec_lines.push(full[c01_line + k].to_owned())
  }
  rec_lines[0] = "C 2" + rec_lines[0][3:].to_owned()
  let head = "     3.04           N: GNSS NAV DATA    C                   RINEX VERSION / TYPE\n" +
    "                                                            END OF HEADER\n"
  let text = head + rec_lines.join("\n") + "\n"
  let recs = match parse_rinex_nav(text) {
    Ok(v) => v
    Err(e) => fail("space-padded PRN parse failed: " + e.to_text())
  }
  if recs.length() != 1 || recs[0].prn != 2 || recs[0].eph.prn != 2 {
    fail("expected single record for PRN 2 from 'C 2'")
  }
}
