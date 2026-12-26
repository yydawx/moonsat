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

///|
fn feed_sf(a : D1Assembler, kind : Int, sow : Int64) -> (D1Assembler, D1Message?) {
  let m = sample_d1().with_sow(sow)
  let b = if kind == 1 {
    encode_sf1(m)
  } else if kind == 2 {
    encode_sf2(m)
  } else {
    encode_sf3(m)
  }
  a.push(b)
}

///|
test "assembler retains fresh SF1+SF2 when one old SF3 arrives late" {
  let seq : Array[(Int, Int64)] = []
  for g in 0..<8 {
    let s0 = (g * 30).to_int64()
    seq.push((1, s0))
    seq.push((2, s0 + 6))
    // Group with SOW 90 misses SF3(102); inject it late just before SF3(132).
    if s0 != 90 {
      seq.push((3, s0 + 12))
    }
    if s0 == 120 {
      seq.insert(seq.length() - 1, (3, 102L))
    }
  }
  let mut a = D1Assembler::new(11)
  let out_sows : Array[Int64] = []
  for item in seq {
    let (a2, msg) = feed_sf(a, item.0, item.1)
    a = a2
    match msg {
      Some(m) => out_sows.push(m.sow)
      None => ()
    }
  }
  // Group 90's SF3 missed its own frame window before SF1(120) replaced the
  // slot, so single-slot state cannot emit 90 itself; crucially groups 120+
  // must NOT be collateral-dropped (previously 120 and 150 were also lost).
  assert_eq(out_sows, [0L, 30L, 60L, 120L, 150L, 180L, 210L])
}

///|
test "assembler ignores stale SF3 arriving after a group completed" {
  let mut a = D1Assembler::new(11)
  let out_sows : Array[Int64] = []
  let seq : Array[(Int, Int64)] = [
    (1, 0L), (2, 6L), (3, 12L), (1, 30L), (2, 36L), (3, 42L), (1, 60L), (2, 66L), (3, 72L),
    (1, 90L), (2, 96L), (1, 120L), (2, 126L), (3, 132L), (3, 102L),
    (1, 150L), (2, 156L), (3, 162L), (1, 180L), (2, 186L), (3, 192L),
  ]
  for item in seq {
    let (a2, msg) = feed_sf(a, item.0, item.1)
    a = a2
    match msg {
      Some(m) => out_sows.push(m.sow)
      None => ()
    }
  }
  assert_eq(out_sows, [0L, 30L, 60L, 120L, 150L, 180L])
}

///|
test "assembler ignores out-of-range or unaligned SOW values" {
  let mut a = D1Assembler::new(11)
  let mut emitted = 0
  for item in [(1, 604900L), (2, 604906L), (3, 604912L), (1, 301203L), (2, 301209L), (3, 301215L)] {
    let (a2, msg) = feed_sf(a, item.0, item.1)
    a = a2
    match msg {
      Some(_) => emitted = emitted + 1
      None => ()
    }
  }
  if emitted != 0 {
    fail("assembler accepted out-of-range or unaligned SOW triplets")
  }
  // A subsequent valid triplet still assembles cleanly after ignored junk.
  let (a1, _) = feed_sf(a, 1, 600000L)
  let (a2, _) = feed_sf(a1, 2, 600006L)
  let (_, out) = feed_sf(a2, 3, 600012L)
  match out {
    Some(m) => assert_eq(m.sow, 600000L)
    None => fail("valid triplet after invalid SOW failed to assemble")
  }
}
