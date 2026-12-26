// Visibility, DOP and ground-track helpers built on the orbit model.

///|
pub(all) struct Dop {
  gdop : Double
  pdop : Double
  hdop : Double
  vdop : Double
  tdop : Double
}

///|
/// Invert a 4x4 row-major matrix with Gauss-Jordan elimination.
/// Returns None when the matrix is (numerically) singular.
fn inv4(m : Array[Double]) -> Array[Double]? {
  let a : Array[Double] = []
  for i in 0..<4 {
    for j in 0..<4 {
      a.push(m[i * 4 + j])
    }
    for j in 0..<4 {
      a.push(if i == j { 1.0 } else { 0.0 })
    }
  }
  let mut max_diag = 0.0
  for i in 0..<4 {
    let d = m[i * 4 + i].abs()
    if d > max_diag {
      max_diag = d
    }
  }
  if !(max_diag > 0.0) || max_diag.is_inf() {
    return None
  }
  let piv_tol = max_diag * 1.0e-12
  for col in 0..<4 {
    // Partial pivot (relative threshold, fail-closed on NaN/Inf pivots).
    let mut piv = col
    let mut best = (a[col * 8 + col]).abs()
    for r in (col + 1)..<4 {
      let v = (a[r * 8 + col]).abs()
      if v > best {
        best = v
        piv = r
      }
    }
    if !(best > piv_tol) || best.is_inf() {
      return None
    }
    if piv != col {
      for j in 0..<8 {
        let tmp = a[col * 8 + j]
        a[col * 8 + j] = a[piv * 8 + j]
        a[piv * 8 + j] = tmp
      }
    }
    let d = a[col * 8 + col]
    for j in 0..<8 {
      a[col * 8 + j] = a[col * 8 + j] / d
    }
    for r in 0..<4 {
      if r != col && a[r * 8 + col] != 0.0 {
        let f = a[r * 8 + col]
        for j in 0..<8 {
          a[r * 8 + j] = a[r * 8 + j] - f * a[col * 8 + j]
        }
      }
    }
  }
  let out : Array[Double] = []
  for i in 0..<4 {
    for j in 0..<4 {
      out.push(a[i * 8 + 4 + j])
    }
  }
  Some(out)
}

///|
/// DOP values from satellite ECEF positions, using all satellites at or
/// above `mask` elevation. Returns None with fewer than 4 usable
/// satellites or a singular geometry.
pub fn dop(sats : Array[Ecef], obs : Geodetic, mask : Double) -> Dop? {
  let weights : Array[Double] = []
  for _ in sats {
    weights.push(1.0)
  }
  dop_weighted(sats, weights, obs, mask)
}

///|
/// Weighted dimensionless DOP: `weights[i]` is the relative weight of
/// `sats[i]` (e.g. 1/URA^2). Weights are normalised to mean 1 over the used
/// satellites, so DOP is invariant to uniform weight scaling and uniform
/// weights reproduce `dop`. Satellites with non-positive or non-finite weight,
/// elevation below `mask` or zero/failed ECEF position are ignored. Entries
/// beyond `weights.length()` default to weight 1.0.
pub fn dop_weighted(
  sats : Array[Ecef],
  weights : Array[Double],
  obs : Geodetic,
  mask : Double,
) -> Dop? {
  let rows : Array[Double] = []
  let ws : Array[Double] = []
  for i, s in sats {
    let w = if i < weights.length() {
      weights[i]
    } else {
      1.0
    }
    if !(w > 0.0) || w.is_inf() {
      continue
    }
    if s.x == 0.0 && s.y == 0.0 && s.z == 0.0 {
      continue
    }
    let enu = ecef_to_enu(s, obs)
    let rng = (enu.e * enu.e + enu.n * enu.n + enu.u * enu.u).sqrt()
    if !(rng > 0.0) || rng.is_inf() {
      continue
    }
    let el = @math.atan2(enu.u, (enu.e * enu.e + enu.n * enu.n).sqrt())
    if !(el >= mask) {
      continue
    }
    rows.push(-enu.e / rng)
    rows.push(-enu.n / rng)
    rows.push(-enu.u / rng)
    rows.push(1.0)
    ws.push(w)
  }
  let used = ws.length()
  if used < 4 {
    return None
  }
  let mut sum_w = 0.0
  for w in ws {
    sum_w = sum_w + w
  }
  if !(sum_w > 0.0) || sum_w.is_inf() {
    return None
  }
  let norm_w = used.to_double() / sum_w
  // Weighted normal matrix G^T W G with mean weight 1 (symmetric 4x4).
  let g : Array[Double] = []
  for i in 0..<4 {
    for j in 0..<4 {
      let mut acc = 0.0
      for k in 0..<used {
        acc = acc + ws[k] * rows[k * 4 + i] * rows[k * 4 + j]
      }
      g.push(acc * norm_w)
    }
  }
  match inv4(g) {
    None => None
    Some(q) => {
      let sgd = q[0] + q[5] + q[10] + q[15]
      let spd = q[0] + q[5] + q[10]
      let shd = q[0] + q[5]
      let svd = q[10]
      let std_ = q[15]
      if !(sgd >= 0.0) || !(spd >= 0.0) || !(shd >= 0.0) ||
        !(svd >= 0.0) || !(std_ >= 0.0) {
        None
      } else {
        Some({
          gdop: sgd.sqrt(),
          pdop: spd.sqrt(),
          hdop: shd.sqrt(),
          vdop: svd.sqrt(),
          tdop: std_.sqrt(),
        })
      }
    }
  }
}

///|
/// Satellites above `mask` elevation at time `t`, with look angles.
pub fn visible_sats(
  ephs : Array[Ephemeris],
  t : Double,
  obs : Geodetic,
  mask : Double,
) -> Array[(Int, LookAngle)] {
  let out : Array[(Int, LookAngle)] = []
  for eph in ephs {
    let (x, y, z, _) = satellite_position(eph, t)
    if x == 0.0 && y == 0.0 && z == 0.0 {
      continue
    }
    let la = look_angle({ x, y, z }, obs)
    if la.el >= mask {
      out.push((eph.prn, la))
    }
  }
  out
}

///|
/// Sub-satellite point (geodetic) at time `t`. Returns zeros if the orbit
/// evaluation fails and produces the zero ECEF sentinel.
pub fn subpoint(eph : Ephemeris, t : Double) -> Geodetic {
  let (x, y, z, _) = satellite_position(eph, t)
  if x == 0.0 && y == 0.0 && z == 0.0 {
    return { lat: 0.0, lon: 0.0, height: 0.0 }
  }
  ecef_to_geodetic({ x, y, z })
}

///|
/// Ground track sampled every `step` seconds over [t0, t1] (inclusive).
/// Returns an empty array when `step` is non-positive, non-finite or NaN.
pub fn ground_track(eph : Ephemeris, t0 : Double, t1 : Double, step : Double) -> Array[Geodetic] {
  let out : Array[Geodetic] = []
  if !(step > 0.0) || step.is_inf() || t0.is_nan() || t1.is_nan() || t1.is_inf() {
    return out
  }
  let mut t = t0
  while t <= t1 {
    out.push(subpoint(eph, t))
    let next = t + step
    if !(next > t) || next.is_inf() {
      break
    }
    t = next
  }
  out
}
