///|
test "URAI maps to URA bounds per ICD table 5-4" {
  let u0 = match ura_from_index(0) {
    Some(v) => v
    None => fail("idx 0 should map")
  }
  if u0 != 2.0 {
    fail("URA(0) wrong: \{u0}")
  }
  let u1 = match ura_from_index(1) {
    Some(v) => v
    None => fail("idx 1 should map")
  }
  if (u1 - 2.8284271247461903).abs() > 1.0e-12 {
    fail("URA(1) wrong: \{u1}")
  }
  let u3 = match ura_from_index(3) {
    Some(v) => v
    None => fail("idx 3 should map")
  }
  if (u3 - 5.656854249492381).abs() > 1.0e-12 {
    fail("URA(3) wrong: \{u3}")
  }
  let u5 = match ura_from_index(5) {
    Some(v) => v
    None => fail("idx 5 should map")
  }
  if (u5 - 11.313708498984761).abs() > 1.0e-12 {
    fail("URA(5) wrong: \{u5}")
  }
  let u6 = match ura_from_index(6) {
    Some(v) => v
    None => fail("idx 6 should map")
  }
  if u6 != 16.0 {
    fail("URA(6) wrong: \{u6}")
  }
  let u14 = match ura_from_index(14) {
    Some(v) => v
    None => fail("idx 14 should map")
  }
  if u14 != 4096.0 {
    fail("URA(14) wrong: \{u14}")
  }
  match ura_from_index(15) {
    Some(_) => fail("URA(15) must be unavailable")
    None => ()
  }
  match ura_from_index(-1) {
    Some(_) => fail("negative index must be invalid")
    None => ()
  }
}

///|
test "decoded message exposes URA and health" {
  let msg = sample_d1()
  let u = match msg.ura() {
    Some(v) => v
    None => fail("sample URAI should map")
  }
  if (u - 5.656854249492381).abs() > 1.0e-12 {
    fail("message URA wrong: \{u}")
  }
  if !msg.is_healthy() {
    fail("sample message should be healthy")
  }
}

///|
test "weighted DOP reduces to DOP with unit weights and respects zero weights" {
  let obs = beijing()
  let sats : Array[Ecef] = [
    sat_at_az_el(obs, deg(0.0), deg(60.0), 25000000.0),
    sat_at_az_el(obs, deg(90.0), deg(40.0), 25000000.0),
    sat_at_az_el(obs, deg(180.0), deg(20.0), 25000000.0),
    sat_at_az_el(obs, deg(270.0), deg(50.0), 25000000.0),
    sat_at_az_el(obs, deg(45.0), deg(35.0), 26000000.0),
  ]
  let unit : Array[Double] = [1.0, 1.0, 1.0, 1.0, 1.0]
  let d0 = match dop(sats, obs, deg(5.0)) {
    Some(d) => d
    None => fail("base DOP failed")
  }
  let d1 = match dop_weighted(sats, unit, obs, deg(5.0)) {
    Some(d) => d
    None => fail("unit-weight DOP failed")
  }
  if (d0.gdop - d1.gdop).abs() > 1.0e-12 || (d0.hdop - d1.hdop).abs() > 1.0e-12 {
    fail("unit weights should match unweighted DOP")
  }
  // Zero weight equals dropping the satellite.
  let zero : Array[Double] = [1.0, 1.0, 1.0, 1.0, 0.0]
  let dz = match dop_weighted(sats, zero, obs, deg(5.0)) {
    Some(d) => d
    None => fail("zero-weight DOP failed")
  }
  let four : Array[Ecef] = [sats[0], sats[1], sats[2], sats[3]]
  let d4 = match dop(four, obs, deg(5.0)) {
    Some(d) => d
    None => fail("dropped-sat DOP failed")
  }
  if (dz.gdop - d4.gdop).abs() > 1.0e-12 {
    fail("zero weight should equal dropping the satellite")
  }
  // Unequal weights change the geometry dilution.
  let wz : Array[Double] = [0.25, 1.0, 4.0, 1.0, 2.0]
  let dw = match dop_weighted(sats, wz, obs, deg(5.0)) {
    Some(d) => d
    None => fail("weighted DOP failed")
  }
  if (dw.hdop - d0.hdop).abs() < 1.0e-6 {
    fail("weights should change HDOP")
  }
}
