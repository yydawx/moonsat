// Single point positioning (SPP) from B1I pseudoranges.
//
// Gauss-Newton least squares with 4 unknowns (ECEF x/y/z + receiver clock
// bias in metres). Satellite states are evaluated at the transmission time
// t - pr/c; geometric range includes the earth-rotation (Sagnac) term as
// in RTKLIB's geodist(); optional Klobuchar ionosphere correction and
// broadcast TGD are applied per satellite.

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
  xs : Double
  ys : Double
  zs : Double
  clk : Double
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
/// Solve for (x, y, z, receiver clock) from pseudorange observations.
///
/// `t` is the reception time in BDT seconds (same base as `Ephemeris::toe`).
/// `iono` optionally applies the ICD Klobuchar model; `min_el` is the
/// elevation mask (rad). Returns None with fewer than 4 usable satellites
/// or a singular geometry.
pub fn solve_spp(
  obs : Array[SatObs],
  ephs : Array[Ephemeris],
  t : Double,
  iono : IonoModel?,
  min_el : Double,
) -> SppResult? {
  let preps : Array[SppSat] = []
  for o in obs {
    match find_eph(ephs, o.prn) {
      None => ()
      Some(e) => {
        let st = satellite_state(e, t - o.pr / c_light)
        preps.push({
          xs: st.x,
          ys: st.y,
          zs: st.z,
          clk: st.clock_bias - o.tgd,
          pr: o.pr,
        })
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
    for s in preps {
      let dx = s.xs - x
      let dy = s.ys - y
      let dz = s.zs - z
      let rho = (dx * dx + dy * dy + dz * dz).sqrt()
      let mut iono_m = 0.0
      // The mask and ionosphere need a meaningful position; skip them on
      // the first linearisation from the Earth's centre.
      if iter > 0 {
        let la = look_angle({ x: s.xs, y: s.ys, z: s.zs }, g)
        if la.el < min_el {
          continue
        }
        match iono {
          Some(m) => {
            iono_m = c_light * iono_slant_delay(m, g.lat, g.lon, la.az, la.el, t)
          }
          None => ()
        }
      }
      let sagnac = omge_bds * (s.xs * y - s.ys * x) / c_light
      let rho_s = rho + sagnac
      let pc = s.pr + c_light * s.clk - iono_m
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
  // Post-fit residuals at the final position.
  let g = ecef_to_geodetic({ x, y, z })
  let mut used = 0
  let mut sq = 0.0
  for s in preps {
    let dx = s.xs - x
    let dy = s.ys - y
    let dz = s.zs - z
    let rho = (dx * dx + dy * dy + dz * dz).sqrt()
    let la = look_angle({ x: s.xs, y: s.ys, z: s.zs }, g)
    if la.el < min_el {
      continue
    }
    let mut iono_m = 0.0
    match iono {
      Some(m) => {
        iono_m = c_light * iono_slant_delay(m, g.lat, g.lon, la.az, la.el, t)
      }
      None => ()
    }
    let sagnac = omge_bds * (s.xs * y - s.ys * x) / c_light
    let omc = s.pr + c_light * s.clk - iono_m - (rho + sagnac) - bc
    sq = sq + omc * omc
    used = used + 1
  }
  if used < 4 {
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
    rms: (sq / used.to_double()).sqrt(),
  })
}
