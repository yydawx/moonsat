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
