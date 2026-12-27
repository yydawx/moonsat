// Boundary and error-path tests for headers, decoders, assemblers, BitVec
// parsing and health page selectors. Raw frames are edited in normalized data
// order first and then re-sealed via seal_subframe.

///|
fn sealed_edit(raw : BitVec, edit : (BitVec) -> Unit) -> BitVec {
  let norm = match normalize_subframe(raw) {
    Ok(b) => b
    Err(_) => return BitVec::new(0)
  }
  edit(norm)
  seal_subframe(norm)
  norm
}

///|
test "D1 header and normalize_subframe reject invalid lengths and fields" {
  match decode_header(BitVec::new(299)) {
    Err(BadLength(299)) => ()
    _ => fail("decode_header accepted 299-bit frame")
  }
  match decode_header_norm(BitVec::new(10)) {
    Err(BadLength(10)) => ()
    _ => fail("decode_header_norm accepted 10-bit frame")
  }
  let sf1 = encode_sf1(sample_d1())
  let bad_pre = sealed_edit(sf1, fn(b) {
    for i in 1..=11 {
      b.set(i, false)
    }
  })
  match decode_header(bad_pre) {
    Err(BadPreamble) => ()
    _ => fail("decode_header accepted bad preamble")
  }
  for bad_id in [0L, 6L] {
    let b = sealed_edit(sf1, fn(x) { x.set_unsigned(p_fraid, bad_id) })
    match decode_header(b) {
      Err(BadSubframeId(id)) => assert_eq(id.to_int64(), bad_id)
      _ => fail("decode_header accepted out-of-range FraID")
    }
  }
  let bad_sow = sealed_edit(sf1, fn(x) { x.set_unsigned(p_sow, 604800L) })
  match decode_header(bad_sow) {
    Err(BadField(_)) => ()
    _ => fail("decode_header accepted SOW >= 604800")
  }
  match decode_sf1(encode_sf2(sample_d1())) {
    Err(BadSubframeId(2)) => ()
    _ => fail("decode_sf1 accepted subframe 2")
  }
}

///|
test "D2 header handles page types and rejects malformed raw inputs" {
  match decode_d2_header(BitVec::new(100)) {
    Err(BadLength(100)) => ()
    _ => fail("decode_d2_header accepted 100-bit input")
  }
  match decode_d2_header_norm(BitVec::new(100)) {
    Err(BadLength(100)) => ()
    _ => fail("decode_d2_header_norm accepted 100-bit input")
  }
  let p1 = encode_d2_sf1_page(sample_d1(), 1, 302400L)
  let bad_pre = sealed_edit(p1, fn(b) {
    for i in 1..=11 {
      b.set(i, false)
    }
  })
  match decode_d2_header(bad_pre) {
    Err(BadPreamble) => ()
    _ => fail("decode_d2_header accepted bad preamble")
  }
  for bad_id in [0L, 6L] {
    let b = sealed_edit(p1, fn(x) { x.set_unsigned(p_fraid, bad_id) })
    match decode_d2_header(b) {
      Err(BadSubframeId(id)) => assert_eq(id.to_int64(), bad_id)
      _ => fail("decode_d2_header accepted out-of-range FraID")
    }
  }
  let sf5 = BitVec::new(300)
  fill_header(sf5, 5, 1230L)
  sf5.set_unsigned(p_d2_pnum5, 12L)
  seal_subframe(sf5)
  match decode_d2_header(sf5) {
    Ok(h) => {
      assert_eq(h.sf, 5)
      assert_eq(h.page, 12)
      assert_eq(h.sow, 1230L)
    }
    Err(e) => fail("D2 subframe 5 header rejected: " + e.to_text())
  }
  let sf3 = BitVec::new(300)
  fill_header(sf3, 3, 300L)
  seal_subframe(sf3)
  match decode_d2_header(sf3) {
    Ok(h) => assert_eq(h.page, 0)
    Err(e) => fail("D2 subframe 3 header rejected: " + e.to_text())
  }
  let bad_sow = sealed_edit(p1, fn(x) { x.set_unsigned(p_sow, 604800L) })
  match decode_d2_header(bad_sow) {
    Err(BadField(_)) => ()
    _ => fail("decode_d2_header accepted SOW >= 604800")
  }
}

///|
test "decode_d2_sf1 and D2Assembler reject bad pages, lengths and headers" {
  let src = sample_d1()
  let pages = d2_cycle(src, 302400L)
  match decode_d2_sf1([pages[0]], 11) {
    Err(BadD2Page(1)) => ()
    _ => fail("decode_d2_sf1 accepted short page list")
  }

  let short_pages = pages.copy()
  short_pages[3] = BitVec::new(299)
  match decode_d2_sf1(short_pages, 11) {
    Err(BadLength(299)) => ()
    _ => fail("decode_d2_sf1 accepted 299-bit page")
  }

  let bad_hdr_pages = pages.copy()
  bad_hdr_pages[2] = sealed_edit(pages[2], fn(b) {
    for i in 1..=11 {
      b.set(i, false)
    }
  })
  match decode_d2_sf1(bad_hdr_pages, 11) {
    Err(BadPreamble) => ()
    _ => fail("decode_d2_sf1 accepted bad page preamble")
  }

  let bad_sow_pages = pages.copy()
  bad_sow_pages[4] = sealed_edit(pages[4], fn(b) { b.set_unsigned(p_sow, 604800L) })
  match decode_d2_sf1(bad_sow_pages, 11) {
    Err(BadField(_)) => ()
    _ => fail("decode_d2_sf1 accepted out-of-week SOW")
  }

  let wrong_sf_pages = pages.copy()
  wrong_sf_pages[0] = encode_sf2(src)
  match decode_d2_sf1(wrong_sf_pages, 11) {
    Err(BadD2Page(_)) => ()
    _ => fail("decode_d2_sf1 accepted non-D2 subframe header")
  }

  let a0 = D2Assembler::new(3)
  let (_, out_short) = a0.push(BitVec::new(299))
  assert_true(out_short is None)
  let bad_hdr = sealed_edit(pages[0], fn(b) { b.set_unsigned(p_fraid, 0L) })
  let (_, out_bad) = a0.push(bad_hdr)
  assert_true(out_bad is None)
}

///|
test "D1Assembler ignores invalid lengths/headers and retains best SOW pairs" {
  let a0 = D1Assembler::new(11)
  let (_, out_short) = a0.push(BitVec::new(250))
  assert_true(out_short is None)
  let bad_id = sealed_edit(encode_sf1(sample_d1()), fn(b) {
    b.set_unsigned(p_fraid, 0L)
  })
  let (_, out_bad) = a0.push(bad_id)
  assert_true(out_bad is None)

  // Stale SF1(0) followed by SF2(30), SF3(36): keep the compatible (SF2,SF3)
  // pair and drop stale SF1, then complete with a matching SF1(24).
  let a = a0
  let (a1, _) = a.push(encode_sf1(sample_d1().with_sow(0L)))
  let (a2, _) = a1.push(encode_sf2(sample_d1().with_sow(30L)))
  let (a3, out3) = a2.push(encode_sf3(sample_d1().with_sow(36L)))
  assert_true(out3 is None)
  assert_true(a3.sf1 is None)
  assert_true(a3.sf2 is Some(_))
  assert_true(a3.sf3 is Some(_))
  let (_, out4) = a3.push(encode_sf1(sample_d1().with_sow(24L)))
  match out4 {
    Some(m) => assert_eq(m.sow, 24L)
    None => fail("expected completion from retained SF2+SF3 pair and late SF1")
  }

  // No compatible pair: keep only the just-arrived subframe slot.
  // hdr.id == 3 case.
  let b = a0
  let (b1, _) = b.push(encode_sf1(sample_d1().with_sow(0L)))
  let (b2, _) = b1.push(encode_sf2(sample_d1().with_sow(30L)))
  let (b3, out_b3) = b2.push(encode_sf3(sample_d1().with_sow(90L)))
  assert_true(out_b3 is None)
  assert_true(b3.sf1 is None)
  assert_true(b3.sf2 is None)
  match b3.sf3 {
    Some(s) => assert_eq(s.sow, 90L)
    None => fail("expected SF3(90) to be retained as latest slot")
  }

  // hdr.id == 1 case: SF2(30) + SF3(90) present, then SF1(0) arrives.
  let (c1, _) = a0.push(encode_sf2(sample_d1().with_sow(30L)))
  let (c2, _) = c1.push(encode_sf3(sample_d1().with_sow(90L)))
  let (c3, _) = c2.push(encode_sf1(sample_d1().with_sow(0L)))
  assert_true(c3.sf2 is None)
  assert_true(c3.sf3 is None)
  match c3.sf1 {
    Some(s) => assert_eq(s.sow, 0L)
    None => fail("expected SF1(0) to be retained as latest slot")
  }

  // hdr.id == 2 case: SF1(0) + SF3(90) present, then SF2(30) arrives.
  let (d1, _) = a0.push(encode_sf1(sample_d1().with_sow(0L)))
  let (d2, _) = d1.push(encode_sf3(sample_d1().with_sow(90L)))
  let (d3, _) = d2.push(encode_sf2(sample_d1().with_sow(30L)))
  assert_true(d3.sf1 is None)
  assert_true(d3.sf3 is None)
  match d3.sf2 {
    Some(s) => assert_eq(s.sow, 30L)
    None => fail("expected SF2(30) to be retained as latest slot")
  }

  // SF1+SF3 compatible at +12 with mismatched SF2: retain SF1 and SF3.
  let (e1, _) = a0.push(encode_sf1(sample_d1().with_sow(0L)))
  let (e2, _) = e1.push(encode_sf2(sample_d1().with_sow(30L)))
  let (e3, _) = e2.push(encode_sf3(sample_d1().with_sow(12L)))
  assert_true(e3.sf2 is None)
  assert_true(e3.sf1 is Some(_))
  assert_true(e3.sf3 is Some(_))
}

///|
test "BitVec hex parsing accepts uppercase and whitespace and renders bits" {
  let bv = match BitVec::from_hex("AB cd\nEf\t01\r ") {
    Some(v) => v
    None => fail("uppercase/whitespace hex rejected")
  }
  assert_eq(bv.length(), 32)
  assert_eq(bv.to_hex(), "abcdef01")
  let a5 = match BitVec::from_hex("A5") {
    Some(v) => v
    None => fail("A5 hex rejected")
  }
  assert_eq(a5.to_string(), "10100101")
  assert_true(BitVec::from_hex("12_3") is None)
  assert_true(BitVec::from_hex("xyz") is None)
}

///|
test "health page 24 rejects invalid AmID and zero-length encodings fail cleanly" {
  let h0 = encode_almanac_health(24, 0, 0L, [], 100L)
  match decode_almanac_health(h0) {
    Err(BadAlmanacPage(24)) => ()
    _ => fail("AmID=0 on page 24 was not rejected")
  }
  let h_empty = encode_almanac_health(9, 0, 0L, [], 100L)
  match decode_almanac_health(h_empty) {
    Err(BadLength(0)) => ()
    _ => fail("zero-length health frame did not fail with BadLength")
  }
}
