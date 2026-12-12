///|
fn sf_triplet(msg : D1Message) -> (BitVec, BitVec, BitVec) {
  let m2 = msg.with_sow(msg.sow + 6L)
  let m3 = msg.with_sow(msg.sow + 12L)
  (encode_sf1(msg), encode_sf2(m2), encode_sf3(m3))
}

///|
test "assembler collects an in-order triplet" {
  let msg = sample_d1()
  let (b1, b2, b3) = sf_triplet(msg)
  let a0 = D1Assembler::new(11)
  let (a1, out1) = a0.push(b1)
  if out1 is Some(_) {
    fail("message emitted too early")
  }
  let (a2, out2) = a1.push(b2)
  if out2 is Some(_) {
    fail("message emitted too early")
  }
  let (_, out3) = a2.push(b3)
  match out3 {
    Some(m) =>
      if !same_d1(msg, m) {
        fail("assembled message mismatch")
      }
    None => fail("no message emitted")
  }
}

///|
test "assembler handles out-of-order subframes" {
  let msg = sample_d1()
  let (b1, b2, b3) = sf_triplet(msg)
  let a0 = D1Assembler::new(11)
  let (a1, _) = a0.push(b2)
  let (a2, _) = a1.push(b1)
  let (_, out) = a2.push(b3)
  match out {
    Some(m) =>
      if !same_d1(msg, m) {
        fail("out-of-order assembly mismatch")
      }
    None => fail("no message emitted")
  }
}

///|
test "assembler ignores corrupt subframes" {
  let msg = sample_d1()
  let (b1, b2, b3) = sf_triplet(msg)
  let bad = BitVec::new(300)
  for i in 1..=300 {
    bad.set(i, b2.get(i))
  }
  bad.set(1, !bad.get(1))
  let a0 = D1Assembler::new(11)
  let (a1, _) = a0.push(b1)
  let (a2, out_bad) = a1.push(bad)
  if out_bad is Some(_) {
    fail("corrupt subframe produced a message")
  }
  let (a3, out_missing) = a2.push(b3)
  if out_missing is Some(_) {
    fail("message emitted without SF2")
  }
  let (_, out) = a3.push(b2)
  match out {
    Some(m) =>
      if !same_d1(msg, m) {
        fail("assembly after corruption mismatch")
      }
    None => fail("no message after recovery")
  }
}

///|
test "assembler resets on SOW discontinuity and recovers" {
  let msg = sample_d1()
  let alt = msg.with_sow(msg.sow + 60L)
  let b1a = encode_sf1(msg)
  let b2b = encode_sf2(alt.with_sow(alt.sow + 6L))
  let b1b = encode_sf1(alt)
  let b3b = encode_sf3(alt.with_sow(alt.sow + 12L))
  let a0 = D1Assembler::new(11)
  let (a1, _) = a0.push(b1a)
  let (a2, out) = a1.push(b2b)
  if out is Some(_) {
    fail("stale SF1 combined with new SF2")
  }
  let (a3, _) = a2.push(b1b)
  let (_, out2) = a3.push(b3b)
  match out2 {
    Some(m) =>
      if !same_d1(alt, m) {
        fail("recovered message mismatch")
      }
    None => fail("no message after recovery")
  }
}

///|
test "assembler handles SOW wrap at the week boundary" {
  let msg = sample_d1()
  let wrapped = msg.with_sow(604794L) // 604794 + 6 -> 0 next week
  let b1 = encode_sf1(wrapped)
  let b2 = encode_sf2(wrapped.with_sow(0L))
  let b3 = encode_sf3(wrapped.with_sow(6L))
  let a0 = D1Assembler::new(11)
  let (a1, _) = a0.push(b1)
  let (a2, _) = a1.push(b2)
  let (_, out) = a2.push(b3)
  match out {
    Some(m) =>
      if !same_d1(wrapped, m) {
        fail("week-boundary assembly mismatch")
      }
    None => fail("no message at week boundary")
  }
}
