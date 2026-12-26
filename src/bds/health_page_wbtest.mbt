///|
test "almanac health pages roundtrip Hea fields, WNa and toa2" {
  // subframe 5 page 7: 19 satellites 1..19
  let items7 : Array[(Int, Int64)] = []
  for i in 1..=19 {
    items7.push((i, (i * 37 % 512).to_int64()))
  }
  let b7 = encode_almanac_health(7, 0, 0L, items7, 302406L)
  let p7 = match decode_almanac_health(b7) {
    Ok(v) => v
    Err(e) => fail("page 7 decode failed: " + e.to_text())
  }
  assert_eq(p7.page, 7)
  assert_eq(p7.items.length(), 19)
  for i in 0..<19 {
    assert_eq(p7.items[i].0, i + 1)
    assert_eq(p7.items[i].1, items7[i].1)
  }

  // subframe 5 page 8: Hea20..30 + WNa + toa2
  let items8 : Array[(Int, Int64)] = []
  for i in 0..<11 {
    items8.push((20 + i, ((i * 53 + 7) % 512).to_int64()))
  }
  let b8 = encode_almanac_health(8, 205, 52L, items8, 302412L)
  let p8 = match decode_almanac_health(b8) {
    Ok(v) => v
    Err(e) => fail("page 8 decode failed: " + e.to_text())
  }
  assert_eq(p8.wna, 205)
  assert_eq(p8.toa2_raw, 52L)
  assert_eq(p8.items.length(), 11)
  for i in 0..<11 {
    assert_eq(p8.items[i].0, 20 + i)
    assert_eq(p8.items[i].1, items8[i].1)
  }

  // extended page 24: AmID 1 -> satellites 31..43, AmID 3 -> 57..63
  for amid in [1, 2, 3] {
    let items24 : Array[(Int, Int64)] = []
    let n = if amid == 3 { 7 } else { 13 }
    for i in 0..<n {
      items24.push((i, (i * 11 + 256).to_int64()))
    }
    let b24 = encode_almanac_health(24, amid, 0L, items24, 302418L)
    let p24 = match decode_almanac_health(b24) {
      Ok(v) => v
      Err(e) => fail("page 24 decode failed: " + e.to_text())
    }
    assert_eq(p24.items.length(), n)
    for i in 0..<n {
      let want = if amid == 1 { 31 + i } else if amid == 2 { 44 + i } else { 57 + i }
      assert_eq(p24.items[i].0, want)
      assert_eq(p24.items[i].1, items24[i].1)
    }
  }

  // invalid pages rejected
  let alm = encode_almanac(sample_almanac(12), 302400L)
  match decode_almanac_health(alm) {
    Ok(_) => fail("almanac page accepted as health page")
    Err(BadAlmanacPage(12)) => ()
    Err(_) => fail("wrong error for non-health page")
  }
}

///|
test "Hea bit meaning per ICD table 5-16" {
  assert_true(hea_b1i_usable(0L))
  assert_true(!hea_b1i_usable(0x080L)) // bit 8: B1I signal abnormal
  assert_true(!hea_b1i_usable(0x002L)) // bit 2: navigation info unavailable
  assert_true(!hea_b1i_usable(0x100L)) // bit 9: clock flag
  assert_true(hea_b1i_usable(0x040L)) // bit 7 is B2I, does not gate B1I
  assert_true(hea_b1i_usable(0x020L)) // bit 6 is B3I, does not gate B1I
}

///|
test "WNa resolution and absolute-time almanac position" {
  assert_eq(resolve_wna(205, 1100), 973) // 973 mod 256 == 205, diff = -127 weeks
  assert_eq(resolve_wna(2, 1), 2)
  assert_eq(resolve_wna(255, 1), -1)
  assert_eq(resolve_wna(255, 257), 255)
  assert_eq(resolve_wna(3, 254), 259)

  let alm = sample_almanac(12) // toa_raw = 60 -> toa = 245760 s
  let toa = 245760.0
  // same instant expressed in two adjacent BDT weeks must give the same state
  let wk = 1093
  let t_abs = bdt_seconds(wk, toa + 3600.0)
  let (x1, y1, z1, c1) = almanac_position_w(alm, wk % 256, t_abs)
  let (x2, y2, z2, c2) = almanac_position_w(alm, (wk % 256) - 1, t_abs - secs_per_week)
  assert_true((x1 - x2).abs() < 1.0e-6 && (y1 - y2).abs() < 1.0e-6 && (z1 - z2).abs() < 1.0e-6)
  assert_true((c1 - c2).abs() < 1.0e-12)
  // consistency with in-week almanac_position
  let (x3, y3, z3, _) = almanac_position(alm, toa + 3600.0)
  assert_true((x1 - x3).abs() < 1.0e-6 && (y1 - y3).abs() < 1.0e-6 && (z1 - z3).abs() < 1.0e-6)
}

///|
test "almanac_position_w handles multi-week offsets via modulo wrap" {
  let alm = sample_almanac(12) // toa = 60 * 4096 = 245760 s
  let toa = alm.toa_raw.to_double() * 4096.0
  // Query week 1100 while WNa resolves to week 1098 (~2.6 weeks difference).
  let t_q = bdt_seconds(1100, 600000.0)
  let w_full = resolve_wna(1098, 1100)
  assert_eq(w_full, 1098)
  let raw_diff = t_q - (w_full.to_double() * 604800.0 + toa)
  let m = raw_diff - 604800.0 * (raw_diff / 604800.0).floor()
  let expected_tk = if m > 302400.0 { m - 604800.0 } else { m }
  assert_true((expected_tk - -250560.0).abs() < 1.0e-6)
  let (xa, ya, za, _) = almanac_position_w(alm, 1098, t_q)
  let (xb, yb, zb, _) = almanac_position(alm, toa + expected_tk)
  let dp = ((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb) + (za - zb) * (za - zb)).sqrt()
  assert_true(dp < 1.0e-3)
}
