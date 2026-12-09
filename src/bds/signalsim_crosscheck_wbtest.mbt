// Independent cross-check of the D1 physical-layer conventions against
// SignalSim (github.com/globsky/SignalSim, D1D2NavBit::GetBCH/Interleave),
// an open-source BDS signal simulator whose D1/D2 messages are used to
// generate standards-compliant IF test data.
//
// SignalSim computes the BCH parity with a parity-mask table instead of a
// polynomial remainder; matching it over all codewords pins the parity
// convention independently of our own implementation.

///|
fn sim_parity(v0 : Int) -> Bool {
  let mut v = v0
  let mut p = false
  while v != 0 {
    p = !p
    v = v & (v - 1)
  }
  p
}

///|
fn sim_get_bch(word : Int) -> Int {
  let masks : Array[Int] = [0x7ac0, 0x3d60, 0x1eb0, 0x7590]
  let mut w = word & 0x7FFF
  for i in 0..<4 {
    if sim_parity(w & masks[i]) {
      w = w ^ (1 << (3 - i))
    }
  }
  w
}

///|
fn sim_interleave(data0 : Int) -> Int {
  let a = (data0 & 0xFF0000FF) | ((data0 & 0x0000FF00) << 8) | ((data0 & 0x00FF0000) >> 8)
  let b = (a & 0xF00FF00F) | ((a & 0x00F000F0) << 4) | ((a & 0x0F000F00) >> 4)
  let c = (b & 0xC3C3C3C3) | ((b & 0x0C0C0C0C) << 2) | ((b & 0x30303030) >> 2)
  (c & 0x19999999) | ((c & 0x02222222) << 1) | ((c & 0x44444444) >> 1)
}

///|
/// On-air 30-bit word produced by our encoder from a 22-bit data-order
/// word (11+11 grouping, interleaved codewords).
fn our_air_word(data22 : Int) -> Int {
  let bv = BitVec::new(30)
  for i in 0..<22 {
    bv.set(i + 1, ((data22 >> (21 - i)) & 1) == 1)
  }
  seal_interleaved(bv, 1)
  let mut v = 0
  for i in 1..=30 {
    v = (v << 1) | (if bv.get(i) { 1 } else { 0 })
  }
  v
}

///|
test "BCH parity matches SignalSim for all messages" {
  for info in 0..<2048 {
    let ours = bch15_encode(info)
    let sim = sim_get_bch(info << 4)
    if ours != sim {
      fail("BCH mismatch info=\{info}: ours=\{ours} sim=\{sim}")
    }
  }
}

///|
test "interleaving matches SignalSim with 11+11 grouping" {
  // SignalSim groups the 22 data bits as first-half / second-half before
  // BCH coding, then interleaves the two codewords bit-by-bit. This pins
  // the semantic grouping (not just the bit placement).
  let mut seed = 123456789
  for _ in 0..<2000 {
    seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF
    let data22 = seed & 0x3FFFFF
    let g1 = (data22 >> 11) & 0x7FF
    let g2 = data22 & 0x7FF
    let sim = sim_interleave((sim_get_bch(g1 << 4) << 16) | sim_get_bch(g2 << 4)) & 0x3FFFFFFF
    let ours = our_air_word(data22)
    if ours != sim {
      fail("air word mismatch data=\{data22}")
    }
  }
}

///|
test "word 1 layout matches SignalSim serialization" {
  // SignalSim: Stream[0] = (0x712 << 19) | (subframe << 12) | ((SOW >> 8) & 0xFF) << 4
  // with the reserved bits between the preamble and FraID left zero.
  let msg = sample_d1()
  let sf1 = encode_sf1(msg)
  let mut w = 0
  for i in 1..=30 {
    w = (w << 1) | (if sf1.get(i) { 1 } else { 0 })
  }
  let pre = w >> 19
  if pre != 0x712 {
    fail("preamble bits wrong: \{pre}")
  }
  let rev = (w >> 15) & 0xF
  if rev != 0 {
    fail("reserved bits should be zero, got \{rev}")
  }
  let fraid = (w >> 12) & 0x7
  if fraid != 1 {
    fail("subframe id nibble wrong: \{fraid}")
  }
  let sow_hi8 = (w >> 4) & 0xFF
  if sow_hi8 != ((msg.sow.to_int() >> 12) & 0xFF) {
    fail("SOW high bits wrong: \{sow_hi8}")
  }
}
