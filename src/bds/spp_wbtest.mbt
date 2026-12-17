///|
fn spp_eph(prn : Int, raan_deg : Double, m0_deg : Double) -> Ephemeris {
  {
    prn,
    a: 27906.1e3,
    ecc: 2.0e-4,
    i0: deg(55.0),
    omega0: deg(raan_deg),
    omega: deg(30.0),
    m0: deg(m0_deg),
    delta_n: 0.0,
    omega_dot: -2.6e-9,
    i_dot: 1.0e-11,
    cuc: 1.0e-6,
    cus: 1.0e-6,
    crc: 200.0,
    crs: 200.0,
    cic: 1.0e-6,
    cis: 1.0e-6,
    toe: 302400.0,
    toes: 302400.0,
    toc: 302400.0,
    af0: 1.0e-5,
    af1: 0.0,
    af2: 0.0,
  }
}

///|
fn spp_constellation() -> Array[Ephemeris] {
  let ephs : Array[Ephemeris] = []
  for p in 0..<3 {
    for s in 0..<8 {
      ephs.push(
        spp_eph(11 + p * 8 + s, 120.0 * p.to_double(), 45.0 * s.to_double() + 15.0 * p.to_double()),
      )
    }
  }
  ephs
}

///|
/// Forward model: synthesize pseudoranges for a known receiver state.
fn synth_pseudoranges(
  ephs : Array[Ephemeris],
  t : Double,
  truth : Ecef,
  clock_m : Double,
  iono : IonoModel?,
  tgd : Double,
  min_el : Double,
) -> Array[SatObs] {
  let g = ecef_to_geodetic(truth)
  let obs : Array[SatObs] = []
  for e in ephs {
    let st0 = satellite_state(e, t - 0.075)
    let la0 = look_angle({ x: st0.x, y: st0.y, z: st0.z }, g)
    if la0.el < min_el {
      continue
    }
    let mut tau = 0.075
    let mut pr = 0.0
    for _ in 0..<4 {
      let st = satellite_state(e, t - tau)
      let dx = st.x - truth.x
      let dy = st.y - truth.y
      let dz = st.z - truth.z
      let rho = (dx * dx + dy * dy + dz * dz).sqrt() +
        omge_bds * (st.x * truth.y - st.y * truth.x) / c_light
      let mut iono_m = 0.0
      match iono {
        Some(m) => {
          let la = look_angle({ x: st.x, y: st.y, z: st.z }, g)
          iono_m = c_light * iono_slant_delay(m, g.lat, g.lon, la.az, la.el, t)
        }
        None => ()
      }
      pr = rho + clock_m - c_light * (st.clock_bias - tgd) + iono_m
      tau = pr / c_light
    }
    obs.push({ prn: e.prn, pr, tgd })
  }
  obs
}

///|
fn pos_error(r : SppResult, truth : Ecef) -> Double {
  let dx = r.x - truth.x
  let dy = r.y - truth.y
  let dz = r.z - truth.z
  (dx * dx + dy * dy + dz * dz).sqrt()
}

///|
test "spp recovers a synthetic position" {
  let ephs = spp_constellation()
  let truth = geodetic_to_ecef(beijing())
  let t = 302400.0
  let clock_m = 12345.6
  let obs = synth_pseudoranges(ephs, t, truth, clock_m, None, 0.0, deg(10.0))
  if obs.length() < 4 {
    fail("not enough synthetic observations")
  }
  let r = match solve_spp(obs, ephs, t, None, deg(5.0)) {
    Some(r) => r
    None => fail("no SPP solution")
  }
  let err = pos_error(r, truth)
  if err > 1.0e-2 {
    fail("position error too large: \{err} m")
  }
  if (r.clock_bias - clock_m / c_light).abs() > 1.0e-10 {
    fail("clock bias mismatch: \{r.clock_bias}")
  }
  if r.used < 4 || r.iterations > 12 || r.rms > 1.0e-2 {
    fail("unexpected solution stats")
  }
  // lat/lon/height must agree with the geodetic truth
  let g = geodetic_to_ecef({ lat: r.lat, lon: r.lon, height: r.height })
  let d2 = ((g.x - truth.x) * (g.x - truth.x) + (g.y - truth.y) * (g.y - truth.y) +
    (g.z - truth.z) * (g.z - truth.z)).sqrt()
  if d2 > 1.0e-2 {
    fail("geodetic conversion mismatch: \{d2} m")
  }
}

///|
test "spp applies ionosphere and TGD corrections" {
  let ephs = spp_constellation()
  let truth = geodetic_to_ecef(beijing())
  let t = 302400.0
  let clock_m = -4567.8
  let tgd = 3.0e-9
  let model = analytic_iono()
  let obs = synth_pseudoranges(ephs, t, truth, clock_m, Some(model), tgd, deg(10.0))
  let fixed = match solve_spp(obs, ephs, t, Some(model), deg(5.0)) {
    Some(r) => r
    None => fail("no corrected solution")
  }
  let e_fixed = pos_error(fixed, truth)
  if e_fixed > 1.0e-2 {
    fail("corrected position error: \{e_fixed} m")
  }
  // Ignoring the ionosphere must bias the solution by metres.
  let raw = match solve_spp(obs, ephs, t, None, deg(5.0)) {
    Some(r) => r
    None => fail("no uncorrected solution")
  }
  let e_raw = pos_error(raw, truth)
  if e_raw < 0.5 {
    fail("iono correction made no difference: \{e_raw} m")
  }
}

///|
test "spp rejects underdetermined or masked-out sets" {
  let ephs = spp_constellation()
  let truth = geodetic_to_ecef(beijing())
  let t = 302400.0
  let obs = synth_pseudoranges(ephs, t, truth, 100.0, None, 0.0, deg(10.0))
  let three : Array[SatObs] = [obs[0], obs[1], obs[2]]
  match solve_spp(three, ephs, t, None, deg(5.0)) {
    Some(_) => fail("solved with 3 satellites")
    None => ()
  }
  match solve_spp(obs, ephs, t, None, deg(89.0)) {
    Some(_) => fail("solved with an impossible elevation mask")
    None => ()
  }
  // Unknown PRNs are ignored; dangling observations keep the solution.
  let extended : Array[SatObs] = []
  for o in obs {
    extended.push(o)
  }
  extended.push({ prn: 99, pr: 2.0e7, tgd: 0.0 })
  match solve_spp(extended, ephs, t, None, deg(5.0)) {
    Some(r) =>
      if pos_error(r, truth) > 1.0e-2 {
        fail("extra unknown PRN perturbed the solution")
      }
    None => fail("solution lost after adding an unknown PRN")
  }
}
