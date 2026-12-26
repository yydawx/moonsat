// Golden on-air frame captured at v0.3.0. This locks the D1 physical
// layout (11+11 grouping, BCH, interleaving) so future refactors that
// change the transmitted bits fail loudly.

///|
let golden_hex : String = "e240524289d055102f458116152a7842bab0eed611c279947763f66aaae45695565bfeee9b5e240924a8885504d94bbc1f145f880e20221ade742dae110c20790dfdefe3a040babf8fb0e2e240d276dcd0005ef97e02a8d5de35f9b71388082346e7f1c6ec4ae1c000fc67b4557633c6e"

///|
fn golden_slice(bits : BitVec, start : Int) -> BitVec {
  let out = BitVec::new(300)
  for i in 0..<300 {
    out.set(i + 1, bits.get(start + i))
  }
  out
}

///|
test "golden frame decodes to the expected ephemeris" {
  let bits = match BitVec::from_hex(golden_hex) {
    Some(b) => b
    None => fail("golden hex rejected")
  }
  if bits.length() != 900 {
    fail("golden length \{bits.length()}")
  }
  let msg = match decode_d1(
    golden_slice(bits, 1),
    golden_slice(bits, 301),
    golden_slice(bits, 601),
    11,
  ) {
    Ok(m) => m
    Err(e) => fail("golden decode failed: " + e.to_text())
  }
  if msg.week != 900L || msg.sow != 302400L {
    fail("golden week/sow mismatch")
  }
  if msg.toe_raw != 30239L || msg.sqrt_a_raw != 2702145997L ||
    msg.ecc_raw != 1717987L || msg.m0_raw != 123456789L || msg.idot_raw != -150L {
    fail("golden ephemeris fields mismatch")
  }
  let (re1, re2, re3) = encode_d1(msg)
  let re_hex = re1.to_hex() + re2.to_hex() + re3.to_hex()
  if re_hex != golden_hex {
    fail("re-encoded golden frame differs")
  }
}

///|
fn fuzz_lcg63(s : Int64) -> Int64 {
  // Keep positive 63-bit state and draw bit 40 (high bits do not alternate
  // like bit 0 of a 32-bit LCG with odd multiplier and increment).
  (s * 6364136223846793005L + 1442695040888963407L) & 0x7FFFFFFFFFFFFFFFL
}

///|
fn fuzz_bit(seed : Int64) -> (Int64, Bool) {
  let s = fuzz_lcg63(seed)
  (s, ((s >> 40) & 1L) == 1L)
}

///|
test "fuzz-lite: random streams never panic and vary across frames" {
  let mut seed = 20261210L
  let first_frame = BitVec::new(900)
  for i in 1..=900 {
    let (s, b) = fuzz_bit(seed)
    seed = s
    first_frame.set(i, b)
  }
  let mut distinct_second = 0
  for frame_idx in 0..<100 {
    let raw = BitVec::new(900)
    for i in 1..=900 {
      let (s, b) = fuzz_bit(seed)
      seed = s
      raw.set(i, b)
    }
    if frame_idx == 0 {
      let mut diff = 0
      for i in 1..=900 {
        if raw.get(i) != first_frame.get(i) {
          diff = diff + 1
        }
      }
      if diff > 0 {
        distinct_second = distinct_second + 1
      }
    }
    ignore(
      decode_d1(
        golden_slice(raw, 1),
        golden_slice(raw, 301),
        golden_slice(raw, 601),
        11,
      ),
    )
    let assembler = D1Assembler::new(11)
    ignore(assembler.push(golden_slice(raw, 1)))
    ignore(split_subframes(raw))
  }
  if distinct_second != 1 {
    fail("fuzz PRNG produced a degenerate repeated frame")
  }
}

///|
test "fuzz: valid-preamble random payloads reach inner decoders" {
  let mut seed = 987654321L
  let mut norm_ok = 0
  for frame_idx in 0..<150 {
    for sf_id in 1..=3 {
      let b = BitVec::new(subframe_bits)
      for i in 1..=subframe_bits {
        let (s, bit) = fuzz_bit(seed)
        seed = s
        b.set(i, bit)
      }
      for i in 1..=11 {
        b.set(i, ((0b11100010010 >> (11 - i)) & 1) == 1)
      }
      b.set_unsigned(p_fraid, sf_id.to_int64())
      ignore(decode_d1(b, b, b, 11))
      match normalize_subframe(b) {
        Ok(nb) => {
          norm_ok = norm_ok + 1
          ignore(decode_header_norm(nb))
          ignore(decode_sf1_norm(nb))
          ignore(decode_sf2_norm(nb))
          ignore(decode_sf3_norm(nb))
          ignore(decode_almanac(b))
          ignore(decode_utc_params(b))
        }
        Err(_) => ()
      }
      let a = D1Assembler::new(11)
      ignore(a.push(b))
    }
    let _ = frame_idx
  }
  if norm_ok != 450 {
    fail("expected all 450 BCH-normalizable candidates to reach field extraction, got \{norm_ok}")
  }
}

///|
test "single-bit errors in BCH codewords always recover exact message" {
  let mut seed = 20261226L
  let mut exact_ok = 0
  for k in 0..<200 {
    let (s1, _) = fuzz_bit(seed)
    seed = s1
    let (s2, _) = fuzz_bit(seed)
    seed = s2
    let base = sample_d1()
    let msg0 = {
      ..base,
      week: (900 + k % 50).to_int64(),
      m0_raw: base.m0_raw + (s1 % 200000000L) - 100000000L,
      delta_n_raw: base.delta_n_raw + (s2 % 20000L) - 10000L,
      af0_raw: base.af0_raw + (s1 % 8000000L) - 4000000L,
    }
    let (e1, e2, e3) = encode_d1(msg0)
    let raws : Array[BitVec] = []
    for src in [e1, e2, e3] {
      let dst = BitVec::new(subframe_bits)
      for i in 1..=subframe_bits {
        dst.set(i, src.get(i))
      }
      let (s3, _) = fuzz_bit(seed)
      seed = s3
      let pos = 16 + (((s3 >> 24) % 285L).to_int() % 285 + 285) % 285
      dst.set(pos, !dst.get(pos))
      raws.push(dst)
    }
    match decode_d1(raws[0], raws[1], raws[2], msg0.prn) {
      Ok(back) =>
        if same_d1(msg0, back) {
          exact_ok = exact_ok + 1
        }
      Err(_) => ()
    }
  }
  if exact_ok != 200 {
    fail("expected 200/200 single-bit-error exact recoveries, got \{exact_ok}")
  }
}
