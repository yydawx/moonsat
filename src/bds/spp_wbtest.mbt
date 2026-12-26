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
/// Physical forward model independent of solve_spp's linearisation: iterate
/// signal flight time from geometric range only, rotate satellite ECEF at
/// transmission epoch into the reception-time frame by R_z(-omge*tau), then
/// PR = rho_exact + c*b_rx - c*b_sv + I. `t` is true BDT reception time.
fn synth_pseudoranges_per_sat(
  ephs : Array[Ephemeris],
  tgds : Array[Double],
  t : Double,
  truth : Ecef,
  clock_m : Double,
  iono : IonoModel?,
  min_el : Double,
) -> Array[SatObs] {
  let g = ecef_to_geodetic(truth)
  let obs : Array[SatObs] = []
  for i, e in ephs {
    let tgd = if i < tgds.length() { tgds[i] } else { 0.0 }
    let mut tau = 0.075
    let mut rho_exact = 0.0
    let mut b_sv = 0.0
    let mut xs_e = 0.0
    let mut ys_e = 0.0
    let mut zs_e = 0.0
    for _ in 0..<8 {
      let st = satellite_state(e, t - tau)
      let ang = omge_bds * tau
      let ca = @math.cos(ang)
      let sa = @math.sin(ang)
      xs_e = st.x * ca + st.y * sa
      ys_e = -st.x * sa + st.y * ca
      zs_e = st.z
      let dx = xs_e - truth.x
      let dy = ys_e - truth.y
      let dz = zs_e - truth.z
      rho_exact = (dx * dx + dy * dy + dz * dz).sqrt()
      b_sv = st.clock_bias - tgd
      tau = rho_exact / c_light
    }
    let la = look_angle({ x: xs_e, y: ys_e, z: zs_e }, g)
    if la.el < min_el {
      continue
    }
    let mut iono_m = 0.0
    match iono {
      Some(m) => {
        iono_m = c_light * iono_slant_delay(m, lat=g.lat, lon=g.lon, az=la.az, el=la.el, t_sow=t)
      }
      None => ()
    }
    let pr = rho_exact + clock_m - c_light * b_sv + iono_m
    obs.push({ prn: e.prn, pr, tgd })
  }
  obs
}

///|
fn uniform_tgds(ephs : Array[Ephemeris], tgd : Double) -> Array[Double] {
  let out : Array[Double] = []
  for _ in ephs {
    out.push(tgd)
  }
  out
}

///|
fn synth_pseudoranges(
  ephs : Array[Ephemeris],
  t : Double,
  truth : Ecef,
  clock_m : Double,
  iono : IonoModel?,
  tgd : Double,
  min_el : Double,
) -> Array[SatObs] {
  synth_pseudoranges_per_sat(
    ephs,
    uniform_tgds(ephs, tgd),
    t,
    truth,
    clock_m,
    iono,
    min_el,
  )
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
test "spp transmit-time refinement handles non-zero receiver clock biases" {
  let recs = match parse_rinex_nav(sample_rinex_text()) {
    Ok(rs) => rs
    Err(_) => fail("sample RINEX parse failed")
  }
  let ephs : Array[Ephemeris] = []
  let tgds : Array[Double] = []
  for r in recs {
    ephs.push(r.eph)
    tgds.push(r.tgd1)
  }
  let truth = geodetic_to_ecef({ lat: deg(30.6), lon: deg(114.3), height: 50.0 })
  let t = ephs[0].toe + 1800.0
  for b_rx in [0.0, 1.0e-3, 1.0e-2, 0.1] {
    let clock_m = b_rx * c_light
    let obs = synth_pseudoranges_per_sat(
      ephs, tgds, t, truth, clock_m, None, deg(10.0),
    )
    if obs.length() < 8 {
      fail("too few real observations: \{obs.length()}")
    }
    let r = match solve_spp(obs, ephs, t, None, deg(10.0)) {
      Some(r) => r
      None => fail("no solution for b_rx=\{b_rx}")
    }
    let err = pos_error(r, truth)
    if err > 0.02 {
      fail("b_rx=\{b_rx}: position error \{err} m exceeds 2 cm")
    }
    if (r.clock_bias - b_rx).abs() > 1.0e-7 {
      fail("b_rx=\{b_rx}: clock error \{r.clock_bias - b_rx} s too large")
    }
    if r.rms > 0.02 || r.used != obs.length() {
      fail("b_rx=\{b_rx}: rms=\{r.rms} used=\{r.used} expected \{obs.length()}")
    }
  }
}

///|
test "spp deduplicates PRNs and rejects non-finite observations/times" {
  let ephs = spp_constellation()
  let truth = geodetic_to_ecef(beijing())
  let t = 302400.0
  let obs = synth_pseudoranges(ephs, t, truth, 100.0, None, 0.0, deg(10.0))
  let base_n = obs.length()
  if base_n < 6 {
    fail("expected at least 6 visible satellites")
  }
  // Two conflicting duplicates must not change the solution or inflate used.
  obs.push({ prn: obs[0].prn, pr: obs[0].pr + 1.0e4, tgd: 0.0 })
  obs.push({ prn: obs[1].prn, pr: obs[1].pr - 1.0e4, tgd: 0.0 })
  let r = match solve_spp(obs, ephs, t, None, deg(5.0)) {
    Some(r) => r
    None => fail("deduplicated solve failed")
  }
  if r.used != base_n || pos_error(r, truth) > 1.0e-2 {
    fail("duplicate PRNs perturbed solution: used=\{r.used} err=\{pos_error(r, truth)}")
  }
  let runtime_nan = ((t / t) * 1.0e308) * 1.0e308
  let nan_v = runtime_nan - runtime_nan // Inf - Inf = NaN computed at runtime
  let bad_pr : Array[SatObs] = [
    { prn: obs[0].prn, pr: nan_v, tgd: 0.0 },
    obs[1],
    obs[2],
    obs[3],
  ]
  if solve_spp(bad_pr, ephs, t, None, deg(5.0)) is Some(_) {
    fail("NaN pseudorange accepted into a solution")
  }
  if solve_spp(obs, ephs, nan_v, None, deg(5.0)) is Some(_) {
    fail("NaN reception time accepted")
  }
  if solve_spp(obs, ephs, t, None, nan_v) is Some(_) {
    fail("NaN elevation mask accepted")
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
