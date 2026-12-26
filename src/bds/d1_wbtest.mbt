///|
fn sample_d1() -> D1Message {
  {
    prn: 11,
    week: 900L,
    sow: 302400L,
    urai: 3L,
    sath1: false,
    aodc: 7L,
    aode: 9L,
    toc_raw: 40000L,
    af0_raw: 12345L,
    af1_raw: -67L,
    af2_raw: -3L,
    tgd1_raw: -25L,
    tgd2_raw: 7L,
    alpha0: -12L,
    alpha1: 34L,
    alpha2: -56L,
    alpha3: 78L,
    beta0: 90L,
    beta1: -123L,
    beta2: 45L,
    beta3: -6L,
    delta_n_raw: 1000L,
    cuc_raw: -1234L,
    cus_raw: 2345L,
    crc_raw: 1500L,
    crs_raw: -1600L,
    cic_raw: -2200L,
    cis_raw: 3300L,
    m0_raw: 123456789L,
    omega0_raw: -234567890L,
    i0_raw: 987654321L,
    omega_raw: -345678901L,
    omega_dot_raw: -2670000L,
    idot_raw: -150L,
    sqrt_a_raw: 2702145997L,
    ecc_raw: 1717987L,
    toe_raw: 30239L,
  }
}

///|
fn same_d1(a : D1Message, b : D1Message) -> Bool {
  a.prn == b.prn &&
  a.week == b.week &&
  a.sow == b.sow &&
  a.urai == b.urai &&
  a.sath1 == b.sath1 &&
  a.aodc == b.aodc &&
  a.aode == b.aode &&
  a.toc_raw == b.toc_raw &&
  a.af0_raw == b.af0_raw &&
  a.af1_raw == b.af1_raw &&
  a.af2_raw == b.af2_raw &&
  a.tgd1_raw == b.tgd1_raw &&
  a.tgd2_raw == b.tgd2_raw &&
  a.alpha0 == b.alpha0 &&
  a.alpha1 == b.alpha1 &&
  a.alpha2 == b.alpha2 &&
  a.alpha3 == b.alpha3 &&
  a.beta0 == b.beta0 &&
  a.beta1 == b.beta1 &&
  a.beta2 == b.beta2 &&
  a.beta3 == b.beta3 &&
  a.delta_n_raw == b.delta_n_raw &&
  a.cuc_raw == b.cuc_raw &&
  a.cus_raw == b.cus_raw &&
  a.crc_raw == b.crc_raw &&
  a.crs_raw == b.crs_raw &&
  a.cic_raw == b.cic_raw &&
  a.cis_raw == b.cis_raw &&
  a.m0_raw == b.m0_raw &&
  a.omega0_raw == b.omega0_raw &&
  a.i0_raw == b.i0_raw &&
  a.omega_raw == b.omega_raw &&
  a.omega_dot_raw == b.omega_dot_raw &&
  a.idot_raw == b.idot_raw &&
  a.sqrt_a_raw == b.sqrt_a_raw &&
  a.ecc_raw == b.ecc_raw &&
  a.toe_raw == b.toe_raw
}

///|
test "d1 subframes roundtrip through encode and decode" {
  let msg = sample_d1()
  let (sf1, sf2, sf3) = encode_d1(msg)
  let decoded = match decode_d1(sf1, sf2, sf3, msg.prn) {
    Ok(m) => m
    Err(_) => fail("decode_d1 failed")
  }
  if !same_d1(msg, decoded) {
    fail("roundtrip mismatch")
  }
}

///|
test "single-bit errors are corrected by BCH" {
  let msg = sample_d1()
  let (_, sf2, _) = encode_d1(msg)
  let corrupted = BitVec::new(subframe_bits)
  for i in 1..=subframe_bits {
    corrupted.set(i, sf2.get(i))
  }
  // Flip one bit inside an information region (word 4, cw2 area).
  corrupted.set(100, !corrupted.get(100))
  let decoded = match decode_d1(encode_sf1(msg), corrupted, encode_sf3(msg), msg.prn) {
    Ok(m) => m
    Err(_) => fail("single-bit error should be corrected")
  }
  if !same_d1(msg, decoded) {
    fail("corrected subframe mismatched")
  }
}

///|
test "preamble is validated" {
  let msg = sample_d1()
  let (sf1, sf2, sf3) = encode_d1(msg)
  sf1.set(1, !sf1.get(1))
  match decode_d1(sf1, sf2, sf3, msg.prn) {
    Ok(_) => fail("bad preamble accepted")
    Err(BadPreamble) => ()
    Err(_) => fail("wrong error for bad preamble")
  }
}

///|
test "invalid subframe id is rejected" {
  let msg = sample_d1()
  let (sf1, sf2, sf3) = encode_d1(msg)
  // Force FraID to 7 (reserved) without touching parity semantics:
  sf1.set_unsigned(p_fraid, 7)
  match decode_d1(sf1, sf2, sf3, msg.prn) {
    Ok(_) => fail("invalid FraID accepted")
    Err(BadSubframeId(_)) => ()
    Err(_) => fail("wrong error for invalid FraID")
  }
}

///|
test "bad length is rejected" {
  let msg = sample_d1()
  let (_, sf2, sf3) = encode_d1(msg)
  let short = BitVec::new(299)
  match decode_d1(short, sf2, sf3, msg.prn) {
    Ok(_) => fail("bad length accepted")
    Err(BadLength(299)) => ()
    Err(_) => fail("wrong error for bad length")
  }
}

///|
test "to_ephemeris applies ICD scale factors" {
  let msg = sample_d1()
  let eph = msg.to_ephemeris()
  if eph.toe != 30239.0 * 8.0 {
    fail("toe scaling wrong: \{eph.toe}")
  }
  if eph.toc != 40000.0 * 8.0 {
    fail("toc scaling wrong: \{eph.toc}")
  }
  let sqrt_a = 2702145997.0 * 1.9073486328125e-6
  let a = sqrt_a * sqrt_a
  if (eph.a - a).abs() > 1.0e-3 {
    fail("semi-major axis mismatch: \{eph.a} vs \{a}")
  }
  // MEO orbit sanity through the orbit model.
  let st = satellite_state(eph, eph.toe + 300.0)
  let r = (st.x * st.x + st.y * st.y + st.z * st.z).sqrt()
  if r < 2.5e7 || r > 2.9e7 {
    fail("orbit radius out of MEO range: \{r}")
  }
}


///|
test "split_subframes finds subframes in a noisy stream" {
  let msg = sample_d1()
  let (sf1, sf2, sf3) = encode_d1(msg)
  let raw = BitVec::new(7 + 3 * subframe_bits)
  // 7 bits of leading junk
  for i in 1..=7 {
    raw.set(i, i % 2 == 0)
  }
  for i in 1..=subframe_bits {
    raw.set(7 + i, sf1.get(i))
    raw.set(7 + subframe_bits + i, sf2.get(i))
    raw.set(7 + 2 * subframe_bits + i, sf3.get(i))
  }
  let found = split_subframes(raw)
  if found.length() != 3 {
    fail("expected 3 subframes, got \{found.length()}")
  }
  let decoded = match decode_d1(found[0], found[1], found[2], msg.prn) {
    Ok(m) => m
    Err(_) => fail("decode_d1 failed on split subframes")
  }
  if !same_d1(msg, decoded) {
    fail("split subframe roundtrip mismatch")
  }
}

///|
test "to_ephemeris applies all ICD scale factors exactly" {
  let m = sample_d1()
  let e = m.to_ephemeris()
  let close = fn(a : Double, b : Double) -> Bool {
    (a - b).abs() <= b.abs() * 1.0e-14 + 1.0e-28
  }
  let sqrt_a = m.sqrt_a_raw.to_double() * 1.9073486328125e-6 // 2^-19
  assert_true(close(e.a, sqrt_a * sqrt_a))
  assert_true(close(e.ecc, m.ecc_raw.to_double() * 1.1641532182693481e-10)) // 2^-33
  let ang31 = dpi / 2147483648.0 // pi * 2^-31
  assert_true(close(e.i0, m.i0_raw.to_double() * ang31))
  assert_true(close(e.omega0, m.omega0_raw.to_double() * ang31))
  assert_true(close(e.omega, m.omega_raw.to_double() * ang31))
  assert_true(close(e.m0, m.m0_raw.to_double() * ang31))
  let ang43 = dpi / 8796093022208.0 // pi * 2^-43
  assert_true(close(e.delta_n, m.delta_n_raw.to_double() * ang43))
  assert_true(close(e.omega_dot, m.omega_dot_raw.to_double() * ang43))
  assert_true(close(e.i_dot, m.idot_raw.to_double() * ang43))
  assert_true(close(e.cuc, m.cuc_raw.to_double() * 4.656612873077393e-10)) // 2^-31
  assert_true(close(e.cus, m.cus_raw.to_double() * 4.656612873077393e-10))
  assert_true(close(e.cic, m.cic_raw.to_double() * 4.656612873077393e-10))
  assert_true(close(e.cis, m.cis_raw.to_double() * 4.656612873077393e-10))
  assert_true(close(e.crc, m.crc_raw.to_double() * 0.015625)) // 2^-6
  assert_true(close(e.crs, m.crs_raw.to_double() * 0.015625))
  assert_true(close(e.toe, m.toe_raw.to_double() * 8.0))
  assert_true(close(e.toes, e.toe))
  assert_true(close(e.toc, m.toc_raw.to_double() * 8.0))
  assert_true(close(e.af0, m.af0_raw.to_double() * 1.1641532182693481e-10)) // 2^-33
  assert_true(close(e.af1, m.af1_raw.to_double() * 8.881784197001252e-16)) // 2^-50
  assert_true(close(e.af2, m.af2_raw.to_double() * 1.3552527156068805e-20)) // 2^-66
}

///|
fn spec_segs_in(specs : Array[FieldSpec], name : String) -> Array[(Int, Int)] {
  for s in specs {
    if s.name == name {
      return s.segs
    }
  }
  []
}

///|
test "raw subframe decoders normalize internally and field specs are isolated" {
  let m = sample_d1()
  let (r1, r2, r3) = encode_d1(m)
  match (decode_sf1_raw(r1), decode_sf2_raw(r2), decode_sf3_raw(r3), decode_header_raw(r1)) {
    (Ok(d1), Ok(d2), Ok(d3), Ok(h)) => {
      assert_eq(d1.week, m.week)
      assert_eq(d1.sow, m.sow)
      assert_eq(d1.toc_raw, m.toc_raw)
      assert_eq(d2.m0_raw, m.m0_raw)
      assert_eq(d2.delta_n_raw, m.delta_n_raw)
      assert_eq(d3.i0_raw, m.i0_raw)
      assert_eq(d3.omega_dot_raw, m.omega_dot_raw)
      assert_eq(h.id, 1)
      assert_eq(h.sow, m.sow)
    }
    _ => fail("raw subframe decoders failed on valid encoded frames")
  }
  let norm1 = normalize_subframe(r1).unwrap()
  let norm2 = normalize_subframe(r2).unwrap()
  let norm3 = normalize_subframe(r3).unwrap()
  let norms = [norm1, norm2, norm3]
  let specs = d1_field_specs()
  assert_eq(norms[0].get_unsigned(spec_segs_in(specs, "Pre")), 0b11100010010L)
  assert_eq(norms[0].get_unsigned(spec_segs_in(specs, "SOW")), m.sow)
  assert_eq(norms[0].get_unsigned(spec_segs_in(specs, "URAI")), m.urai)
  assert_eq(norms[0].get_unsigned(spec_segs_in(specs, "WN")), m.week)
  assert_eq(norms[1].get_unsigned(spec_segs_in(specs, "√A")), m.sqrt_a_raw)
  assert_eq(norms[1].get_signed(spec_segs_in(specs, "M0")), m.m0_raw)
  for s in specs {
    let _ = norms[s.sf - 1].get_unsigned(s.segs)
  }
  // Mutating returned metadata must not touch global tables.
  for s in specs {
    if s.name == "SOW" {
      s.segs[0] = (1, 4)
      s.segs.push((40, 4))
    }
  }
  let (n1, n2, n3) = encode_d1(m)
  match decode_d1(n1, n2, n3, m.prn) {
    Ok(back) => assert_true(same_d1(m, back))
    Err(e) => fail("mutating FieldSpec corrupted global encoder/decoder: \{e.to_text()}")
  }
  assert_eq(spec_segs_in(d1_field_specs(), "SOW")[0], (19, 8))
}

///|
test "split_subframes rejects false preamble candidates and finds real frames" {
  let m1 = sample_d1().with_sow(1002L)
  let r1 = encode_sf1(m1)
  let r2 = encode_sf2(m1.with_sow(1008L))
  let r3 = encode_sf3(m1.with_sow(1014L))
  let raw = BitVec::new(1000)
  let pre_int = 0b11100010010
  for k in 0..<11 {
    raw.set(21 + k, ((pre_int >> (10 - k)) & 1) == 1)
  }
  // Bits 36..38 are FraID of the false candidate at position 21 -> left 000.
  for i in 0..<300 {
    raw.set(101 + i, r1.get(i + 1))
    raw.set(401 + i, r2.get(i + 1))
    raw.set(701 + i, r3.get(i + 1))
  }
  let found = split_subframes(raw)
  assert_eq(found.length(), 3)
  match decode_d1(found[0], found[1], found[2], 11) {
    Ok(back) => {
      assert_eq(back.sow, 1002L)
      assert_true(same_d1(m1, back))
    }
    Err(e) => fail("decode after false preamble failed: \{e.to_text()}")
  }
}
