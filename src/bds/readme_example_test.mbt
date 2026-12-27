// Black-box check that the README.md minimal orbit example compiles against
// the public package interface and produces a plausible MEO state. Keep the
// struct literal and call in sync with README.md 「快速开始」.

///|
test "README minimal orbit example compiles and yields plausible state" {
  let eph : @bds.Ephemeris = {
    prn: 11, a: 27906.1e3, ecc: 0.0002, i0: 0.96, omega0: 1.2, omega: 0.5,
    m0: 0.3, delta_n: 1.0e-10, omega_dot: -2.6e-9, i_dot: 1.0e-11,
    cuc: 1.0e-6, cus: 1.0e-6, crc: 200.0, crs: 200.0, cic: 1.0e-6, cis: 1.0e-6,
    toe: 3600.0, toes: 3600.0, toc: 3600.0, af0: 1.0e-5, af1: 0.0, af2: 0.0,
  }
  let st = @bds.satellite_state(eph, 3600.0)
  let r = (st.x * st.x + st.y * st.y + st.z * st.z).sqrt()
  assert_true(r > 26000.0e3 && r < 30000.0e3)
  assert_true(st.vx.abs() > 0.0 || st.vy.abs() > 0.0 || st.vz.abs() > 0.0)
  assert_true(st.clock_bias.abs() < 1.0)
}
