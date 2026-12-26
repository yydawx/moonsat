///|
fn geo_like_ephemeris(prn : Int) -> Ephemeris {
  {
    prn,
    a: 42164.0e3,
    ecc: 1.0e-4,
    i0: 0.01,
    omega0: 1.0,
    omega: 0.5,
    m0: 0.3,
    delta_n: 0.0,
    omega_dot: -1.0e-9,
    i_dot: 0.0,
    cuc: 0.0,
    cus: 0.0,
    crc: 0.0,
    crs: 0.0,
    cic: 0.0,
    cis: 0.0,
    toe: 1000.0,
    toes: 1000.0,
    toc: 1000.0,
    af0: 0.0,
    af1: 0.0,
    af2: 0.0,
  }
}

///|
test "geo prn classification covers BDS-2 and BDS-3 GEO" {
  for prn in 1..=5 {
    if !is_geo_prn(prn) {
      fail("PRN \{prn} should be GEO")
    }
  }
  for prn in 6..=58 {
    if is_geo_prn(prn) {
      fail("PRN \{prn} should not be GEO")
    }
  }
  for prn in 59..=63 {
    if !is_geo_prn(prn) {
      fail("PRN \{prn} should be GEO (BDS-3)")
    }
  }
  if is_geo_prn(64) {
    fail("PRN 64 should not be GEO")
  }
  if is_geo_prn(0) || is_geo_prn(-1) || is_geo_prn(-3) {
    fail("non-positive PRNs must not be classified as GEO")
  }
}

///|
test "BDS-3 GEO PRN 60 ground track stays near a fixed subpoint" {
  let eph = geo_like_ephemeris(60)
  let pts = ground_track(eph, eph.toe - 1800.0, eph.toe + 86400.0 - 1800.0, 1800.0)
  if pts.length() < 40 {
    fail("unexpected ground track sample count")
  }
  let lon0 = pts[0].lon
  for p in pts {
    // GEO stays near its slot; a non-rotated inertial orbit sweeps longitude.
    if (p.lon - lon0).abs() > deg(5.0) || p.lat.abs() > deg(10.0) {
      fail("PRN 60 subpoint drifted like non-GEO: lat=\{p.lat} lon=\{p.lon}")
    }
  }
}

///|
test "BDS-3 GEO (PRN 59-63) uses the special rotation by default" {
  let a = satellite_state(geo_like_ephemeris(3), 1234.0)
  let b = satellite_state(geo_like_ephemeris(60), 1234.0)
  if a.x != b.x || a.y != b.y || a.z != b.z {
    fail("PRN 60 should behave like GEO PRN 3")
  }
  // Explicit override matches the RTKLIB-compatible non-rotated path.
  let c = satellite_state_ex(geo_like_ephemeris(60), 1234.0, false)
  let d = satellite_state_ex(geo_like_ephemeris(3), 1234.0, false)
  if c.x != d.x || c.y != d.y || c.z != d.z {
    fail("explicit geo=false should agree across PRNs")
  }
  if (a.x - c.x).abs() + (a.y - c.y).abs() + (a.z - c.z).abs() < 1.0 {
    fail("GEO rotation should change the position measurably")
  }
}
