// Browser bridge: compile with the JS backend and import in the web demo.
// Everything here runs in the browser — decoding, orbit computation and
// ground-track generation are the same MoonBit library code as the CLI.

///|
fn f(x : Double, nd : Int) -> String {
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
fn decode_hex(hex : String) -> Result[@bds.D1Message, String] {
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
    11,
  ) {
    Ok(m) => Ok(m)
    Err(e) => Err(e.to_text())
  }
}

///|
/// Decode a 900-bit D1 frame and return the ephemeris fields plus the ECEF
/// state at toe, as a JSON string.
pub fn decode_json(hex : String) -> String {
  let msg = match decode_hex(hex) {
    Ok(m) => m
    Err(e) => return "{\"ok\":false,\"error\":\"" + e + "\"}"
  }
  let eph = msg.to_ephemeris()
  let st = @bds.satellite_state(eph, eph.toe)
  let sb = StringBuilder()
  sb.write_string("{\"ok\":true")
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
/// Decode a 900-bit D1 frame and return its 24 h ground track (10 min steps)
/// as JSON: {"ok":true,"track":[[lat,lon],...]}
pub fn track_json(hex : String) -> String {
  let msg = match decode_hex(hex) {
    Ok(m) => m
    Err(e) => return "{\"ok\":false,\"error\":\"" + e + "\"}"
  }
  let eph = msg.to_ephemeris()
  let track = @bds.ground_track(eph, eph.toe, eph.toe + 86400.0, 600.0)
  let sb = StringBuilder()
  sb.write_string("{\"ok\":true,\"track\":[")
  for i, p in track {
    if i > 0 {
      sb.write_string(",")
    }
    sb.write_string("[" + f(p.lat * 180.0 / @bds.dpi, 3) + "," + f(p.lon * 180.0 / @bds.dpi, 3) + "]")
  }
  sb.write_string("]}")
  sb.to_string()
}
