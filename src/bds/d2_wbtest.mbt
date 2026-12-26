///|
test "public decode_d2_header takes raw frames and rejects SOW >= week" {
  let src = sample_d1()
  let pg = encode_d2_sf1_page(src, 3, 126L)
  match decode_d2_header(pg) {
    Ok(h) => {
      assert_eq(h.sf, 1)
      assert_eq(h.page, 3)
      assert_eq(h.sow, 126L)
    }
    Err(e) => fail("decode_d2_header failed on raw encoded page: \{e.to_text()}")
  }
  let pg_bad = encode_d2_sf1_page(src, 1, 604800L)
  match decode_d2_header(pg_bad) {
    Err(BadField(_)) => ()
    _ => fail("decode_d2_header accepted SOW=604800 without BadField")
  }
}

///|
fn d2_cycle(msg : D1Message, sow0 : Int64) -> Array[BitVec] {
  let pages : Array[BitVec] = []
  for p in 1..=10 {
    pages.push(encode_d2_sf1_page(msg, p, (sow0 + 3L * (p - 1).to_int64()) % 604800L))
  }
  pages
}

///|
test "D2 subframe 1 page cycle roundtrips through the streaming assembler" {
  let src = sample_d1()
  let pages = d2_cycle(src, 302400L)
  let mut st = D2Assembler::new(src.prn)
  let mut got : D1Message? = None
  for i, pg in pages {
    let (next, msg) = st.push(pg)
    st = next
    if i < 9 {
      if msg is Some(_) {
        fail("message emitted early on page \{i + 1}")
      }
    } else {
      got = msg
    }
  }
  match got {
    Some(m) =>
      if !same_d1(src, m) {
        fail("D2 roundtrip mismatch")
      }
    None => fail("D2 assembler did not emit after page 10")
  }
}

///|
fn extremes_d1() -> D1Message {
  {
    prn: 3,
    week: 8191L,
    sow: 604797L,
    urai: 15L,
    sath1: true,
    aodc: 31L,
    aode: 31L,
    toc_raw: 131071L,
    af0_raw: -8388608L,
    af1_raw: -2097152L,
    af2_raw: -1024L,
    tgd1_raw: -512L,
    tgd2_raw: 511L,
    alpha0: -128L,
    alpha1: 127L,
    alpha2: -128L,
    alpha3: 127L,
    beta0: -128L,
    beta1: 127L,
    beta2: -128L,
    beta3: 127L,
    delta_n_raw: -32768L,
    cuc_raw: -131072L,
    cus_raw: 131071L,
    crc_raw: -131072L,
    crs_raw: 131071L,
    cic_raw: -131072L,
    cis_raw: 131071L,
    m0_raw: -2147483648L,
    omega0_raw: 2147483647L,
    i0_raw: -2147483648L,
    omega_raw: 2147483647L,
    omega_dot_raw: -8388608L,
    idot_raw: 8191L,
    sqrt_a_raw: 4294967295L,
    ecc_raw: 4294967295L,
    toe_raw: 131071L,
  }
}

///|
test "D2 split fields preserve sign and 32-bit extremes" {
  let src = extremes_d1()
  // sow wraps past the week boundary: 604797 -> 604800 (= 0) -> 3 ...
  let pages = d2_cycle(src, 604797L)
  let back = match decode_d2_sf1(pages, src.prn) {
    Ok(m) => m
    Err(e) => fail("D2 extremes decode failed: " + e.to_text())
  }
  if !same_d1(src, back) {
    fail("D2 extremes roundtrip mismatch")
  }
}

///|
test "D2 decode rejects malformed page cycles" {
  let src = sample_d1()
  let pages = d2_cycle(src, 302400L)
  // only 9 pages
  let nine : Array[BitVec] = []
  for i in 0..<9 {
    nine.push(pages[i])
  }
  match decode_d2_sf1(nine, src.prn) {
    Ok(_) => fail("short page cycle accepted")
    Err(BadD2Page(9)) => ()
    Err(_) => fail("wrong error for short cycle")
  }
  // pages 2 and 3 swapped
  let swapped = d2_cycle(src, 302400L)
  let tmp = swapped[1]
  swapped[1] = swapped[2]
  swapped[2] = tmp
  match decode_d2_sf1(swapped, src.prn) {
    Ok(_) => fail("swapped pages accepted")
    Err(BadD2Page(3)) => ()
    Err(_) => fail("wrong error for swapped pages")
  }
  // wrong SOW step on page 5
  let bad_sow = d2_cycle(src, 302400L)
  bad_sow[4] = encode_d2_sf1_page(src, 5, 302406L)
  match decode_d2_sf1(bad_sow, src.prn) {
    Ok(_) => fail("wrong SOW step accepted")
    Err(BadD2Page(5)) => ()
    Err(_) => fail("wrong error for SOW step")
  }
  // a D1 subframe 2 is not a D2 subframe 1 page
  let not_sf1 = d2_cycle(src, 302400L)
  not_sf1[3] = encode_sf2(src)
  match decode_d2_sf1(not_sf1, src.prn) {
    Ok(_) => fail("subframe 2 accepted as D2 page")
    Err(BadD2Page(_)) => ()
    Err(_) => fail("wrong error for subframe 2")
  }
}

///|
test "D2 assembler restarts on gaps and resumes on page 1" {
  let src = sample_d1()
  let pages = d2_cycle(src, 302400L)
  // pages 1..4 then a gap to page 6: state resets
  let mut st = D2Assembler::new(src.prn)
  for i in 0..<4 {
    let (next, msg) = st.push(pages[i])
    st = next
    if msg is Some(_) {
      fail("unexpected early message")
    }
  }
  let (a2, m2) = st.push(pages[5])
  if m2 is Some(_) {
    fail("message emitted on gap page")
  }
  let (a3, m3) = a2.push(pages[6])
  if m3 is Some(_) {
    fail("message emitted after gap without page 1")
  }
  // a full cycle after a gap still completes (with pages 1..4 from the
  // previous partial cycle irrelevant because page 1 starts fresh)
  let mut st2 = a3
  let mut got : D1Message? = None
  for i, pg in pages {
    let (next, msg) = st2.push(pg)
    st2 = next
    if i < 9 {
      if msg is Some(_) {
        fail("early message in cycle after gap")
      }
    } else {
      got = msg
    }
  }
  match got {
    Some(m) =>
      if !same_d1(src, m) {
        fail("cycle after gap mismatch")
      }
    None => fail("no message after gap recovery")
  }
  // restart mid-cycle: pages 1..9 then page 1 again, then 2..10
  let mut st3 = D2Assembler::new(src.prn)
  for i in 0..<9 {
    let (next, _) = st3.push(pages[i])
    st3 = next
  }
  let src2 = src.with_sow(302400L) // same message, new cycle start
  let pages2 = d2_cycle(src2, 302406L)
  // interleave a non-subframe-1 subframe: must not disturb the collector
  let (a4, _) = st3.push(pages2[0])
  let (a5, _) = a4.push(encode_sf2(src))
  let mut st4 = a5
  let mut got2 : D1Message? = None
  for i in 1..<10 {
    let (next, msg) = st4.push(pages2[i])
    st4 = next
    if i < 9 {
      if msg is Some(_) {
        fail("early message in restarted cycle")
      }
    } else {
      got2 = msg
    }
  }
  match got2 {
    Some(m) => if m.sow != 302406L { fail("restarted cycle SOW wrong: \{m.sow}") }
    None => fail("no message from restarted cycle")
  }
}

///|
test "D2 message feeds the shared ephemeris and orbit pipeline" {
  let src = sample_d1()
  let pages = d2_cycle(src, 302400L)
  let msg = match decode_d2_sf1(pages, src.prn) {
    Ok(m) => m
    Err(e) => fail("D2 decode failed: " + e.to_text())
  }
  let eph_d2 = msg.to_ephemeris()
  let eph_d1 = src.to_ephemeris()
  let s2 = satellite_state(eph_d2, 303000.0)
  let s1 = satellite_state(eph_d1, 303000.0)
  if (s2.x - s1.x).abs() > 1.0e-6 ||
    (s2.y - s1.y).abs() > 1.0e-6 ||
    (s2.z - s1.z).abs() > 1.0e-6 ||
    (s2.clock_bias - s1.clock_bias).abs() > 1.0e-12 {
    fail("D2 ephemeris orbit differs from D1 path")
  }
  let r1 = (s1.x * s1.x + s1.y * s1.y + s1.z * s1.z).sqrt()
  if r1 < 2.0e7 {
    fail("D2 orbit state implausible")
  }
  // GEO PRN 3 takes the ICD special rotation: same radius, different state.
  let geo = match decode_d2_sf1(pages, 3) {
    Ok(m) => m
    Err(e) => fail("D2 decode (GEO prn) failed: " + e.to_text())
  }
  let s3 = satellite_state(geo.to_ephemeris(), 303000.0)
  let r3 = (s3.x * s3.x + s3.y * s3.y + s3.z * s3.z).sqrt()
  if (r3 - r1).abs() > 1.0 {
    fail("GEO rotation changed the orbit radius: \{r3} vs \{r1}")
  }
  if (s3.x - s1.x).abs() < 1000.0 && (s3.y - s1.y).abs() < 1000.0 {
    fail("GEO PRN did not take the special rotation")
  }
}
