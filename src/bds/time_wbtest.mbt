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

///|
test "wrap_tk normalises modulo week for arbitrary offsets and is idempotent" {
  for x in [1000000.0, -1000000.0, 1813400.0, -2500000.0, 302400.0, -302400.0, 6048000.0 + 123.0] {
    let w = wrap_tk(x)
    if !(w > -302400.0 - 1.0e-9 && w <= 302400.0) {
      fail("wrap_tk(\{x}) = \{w} outside (-302400, 302400]")
    }
    let w2 = wrap_tk(w)
    if (w2 - w).abs() > 1.0e-9 {
      fail("wrap_tk not idempotent at \{x}: \{w} vs \{w2}")
    }
  }
  if (wrap_tk(1000000.0) - -209600.0).abs() > 1.0e-9 {
    fail("wrap_tk(1000000) expected -209600, got \{wrap_tk(1000000.0)}")
  }
  // SOW toe paired with absolute-BDT query time normalises to same orbit state
  // (up to f64 SOW quantisation at absolute epoch magnitudes ~5e8 s).
  let eph = sample_d1().to_ephemeris()
  let t_sow = eph.toe + 1234.0
  let t_abs = bdt_seconds(900, t_sow)
  let a = satellite_state(eph, t_sow)
  let b = satellite_state(eph, t_abs)
  let dp = ((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) +
    (a.z - b.z) * (a.z - b.z)).sqrt()
  if dp > 1.0e-3 {
    fail("SOW vs absolute BDT query positions diverge: \{dp} m")
  }
}
