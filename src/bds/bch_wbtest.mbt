///|
test "bch encode yields zero syndrome and roundtrips info" {
  for msg in 0..<2048 {
    let cw = bch15_encode(msg)
    if !bch15_is_valid(cw) {
      fail("non-zero syndrome for msg=\{msg}")
    }
    if (cw >> 4) != msg {
      fail("info bits changed for msg=\{msg}")
    }
  }
}

///|
test "bch corrects every single-bit error" {
  for msg in 0..<2048 {
    let cw = bch15_encode(msg)
    for pos in 0..<15 {
      let bad = cw ^ (1 << pos)
      let (fixed, ok) = bch15_correct(bad)
      if !ok || fixed != cw {
        fail("failed to correct msg=\{msg} pos=\{pos}")
      }
    }
  }
}

///|
test "bch syndromes are linear and nonzero for single errors" {
  for pos in 0..<15 {
    if bch15_syndrome(1 << pos) == 0 {
      fail("single error at \{pos} has zero syndrome")
    }
  }
  // g(x) itself divides x^15 - 1: encoding of all-ones info is valid.
  if !bch15_is_valid(bch15_encode(0x7FF)) {
    fail("all-ones info invalid")
  }
}
