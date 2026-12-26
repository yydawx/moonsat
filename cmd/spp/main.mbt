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
  // Physical forward model: flight time from geometric range only, satellite
  // ECEF rotated into reception frame by R_z(-omge*tau), plus clock and iono.
  let obs : Array[@bds.SatObs] = []
  for e in ephs {
    let mut tau = 0.075
    let mut rho_exact = 0.0
    let mut b_sv = 0.0
    let mut xs_e = 0.0
    let mut ys_e = 0.0
    let mut zs_e = 0.0
    for _ in 0..<6 {
      let st = @bds.satellite_state(e, t - tau)
      let ang = @bds.omge_bds * tau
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
      tau = rho_exact / @bds.c_light
    }
    let la = @bds.look_angle({ x: xs_e, y: ys_e, z: zs_e }, truth_g)
    if !(la.el >= @bds.deg(10.0)) {
      continue
    }
    let iono_m = @bds.c_light *
      @bds.iono_slant_delay(model, lat=truth_g.lat, lon=truth_g.lon, az=la.az, el=la.el, t_sow=t)
    let pr = rho_exact + clock_m - @bds.c_light * b_sv + iono_m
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
    None => {
      println("no solution")
      @env.exit(1)
    }
  }
  match @bds.solve_spp(obs, ephs, t, None, @bds.deg(5.0)) {
    Some(r) =>
      println("3D error (ignoring ionosphere): \{f(err3d(r, truth), 3)} m")
    None => {
      println("no solution without iono")
      @env.exit(1)
    }
  }
}
