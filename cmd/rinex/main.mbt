// RINEX BDS broadcast navigation reader CLI.
//
//   moon run cmd/rinex           # overview of the bundled real IGS BRDC records
//   moon run cmd/rinex -- 12     # detailed track/state of one PRN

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
fn main {
  let text = @bds.sample_rinex_text()
  let recs = match @bds.parse_rinex_nav(text) {
    Ok(rs) => rs
    Err(e) => {
      println("parse error: " + e.to_text())
      @env.exit(1)
    }
  }
  let mut n_geo = 0
  let mut n_igso = 0
  let mut n_meo = 0
  for r in recs {
    match @bds.orbit_class(r.prn, r.eph.a) {
      "GEO" => n_geo = n_geo + 1
      "IGSO" => n_igso = n_igso + 1
      _ => n_meo = n_meo + 1
    }
  }
  println("RINEX 3.x BDS sample (IGS BRDC 2026-12-18 00:00 BDT, week 1093 SOW 432000)")
  println("records: \{recs.length()} BDS satellites (GEO \{n_geo}, IGSO \{n_igso}, MEO \{n_meo})")
  match @bds.parse_rinex_iono(text) {
    Some(m) => {
      let slant = @bds.iono_slant_delay(m, lat=@bds.deg(39.9042), lon=@bds.deg(116.4074), az=@bds.deg(90.0), el=@bds.deg(30.0), t_sow=432000.0) * @bds.c_light
      println("Klobuchar (BDSA/BDSB): alpha0=\{m.alpha0} beta0=\{m.beta0} -> slant delay @ Beijing el=30 deg = \{f(slant, 2)} m")
    }
    None => println("no BDSA/BDSB header pair")
  }

  let args = @env.args()
  if args.length() >= 2 {
    let prn = try @string.parse_int(args[1]) catch {
      _ => {
        println("error: PRN argument must be an integer, got '\{args[1]}'")
        @env.exit(1)
      }
    } noraise {
      v => v
    }
    if prn < 1 || prn > 63 {
      println("error: PRN must be in 1..63, got \{prn}")
      @env.exit(1)
    }
    let mut found = false
    for r in recs {
      if r.prn == prn {
        found = true
        let tag = if r.prn < 10 { "0\{r.prn}" } else { r.prn.to_string() }
        println("PRN C\{tag} class=\{@bds.orbit_class(r.prn, r.eph.a)} a=\{f(r.eph.a / 1.0e3, 3)} km e=\{f(r.eph.ecc, 6)} URA=\{r.ura} m TGD1=\{f(r.tgd1 * 1.0e9, 2)} ns healthy=\{r.healthy}")
        let bj : @bds.Geodetic = { lat: @bds.deg(39.9042), lon: @bds.deg(116.4074), height: 50.0 }
        for k in 0..<7 {
          let t = r.eph.toe + (k * 7200).to_double() - 21600.0
          let st = @bds.satellite_state(r.eph, t)
          let g = @bds.ecef_to_geodetic({ x: st.x, y: st.y, z: st.z })
          let la = @bds.look_angle({ x: st.x, y: st.y, z: st.z }, bj)
          println("  t-toe=\{f(t - r.eph.toe, 0)} s  ECEF km=(\{f(st.x / 1.0e3, 2)}, \{f(st.y / 1.0e3, 2)}, \{f(st.z / 1.0e3, 2)})  lat=\{f(g.lat * 180.0 / @bds.dpi, 2)} lon=\{f(g.lon * 180.0 / @bds.dpi, 2)}  clk=\{f(st.clock_bias * 1.0e6, 3)} us  BJ az/el=\{f(la.az * 180.0 / @bds.dpi, 1)}/\{f(la.el * 180.0 / @bds.dpi, 1)}")
        }
      }
    }
    if !found {
      println("error: PRN C\{prn} not found in bundled RINEX sample")
      @env.exit(1)
    }
    return
  }

  println("PRN  class  a(km)     e        i0(deg)  URA(m)  clk(us)   ECEF (km) at t=toc")
  for r in recs {
    let st = @bds.satellite_state(r.eph, r.toc)
    let tag = if r.prn < 10 { "0\{r.prn}" } else { r.prn.to_string() }
    let cls = @bds.orbit_class(r.prn, r.eph.a)
    println(
      "C\{tag}  \{cls}\t\{f(r.eph.a / 1.0e3, 1)}\t\{f(r.eph.ecc, 5)}\t\{f(r.eph.i0 * 180.0 / @bds.dpi, 2)}\t\{f(r.ura, 1)}\t\{f(st.clock_bias * 1.0e6, 2)}\t(\{f(st.x / 1.0e3, 0)}, \{f(st.y / 1.0e3, 0)}, \{f(st.z / 1.0e3, 0)})",
    )
  }
}
