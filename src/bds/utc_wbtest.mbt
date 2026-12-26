///|
fn sample_utc() -> UtcParams {
  {
    a0: 123.0 * 9.313225746154785e-10,
    a1: -45.0 * 8.881784197001252e-16,
    dt_ls: 4,
    dt_lsf: 5,
    wn_lsf: 145,
    dn: 3,
  }
}

///|
test "UTC parameters roundtrip through subframe 5 page 10" {
  let p = sample_utc()
  let bits = encode_utc_params(p, 302406L)
  let back = match decode_utc_params(bits) {
    Ok(v) => v
    Err(e) => fail("UTC decode failed: " + e.to_text())
  }
  if (back.a0 - p.a0).abs() > 1.0e-18 {
    fail("a0 roundtrip mismatch: \{back.a0}")
  }
  if (back.a1 - p.a1).abs() > 1.0e-24 {
    fail("a1 roundtrip mismatch: \{back.a1}")
  }
  if back.dt_ls != 4 || back.dt_lsf != 5 || back.wn_lsf != 145 || back.dn != 3 {
    fail("UTC integer fields roundtrip mismatch")
  }
  // non-UTC subframes are rejected
  let (sf1, _, _) = encode_d1(sample_d1())
  match decode_utc_params(sf1) {
    Ok(_) => fail("subframe 1 accepted as UTC page")
    Err(BadUtcPage(_)) => ()
    Err(_) => fail("wrong error for non-UTC subframe")
  }
  let alm = encode_almanac(sample_almanac(12), 302400L)
  match decode_utc_params(alm) {
    Ok(_) => fail("almanac page 12 accepted as UTC page")
    Err(BadUtcPage(12)) => ()
    Err(_) => fail("wrong error for almanac page")
  }
}

///|
test "BDT to UTC conversion without a pending leap second" {
  // No leap event: dt_ls == dt_lsf -> plain offset with positive wrap.
  let p : UtcParams = { a0: 0.0, a1: 0.0, dt_ls: 4, dt_lsf: 4, wn_lsf: 100, dn: 0 }
  if (utc_from_bdt(p, 100, 100.0) - 96.0).abs() > 1.0e-12 {
    fail("simple offset wrong")
  }
  if (utc_from_bdt(p, 100, 2.0) - 86398.0).abs() > 1.0e-12 {
    fail("positive wrap wrong: \{utc_from_bdt(p, 100, 2.0)}")
  }
  // Clock-offset terms: a0 and a1 are subtracted from BDT.
  let q : UtcParams = { a0: 2.0e-6, a1: 1.0e-12, dt_ls: 4, dt_lsf: 4, wn_lsf: 100, dn: 0 }
  let got = utc_from_bdt(q, 100, 200000.0)
  let want = 200000.0 - 4.0 - 2.0e-6 - 1.0e-12 * 200000.0 - 2.0 * 86400.0
  if (got - want).abs() > 1.0e-9 {
    fail("A0/A1 terms wrong: \{got} vs \{want}")
  }
}

///|
test "BDT to UTC conversion across the leap-second insertion window" {
  // Pending leap at week 100, day 0 (b1 = 57600 s, b2 = 108000 s).
  let p : UtcParams = { a0: 0.0, a1: 0.0, dt_ls: 4, dt_lsf: 5, wn_lsf: 100, dn: 0 }
  let close = fn(a : Double, b : Double) -> Bool { (a - b).abs() < 1.0e-12 }
  // case 1: before the window (still dt_ls).
  if !close(utc_from_bdt(p, 100, 57599.0), 57595.0) {
    fail("case 1 before window wrong")
  }
  // case 2: inside the window (stretched day, dt_ls in the offset).
  if !close(utc_from_bdt(p, 100, 57600.0), 57596.0) {
    fail("case 2 entry wrong: \{utc_from_bdt(p, 100, 57600.0)}")
  }
  if !close(utc_from_bdt(p, 100, 107999.0), 21594.0) {
    fail("case 2 end wrong: \{utc_from_bdt(p, 100, 107999.0)}")
  }
  // case 3: after the window (dt_lsf).
  if !close(utc_from_bdt(p, 100, 108000.0), 21595.0) {
    fail("case 3 entry wrong: \{utc_from_bdt(p, 100, 108000.0)}")
  }
  if !close(utc_from_bdt(p, 101, 10.0), 5.0) {
    fail("case 3 next week wrong")
  }
  // weeks before WN_LSF stay in case 1 even late in the week.
  if !close(utc_from_bdt(p, 99, 107999.0), 21595.0) {
    fail("case 1 previous week wrong")
  }
  // leap already effective in a past week: use dt_lsf everywhere.
  let past : UtcParams = { a0: 0.0, a1: 0.0, dt_ls: 4, dt_lsf: 5, wn_lsf: 100, dn: 0 }
  if !close(utc_from_bdt(past, 101, 100.0), 95.0) {
    fail("leap offset not applied after WN_LSF week")
  }
  // WN_LSF wraps modulo 256: week 1 vs wn_lsf 255 is +2 weeks.
  let wrap : UtcParams = { a0: 0.0, a1: 0.0, dt_ls: 4, dt_lsf: 5, wn_lsf: 255, dn: 0 }
  if !close(utc_from_bdt(wrap, 1, 100.0), 95.0) {
    fail("WN_LSF modulo-256 wrap wrong")
  }
}

///|
test "UTC leap insertion window crossing Saturday midnight into next week" {
  // DN=6: b1 = 6*86400 + 57600 = 576000 (Sat 16:00), b2 = 626400 = week+1 SOW 21600.
  let p : UtcParams = { a0: 0.0, a1: 0.0, dt_ls: 4, dt_lsf: 5, wn_lsf: 100, dn: 6 }
  let close = fn(a : Double, b : Double) -> Bool { (a - b).abs() < 1.0e-8 }
  if !close(utc_from_bdt(p, 100, 57599.999), 57595.999) ||
    !close(utc_from_bdt(p, 100, 576000.0), 57596.0) {
    fail("DN=6 window start transition mismatch")
  }
  // Next-week portion of the window must use formula 2, not formula 3.
  if !close(utc_from_bdt(p, 101, 0.0), 86396.0) ||
    !close(utc_from_bdt(p, 101, 2.5), 86398.5) ||
    !close(utc_from_bdt(p, 101, 4.999), 86400.999) ||
    !close(utc_from_bdt(p, 101, 5.0), 0.0) {
    fail("DN=6 next-week leap-second segment mismatch (expected ICD case 2 values)")
  }
  if !close(utc_from_bdt(p, 101, 21599.999), 21594.999) ||
    !close(utc_from_bdt(p, 101, 21600.0), 21595.0) {
    fail("DN=6 window end transition mismatch")
  }
  // Out-of-range encoder DN fails closed rather than truncating silently.
  let bad : UtcParams = { ..p, dn: 255 }
  assert_eq(encode_utc_params(bad, 302400L).length(), 0)
}

///|
test "decoder rejects BCH-valid out-of-range DN and SOW with BadField" {
  let p = sample_utc()
  let norm = normalize_subframe(encode_utc_params(p, 302400L)).unwrap()
  norm.set_unsigned(p_utc_dn, 255L)
  seal_subframe(norm) // norm now holds raw on-air sealed frame
  match decode_utc_params(norm) {
    Err(BadField(_)) => ()
    _ => fail("decode_utc_params accepted DN=255 without BadField")
  }
  let sn = normalize_subframe(encode_sf1(sample_d1())).unwrap()
  sn.set_unsigned(p_sow, 604800L)
  seal_subframe(sn)
  match decode_header(sn) {
    Err(BadField(_)) => ()
    _ => fail("decode_header accepted SOW=604800 without BadField")
  }
}
