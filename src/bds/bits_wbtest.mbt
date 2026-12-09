///|
test "hex conversion is nibble-accurate" {
  if BitVec::from_string("1010").to_hex() != "a" {
    fail("1010 should be a, got \{BitVec::from_string("1010").to_hex()}")
  }
  if BitVec::from_string("11110000").to_hex() != "f0" {
    fail("11110000 should be f0")
  }
  if BitVec::from_string("0000100101101010").to_hex() != "096a" {
    fail("nibble padding wrong")
  }
}

///|
test "hex roundtrip" {
  let bv = BitVec::from_string("11010110010010111000111100001111")
  let hex = bv.to_hex()
  if hex != "d64b8f0f" {
    fail("expected d64b8f0f, got \{hex}")
  }
}
