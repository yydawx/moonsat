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
fn fuzz_lcg(x : Int) -> Int {
  (x * 1103515245 + 12345) & 0x7FFFFFFF
}

///|
test "fuzz-lite: random frames never panic" {
  let mut seed = 20261210
  for _ in 0..<200 {
    let raw = BitVec::new(900)
    for i in 1..=900 {
      seed = fuzz_lcg(seed)
      raw.set(i, (seed & 1) == 1)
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
  }
}
