// SPP demo: synthesize B1I pseudoranges for a known receiver, then solve
// the position from scratch (with and without ionosphere correction).

///|
fn mk_eph(prn : Int, raan_deg : Double, m0_deg : Double) -> @bds.Ephemeris {
  {
    prn,
    a: 27906.1e3,
    ecc: 2.0e-4,
    i0: @bds.deg(55.0),
    omega0: @bds.deg(raan_deg),
    omega: @bds.deg(30.0),
    m0: @bds.deg(m0_deg),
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
fn f(x : Double, nd : Int) -> String {
  let mut s = 1.0
  for _ in 0..<nd {
    s = s * 10.0
  }
  let v = x * s
  let r = if v >= 0.0 { (v + 0.5).to_int64() } else { (v - 0.5).to_int64() }
  (r.to_double() / s).to_string()
}

///|
fn err3d(r : @bds.SppResult, truth : @bds.Ecef) -> Double {
  let dx = r.x - truth.x
  let dy = r.y - truth.y
  let dz = r.z - truth.z
  (dx * dx + dy * dy + dz * dz).sqrt()
}

///|
fn main {
  let ephs : Array[@bds.Ephemeris] = []
  for p in 0..<3 {
    for s in 0..<8 {
      ephs.push(
        mk_eph(11 + p * 8 + s, 120.0 * p.to_double(), 45.0 * s.to_double() + 15.0 * p.to_double()),
      )
    }
  }
  let truth_g : @bds.Geodetic = {
    lat: @bds.deg(39.9042),
    lon: @bds.deg(116.4074),
    height: 50.0,
  }
  let truth = @bds.geodetic_to_ecef(truth_g)
  let t = 302400.0
  let clock_m = 4567.8
  let tgd = 2.0e-9
  let model : @bds.IonoModel = {
    alpha0: 1.0e-8,
    alpha1: 0.0,
    alpha2: 0.0,
    alpha3: 0.0,
    beta0: 100000.0,
    beta1: 0.0,
    beta2: 0.0,
    beta3: 0.0,
  }
  // Forward model -> synthetic pseudoranges.
  let obs : Array[@bds.SatObs] = []
  for e in ephs {
    let st0 = @bds.satellite_state(e, t - 0.075)
    let la0 = @bds.look_angle({ x: st0.x, y: st0.y, z: st0.z }, truth_g)
    if la0.el < @bds.deg(10.0) {
      continue
    }
    let mut tau = 0.075
    let mut pr = 0.0
    for _ in 0..<4 {
      let st = @bds.satellite_state(e, t - tau)
      let dx = st.x - truth.x
      let dy = st.y - truth.y
      let dz = st.z - truth.z
      let rho = (dx * dx + dy * dy + dz * dz).sqrt() +
        @bds.omge_bds * (st.x * truth.y - st.y * truth.x) / @bds.c_light
      let la = @bds.look_angle({ x: st.x, y: st.y, z: st.z }, truth_g)
      let iono_m = @bds.c_light *
        @bds.iono_slant_delay(model, truth_g.lat, truth_g.lon, la.az, la.el, t)
      pr = rho + clock_m - @bds.c_light * (st.clock_bias - tgd) + iono_m
      tau = pr / @bds.c_light
    }
    obs.push({ prn: e.prn, pr, tgd })
  }

  println("moonsat SPP — synthetic B1I pseudoranges (24-sat MEO shell)")
  println(
    "truth   : lat=\{f(truth_g.lat * 180.0 / @bds.dpi, 6)} lon=\{f(truth_g.lon * 180.0 / @bds.dpi, 6)} h=\{f(truth_g.height, 1)} m · clock=\{f(clock_m / @bds.c_light, 10)} s",
  )
  println(
    "obs     : \{obs.length()} sats above 10° · iono=Klobuchar(ICD) · TGD=\{f(tgd * 1.0e9, 1)} ns",
  )
  match @bds.solve_spp(obs, ephs, t, Some(model), @bds.deg(5.0)) {
    Some(r) => {
      println(
        "solved  : lat=\{f(r.lat * 180.0 / @bds.dpi, 6)} lon=\{f(r.lon * 180.0 / @bds.dpi, 6)} h=\{f(r.height, 2)} m · clock=\{f(r.clock_bias, 10)} s",
      )
      println("stats   : used=\{r.used} iter=\{r.iterations} rms=\{f(r.rms, 4)} m")
      println("3D error (with iono+TGD): \{f(err3d(r, truth), 4)} m")
    }
    None => println("no solution")
  }
  match @bds.solve_spp(obs, ephs, t, None, @bds.deg(5.0)) {
    Some(r) =>
      println("3D error (ignoring ionosphere): \{f(err3d(r, truth), 3)} m")
    None => println("no solution without iono")
  }
}
