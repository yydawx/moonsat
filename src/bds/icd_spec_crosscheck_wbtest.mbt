// Physical-layer cross-check derived solely from BDS-SIS-ICD-B1I-3.0 (2019-02):
// - 5.1.3 图 5-2 (doc p.12): BCH(15,11,1) generator g(X) = 1 + X + X^4 and its
//   4-stage shift-register division circuit (11 info shifts, then 4 shifts with
//   feedback gates set for parity output).
// - 图 5-4 / 表 5-2 (doc p.14): after all 15 bits enter the division circuit,
//   state D3D2D1D0 indexes the 16-entry ROM error-signal table; XOR with the
//   received 15-bit word yields the corrected codeword.
// - 5.1.3 (doc p.15) 30-bit interleaved codeword layout:
//     X1^1 X2^1 X1^2 X2^2 ... X1^11 X2^11 P1^1 P2^1 P1^2 P2^2 P1^3 P2^3 P1^4 P2^4
//   where X_i^j is information bit j (1..11) of group i (1..2) and P_i^m is
//   parity bit m (1..4) of group i (MSB of each field first).
// - 5.2 图 5-7 (D1 word 1): preamble 11100010010 unprotected, FraID 3 bits and
//   SOW[19:12] 8 bits in word 1, SOW[11:0] 12 bits at start of word 2, and a
//   single non-interleaved BCH codeword on bits 16..30 of data order.

///|
fn icd_lfsr_step(reg : Int, b : Int) -> Int {
  let top = (reg >> 3) & 1
  let nxt = ((reg << 1) | b) & 0xF
  if top == 1 {
    nxt ^ 0b0011
  } else {
    nxt
  }
}

///|
fn icd_bch_codeword(info11 : Int) -> Int {
  let mut reg = 0
  for i in 0..<11 {
    reg = icd_lfsr_step(reg, (info11 >> (10 - i)) & 1)
  }
  for _ in 0..<4 {
    reg = icd_lfsr_step(reg, 0)
  }
  (info11 << 4) | reg
}

///|
fn icd_bch_syndrome(word15 : Int) -> Int {
  let mut reg = 0
  for i in 0..<15 {
    reg = icd_lfsr_step(reg, (word15 >> (14 - i)) & 1)
  }
  reg
}

///|
let icd_bch_rom : Array[Int] = [
  0b000000000000000,
  0b000000000000001,
  0b000000000000010,
  0b000000000010000,
  0b000000000000100,
  0b000000100000000,
  0b000000000100000,
  0b000010000000000,
  0b000000000001000,
  0b100000000000000,
  0b000001000000000,
  0b000000010000000,
  0b000000001000000,
  0b010000000000000,
  0b000100000000000,
  0b001000000000000,
]

///|
fn icd_rom_correct(word15 : Int) -> Int {
  word15 ^ icd_bch_rom[icd_bch_syndrome(word15)]
}

///|
fn icd_interleave_word(info1 : Int, info2 : Int) -> Int {
  let c1 = icd_bch_codeword(info1)
  let c2 = icd_bch_codeword(info2)
  let mut w = 0
  for j in 0..<11 {
    let s = 10 - j
    w = (w << 1) | ((c1 >> (4 + s)) & 1)
    w = (w << 1) | ((c2 >> (4 + s)) & 1)
  }
  for m in 0..<4 {
    let s = 3 - m
    w = (w << 1) | ((c1 >> s) & 1)
    w = (w << 1) | ((c2 >> s) & 1)
  }
  w
}

///|
/// Split a 30-bit on-air word (MSB = transmitted bit 1) into branch-1 and
/// branch-2 15-bit words by alternating positions, then correct both with
/// the ICD 表 5-2 ROM. Returns the two full corrected 15-bit codewords.
fn icd_split_and_correct(air30 : Int) -> (Int, Int) {
  let mut r1 = 0
  let mut r2 = 0
  for k in 0..<15 {
    r1 = (r1 << 1) | ((air30 >> (29 - 2 * k)) & 1)
    r2 = (r2 << 1) | ((air30 >> (28 - 2 * k)) & 1)
  }
  (icd_rom_correct(r1), icd_rom_correct(r2))
}

///|
fn air_word_int(raw : BitVec, word : Int) -> Int {
  let base = (word - 1) * 30
  let mut v = 0
  for i in 1..=30 {
    v = (v << 1) | (if raw.get(base + i) { 1 } else { 0 })
  }
  v
}

///|
fn norm_word22(norm : BitVec, word : Int) -> Int {
  let base = (word - 1) * 30
  let mut v = 0
  for i in 1..=22 {
    v = (v << 1) | (if norm.get(base + i) { 1 } else { 0 })
  }
  v
}

///|
fn lcg_next(s : Int64) -> Int64 {
  (s * 1103515245L + 12345L) % 2147483647L
}

///|
test "ICD 图 5-2 BCH LFSR encoder matches bch15_encode for all 2048 messages" {
  for info in 0..<2048 {
    assert_eq(bch15_encode(info), icd_bch_codeword(info))
    assert_eq(bch15_syndrome(icd_bch_codeword(info)), 0)
    assert_true(bch15_is_valid(icd_bch_codeword(info)))
  }
}

///|
test "ICD 表 5-2 ROM and LFSR syndrome match bch15 across all 32768 15-bit words" {
  for r in 0..<32768 {
    let syn = icd_bch_syndrome(r)
    assert_eq(bch15_syndrome(r), syn)
    assert_eq(bch15_is_valid(r), syn == 0)
    let expected = icd_rom_correct(r)
    let (fixed, ok) = bch15_correct(r)
    assert_true(ok)
    assert_eq(fixed, expected)
    assert_true(bch15_is_valid(fixed))
  }
}

///|
test "ICD 30-bit interleave layout matches library air words and deinterleave" {
  let mut seed = 123456789L
  for trial in 0..<2000 {
    let w = trial % 9 + 2 // interleaved words 2..10
    let base = (w - 1) * 30
    seed = lcg_next(seed)
    let d1 = (seed % 2048L).to_int()
    seed = lcg_next(seed)
    let d2 = (seed % 2048L).to_int()
    let sub = BitVec::new(300)
    fill_header(sub, (trial % 5) + 1, (trial * 6).to_int64())
    for i in 0..<11 {
      sub.set(base + i + 1, ((d1 >> (10 - i)) & 1) == 1)
      sub.set(base + 11 + i + 1, ((d2 >> (10 - i)) & 1) == 1)
    }
    seal_interleaved(sub, w)
    assert_eq(air_word_int(sub, w), icd_interleave_word(d1, d2))
    let (c1, c2) = icd_split_and_correct(air_word_int(sub, w))
    assert_eq(c1 >> 4, d1)
    assert_eq(c2 >> 4, d2)

    let norm = match normalize_subframe(sub) {
      Ok(v) => v
      Err(e) => fail("normalize_subframe failed on clean word: " + e.to_text())
    }
    assert_eq(norm_word22(norm, w), (d1 << 11) | d2)
  }
}

///|
test "full sealed subframe words 2..10 match ICD formula and recover data order" {
  let mut seed = 987654321L
  for _ in 0..<200 {
    seed = lcg_next(seed)
    let sub = BitVec::new(300)
    fill_header(sub, 2, 120000L + seed % 6000L)
    let expected22 : Array[Int] = []
    for w in 2..=10 {
      seed = lcg_next(seed)
      let d1 = (seed % 2048L).to_int()
      seed = lcg_next(seed)
      let d2 = (seed % 2048L).to_int()
      expected22.push(d1)
      expected22.push(d2)
      for i in 0..<11 {
        sub.set((w - 1) * 30 + i + 1, ((d1 >> (10 - i)) & 1) == 1)
        sub.set((w - 1) * 30 + 11 + i + 1, ((d2 >> (10 - i)) & 1) == 1)
      }
    }
    seal_subframe(sub)
    let expected_norm = match normalize_subframe(sub) {
      Ok(v) => v
      Err(e) => fail("clean subframe normalize failed: " + e.to_text())
    }
    for w in 2..=10 {
      let d1 = expected22[(w - 2) * 2]
      let d2 = expected22[(w - 2) * 2 + 1]
      assert_eq(air_word_int(sub, w), icd_interleave_word(d1, d2))
    }

    // Single-bit errors at every transmitted position of every word 2..10.
    for w in 2..=10 {
      for pos in 1..=30 {
        let bad = BitVec::new(300)
        for i in 1..=300 {
          bad.set(i, sub.get(i))
        }
        bad.set((w - 1) * 30 + pos, !bad.get((w - 1) * 30 + pos))
        let fixed = match normalize_subframe(bad) {
          Ok(v) => v
          Err(e) => fail("1-bit error failed to correct: " + e.to_text())
        }
        assert_eq(fixed.to_hex(), expected_norm.to_hex())
        let (c1, c2) = icd_split_and_correct(air_word_int(bad, w))
        assert_eq(((c1 >> 4) << 11) | (c2 >> 4), norm_word22(expected_norm, w))
      }
    }
  }
}

///|
test "D1 word 1 ICD header layout, SOW split and single non-interleaved BCH" {
  let msg = sample_d1()
  let sub = encode_sf1(msg)
  let pre = sub.get_unsigned(p_pre)
  assert_eq(pre, 0b11100010010L)
  assert_eq(p_fraid, [(16, 3)])
  assert_eq(p_sow, [(19, 8), (31, 12)])
  let norm0 = match normalize_subframe(sub) {
    Ok(v) => v
    Err(e) => fail("encode_sf1 normalize failed: " + e.to_text())
  }
  assert_eq(norm0.get_unsigned(p_fraid), 1L)
  assert_eq(norm0.get_unsigned(p_sow), msg.sow)
  // Word 1 carries SOW[19:12] (high 8 bits) at data positions 19..26, word 2
  // starts with SOW[11:0] (low 12 bits) at data positions 31..42.
  assert_eq(norm0.get_unsigned([(19, 8)]), (msg.sow >> 12) & 0xFFL)
  assert_eq(norm0.get_unsigned([(31, 12)]), msg.sow & 0xFFFL)

  let info11 = read_cw(sub, 1, word1_info_pos)
  assert_eq(read_cw(sub, 1, word1_cw_pos), icd_bch_codeword(info11))
  assert_eq(word1_cw_pos, [
    16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  ])

  // Every single-bit error in the 15 protected word-1 bits corrects cleanly.
  let expected_norm = match normalize_subframe(sub) {
    Ok(v) => v
    Err(e) => fail("word 1 normalize failed: " + e.to_text())
  }
  for pos in 16..=30 {
    let bad = BitVec::new(300)
    for i in 1..=300 {
      bad.set(i, sub.get(i))
    }
    bad.set(pos, !bad.get(pos))
    let hdr = match decode_header(bad) {
      Ok(h) => h
      Err(e) => fail("word 1 1-bit decode failed: " + e.to_text())
    }
    assert_eq(hdr.id, 1)
    assert_eq(hdr.sow, msg.sow)
    let fixed = match normalize_subframe(bad) {
      Ok(v) => v
      Err(e) => fail("word 1 1-bit normalize failed: " + e.to_text())
    }
    assert_eq(fixed.to_hex(), expected_norm.to_hex())
  }
}
