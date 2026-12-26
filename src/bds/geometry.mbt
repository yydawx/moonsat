// Geodetic geometry for BDS: CGCS2000 ellipsoid, ECEF <-> geodetic,
// local ENU frame and look angles. Constants follow the B1I ICD 3.2
// (BDCS coincides with CGCS2000).

///|
pub let cgcs_a : Double = 6378137.0

///|
pub let cgcs_inv_f : Double = 298.257222101

///|
pub let cgcs_f : Double = 1.0 / cgcs_inv_f

///|
pub let cgcs_e2 : Double = cgcs_f * (2.0 - cgcs_f)

///|
pub let cgcs_b : Double = cgcs_a * (1.0 - cgcs_f)

///|
pub let dpi : Double = 3.141592653589793

///|
pub fn deg(x : Double) -> Double {
  x * dpi / 180.0
}

///|
pub(all) struct Ecef {
  x : Double
  y : Double
  z : Double
}

///|
pub(all) struct Geodetic {
  lat : Double
  lon : Double
  height : Double
}

///|
pub(all) struct Enu {
  e : Double
  n : Double
  u : Double
}

///|
pub(all) struct LookAngle {
  az : Double
  el : Double
  range : Double
}

///|
pub fn geodetic_to_ecef(g : Geodetic) -> Ecef {
  let sin_lat = @math.sin(g.lat)
  let cos_lat = @math.cos(g.lat)
  let sin_lon = @math.sin(g.lon)
  let cos_lon = @math.cos(g.lon)
  let n = cgcs_a / (1.0 - cgcs_e2 * sin_lat * sin_lat).sqrt()
  {
    x: (n + g.height) * cos_lat * cos_lon,
    y: (n + g.height) * cos_lat * sin_lon,
    z: (n * (1.0 - cgcs_e2) + g.height) * sin_lat,
  }
}

///|
/// Iterative ECEF -> geodetic (fixed 12 iterations, deterministic).
pub fn ecef_to_geodetic(p : Ecef) -> Geodetic {
  let rho = (p.x * p.x + p.y * p.y).sqrt()
  let lon = @math.atan2(p.y, p.x)
  if rho < 1.0e-9 {
    let lat = if p.z >= 0.0 { dpi / 2.0 } else { -dpi / 2.0 }
    return { lat, lon: 0.0, height: p.z.abs() - cgcs_b }
  }
  let mut lat = @math.atan2(p.z, rho * (1.0 - cgcs_e2))
  let mut h = 0.0
  let mut i = 0
  while i < 12 {
    let sin_lat = @math.sin(lat)
    let n = cgcs_a / (1.0 - cgcs_e2 * sin_lat * sin_lat).sqrt()
    h = rho / @math.cos(lat) - n
    let next = @math.atan2(p.z, rho * (1.0 - cgcs_e2 * n / (n + h)))
    let done = (next - lat).abs() < 1.0e-13
    lat = next
    i = i + 1
    if done {
      i = 12
    }
  }
  { lat, lon, height: h }
}

///|
/// ECEF vector relative to an origin, expressed in the local ENU frame.
pub fn ecef_to_enu(p : Ecef, origin : Geodetic) -> Enu {
  let o = geodetic_to_ecef(origin)
  let dx = p.x - o.x
  let dy = p.y - o.y
  let dz = p.z - o.z
  let sin_lat = @math.sin(origin.lat)
  let cos_lat = @math.cos(origin.lat)
  let sin_lon = @math.sin(origin.lon)
  let cos_lon = @math.cos(origin.lon)
  {
    e: -sin_lon * dx + cos_lon * dy,
    n: -sin_lat * cos_lon * dx - sin_lat * sin_lon * dy + cos_lat * dz,
    u: cos_lat * cos_lon * dx + cos_lat * sin_lon * dy + sin_lat * dz,
  }
}

///|
/// Azimuth (from north, clockwise) and elevation of a satellite.
pub fn look_angle(sat : Ecef, obs : Geodetic) -> LookAngle {
  let enu = ecef_to_enu(sat, obs)
  let rng = (enu.e * enu.e + enu.n * enu.n + enu.u * enu.u).sqrt()
  let el = if rng == 0.0 { 0.0 } else { @math.atan2(enu.u, (enu.e * enu.e + enu.n * enu.n).sqrt()) }
  let mut az = @math.atan2(enu.e, enu.n)
  if az < 0.0 {
    az = az + 2.0 * dpi
    if az >= 2.0 * dpi {
      az = 0.0
    }
  }
  { az, el, range: rng }
}
