// Web demo data generator: precomputes constellation tracks, sky arcs,
// DOP series and the D1 frame sample into web/data.js.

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
fn field_unsigned(name : String) -> Bool {
  match name {
    "Pre" | "FraID" | "SOW" | "SatH1" | "AODC" | "URAI" | "WN" | "t_oc" |
    "AODE" | "e" | "√A" | "t_oe(hi)" | "t_oe(lo)" => true
    _ => false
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
fn orbit_group(prn : Int, a : Double) -> Int {
  let cls = @bds.orbit_class(prn, a)
  if cls == "GEO" {
    0
  } else if cls == "IGSO" {
    1
  } else {
    2
  }
}

///|
fn main {
  let recs = match @bds.parse_rinex_nav(@bds.sample_rinex_text()) {
    Ok(rs) => rs
    Err(e) => fail("real RINEX parse failed: " + e.to_text())
  }
  let ephs : Array[@bds.Ephemeris] = []
  for r in recs {
    ephs.push(r.eph)
  }
  let obs : @bds.Geodetic = {
    lat: @bds.deg(39.9042),
    lon: @bds.deg(116.4074),
    height: 50.0,
  }
  let step = 600.0
  let t0 = 432000.0
  let n = 145

  let sb = StringBuilder()
  sb.write_string("window.MOONSAT={")
  sb.write_string(
    "\"meta\":{\"step\":600,\"n\":145,\"t0\":432000,\"lat\":39.9042,\"lon\":116.4074,\"h\":50,\"week\":1093,\"source\":\"IGS BRDC 2026-12-18\"},",
  )

  // real BDS constellation: per-sat tracks, sky arcs and altitude (km)
  sb.write_string("\"sats\":[")
  for si, eph in ephs {
    if si > 0 {
      sb.write_string(",")
    }
    let group = orbit_group(eph.prn, eph.a)
    let cls = @bds.orbit_class(eph.prn, eph.a)
    let track_lat = StringBuilder()
    let track_lon = StringBuilder()
    let sky_az = StringBuilder()
    let sky_el = StringBuilder()
    let hkm = StringBuilder()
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
        hkm.write_string(",")
      }
      track_lat.write_string(fmt(g.lat * 180.0 / @bds.dpi, 3))
      track_lon.write_string(fmt(g.lon * 180.0 / @bds.dpi, 3))
      sky_az.write_string(fmt(la.az * 180.0 / @bds.dpi, 3))
      sky_el.write_string(fmt(la.el * 180.0 / @bds.dpi, 3))
      hkm.write_string(fmt(g.height / 1000.0, 1))
    }
    sb.write_string(
      "[\{eph.prn},\{group},[\{track_lat.to_string()}],[\{track_lon.to_string()}],[\{sky_az.to_string()}],[\{sky_el.to_string()}],[\{hkm.to_string()}],\"\{cls}\"]",
    )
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
  // FieldSpec.segs are normalized data-order positions: read them on
  // normalize_subframe output, never on raw on-air frames.
  let norms : Array[@bds.BitVec] = []
  for sf in sfs {
    match @bds.normalize_subframe(sf) {
      Ok(nb) => norms.push(nb)
      Err(e) => fail("normalize failed in generator: \{e.to_text()}")
    }
  }
  let eph = decoded.to_ephemeris()
  for i, spec in @bds.d1_field_specs() {
    if i > 0 {
      sb.write_string(",")
    }
    let bits = norms[spec.sf - 1]
    let raw = if field_unsigned(spec.name) {
      bits.get_unsigned(spec.segs)
    } else {
      bits.get_signed(spec.segs)
    }
    let phys = field_physical(spec.name, decoded, eph)
    sb.write_string("[\{spec.sf},\"\{spec.name}\",")
    sb.write_string("\{sig_segs(spec.segs)},\{raw},\"\{phys}\"]")
  }
  sb.write_string("]}};")
  println(sb.to_string())
}
