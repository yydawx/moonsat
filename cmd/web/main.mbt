// Web demo data generator: precomputes constellation tracks, sky arcs,
// DOP series and the D1 frame sample into web/data.js.

///|
fn mk_eph(prn : Int, raan_deg : Double, m0_deg : Double) -> @bds.Ephemeris {
  {
    prn,
    a: 27906.1e3,
    ecc: 2.0e-4,
    i0: @bds.deg(55.0),
    omega0: @bds.deg(raan_deg),
    omega: @bds.deg(30.0),
    m0: @bds.deg(m0_deg),
    delta_n: 0.0,
    omega_dot: -2.6e-9,
    i_dot: 1.0e-11,
    cuc: 1.0e-6,
    cus: 1.0e-6,
    crc: 200.0,
    crs: 200.0,
    cic: 1.0e-6,
    cis: 1.0e-6,
    toe: 302400.0,
    toes: 302400.0,
    toc: 302400.0,
    af0: 1.0e-5,
    af1: 0.0,
    af2: 0.0,
  }
}

///|
fn fmt(x : Double, decimals : Int) -> String {
  let mut scale = 1.0
  for _ in 0..<decimals {
    scale = scale * 10.0
  }
  let v = x * scale
  let r = if v >= 0.0 { (v + 0.5).to_int() } else { (v - 0.5).to_int() }
  (r.to_double() / scale).to_string()
}

///|
fn sample_message() -> @bds.D1Message {
  {
    prn: 11,
    week: 900L,
    sow: 302400L,
    urai: 3L,
    sath1: false,
    aodc: 7L,
    aode: 9L,
    toc_raw: 30240L,
    af0_raw: 12345L,
    af1_raw: -67L,
    af2_raw: -3L,
    tgd1_raw: -25L,
    tgd2_raw: 7L,
    alpha0: -12L,
    alpha1: 34L,
    alpha2: -56L,
    alpha3: 78L,
    beta0: 90L,
    beta1: -123L,
    beta2: 45L,
    beta3: -6L,
    delta_n_raw: 1000L,
    cuc_raw: -1234L,
    cus_raw: 2345L,
    crc_raw: 1500L,
    crs_raw: -1600L,
    cic_raw: -2200L,
    cis_raw: 3300L,
    m0_raw: 123456789L,
    omega0_raw: -234567890L,
    i0_raw: 987654321L,
    omega_raw: -345678901L,
    omega_dot_raw: -2670000L,
    idot_raw: -150L,
    sqrt_a_raw: 2702145997L,
    ecc_raw: 1717987L,
    toe_raw: 30239L,
  }
}

///|
fn sig_segs(segs : Array[(Int, Int)]) -> String {
  let sb = StringBuilder()
  sb.write_string("[")
  for i, s in segs {
    if i > 0 {
      sb.write_string(",")
    }
    sb.write_string("\{s.0},\{s.1}")
  }
  sb.write_string("]")
  sb.to_string()
}

///|
fn field_physical(name : String, msg : @bds.D1Message, eph : @bds.Ephemeris) -> String {
  match name {
    "WN" => "\{msg.week}"
    "t_oc" => "\{fmt(eph.toc, 1)} s"
    "a0" => "\{fmt(eph.af0, 12)} s"
    "a1" => "\{fmt(eph.af1, 14)} s/s"
    "a2" => "\{fmt(eph.af2, 16)} s/s²"
    "TGD1" => "\{fmt(msg.tgd1_raw.to_double() * 0.1, 1)} ns"
    "TGD2" => "\{fmt(msg.tgd2_raw.to_double() * 0.1, 1)} ns"
    "√A" => "√A=\{fmt(eph.a.sqrt(), 3)} m^0.5"
    "e" => "\{fmt(eph.ecc, 10)}"
    "i0" => "\{fmt(eph.i0, 7)} rad"
    "Ω0" => "\{fmt(eph.omega0, 7)} rad"
    "ω" => "\{fmt(eph.omega, 7)} rad"
    "M0" => "\{fmt(eph.m0, 7)} rad"
    "Δn" => "\{fmt(eph.delta_n, 12)} rad/s"
    "Ωdot" => "\{fmt(eph.omega_dot, 12)} rad/s"
    "IDOT" => "\{fmt(eph.i_dot, 12)} rad/s"
    "t_oe(hi)" => "\{fmt(eph.toe, 0)} s"
    "t_oe(lo)" => "\{fmt(eph.toe, 0)} s"
    "SOW" => "\{msg.sow.to_int()} s"
    _ => ""
  }
}

///|
fn bits_str(bv : @bds.BitVec, positions : Array[Int]) -> String {
  let sb = StringBuilder()
  for p in positions {
    sb.write_string(if bv.get(p) { "1" } else { "0" })
  }
  sb.to_string()
}

///|
fn main {
  let ephs : Array[@bds.Ephemeris] = []
  for p in 0..<3 {
    for s in 0..<8 {
      let raan = 120.0 * p.to_double()
      let m0 = 45.0 * s.to_double() + 15.0 * p.to_double()
      ephs.push(mk_eph(11 + p * 8 + s, raan, m0))
    }
  }
  let obs : @bds.Geodetic = {
    lat: @bds.deg(39.9042),
    lon: @bds.deg(116.4074),
    height: 50.0,
  }
  let step = 600.0
  let t0 = 259200.0
  let n = 145

  let sb = StringBuilder()
  sb.write_string("window.MOONSAT={")
  sb.write_string(
    "\"meta\":{\"step\":600,\"n\":145,\"t0\":259200,\"lat\":39.9042,\"lon\":116.4074,\"h\":50},",
  )

  // satellites: per-sat tracks and sky arcs on the shared time grid
  sb.write_string("\"sats\":[")
  for si, eph in ephs {
    if si > 0 {
      sb.write_string(",")
    }
    let plane = si / 8
    let track_lat = StringBuilder()
    let track_lon = StringBuilder()
    let sky_az = StringBuilder()
    let sky_el = StringBuilder()
    for i in 0..<n {
      let t = t0 + step * i.to_double()
      let (x, y, z, _) = @bds.satellite_position(eph, t)
      let g = @bds.ecef_to_geodetic({ x, y, z })
      let la = @bds.look_angle({ x, y, z }, obs)
      if i > 0 {
        track_lat.write_string(",")
        track_lon.write_string(",")
        sky_az.write_string(",")
        sky_el.write_string(",")
      }
      track_lat.write_string(fmt(g.lat * 180.0 / @bds.dpi, 3))
      track_lon.write_string(fmt(g.lon * 180.0 / @bds.dpi, 3))
      sky_az.write_string(fmt(la.az * 180.0 / @bds.dpi, 2))
      sky_el.write_string(fmt(la.el * 180.0 / @bds.dpi, 2))
    }
    sb.write_string(
      "[\{eph.prn},\{plane},[\{track_lat.to_string()}],[\{track_lon.to_string()}],[\{sky_az.to_string()}],[\{sky_el.to_string()}]]",
    )
  }
  sb.write_string("],")

  // DOP series on the same grid
  sb.write_string("\"dop\":[")
  for i in 0..<n {
    if i > 0 {
      sb.write_string(",")
    }
    let t = t0 + step * i.to_double()
    let ecefs : Array[@bds.Ecef] = []
    let mut nvis = 0
    for eph in ephs {
      let (x, y, z, _) = @bds.satellite_position(eph, t)
      ecefs.push({ x, y, z })
      let la = @bds.look_angle({ x, y, z }, obs)
      if la.el >= @bds.deg(5.0) {
        nvis = nvis + 1
      }
    }
    match @bds.dop(ecefs, obs, @bds.deg(5.0)) {
      Some(d) =>
        sb.write_string(
          "[\{fmt(t, 0)},\{nvis},\{fmt(d.gdop, 2)},\{fmt(d.hdop, 2)},\{fmt(d.vdop, 2)}]",
        )
      None => sb.write_string("[\{fmt(t, 0)},\{nvis},null,null,null]")
    }
  }
  sb.write_string("],")

  // D1 frame sample: hex of three subframes + key field layouts
  let msg = sample_message()
  let (sf1, sf2, sf3) = @bds.encode_d1(msg)
  let sfs = [sf1, sf2, sf3]
  sb.write_string("\"d1\":{\"hex\":\"")
  for sf in sfs {
    sb.write_string(sf.to_hex())
  }
  sb.write_string("\",\"sf\":[")
  for i, sf in sfs {
    if i > 0 {
      sb.write_string(",")
    }
    sb.write_string("\"\{sf.to_hex()}\"")
  }
  sb.write_string("],\"interleave\":{")
  let air : Array[Int] = []
  let g1 : Array[Int] = []
  let g2 : Array[Int] = []
  let p1s : Array[Int] = []
  let p2s : Array[Int] = []
  for i in 0..<30 {
    air.push(31 + i)
  }
  for k in 0..<11 {
    g1.push(31 + 2 * k)
    g2.push(32 + 2 * k)
  }
  for k in 0..<4 {
    p1s.push(53 + 2 * k)
    p2s.push(54 + 2 * k)
  }
  let g1s = bits_str(sf1, g1)
  let g2s = bits_str(sf1, g2)
  sb.write_string("\"air\":\"" + bits_str(sf1, air) + "\",")
  sb.write_string("\"g1\":\"" + g1s + "\",")
  sb.write_string("\"g2\":\"" + g2s + "\",")
  sb.write_string("\"p1\":\"" + bits_str(sf1, p1s) + "\",")
  sb.write_string("\"p2\":\"" + bits_str(sf1, p2s) + "\",")
  sb.write_string("\"data\":\"" + g1s + g2s + "\"")
  sb.write_string("},\"fields\":[")
  let decoded = match @bds.decode_d1(sf1, sf2, sf3, msg.prn) {
    Ok(m) => m
    Err(_) => fail("decode failed in generator")
  }
  let eph = decoded.to_ephemeris()
  for i, spec in @bds.d1_field_specs() {
    if i > 0 {
      sb.write_string(",")
    }
    let bits = sfs[spec.sf - 1]
    let raw = bits.get_signed(spec.segs)
    let phys = field_physical(spec.name, decoded, eph)
    sb.write_string("[\{spec.sf},\"\{spec.name}\",")
    sb.write_string("\{sig_segs(spec.segs)},\{raw},\"\{phys}\"]")
  }
  sb.write_string("]}};")
  println(sb.to_string())
}
