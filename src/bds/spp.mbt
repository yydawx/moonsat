// Single point positioning (SPP) from B1I pseudoranges.
//
// Gauss-Newton least squares with 4 unknowns (ECEF x/y/z + receiver clock
// bias in metres). Satellite states are re-evaluated at the refined signal
// transmission epoch on every iteration; geometric range includes the
// earth-rotation (Sagnac) term as in RTKLIB's geodist(); optional Klobuchar
// ionosphere correction and broadcast TGD are applied per satellite.

///|
pub(all) struct SatObs {
  /// Satellite PRN.
  prn : Int
  /// Raw pseudorange (m).
  pr : Double
  /// B1I TGD1 (s); subtracted from the satellite clock. Use 0.0 if unknown.
  tgd : Double
}

///|
pub(all) struct SppResult {
  x : Double
  y : Double
  z : Double
  lat : Double
  lon : Double
  height : Double
  /// Receiver clock bias (s).
  clock_bias : Double
  iterations : Int
  used : Int
  /// RMS of the post-fit pseudorange residuals (m).
  rms : Double
}

///|
priv struct SppSat {
  eph : Ephemeris
  tgd : Double
  pr : Double
}

///|
fn find_eph(ephs : Array[Ephemeris], prn : Int) -> Ephemeris? {
  for e in ephs {
    if e.prn == prn {
      return Some(e)
    }
  }
  None
}

///|
fn has_seen_prn(seen : Array[Int], prn : Int) -> Bool {
  for p in seen {
    if p == prn {
      return true
    }
  }
  false
}

///|
fn orbit_pos_bad(x : Double, y : Double, z : Double) -> Bool {
  x.is_nan() || y.is_nan() || z.is_nan() ||
  x.is_inf() || y.is_inf() || z.is_inf() ||
  (x == 0.0 && y == 0.0 && z == 0.0)
}

///|
/// Solve for (x, y, z, receiver clock) from pseudorange observations.
///
/// `t` is the true BDT reception time in the same base as `Ephemeris::toe`
/// (SOW, or absolute BDT seconds which normalise modulo week). Raw
/// pseudoranges follow PR = rho + c*(b_rx - b_sv) + I, so transmit time is
/// refined on every iteration as `t - PR/c + b_rx - b_sv` and satellite
/// position/clock are recomputed there. Duplicate `prn` entries in `obs` are
/// deduplicated (first kept) and non-finite observations are skipped.
/// Returns None with fewer than 4 distinct usable satellites, non-finite
/// inputs, singular geometry, non-convergence or non-finite residuals.
/// Outlier/RMS acceptance thresholds are left to the caller (`rms` field).
pub fn solve_spp(
  obs : Array[SatObs],
  ephs : Array[Ephemeris],
  t : Double,
  iono : IonoModel?,
  min_el : Double,
) -> SppResult? {
  if t.is_nan() || t.is_inf() || min_el.is_nan() {
    return None
  }
  let preps : Array[SppSat] = []
  let clk_est : Array[Double] = []
  let seen : Array[Int] = []
  for o in obs {
    if o.pr.is_nan() || o.pr.is_inf() || o.tgd.is_nan() || o.tgd.is_inf() {
      continue
    }
    if has_seen_prn(seen, o.prn) {
      continue
    }
    match find_eph(ephs, o.prn) {
      None => ()
      Some(e) => {
        if !(e.a > 0.0) || e.a.is_inf() {
          continue
        }
        let st0 = satellite_state(e, t - o.pr / c_light)
        if orbit_pos_bad(st0.x, st0.y, st0.z) {
          continue
        }
        preps.push({ eph: e, tgd: o.tgd, pr: o.pr })
        clk_est.push(st0.clock_bias - o.tgd)
        seen.push(o.prn)
      }
    }
  }
  if preps.length() < 4 {
    return None
  }
  let mut x = 0.0
  let mut y = 0.0
  let mut z = 0.0
  let mut bc = 0.0
  let mut iter = 0
  let mut converged = false
  while iter < 12 && !converged {
    let g = ecef_to_geodetic({ x, y, z })
    let normal : Array[Double] = []
    for _ in 0..<16 {
      normal.push(0.0)
    }
    let rhs : Array[Double] = [0.0, 0.0, 0.0, 0.0]
    let mut used = 0
    for i, s in preps {
      // Ionospheric group delay in light-time units is ~1e-8 s (<0.1 mm orbit
      // shift), so refine transmit epoch with clock biases and omit I/c here.
      let t_tx = t - s.pr / c_light + bc / c_light - clk_est[i]
      let st = satellite_state(s.eph, t_tx)
      let xs = st.x
      let ys = st.y
      let zs = st.z
      if orbit_pos_bad(xs, ys, zs) {
        continue
      }
      let clk = st.clock_bias - s.tgd
      clk_est[i] = clk
      let mut iono_m = 0.0
      // The mask and ionosphere need a meaningful position; skip them on
      // the first linearisation from the Earth's centre.
      if iter > 0 {
        let la = look_angle({ x: xs, y: ys, z: zs }, g)
        if !(la.el >= min_el) {
          continue
        }
        match iono {
          Some(m) => {
            iono_m = c_light * iono_slant_delay(m, lat=g.lat, lon=g.lon, az=la.az, el=la.el, t_sow=t)
          }
          None => ()
        }
      }
      let dx = xs - x
      let dy = ys - y
      let dz = zs - z
      let rho = (dx * dx + dy * dy + dz * dz).sqrt()
      if !(rho > 0.0) || rho.is_inf() {
        continue
      }
      let sagnac = omge_bds * (xs * y - ys * x) / c_light
      let rho_s = rho + sagnac
      let pc = s.pr + c_light * clk - iono_m
      let omc = pc - rho_s - bc
      let h0 = -dx / rho
      let h1 = -dy / rho
      let h2 = -dz / rho
      let h3 = 1.0
      normal[0] = normal[0] + h0 * h0
      normal[1] = normal[1] + h0 * h1
      normal[2] = normal[2] + h0 * h2
      normal[3] = normal[3] + h0 * h3
      normal[4] = normal[4] + h1 * h0
      normal[5] = normal[5] + h1 * h1
      normal[6] = normal[6] + h1 * h2
      normal[7] = normal[7] + h1 * h3
      normal[8] = normal[8] + h2 * h0
      normal[9] = normal[9] + h2 * h1
      normal[10] = normal[10] + h2 * h2
      normal[11] = normal[11] + h2 * h3
      normal[12] = normal[12] + h3 * h0
      normal[13] = normal[13] + h3 * h1
      normal[14] = normal[14] + h3 * h2
      normal[15] = normal[15] + h3 * h3
      rhs[0] = rhs[0] + h0 * omc
      rhs[1] = rhs[1] + h1 * omc
      rhs[2] = rhs[2] + h2 * omc
      rhs[3] = rhs[3] + h3 * omc
      used = used + 1
    }
    if used < 4 {
      return None
    }
    let inv = match inv4(normal) {
      None => return None
      Some(q) => q
    }
    let delta : Array[Double] = [0.0, 0.0, 0.0, 0.0]
    for i in 0..<4 {
      let mut acc = 0.0
      for j in 0..<4 {
        acc = acc + inv[i * 4 + j] * rhs[j]
      }
      delta[i] = acc
    }
    x = x + delta[0]
    y = y + delta[1]
    z = z + delta[2]
    bc = bc + delta[3]
    iter = iter + 1
    if delta[0].abs() + delta[1].abs() + delta[2].abs() + delta[3].abs() <
      1.0e-3 {
      converged = true
    }
  }
  if !converged {
    return None
  }
  // Post-fit residuals at the final position and clock, using transmit-time
  // states refined with the converged clock estimates.
  let g = ecef_to_geodetic({ x, y, z })
  let mut used = 0
  let mut sq = 0.0
  for i, s in preps {
    let t_tx = t - s.pr / c_light + bc / c_light - clk_est[i]
    let st = satellite_state(s.eph, t_tx)
    if orbit_pos_bad(st.x, st.y, st.z) {
      continue
    }
    let la = look_angle({ x: st.x, y: st.y, z: st.z }, g)
    if !(la.el >= min_el) {
      continue
    }
    let clk = st.clock_bias - s.tgd
    let mut iono_m = 0.0
    match iono {
      Some(m) => {
        iono_m = c_light * iono_slant_delay(m, lat=g.lat, lon=g.lon, az=la.az, el=la.el, t_sow=t)
      }
      None => ()
    }
    let dx = st.x - x
    let dy = st.y - y
    let dz = st.z - z
    let rho = (dx * dx + dy * dy + dz * dz).sqrt()
    if !(rho > 0.0) || rho.is_inf() {
      continue
    }
    let sagnac = omge_bds * (st.x * y - st.y * x) / c_light
    let omc = s.pr + c_light * clk - iono_m - (rho + sagnac) - bc
    sq = sq + omc * omc
    used = used + 1
  }
  if used < 4 {
    return None
  }
  let rms = (sq / used.to_double()).sqrt()
  if rms.is_nan() || rms.is_inf() || x.is_nan() || y.is_nan() || z.is_nan() ||
    bc.is_nan() || x.is_inf() || y.is_inf() || z.is_inf() || bc.is_inf() {
    return None
  }
  Some({
    x,
    y,
    z,
    lat: g.lat,
    lon: g.lon,
    height: g.height,
    clock_bias: bc / c_light,
    iterations: iter,
    used,
    rms,
  })
}
