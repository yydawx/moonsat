// Demo CLI for moonsat: renders a ground-track SVG, a sky-plot SVG and a
// visibility/DOP table for real BDS ephemerides (IGS BRDC sample).
//
// Output is a single stream with "===== FILE: <path> =====" section
// markers; scripts/split_demo.py writes the files and prints the stats.

///|
fn f2(x : Double) -> String {
  let v = x * 100.0
  let r = if v >= 0.0 { (v + 0.5).to_int() } else { (v - 0.5).to_int() }
  (r.to_double() / 100.0).to_string()
}

///|
fn f3(x : Double) -> String {
  let v = x * 1000.0
  let r = if v >= 0.0 { (v + 0.5).to_int() } else { (v - 0.5).to_int() }
  (r.to_double() / 1000.0).to_string()
}

///|
let colors : Array[String] = ["#d97706", "#2b5bd7", "#3b82f6"]

///|
let planes : Array[String] = ["GEO", "IGSO", "MEO"]

///|
fn group_of(eph : @bds.Ephemeris) -> Int {
  if @bds.is_geo_prn(eph.prn) {
    0
  } else if eph.a > 3.5e7 {
    1
  } else {
    2
  }
}

///|
fn constellation() -> Array[@bds.Ephemeris] raise {
  let recs = match @bds.parse_rinex_nav(@bds.sample_rinex_text()) {
    Ok(rs) => rs
    Err(e) => fail("RINEX parse failed: " + e.to_text())
  }
  let ephs : Array[@bds.Ephemeris] = []
  for r in recs {
    ephs.push(r.eph)
  }
  ephs
}

///|
fn ground_track_svg(ephs : Array[@bds.Ephemeris]) -> String {
  let sb = StringBuilder()
  sb.write_string(
    "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"720\" height=\"360\" viewBox=\"0 0 720 360\">\n",
  )
  sb.write_string("<rect width=\"720\" height=\"360\" fill=\"#ffffff\"/>\n")
  // Graticule every 30 degrees.
  let mut lon = -180
  while lon <= 180 {
    let x = (lon.to_double() + 180.0) * 2.0
    let strong = if lon == 0 { "rgba(15,23,42,0.22)" } else { "rgba(15,23,42,0.10)" }
    sb.write_string(
      "<line x1=\"\{f2(x)}\" y1=\"0\" x2=\"\{f2(x)}\" y2=\"360\" stroke=\"\{strong}\" stroke-width=\"1\"/>\n",
    )
    lon = lon + 30
  }
  let mut lat = -60
  while lat <= 60 {
    let y = (90.0 - lat.to_double()) * 2.0
    let strong = if lat == 0 { "rgba(15,23,42,0.22)" } else { "rgba(15,23,42,0.10)" }
    sb.write_string(
      "<line x1=\"0\" y1=\"\{f2(y)}\" x2=\"720\" y2=\"\{f2(y)}\" stroke=\"\{strong}\" stroke-width=\"1\"/>\n",
    )
    lat = lat + 30
  }
  // Ground tracks over 24 hours.
  let t0 = 432000.0 - 12.0 * 3600.0
  let t1 = 432000.0 + 12.0 * 3600.0
  for eph in ephs {
    let col = colors[group_of(eph)]
    let track = @bds.ground_track(eph, t0, t1, 600.0)
    let sb2 = StringBuilder()
    let mut prev_lon = 0.0
    let mut first = true
    for g in track {
      let lon_deg = g.lon * 180.0 / @bds.dpi
      let lat_deg = g.lat * 180.0 / @bds.dpi
      // Split the polyline on the dateline wrap.
      if !first && (lon_deg - prev_lon).abs() > 180.0 {
        sb2.write_string("\" fill=\"none\" stroke=\"\{col}\" stroke-width=\"1.6\"/>\n")
        first = true
      }
      if first {
        sb2.write_string("<polyline points=\"")
        first = false
      } else {
        sb2.write_string(" ")
      }
      let x = (lon_deg + 180.0) * 2.0
      let y = (90.0 - lat_deg) * 2.0
      sb2.write_string("\{f2(x)},\{f2(y)}")
      prev_lon = lon_deg
    }
    sb2.write_string("\" fill=\"none\" stroke=\"\{col}\" stroke-width=\"1.6\"/>\n")
    sb.write_string(sb2.to_string())
  }
  // Legend: one entry per orbital plane.
  sb.write_string("<rect x=\"592\" y=\"6\" width=\"92\" height=\"50\" rx=\"4\" fill=\"rgba(255,255,255,0.9)\" stroke=\"rgba(15,23,42,0.12)\"/>\n")
  for p in 0..<3 {
    let y = 18.0 + 16.0 * p.to_double()
    sb.write_string(
      "<rect x=\"600\" y=\"\{f2(y - 9.0)}\" width=\"10\" height=\"10\" fill=\"\{colors[p]}\"/>\n",
    )
    sb.write_string(
      "<text x=\"616\" y=\"\{f2(y)}\" fill=\"#1f2937\" font-family=\"monospace\" font-size=\"11\">\{planes[p]}</text>\n",
    )
  }
  sb.write_string("<text x=\"12\" y=\"352\" fill=\"#475569\" font-family=\"monospace\" font-size=\"11\">moonsat - real BDS ground tracks (IGS BRDC, GEO/IGSO/MEO), 24 h (CGCS2000)</text>\n")
  sb.write_string("</svg>\n")
  sb.to_string()
}

///|
fn skyplot_svg(ephs : Array[@bds.Ephemeris], obs : @bds.Geodetic) -> String {
  let sb = StringBuilder()
  let cx = 210.0
  let cy = 210.0
  let r0 = 170.0
  sb.write_string(
    "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"420\" height=\"420\" viewBox=\"0 0 420 420\">\n",
  )
  sb.write_string("<rect width=\"420\" height=\"420\" fill=\"#ffffff\"/>\n")
  // Elevation rings at 0/30/60 deg.
  for el in [0.0, 30.0, 60.0] {
    let r = r0 * (90.0 - el) / 90.0
    sb.write_string(
      "<circle cx=\"\{f2(cx)}\" cy=\"\{f2(cy)}\" r=\"\{f2(r)}\" fill=\"none\" stroke=\"rgba(15,23,42,0.20)\" stroke-width=\"1\"/>\n",
    )
  }
  sb.write_string(
    "<line x1=\"\{f2(cx - r0)}\" y1=\"\{f2(cy)}\" x2=\"\{f2(cx + r0)}\" y2=\"\{f2(cy)}\" stroke=\"rgba(15,23,42,0.14)\"/>\n",
  )
  sb.write_string(
    "<line x1=\"\{f2(cx)}\" y1=\"\{f2(cy - r0)}\" x2=\"\{f2(cx)}\" y2=\"\{f2(cy + r0)}\" stroke=\"rgba(15,23,42,0.14)\"/>\n",
  )
  for label in [("N", cx, cy - r0 - 8.0), ("S", cx, cy + r0 + 16.0), ("E", cx + r0 + 8.0, cy + 4.0), ("W", cx - r0 - 18.0, cy + 4.0)] {
    let (name, x, y) = label
    sb.write_string(
      "<text x=\"\{f2(x)}\" y=\"\{f2(y)}\" fill=\"#475569\" font-family=\"monospace\" font-size=\"12\">\{name}</text>\n",
    )
  }
  // 8-hour arcs, one polyline per satellite (visible part only).
  let t0 = 432000.0 - 4.0 * 3600.0
  let t1 = 432000.0 + 4.0 * 3600.0
  for eph in ephs {
    let col = colors[group_of(eph)]
    let sb2 = StringBuilder()
    let mut open = false
    let mut last_x = 0.0
    let mut last_y = 0.0
    let mut t = t0
    while t <= t1 {
      let (x, y, z, _) = @bds.satellite_position(eph, t)
      let la = @bds.look_angle({ x, y, z }, obs)
      if la.el >= 0.0 {
        let rr = r0 * (90.0 - la.el * 180.0 / @bds.dpi) / 90.0
        let px = cx + rr * @math.sin(la.az)
        let py = cy - rr * @math.cos(la.az)
        if !open {
          sb2.write_string("<polyline points=\"")
          open = true
        } else {
          sb2.write_string(" ")
        }
        sb2.write_string("\{f2(px)},\{f2(py)}")
        last_x = px
        last_y = py
      } else if open {
        sb2.write_string("\" fill=\"none\" stroke=\"\{col}\" stroke-width=\"1.4\"/>\n")
        open = false
      }
      t = t + 300.0
    }
    if open {
      sb2.write_string("\" fill=\"none\" stroke=\"\{col}\" stroke-width=\"1.4\"/>\n")
    }
    sb.write_string(sb2.to_string())
    sb.write_string(
      "<text x=\"\{f2(last_x + 4.0)}\" y=\"\{f2(last_y - 4.0)}\" fill=\"\{col}\" font-family=\"monospace\" font-size=\"10\">P\{eph.prn}</text>\n",
    )
  }
  let lat_deg = obs.lat * 180.0 / @bds.dpi
  let lon_deg = obs.lon * 180.0 / @bds.dpi
  sb.write_string(
    "<text x=\"12\" y=\"408\" fill=\"#475569\" font-family=\"monospace\" font-size=\"11\">moonsat - sky plot @ (\{f2(lat_deg)}, \{f2(lon_deg)}), 8 h arcs, mask 0 deg</text>\n",
  )
  sb.write_string("</svg>\n")
  sb.to_string()
}

///|
fn visibility_csv(ephs : Array[@bds.Ephemeris], obs : @bds.Geodetic) -> String {
  let sb = StringBuilder()
  sb.write_string("# t_sow,visible,gdop,pdop,hdop,vdop,tdop\n")
  let t0 = 432000.0 - 4.0 * 3600.0
  let mut t = t0
  while t <= 432000.0 + 4.0 * 3600.0 {
    let vis = @bds.visible_sats(ephs, t, obs, @bds.deg(5.0))
    let ecefs : Array[@bds.Ecef] = []
    for eph in ephs {
      let (x, y, z, _) = @bds.satellite_position(eph, t)
      ecefs.push({ x, y, z })
    }
    match @bds.dop(ecefs, obs, @bds.deg(5.0)) {
      Some(d) =>
        sb.write_string(
          "\{f2(t)},\{vis.length()},\{f3(d.gdop)},\{f3(d.pdop)},\{f3(d.hdop)},\{f3(d.vdop)},\{f3(d.tdop)}\n",
        )
      None => sb.write_string("\{f2(t)},\{vis.length()},na,na,na,na,na\n")
    }
    t = t + 1800.0
  }
  sb.to_string()
}

///|
fn stats(ephs : Array[@bds.Ephemeris], obs : @bds.Geodetic) -> String {
  let sb = StringBuilder()
  let lat_deg = obs.lat * 180.0 / @bds.dpi
  let lon_deg = obs.lon * 180.0 / @bds.dpi
  sb.write_string(
    "observer: \{f3(lat_deg)} deg, \{f3(lon_deg)} deg, \{f2(obs.height)} m (CGCS2000)\n",
  )
  sb.write_string("satellites: \{ephs.length()} real BDS (IGS BRDC 2026-12-18, GEO/IGSO/MEO)\n")
  let t = 432000.0
  let vis = @bds.visible_sats(ephs, t, obs, @bds.deg(5.0))
  sb.write_string("visible at t=432000 s: \{vis.length()} / \{ephs.length()}\n")
  let ecefs : Array[@bds.Ecef] = []
  for eph in ephs {
    let (x, y, z, _) = @bds.satellite_position(eph, t)
    ecefs.push({ x, y, z })
  }
  match @bds.dop(ecefs, obs, @bds.deg(5.0)) {
    Some(d) =>
      sb.write_string(
        "DOP: gdop=\{f3(d.gdop)} pdop=\{f3(d.pdop)} hdop=\{f3(d.hdop)} vdop=\{f3(d.vdop)} tdop=\{f3(d.tdop)}\n",
      )
    None => sb.write_string("DOP: not computable (fewer than 4 satellites above mask)\n")
  }
  sb.to_string()
}

///|
fn main {
  let ephs = constellation()
  let obs : @bds.Geodetic = {
    lat: @bds.deg(39.9042),
    lon: @bds.deg(116.4074),
    height: 50.0,
  }
  println("===== FILE: demo/ground_track.svg =====")
  println(ground_track_svg(ephs))
  println("===== FILE: demo/skyplot.svg =====")
  println(skyplot_svg(ephs, obs))
  println("===== FILE: demo/visibility.csv =====")
  println(visibility_csv(ephs, obs))
  println("===== STATS =====")
  println(stats(ephs, obs))
}
