// Browser bridge: compile with the JS backend and import in the web demo.
// Everything here runs in the browser — decoding, orbit computation and
// ground-track generation are the same MoonBit library code as the CLI.

///|
fn finite(x : Double) -> Bool {
  !x.is_nan() && !x.is_inf()
}

///|
fn valid_lat_lon(lat : Double, lon : Double) -> Bool {
  finite(lat) && finite(lon) && lat >= -90.0 && lat <= 90.0 &&
  lon >= -180.0 && lon <= 180.0
}

///|
fn pos_ok(x : Double, y : Double, z : Double) -> Bool {
  finite(x) && finite(y) && finite(z) &&
  !(x == 0.0 && y == 0.0 && z == 0.0)
}

///|
fn f(x : Double, nd : Int) -> String {
  if !finite(x) {
    return "null"
  }
  let mut s = 1.0
  for _ in 0..<nd {
    s = s * 10.0
  }
  let v = x * s
  // Int64 avoids the 32-bit overflow of JS-backend Int for large metres.
  let r = if v >= 0.0 { (v + 0.5).to_int64() } else { (v - 0.5).to_int64() }
  (r.to_double() / s).to_string()
}

///|
fn slice(bits : @bds.BitVec, start : Int, n : Int) -> @bds.BitVec {
  let out = @bds.BitVec::new(n)
  for i in 0..<n {
    out.set(i + 1, bits.get(start + i))
  }
  out
}

///|
fn decode_hex(hex : String, prn : Int) -> Result[@bds.D1Message, String] {
  if prn < 1 || prn > 63 {
    return Err("PRN out of range (1..63)")
  }
  let bits = match @bds.BitVec::from_hex(hex) {
    Some(b) => b
    None => return Err("invalid hex")
  }
  if bits.length() != 900 {
    return Err("expected 900 bits (225 hex chars)")
  }
  match @bds.decode_d1(
    slice(bits, 1, 300),
    slice(bits, 301, 300),
    slice(bits, 601, 300),
    prn,
  ) {
    Ok(m) => Ok(m)
    Err(e) => Err(e.to_text())
  }
}

///|
/// Decode a 900-bit D1 frame for an explicitly supplied PRN (D1 SF1-3 do not
/// carry PRN; orbit model uses this PRN, e.g. 1..5 or 59..63 for GEO rotation).
pub fn decode_json_prn(hex : String, prn : Int) -> String {
  let msg = match decode_hex(hex, prn) {
    Ok(m) => m
    Err(e) => return "{\"ok\":false,\"error\":\"" + e + "\"}"
  }
  let eph = msg.to_ephemeris()
  let st = @bds.satellite_state(eph, eph.toe)
  let sb = StringBuilder()
  sb.write_string("{\"ok\":true")
  sb.write_string(",\"prn\":" + prn.to_string())
  sb.write_string(",\"orbitClass\":\"" + @bds.orbit_class(prn, eph.a) + "\"")
  sb.write_string(",\"week\":" + msg.week.to_string())
  sb.write_string(",\"sow\":" + msg.sow.to_string())
  sb.write_string(",\"urai\":" + msg.urai.to_string())
  sb.write_string(",\"sath1\":" + (if msg.sath1 { "true" } else { "false" }))
  sb.write_string(",\"aodc\":" + msg.aodc.to_string())
  sb.write_string(",\"aode\":" + msg.aode.to_string())
  sb.write_string(",\"toe\":" + f(eph.toe, 0))
  sb.write_string(",\"toc\":" + f(eph.toc, 0))
  sb.write_string(",\"a\":" + f(eph.a, 3))
  sb.write_string(",\"e\":" + f(eph.ecc, 10))
  sb.write_string(",\"i0\":" + f(eph.i0, 7))
  sb.write_string(",\"omega0\":" + f(eph.omega0, 7))
  sb.write_string(",\"omega\":" + f(eph.omega, 7))
  sb.write_string(",\"m0\":" + f(eph.m0, 7))
  sb.write_string(",\"x\":" + f(st.x, 3))
  sb.write_string(",\"y\":" + f(st.y, 3))
  sb.write_string(",\"z\":" + f(st.z, 3))
  sb.write_string(",\"vx\":" + f(st.vx, 3))
  sb.write_string(",\"vy\":" + f(st.vy, 3))
  sb.write_string(",\"vz\":" + f(st.vz, 3))
  sb.write_string(",\"clk\":" + f(st.clock_bias, 12))
  sb.write_string("}")
  sb.to_string()
}

///|
/// Decode a 900-bit D1 frame assuming PRN 11 (non-GEO orbit model). Kept for
/// compatibility; prefer `decode_json_prn` when the satellite PRN is known.
pub fn decode_json(hex : String) -> String {
  decode_json_prn(hex, 11)
}

///|
/// 24 h ground track (10 min steps) for a 900-bit D1 frame and explicit PRN.
pub fn track_json_prn(hex : String, prn : Int) -> String {
  let msg = match decode_hex(hex, prn) {
    Ok(m) => m
    Err(e) => return "{\"ok\":false,\"error\":\"" + e + "\"}"
  }
  let eph = msg.to_ephemeris()
  let track = @bds.ground_track(eph, eph.toe, eph.toe + 86400.0, 600.0)
  let sb = StringBuilder()
  sb.write_string("{\"ok\":true,\"prn\":" + prn.to_string() +
    ",\"orbitClass\":\"" + @bds.orbit_class(prn, eph.a) + "\",\"track\":[")
  for i, p in track {
    if i > 0 {
      sb.write_string(",")
    }
    sb.write_string("[" + f(p.lat * 180.0 / @bds.dpi, 3) + "," + f(p.lon * 180.0 / @bds.dpi, 3) + "]")
  }
  sb.write_string("]}")
  sb.to_string()
}

///|
/// 24 h ground track assuming PRN 11 (compatibility wrapper).
pub fn track_json(hex : String) -> String {
  track_json_prn(hex, 11)
}

///|
fn spp_branch(
  obs : Array[@bds.SatObs],
  ephs : Array[@bds.Ephemeris],
  t : Double,
  model : @bds.IonoModel?,
  mask_deg : Double,
  truth : @bds.Ecef,
  origin : @bds.Geodetic,
) -> String {
  match @bds.solve_spp(obs, ephs, t, model, @bds.deg(mask_deg)) {
    None => "null"
    Some(r) => {
      let dx = r.x - truth.x
      let dy = r.y - truth.y
      let dz = r.z - truth.z
      let err3d = (dx * dx + dy * dy + dz * dz).sqrt()
      let enu = @bds.ecef_to_enu({ x: r.x, y: r.y, z: r.z }, origin)
      let err_h = (enu.e * enu.e + enu.n * enu.n).sqrt()
      let lat = r.lat * 180.0 / @bds.dpi
      let lon = r.lon * 180.0 / @bds.dpi
      "{\"lat\":" + f(lat, 6) +
      ",\"lon\":" + f(lon, 6) +
      ",\"h\":" + f(r.height, 2) +
      ",\"err3d\":" + f(err3d, 4) +
      ",\"errH\":" + f(err_h, 4) +
      ",\"errV\":" + f(enu.u.abs(), 4) +
      ",\"used\":" + r.used.to_string() +
      ",\"iters\":" + r.iterations.to_string() +
      ",\"rms\":" + f(r.rms, 4) +
      ",\"clkM\":" + f(r.clock_bias * @bds.c_light, 4) + "}"
    }
  }
}

///|
/// Solve SPP in the browser using real IGS BRDC BDS ephemerides and real
/// BDSA/BDSB Klobuchar coefficients: synthesizes pseudoranges for a
/// receiver at (lat_deg, lon_deg) at BDT seconds-of-week `sow`, then solves
/// twice on identical observations (with and without ionosphere
/// correction) and returns both solutions as JSON.
pub fn spp_json(
  lat_deg : Double,
  lon_deg : Double,
  sow : Double,
  mask_deg : Double,
  noise_m : Double,
) -> String {
  if !valid_lat_lon(lat_deg, lon_deg) || !finite(mask_deg) ||
    mask_deg < 0.0 || mask_deg > 85.0 || !finite(noise_m) || noise_m < 0.0 ||
    !finite(sow) || sow < 0.0 || sow >= 604800.0 {
    return "{\"ok\":false,\"error\":\"参数超出范围或非有限数值\"}"
  }
  let recs = active_recs()
  let iono_model : @bds.IonoModel? = active_iono()
  let origin : @bds.Geodetic = {
    lat: @bds.deg(lat_deg),
    lon: @bds.deg(lon_deg),
    height: 50.0,
  }
  let truth = @bds.geodetic_to_ecef(origin)
  let clock_m = 12.0
  let mut seed : Int64 = (lat_deg * 1000.0).to_int64() * 1000003L +
    (lon_deg * 1000.0).to_int64() * 97L + sow.to_int64() * 31L + 12345L
  seed = (seed % 2147483646L + 2147483646L) % 2147483646L + 1L
  let obs : Array[@bds.SatObs] = []
  let ephs : Array[@bds.Ephemeris] = []
  for r in recs {
    if !r.healthy {
      continue
    }
    let e = r.eph
    if !(e.a > 0.0) || e.a.is_inf() {
      continue
    }
    let st0 = @bds.satellite_state(e, sow - 0.075)
    if !pos_ok(st0.x, st0.y, st0.z) {
      continue
    }
    let la0 = @bds.look_angle({ x: st0.x, y: st0.y, z: st0.z }, origin)
    if !(la0.el >= @bds.deg(mask_deg)) {
      continue
    }
    // Physical flight time: geometric range from R_z(-omge*tau)-rotated
    // transmission-epoch satellite ECEF, plus clock/iono terms (PR = rho + c(b_rx-b_sv) + I).
    let mut tau = 0.075
    let mut rho_exact = 0.0
    let mut b_sv = 0.0
    let mut xs_e = 0.0
    let mut ys_e = 0.0
    let mut zs_e = 0.0
    for _ in 0..<6 {
      let st = @bds.satellite_state(e, sow - tau)
      if !pos_ok(st.x, st.y, st.z) {
        rho_exact = -1.0
        break
      }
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
      b_sv = st.clock_bias - r.tgd1
      tau = rho_exact / @bds.c_light
    }
    if rho_exact <= 0.0 || !finite(rho_exact) {
      continue
    }
    let la = @bds.look_angle({ x: xs_e, y: ys_e, z: zs_e }, origin)
    let iono_m = match iono_model {
      Some(m) => @bds.c_light * @bds.iono_slant_delay(m, origin.lat, origin.lon, la.az, la.el, sow)
      None => 0.0
    }
    let mut pr = rho_exact + clock_m - @bds.c_light * b_sv + iono_m
    if noise_m > 0.0 {
      let mut u = 0.0
      for _ in 0..<2 {
        seed = (seed * 1103515245L + 12345L) % 2147483647L
        u = u + seed.to_double() / 2147483647.0
      }
      pr = pr + (u - 1.0) * noise_m * 2.449
    }
    if !finite(pr) {
      continue
    }
    obs.push({ prn: r.prn, pr, tgd: r.tgd1 })
    ephs.push(e)
  }
  if obs.length() < 4 {
    return "{\"ok\":false,\"error\":\"仰角截止以上可见星不足 4 颗，请降低截止仰角\"}"
  }
  let n_vis = obs.length()
  let with_iono = spp_branch(obs, ephs, sow, iono_model, mask_deg, truth, origin)
  let without_iono = spp_branch(obs, ephs, sow, None, mask_deg, truth, origin)
  if with_iono == "null" || without_iono == "null" {
    return "{\"ok\":false,\"error\":\"SPP 未收敛或几何条件不足\"}"
  }
  "{\"ok\":true,\"sow\":" + f(sow, 0) + ",\"visible\":" + n_vis.to_string() +
  ",\"iono\":" + with_iono + ",\"noIono\":" + without_iono + "}"
}

// Active real-ephemeris source for browser-side live computation. Initially
// the pinned sample; `set_rinex_text` replaces it with fresher RINEX fetched
// by the page (e.g. hourly nrt merge published next to the page).

///|
let g_recs : Array[Array[@bds.RinexNav]] = []

///|
let g_iono : Array[@bds.IonoModel?] = []

///|
fn ensure_active() -> Unit {
  if g_recs.length() == 0 {
    let txt = @bds.sample_rinex_text()
    match @bds.parse_rinex_nav(txt) {
      Ok(rs) => g_recs.push(rs)
      Err(_) => g_recs.push([])
    }
    g_iono.push(@bds.parse_rinex_iono(txt))
  }
}

///|
fn active_recs() -> Array[@bds.RinexNav] {
  ensure_active()
  g_recs[0]
}

///|
fn active_iono() -> @bds.IonoModel? {
  ensure_active()
  g_iono[0]
}

///|
/// Install a new RINEX text as the live constellation source, deduplicating
/// by PRN (keeping the record with the latest clock epoch `week*604800 + toc`).
/// Returns the number of unique PRNs, or -1 on failure (keeping previous set).
pub fn set_rinex_text(text : String) -> Int {
  match @bds.parse_rinex_nav(text) {
    Err(_) => -1
    Ok(rs) => {
      let dedup : Array[@bds.RinexNav] = []
      for r in rs {
        let mut idx = -1
        for j, old in dedup {
          if old.prn == r.prn {
            idx = j
            break
          }
        }
        if idx < 0 {
          dedup.push(r)
        } else {
          let old_abs = @bds.bdt_seconds(dedup[idx].week, dedup[idx].toc)
          let new_abs = @bds.bdt_seconds(r.week, r.toc)
          if new_abs > old_abs {
            dedup[idx] = r
          }
        }
      }
      if dedup.length() == 0 {
        -1
      } else {
        ensure_active()
        g_recs[0] = dedup
        g_iono[0] = @bds.parse_rinex_iono(text)
        dedup.length()
      }
    }
  }
}

///|
fn group_of_rec(r : @bds.RinexNav) -> Int {
  match @bds.orbit_class(r.prn, r.eph.a) {
    "GEO" => 0
    "IGSO" => 1
    _ => 2
  }
}

///|
/// Live snapshot at BDT seconds-of-week `t_sow`: exact MoonBit orbit
/// positions, altitudes, look angles, past trails and DOP at `mask_deg`
/// computed directly by the MoonBit library.
pub fn scene_json(
  t_sow : Double,
  obs_lat : Double,
  obs_lon : Double,
  trail_span : Double,
  trail_n : Int,
  mask_deg : Double,
) -> String {
  if !finite(t_sow) || t_sow < 0.0 || t_sow >= 604800.0 ||
    !valid_lat_lon(obs_lat, obs_lon) || !finite(mask_deg) ||
    mask_deg < -90.0 || mask_deg > 90.0 || !finite(trail_span) ||
    trail_span < 0.0 || trail_span > 604800.0 {
    return "{\"ok\":false,\"error\":\"sceneJson 参数超出范围或非有限数值\"}"
  }
  let obs : @bds.Geodetic = {
    lat: @bds.deg(obs_lat),
    lon: @bds.deg(obs_lon),
    height: 50.0,
  }
  let recs = active_recs()
  let sb = StringBuilder()
  sb.write_string("{\"ok\":true,\"t\":" + f(t_sow, 1) + ",\"sats\":[")
  let ecefs : Array[@bds.Ecef] = []
  let mut wrote = 0
  let k = if trail_n < 2 { 2 } else if trail_n > 120 { 120 } else { trail_n }
  for r in recs {
    if !r.healthy {
      continue
    }
    let st = @bds.satellite_state(r.eph, t_sow)
    if !pos_ok(st.x, st.y, st.z) {
      continue
    }
    let e : @bds.Ecef = { x: st.x, y: st.y, z: st.z }
    ecefs.push(e)
    let g = @bds.ecef_to_geodetic(e)
    let la = @bds.look_angle(e, obs)
    if wrote > 0 {
      sb.write_string(",")
    }
    wrote = wrote + 1
    let grp = group_of_rec(r)
    sb.write_string(
      "[\{r.prn},\{grp},\{f(g.lat * 180.0 / @bds.dpi, 3)},\{f(g.lon * 180.0 / @bds.dpi, 3)},\{f(la.az * 180.0 / @bds.dpi, 3)},\{f(la.el * 180.0 / @bds.dpi, 3)},\{f(g.height / 1000.0, 1)},[",
    )
    for j in 0..<k {
      let ts = t_sow - trail_span * (k - 1 - j).to_double() / (k - 1).to_double()
      let (tx, ty, tz, _) = @bds.satellite_position(r.eph, ts)
      let tg = @bds.ecef_to_geodetic({ x: tx, y: ty, z: tz })
      if j > 0 {
        sb.write_string(",")
      }
      sb.write_string("\{f(tg.lat * 180.0 / @bds.dpi, 3)},\{f(tg.lon * 180.0 / @bds.dpi, 3)}")
    }
    sb.write_string("]]")
  }
  sb.write_string("],\"dop\":")
  let mut nvis = 0
  for e in ecefs {
    if @bds.look_angle(e, obs).el >= @bds.deg(mask_deg) {
      nvis = nvis + 1
    }
  }
  match @bds.dop(ecefs, obs, @bds.deg(mask_deg)) {
    Some(v) =>
      sb.write_string(
        "{\"nvis\":\{nvis},\"gdop\":\{f(v.gdop, 3)},\"hdop\":\{f(v.hdop, 3)},\"vdop\":\{f(v.vdop, 3)}}",
      )
    None =>
      sb.write_string(
        "{\"nvis\":\{nvis},\"gdop\":null,\"hdop\":null,\"vdop\":null}",
      )
  }
  sb.write_string("}")
  sb.to_string()
}

///|
/// 24 h reference curves (20 min step), sky arcs and DOP series (10 min
/// step) anchored to `day_start_sow`, computed by MoonBit, plus ephemeris
/// time metadata (`week`, min/max `toe` SOW, max `toc` SOW).
pub fn frame_series_json(
  day_start_sow : Double,
  obs_lat : Double,
  obs_lon : Double,
  mask_deg : Double,
) -> String {
  if !finite(day_start_sow) || day_start_sow < 0.0 || day_start_sow >= 604800.0 ||
    !valid_lat_lon(obs_lat, obs_lon) || !finite(mask_deg) ||
    mask_deg < -90.0 || mask_deg > 90.0 {
    return "{\"ok\":false,\"error\":\"frameSeriesJson 参数超出范围或非有限数值\"}"
  }
  let obs : @bds.Geodetic = {
    lat: @bds.deg(obs_lat),
    lon: @bds.deg(obs_lon),
    height: 50.0,
  }
  let recs = active_recs()
  let healthy : Array[@bds.RinexNav] = []
  let mut min_toe = 1.0e9
  let mut max_toe = -1.0
  let mut max_toc = -1.0
  let mut min_toe_abs = 1.0e30
  let mut max_toe_abs = -1.0e30
  let mut max_toc_abs = -1.0e30
  let mut wk = 0
  for r in recs {
    if !r.healthy {
      continue
    }
    healthy.push(r)
    if r.eph.toe < min_toe {
      min_toe = r.eph.toe
    }
    if r.eph.toe > max_toe {
      max_toe = r.eph.toe
    }
    if r.toc > max_toc {
      max_toc = r.toc
    }
    // Anchor each record's toe near its own clock epoch before taking min/max
    // so adjacent-week toe values never get mixed with a single `week`.
    let toc_abs = @bds.bdt_seconds(r.week, r.toc)
    let toe_abs = toc_abs + @bds.wrap_tk(r.eph.toe - r.toc)
    if toe_abs < min_toe_abs {
      min_toe_abs = toe_abs
    }
    if toe_abs > max_toe_abs {
      max_toe_abs = toe_abs
    }
    if toc_abs > max_toc_abs {
      max_toc_abs = toc_abs
    }
    wk = r.week
  }
  if min_toe > 1.0e8 {
    min_toe = 0.0
  }
  let t_sb = StringBuilder()
  let s_sb = StringBuilder()
  for i, r in healthy {
    if i > 0 {
      t_sb.write_string(",")
      s_sb.write_string(",")
    }
    t_sb.write_string("[")
    s_sb.write_string("[")
    for j in 0..<73 {
      let t = day_start_sow + j.to_double() * 1200.0
      let (x, y, z, _) = @bds.satellite_position(r.eph, t)
      if j > 0 {
        t_sb.write_string(",")
        s_sb.write_string(",")
      }
      let g = @bds.ecef_to_geodetic({ x, y, z })
      t_sb.write_string("\{f(g.lat * 180.0 / @bds.dpi, 3)},\{f(g.lon * 180.0 / @bds.dpi, 3)}")
      let la = @bds.look_angle({ x, y, z }, obs)
      s_sb.write_string("\{f(la.az * 180.0 / @bds.dpi, 3)},\{f(la.el * 180.0 / @bds.dpi, 3)}")
    }
    t_sb.write_string("]")
    s_sb.write_string("]")
  }
  let d_sb = StringBuilder()
  for j in 0..<145 {
    let t = day_start_sow + j.to_double() * 600.0
    let ecefs : Array[@bds.Ecef] = []
    for r in healthy {
      let (x, y, z, _) = @bds.satellite_position(r.eph, t)
      ecefs.push({ x, y, z })
    }
    let mut nv = 0
    for e in ecefs {
      if @bds.look_angle(e, obs).el >= @bds.deg(mask_deg) {
        nv = nv + 1
      }
    }
    if j > 0 {
      d_sb.write_string(",")
    }
    match @bds.dop(ecefs, obs, @bds.deg(mask_deg)) {
      Some(v) =>
        d_sb.write_string(
          "[\{f(t, 0)},\{nv},\{f(v.gdop, 3)},\{f(v.hdop, 3)},\{f(v.vdop, 3)}]",
        )
      None => d_sb.write_string("[\{f(t, 0)},\{nv},null,null,null]")
    }
  }
  "{\"ok\":true,\"meta\":{\"week\":\{wk},\"toeMin\":\{f(min_toe, 0)},\"toeMax\":\{f(max_toe, 0)},\"tocMax\":\{f(max_toc, 0)},\"toeMinAbs\":\{f(min_toe_abs, 0)},\"toeMaxAbs\":\{f(max_toe_abs, 0)},\"tocMaxAbs\":\{f(max_toc_abs, 0)}},\"tracks\":[" +
  t_sb.to_string() + "],\"sky\":[" + s_sb.to_string() + "],\"dop\":[" +
  d_sb.to_string() + "]}"
}
