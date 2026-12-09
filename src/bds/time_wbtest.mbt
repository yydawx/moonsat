///|
test "bdt seconds split roundtrip" {
  let t = bdt_seconds(900, 302400.0)
  let (w, sow) = bdt_split(t)
  if w != 900 || (sow - 302400.0).abs() > 1.0e-9 {
    fail("split mismatch week=\{w} sow=\{sow}")
  }
  let (w2, sow2) = bdt_split(bdt_seconds(0, 0.0))
  if w2 != 0 || sow2 != 0.0 {
    fail("epoch split wrong")
  }
}

///|
test "wrap_tk normalises to half a week" {
  if wrap_tk(604700.0) != -100.0 {
    fail("tk just above +half week not wrapped")
  }
  if wrap_tk(-604700.0) != 100.0 {
    fail("tk just below -half week not wrapped")
  }
  if wrap_tk(1800.0) != 1800.0 || wrap_tk(-1800.0) != -1800.0 {
    fail("in-range tk must stay unchanged")
  }
}

///|
test "orbit state is week-periodic" {
  let msg = sample_d1()
  let eph = msg.to_ephemeris()
  let t0 = eph.toe + 100.0
  let a = satellite_state(eph, t0)
  let b = satellite_state(eph, t0 + 604800.0)
  if (a.x - b.x).abs() > 1.0e-6 ||
    (a.y - b.y).abs() > 1.0e-6 ||
    (a.z - b.z).abs() > 1.0e-6 {
    fail("position not week-periodic")
  }
  if (a.clock_bias - b.clock_bias).abs() > 1.0e-12 {
    fail("clock not week-periodic")
  }
}
