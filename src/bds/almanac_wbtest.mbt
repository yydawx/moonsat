///|
test "encoders fail closed on out-of-range identifiers" {
  assert_eq(encode_almanac(sample_almanac(83), 0L).length(), 0)
  assert_eq(encode_almanac(sample_almanac(0), 0L).length(), 0)
  assert_eq(encode_almanac(sample_almanac(64), 0L).length(), 0)
  assert_eq(encode_almanac_health(9, 1, 0L, [], 302400L).length(), 0)
  assert_eq(encode_almanac_health(23, 1, 0L, [], 302400L).length(), 0)
}

///|
fn sample_almanac(sat_id : Int) -> Almanac {
  {
    sat_id,
    toa_raw: 60L, // 245760 s of week
    sqrt_a_raw: 10554573L, // sqrt(a) ~ 5153.6 m^0.5
    ecc_raw: 419L,
    omega_raw: 1334922L,
    m0_raw: 800742L,
    omega0_raw: 3202969L,
    omega_dot_raw: -228L,
    delta_i_raw: 1669L,
    af0_raw: 105L,
    af1_raw: -1L,
  }
}

///|
fn same_almanac(a : Almanac, b : Almanac) -> Bool {
  a.sat_id == b.sat_id &&
  a.toa_raw == b.toa_raw &&
  a.sqrt_a_raw == b.sqrt_a_raw &&
  a.ecc_raw == b.ecc_raw &&
  a.omega_raw == b.omega_raw &&
  a.m0_raw == b.m0_raw &&
  a.omega0_raw == b.omega0_raw &&
  a.omega_dot_raw == b.omega_dot_raw &&
  a.delta_i_raw == b.delta_i_raw &&
  a.af0_raw == b.af0_raw &&
  a.af1_raw == b.af1_raw
}

///|
test "almanac roundtrip on subframe 4 and subframe 5 pages" {
  // satellite 12 -> subframe 4 page 12
  let a = sample_almanac(12)
  let bits = encode_almanac(a, 302400L)
  let norm = match normalize_subframe(bits) {
    Ok(v) => v
    Err(_) => fail("almanac normalization failed")
  }
  let hdr = match decode_header(norm) {
    Ok(h) => h
    Err(_) => fail("almanac header invalid")
  }
  if hdr.id != 4 || hdr.sow != 302400L {
    fail("almanac header mismatch: id=\{hdr.id} sow=\{hdr.sow}")
  }
  let back = match decode_almanac(bits) {
    Ok(v) => v
    Err(e) => fail("almanac decode failed: " + e.to_text())
  }
  if !same_almanac(a, back) {
    fail("almanac roundtrip mismatch (sf4)")
  }
  // satellite 27 -> subframe 5 page 3
  let b = sample_almanac(27)
  let bits5 = encode_almanac(b, 302406L)
  let norm5 = match normalize_subframe(bits5) {
    Ok(v) => v
    Err(_) => fail("almanac sf5 normalization failed")
  }
  let hdr5 = match decode_header(norm5) {
    Ok(h) => h
    Err(_) => fail("almanac sf5 header invalid")
  }
  if hdr5.id != 5 {
    fail("expected subframe 5, got \{hdr5.id}")
  }
  let back5 = match decode_almanac(bits5) {
    Ok(v) => v
    Err(e) => fail("almanac sf5 decode failed: " + e.to_text())
  }
  if !same_almanac(b, back5) {
    fail("almanac roundtrip mismatch (sf5)")
  }
}

///|
test "almanac page validation rejects non-almanac subframes" {
  let (sf1, _, _) = encode_d1(sample_d1())
  match decode_almanac(sf1) {
    Ok(_) => fail("basic subframe accepted as almanac")
    Err(BadAlmanacPage(_)) => ()
    Err(_) => fail("wrong error for basic subframe")
  }
  // subframe 5 with an out-of-range page number (7 is a health page)
  let bad = encode_almanac(sample_almanac(27), 302406L)
  bad.set_unsigned(p_al_pnum, 7L)
  seal_subframe(bad)
  match decode_almanac(bad) {
    Ok(_) => fail("page 7 accepted as almanac")
    Err(BadAlmanacPage(7)) => ()
    Err(_) => fail("wrong error for page 7")
  }
}

///|
test "almanac position uses the satellite-number inclination rule" {
  // delta_i = 0 -> GEO (i0 = 0) lies in the equatorial plane,
  // MEO/IGSO (i0 = 0.30*pi) does not.
  let geoSrc = sample_almanac(3)
  let geoSrc0 = {
    sat_id: geoSrc.sat_id,
    toa_raw: geoSrc.toa_raw,
    sqrt_a_raw: geoSrc.sqrt_a_raw,
    ecc_raw: geoSrc.ecc_raw,
    omega_raw: geoSrc.omega_raw,
    m0_raw: geoSrc.m0_raw,
    omega0_raw: geoSrc.omega0_raw,
    omega_dot_raw: geoSrc.omega_dot_raw,
    delta_i_raw: 0L,
    af0_raw: geoSrc.af0_raw,
    af1_raw: geoSrc.af1_raw,
  }
  let (gx, gy, gz, _) = almanac_position(geoSrc0, 245760.0)
  let gr = (gx * gx + gy * gy + gz * gz).sqrt()
  if gz.abs() > 1.0e-6 * gr {
    fail("GEO almanac should be equatorial, got z=\{gz}")
  }
  if gr < 2.0e7 || gr > 3.0e7 {
    fail("unexpected almanac radius \{gr}")
  }
  // omega = 0 and M0 = pi/2 put the satellite at argument of latitude
  // ~90 deg at t = toa, so |z|/r ~ sin(0.30*pi).
  let meoSrc = sample_almanac(11)
  let meoSrc0 = {
    sat_id: meoSrc.sat_id,
    toa_raw: meoSrc.toa_raw,
    sqrt_a_raw: meoSrc.sqrt_a_raw,
    ecc_raw: meoSrc.ecc_raw,
    omega_raw: 0L,
    m0_raw: 4194304L, // pi/2 in units of pi*2^-23
    omega0_raw: meoSrc.omega0_raw,
    omega_dot_raw: meoSrc.omega_dot_raw,
    delta_i_raw: 0L,
    af0_raw: meoSrc.af0_raw,
    af1_raw: meoSrc.af1_raw,
  }
  let (mx, my, mz, _) = almanac_position(meoSrc0, 245760.0)
  let mr = (mx * mx + my * my + mz * mz).sqrt()
  let ratio = mz.abs() / mr
  if ratio < 0.78 || ratio > 0.84 {
    fail("MEO almanac inclination wrong: |z|/r=\{ratio}")
  }
  // clock bias at t = toa is a0
  let (_, _, _, clk) = almanac_position(geoSrc0, 245760.0)
  let expected = 105.0 * 9.5367431640625e-7
  if (clk - expected).abs() > 1.0e-15 {
    fail("almanac clock scaling wrong: \{clk}")
  }
}

///|
test "extended almanac pages cover satellites 31 to 63" {
  let sats = [31, 43, 44, 56, 57, 63]
  for s in sats {
    let a = sample_almanac(s)
    let bits = encode_almanac(a, 302412L)
    let norm = match normalize_subframe(bits) {
      Ok(v) => v
      Err(_) => fail("extended almanac normalization failed")
    }
    let hdr = match decode_header(norm) {
      Ok(h) => h
      Err(_) => fail("extended almanac header invalid")
    }
    if hdr.id != 5 {
      fail("extended page not in subframe 5 (sat \{s})")
    }
    let page = norm.get_unsigned(p_al_pnum).to_int()
    if page < 11 || page > 23 {
      fail("extended page out of range: \{page}")
    }
    let back = match decode_almanac(bits) {
      Ok(v) => v
      Err(e) => fail("extended decode failed (sat \{s}): " + e.to_text())
    }
    if !same_almanac(a, back) {
      fail("extended almanac roundtrip mismatch (sat \{s})")
    }
  }
}

///|
test "extended almanac pages reject reserved combinations" {
  // table 5-13: page 18..23 with AmID 11 is reserved.
  let bits = encode_almanac(sample_almanac(63), 302412L)
  bits.set_unsigned(p_al_pnum, 18L)
  bits.set_unsigned(p_al_amid, 3L)
  seal_subframe(bits)
  match decode_almanac(bits) {
    Ok(_) => fail("reserved page 18 / AmID 3 accepted")
    Err(BadAlmanacPage(18)) => ()
    Err(_) => fail("wrong error for reserved page 18")
  }
  // AmID 00 on an extended page is reserved.
  let b2 = encode_almanac(sample_almanac(31), 302412L)
  b2.set_unsigned(p_al_pnum, 11L)
  b2.set_unsigned(p_al_amid, 0L)
  seal_subframe(b2)
  match decode_almanac(b2) {
    Ok(_) => fail("AmID 0 on page 11 accepted")
    Err(BadAlmanacPage(11)) => ()
    Err(_) => fail("wrong error for AmID 0")
  }
  // AmID 01 with page 18 maps to satellite 38 (valid).
  let b3 = encode_almanac(sample_almanac(31), 302412L)
  b3.set_unsigned(p_al_pnum, 18L)
  b3.set_unsigned(p_al_amid, 1L)
  seal_subframe(b3)
  match decode_almanac(b3) {
    Ok(a) => if a.sat_id != 38 { fail("page 18 / AmID 1 should be satellite 38") }
    Err(e) => fail("page 18 / AmID 1 rejected: " + e.to_text())
  }
}
