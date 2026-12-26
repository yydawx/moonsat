// Broadcast ephemeris to satellite position, velocity and clock.
//
// Core model is numerically identical to RTKLIB eph2pos()/ephpos() for BDS
// (SYS_CMP), which lets conformance tests diff both implementations
// directly. Two ICD-driven extensions are inert inside the conformance
// window (|tk| <= 302400 s, PRN 1..20): half-week time normalisation and
// the BDS-3 GEO rotation for PRN 59..63.
// Time base: `Ephemeris::toe`/`toc` are seconds of BDT week (SOW); query `t`
// may be SOW or absolute BDT seconds since tk/tck normalise modulo one week.

///|
priv struct PosClock {
  x : Double
  y : Double
  z : Double
  dts : Double
}

///|
fn eph2pos_ex(eph : Ephemeris, t : Double, geo : Bool) -> PosClock {
  if !(eph.a > 0.0) || eph.a.is_inf() || eph.ecc.is_nan() || eph.ecc.is_inf() {
    return { x: 0.0, y: 0.0, z: 0.0, dts: 0.0 }
  }
  // ICD table 5-11: normalise the time difference to half a week.
  let tk = wrap_tk(t - eph.toe)
  let mu = mu_bds
  let omge = omge_bds
  let m = eph.m0 + ((mu / (eph.a * eph.a * eph.a)).sqrt() + eph.delta_n) * tk
  // Kepler equation, Newton iteration (same tolerance as RTKLIB).
  let mut e = m
  let mut ek = 0.0
  let mut n = 0
  while (e - ek).abs() > rtol_kepler && n < max_iter_kepler {
    ek = e
    e = e - (e - eph.ecc * @math.sin(e) - m) / (1.0 - eph.ecc * @math.cos(e))
    n = n + 1
  }
  // Same overflow rule as RTKLIB: a non-converged Kepler solve yields zeros.
  if n >= max_iter_kepler {
    return { x: 0.0, y: 0.0, z: 0.0, dts: 0.0 }
  }
  let sin_e = @math.sin(e)
  let cos_e = @math.cos(e)
  let u0 = @math.atan2((1.0 - eph.ecc * eph.ecc).sqrt() * sin_e, cos_e - eph.ecc) + eph.omega
  let r = eph.a * (1.0 - eph.ecc * cos_e)
  let i = eph.i0 + eph.i_dot * tk
  let sin2u = @math.sin(2.0 * u0)
  let cos2u = @math.cos(2.0 * u0)
  let u = u0 + eph.cus * sin2u + eph.cuc * cos2u
  let rr = r + eph.crs * sin2u + eph.crc * cos2u
  let ii = i + eph.cis * sin2u + eph.cic * cos2u
  let x = rr * @math.cos(u)
  let y = rr * @math.sin(u)
  let cos_i = @math.cos(ii)
  let o = if geo {
    eph.omega0 + eph.omega_dot * tk - omge * eph.toes
  } else {
    eph.omega0 + (eph.omega_dot - omge) * tk - omge * eph.toes
  }
  let sin_o = @math.sin(o)
  let cos_o = @math.cos(o)
  let xg = x * cos_o - y * cos_i * sin_o
  let yg = x * sin_o + y * cos_i * cos_o
  let zg = y * @math.sin(ii)
  let xyz = if geo {
    let sino = @math.sin(omge * tk)
    let coso = @math.cos(omge * tk)
    (
      xg * coso + yg * sino * cos_5 + zg * sino * sin_5,
      -xg * sino + yg * coso * cos_5 + zg * coso * sin_5,
      -yg * sin_5 + zg * cos_5,
    )
  } else {
    (xg, yg, zg)
  }
  let tck = wrap_tk(t - eph.toc)
  let mut dts = eph.af0 + eph.af1 * tck + eph.af2 * tck * tck
  // Relativity correction.
  dts = dts - 2.0 * (mu * eph.a).sqrt() * eph.ecc * sin_e / (c_light * c_light)
  { x: xyz.0, y: xyz.1, z: xyz.2, dts }
}

///|
/// True for BDS GEO PRNs: BDS-2 GEO are PRN 1..5, BDS-3 GEO are PRN 59..63.
/// GEO satellites use the ICD special rotation (see eph2pos_ex).
pub fn is_geo_prn(prn : Int) -> Bool {
  (prn >= 1 && prn <= 5) || (prn >= 59 && prn <= 63)
}

///|
fn eph2pos(eph : Ephemeris, t : Double) -> PosClock {
  eph2pos_ex(eph, t, is_geo_prn(eph.prn))
}

///|
/// Compute satellite position (m), velocity (m/s) and clock at time `t`.
///
/// Velocity uses the same forward-difference scheme as RTKLIB ephpos()
/// (step 1 ms), so results can be compared value-for-value with the
/// oracle. GEO rotation follows `is_geo_prn`.
pub fn satellite_state(eph : Ephemeris, t : Double) -> SatelliteState {
  satellite_state_ex(eph, t, is_geo_prn(eph.prn))
}

///|
/// Like `satellite_state`, with an explicit GEO-rotation switch. Useful
/// when the PRN is assigned outside the standard numbering (and matches
/// RTKLIB's `prn <= 5` rule when set to false for PRN 59..63).
pub fn satellite_state_ex(eph : Ephemeris, t : Double, geo : Bool) -> SatelliteState {
  let p0 = eph2pos_ex(eph, t, geo)
  let tt = 1.0e-3
  let p1 = eph2pos_ex(eph, t + tt, geo)
  {
    x: p0.x,
    y: p0.y,
    z: p0.z,
    vx: (p1.x - p0.x) / tt,
    vy: (p1.y - p0.y) / tt,
    vz: (p1.z - p0.z) / tt,
    clock_bias: p0.dts,
    clock_drift: (p1.dts - p0.dts) / tt,
  }
}

///|
/// Satellite position and clock only (no velocity).
pub fn satellite_position(eph : Ephemeris, t : Double) -> (Double, Double, Double, Double) {
  let p = eph2pos(eph, t)
  (p.x, p.y, p.z, p.dts)
}

///|
/// Orbit class label for constellation displays: "GEO", "IGSO" or "MEO"
/// (GEO by PRN, IGSO by semi-major axis > 3.5e7 m, otherwise MEO).
pub fn orbit_class(prn : Int, a : Double) -> String {
  if is_geo_prn(prn) {
    "GEO"
  } else if a > 3.5e7 {
    "IGSO"
  } else {
    "MEO"
  }
}
