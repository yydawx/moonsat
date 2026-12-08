///|
fn circular_ephemeris(prn : Int, a : Double) -> Ephemeris {
  {
    prn,
    a,
    ecc: 0.0,
    i0: 0.0,
    omega0: 0.0,
    omega: 0.0,
    m0: 0.0,
    delta_n: 0.0,
    omega_dot: -2.6e-9,
    i_dot: 0.0,
    cuc: 0.0,
    cus: 0.0,
    crc: 0.0,
    crs: 0.0,
    cic: 0.0,
    cis: 0.0,
    toe: 0.0,
    toes: 0.0,
    toc: 0.0,
    af0: 0.0,
    af1: 0.0,
    af2: 0.0,
  }
}

///|
test "circular equatorial orbit keeps radius" {
  let a = 27906100.0
  let eph = circular_ephemeris(6, a)
  let st = satellite_state(eph, 0.0)
  let r = (st.x * st.x + st.y * st.y + st.z * st.z).sqrt()
  if (r - a).abs() > 1.0e-6 {
    fail("radius off: expected \{a}, got \{r}")
  }
  if st.z.abs() > 1.0e-6 {
    fail("z should be 0 for i0=0, got \{st.z}")
  }
}

///|
test "position-only matches full state position" {
  let a = 26560100.0
  let eph = circular_ephemeris(11, a)
  let t = 1234.5
  let st = satellite_state(eph, t)
  let (x, y, z, dts) = satellite_position(eph, t)
  if st.x != x || st.y != y || st.z != z || st.clock_bias != dts {
    fail("position-only path diverges from full state")
  }
}
