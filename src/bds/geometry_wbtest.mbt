///|
fn beijing() -> Geodetic {
  { lat: deg(39.9042), lon: deg(116.4074), height: 50.0 }
}

///|
test "geodetic ecef roundtrip" {
  let points : Array[Geodetic] = [
    beijing(),
    { lat: 0.0, lon: 0.0, height: 0.0 },
    { lat: deg(-33.9), lon: deg(18.4), height: 1234.0 },
    { lat: deg(78.2), lon: deg(-15.6), height: -30.0 },
  ]
  for g in points {
    let back = ecef_to_geodetic(geodetic_to_ecef(g))
    if (back.lat - g.lat).abs() > 1.0e-9 ||
      (back.lon - g.lon).abs() > 1.0e-9 ||
      (back.height - g.height).abs() > 1.0e-3 {
      fail("roundtrip drift lat=\{back.lat} lon=\{back.lon} h=\{back.height}")
    }
  }
}

///|
test "known ellipsoid points" {
  let p = geodetic_to_ecef({ lat: 0.0, lon: 0.0, height: 0.0 })
  if (p.x - cgcs_a).abs() > 1.0e-6 || p.y.abs() > 1.0e-9 || p.z.abs() > 1.0e-9 {
    fail("equator point wrong")
  }
  let pole = geodetic_to_ecef({ lat: dpi / 2.0, lon: 0.0, height: 0.0 })
  if (pole.z - cgcs_b).abs() > 1.0e-6 {
    fail("pole height wrong: \{pole.z} vs \{cgcs_b}")
  }
}

///|
test "overhead satellite has 90 degree elevation" {
  let obs = beijing()
  let o = geodetic_to_ecef(obs)
  let sin_lat = @math.sin(obs.lat)
  let cos_lat = @math.cos(obs.lat)
  let sin_lon = @math.sin(obs.lon)
  let cos_lon = @math.cos(obs.lon)
  let up = 20200000.0
  let sat = {
    x: o.x + cos_lat * cos_lon * up,
    y: o.y + cos_lat * sin_lon * up,
    z: o.z + sin_lat * up,
  }
  let la = look_angle(sat, obs)
  if (la.el - dpi / 2.0).abs() > 1.0e-6 {
    fail("elevation should be 90 deg, got \{la.el}")
  }
  if (la.range - up).abs() > 1.0 {
    fail("range mismatch: \{la.range}")
  }
}

///|
fn sat_at_az_el(obs : Geodetic, az : Double, el : Double, range : Double) -> Ecef {
  let o = geodetic_to_ecef(obs)
  let sin_lat = @math.sin(obs.lat)
  let cos_lat = @math.cos(obs.lat)
  let sin_lon = @math.sin(obs.lon)
  let cos_lon = @math.cos(obs.lon)
  let ce = @math.cos(el)
  let se = @math.sin(el)
  let east = @math.sin(az) * ce
  let north = @math.cos(az) * ce
  let up = se
  {
    x: o.x + range * (-sin_lon * east - sin_lat * cos_lon * north + cos_lat * cos_lon * up),
    y: o.y + range * (cos_lon * east - sin_lat * sin_lon * north + cos_lat * sin_lon * up),
    z: o.z + range * (cos_lat * north + sin_lat * up),
  }
}

///|
test "dop decreases with better geometry" {
  let obs = beijing()
  // Mixed elevations: a ring of four satellites at the same elevation is
  // geometrically degenerate (singular normal matrix, infinite GDOP).
  let sats : Array[Ecef] = [
    sat_at_az_el(obs, deg(0.0), deg(60.0), 25000000.0),
    sat_at_az_el(obs, deg(90.0), deg(40.0), 25000000.0),
    sat_at_az_el(obs, deg(180.0), deg(20.0), 25000000.0),
    sat_at_az_el(obs, deg(270.0), deg(50.0), 25000000.0),
  ]
  let d = match dop(sats, obs, deg(5.0)) {
    Some(d) => d
    None => fail("DOP failed for a well-spread geometry")
  }
  if !(d.gdop > 0.0 && d.tdop > 0.0 && d.vdop > 0.0) {
    fail("DOP components should be positive")
  }
  if d.gdop < d.pdop || d.pdop < d.hdop {
    fail("DOP ordering violated: \{d.gdop} \{d.pdop} \{d.hdop}")
  }
  // Only three satellites: underdetermined.
  let three : Array[Ecef] = [
    sat_at_az_el(obs, deg(0.0), deg(45.0), 25000000.0),
    sat_at_az_el(obs, deg(120.0), deg(45.0), 25000000.0),
    sat_at_az_el(obs, deg(240.0), deg(45.0), 25000000.0),
  ]
  match dop(three, obs, deg(5.0)) {
    Some(_) => fail("DOP with 3 satellites should be None")
    None => ()
  }
}

///|
test "visibility and ground track on a real ephemeris" {
  let msg = sample_d1()
  let eph = msg.to_ephemeris()
  let obs = beijing()
  let vis = visible_sats([eph], eph.toe, obs, deg(5.0))
  for v in vis {
    let (prn, la) = v
    if prn != eph.prn {
      fail("wrong prn \{prn}")
    }
    if la.el < deg(5.0) || la.el > dpi / 2.0 || la.az < 0.0 || la.az >= 2.0 * dpi {
      fail("look angle out of range: el=\{la.el} az=\{la.az}")
    }
  }
  let track = ground_track(eph, eph.toe, eph.toe + 7200.0, 60.0)
  if track.length() != 121 {
    fail("expected 121 track points, got \{track.length()}")
  }
  for g in track {
    if g.lat.abs() > deg(56.0) || g.lon.abs() > dpi {
      fail("subpoint out of range: lat=\{g.lat} lon=\{g.lon}")
    }
  }
}



///|
test "geodetic roundtrip at orbital altitudes" {
  for h in [20200000.0, 26560000.0, 35786000.0] {
    let g : Geodetic = { lat: deg(39.9), lon: deg(116.4), height: h }
    let e1 = geodetic_to_ecef(g)
    let e2 = geodetic_to_ecef(ecef_to_geodetic(e1))
    let dx = e1.x - e2.x
    let dy = e1.y - e2.y
    let dz = e1.z - e2.z
    let d = (dx * dx + dy * dy + dz * dz).sqrt()
    if d > 1.0e-3 {
      fail("orbital-altitude roundtrip error \{d} m at h=\{h}")
    }
  }
}

///|
fn test_visible_ecef() -> Array[Ecef] {
  let recs = parse_rinex_nav(sample_rinex_text()).unwrap()
  let out : Array[Ecef] = []
  let obs : Geodetic = { lat: deg(39.9), lon: deg(116.4), height: 50.0 }
  let t = recs[0].eph.toe
  for r in recs {
    if !r.healthy {
      continue
    }
    let (x, y, z, _) = satellite_position(r.eph, t)
    let la = look_angle({ x, y, z }, obs)
    if la.el >= deg(10.0) {
      out.push({ x, y, z })
    }
  }
  out
}

///|
test "dop_weighted is scale invariant and fail-closed on NaN" {
  let sats = test_visible_ecef()
  if sats.length() < 6 {
    fail("expected at least 6 visible satellites above 10 deg")
  }
  let obs : Geodetic = { lat: deg(39.9), lon: deg(116.4), height: 50.0 }
  let d0 = match dop(sats, obs, deg(5.0)) {
    Some(v) => v
    None => fail("base dop None on visible satellites")
  }
  for w in [1.0, 0.0625, 4.0, 1.0e-14] {
    let ws : Array[Double] = []
    for _ in sats {
      ws.push(w)
    }
    let d = match dop_weighted(sats, ws, obs, deg(5.0)) {
      Some(v) => v
      None => fail("uniform weight \{w} returned None")
    }
    if (d.hdop - d0.hdop).abs() > 1.0e-10 || (d.gdop - d0.gdop).abs() > 1.0e-10 {
      fail("uniform weight \{w} changed DOP: hdop=\{d.hdop} vs \{d0.hdop}")
    }
  }
  let inf_v = ((d0.hdop / d0.hdop) * 1.0e308) * 1.0e308
  let nan_v = inf_v - inf_v
  // NaN weight on satellite 0 and NaN position on satellite 0 must exclude it.
  let ws_nan : Array[Double] = []
  for i in 0..<sats.length() {
    ws_nan.push(if i == 0 { nan_v } else { 1.0 })
  }
  let rest : Array[Ecef] = []
  for i in 1..<sats.length() {
    rest.push(sats[i])
  }
  let d4 = match dop(rest, obs, deg(5.0)) {
    Some(v) => v
    None => fail("reference DOP without satellite 0 returned None")
  }
  let dn = match dop_weighted(sats, ws_nan, obs, deg(5.0)) {
    Some(v) => v
    None => fail("NaN weight should be skipped leaving remaining satellites")
  }
  if (dn.hdop - d4.hdop).abs() > 1.0e-10 {
    fail("NaN weight satellite was not excluded from DOP")
  }
  let bad_sats : Array[Ecef] = [{ x: nan_v, y: 0.0, z: 0.0 }]
  for e in rest {
    bad_sats.push(e)
  }
  let db = match dop(bad_sats, obs, deg(5.0)) {
    Some(v) => v
    None => fail("NaN position should be skipped leaving remaining satellites")
  }
  if (db.hdop - d4.hdop).abs() > 1.0e-10 {
    fail("NaN position satellite was not excluded from DOP")
  }
}

///|
test "ground_track rejects non-positive steps and look_angle az stays in range" {
  let eph : Ephemeris = {
    prn: 11, a: 27906.1e3, ecc: 0.001, i0: deg(55.0), omega0: 0.5, omega: 0.2,
    m0: 0.3, delta_n: 0.0, omega_dot: -2.6e-9, i_dot: 0.0, cuc: 0.0, cus: 0.0,
    crc: 0.0, crs: 0.0, cic: 0.0, cis: 0.0, toe: 0.0, toes: 0.0, toc: 0.0,
    af0: 0.0, af1: 0.0, af2: 0.0,
  }
  if ground_track(eph, 0.0, 3600.0, 0.0).length() != 0 ||
    ground_track(eph, 0.0, 3600.0, -10.0).length() != 0 {
    fail("ground_track accepted non-positive step")
  }
  let two_pi = 2.0 * dpi
  for k in 1..<5000 {
    let eps = -k.to_double() * 1.0e-19
    let n = 20000.0
    let la = look_angle({ x: cgcs_a + 1.0e5, y: eps * n, z: n }, { lat: 0.0, lon: 0.0, height: 0.0 })
    if !(la.az >= 0.0 && la.az < two_pi) {
      fail("az out of [0, 2pi): \{la.az}")
    }
  }
}
