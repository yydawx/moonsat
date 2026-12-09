// End-to-end decoder CLI: 900-bit D1 hex (or the built-in sample) ->
// ephemeris fields -> ECEF position / velocity / clock.
//
//   moon run cmd/decode              # built-in sample message
//   moon run cmd/decode -- <225 hex chars>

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
fn f(x : Double, nd : Int) -> String {
  let mut s = 1.0
  for _ in 0..<nd {
    s = s * 10.0
  }
  let v = x * s
  let r = if v >= 0.0 { (v + 0.5).to_int() } else { (v - 0.5).to_int() }
  (r.to_double() / s).to_string()
}

///|
fn hex_val(c : Char) -> Int {
  if c >= '0' && c <= '9' {
    c.to_int() - '0'.to_int()
  } else if c >= 'a' && c <= 'f' {
    c.to_int() - 'a'.to_int() + 10
  } else if c >= 'A' && c <= 'F' {
    c.to_int() - 'A'.to_int() + 10
  } else {
    -1
  }
}

///|
fn bits_from_hex(hex : String) -> @bds.BitVec? {
  let values : Array[Int] = []
  for c in hex {
    let v = hex_val(c)
    if v >= 0 {
      values.push(v)
    } else if c != ' ' && c != '\n' && c != '\r' && c != '\t' {
      return None
    }
  }
  let bv = @bds.BitVec::new(values.length() * 4)
  for i, v in values {
    for j in 0..<4 {
      bv.set(i * 4 + j + 1, ((v >> (3 - j)) & 1) == 1)
    }
  }
  Some(bv)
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
fn diff_bits(a : @bds.BitVec, b : @bds.BitVec) -> Int {
  let mut n = 0
  for i in 1..=a.length() {
    if a.get(i) != b.get(i) {
      n = n + 1
    }
  }
  n
}

///|
fn print_state(label : String, eph : @bds.Ephemeris, t : Double) -> Unit {
  let st = @bds.satellite_state(eph, t)
  println(
    "\{label} ECEF (m): [\{f(st.x, 1)}, \{f(st.y, 1)}, \{f(st.z, 1)}]",
  )
  println(
    "        vel (m/s): [\{f(st.vx, 3)}, \{f(st.vy, 3)}, \{f(st.vz, 3)}]  clock=\{f(st.clock_bias, 12)} s",
  )
}

///|
fn main {
  let args = @env.args()
  let user_hex = if args.length() > 1 { Some(args[1]) } else { None }
  let mut bad_input = false
  let user_bits : @bds.BitVec? = match user_hex {
    Some(hex) =>
      match bits_from_hex(hex) {
        Some(bits) =>
          if bits.length() == 900 {
            Some(bits)
          } else {
            println("error: expected 900 bits (225 hex chars), got \{bits.length()} bits")
            bad_input = true
            None
          }
        None => {
          println("error: invalid hex input")
          bad_input = true
          None
        }
      }
    None => None
  }
  if bad_input {
    return
  }
  let (sf1, sf2, sf3, source) = match user_bits {
    Some(bits) => (
      slice(bits, 1, 300),
      slice(bits, 301, 300),
      slice(bits, 601, 300),
      "input hex",
    )
    None => {
      let (a, b, c) = @bds.encode_d1(sample_message())
      (a, b, c, "built-in sample (encoded by moonsat)")
    }
  }
  println("moonsat D1 decode — \{source}")
  println("hex: \{sf1.to_hex()}\{sf2.to_hex()}\{sf3.to_hex()}")
  let msg = match @bds.decode_d1(sf1, sf2, sf3, 11) {
    Ok(m) => m
    Err(e) => {
      println("decode error: \{e.to_text()}")
      return
    }
  }
  println("frame OK: SF1/2/3 preamble + BCH(15,11) verified, 11+11 de-interleaved")
  println(
    "msg: PRN 11 · WN \{msg.week} · SOW \{msg.sow} s · URAI \{msg.urai} · SatH1 \{msg.sath1} · AODC \{msg.aodc} · AODE \{msg.aode}",
  )
  let eph = msg.to_ephemeris()
  println(
    "eph: toe=\{f(eph.toe, 0)} s toc=\{f(eph.toc, 0)} s a=\{f(eph.a, 1)} m e=\{f(eph.ecc, 8)}",
  )
  println(
    "     i0=\{f(eph.i0, 6)} Ω0=\{f(eph.omega0, 6)} ω=\{f(eph.omega, 6)} M0=\{f(eph.m0, 6)}",
  )
  print_state("t=toe      ", eph, eph.toe)
  print_state("t=toe+3600 ", eph, eph.toe + 3600.0)
  let abs_toe = @bds.bdt_seconds(msg.week.to_int(), eph.toe)
  println("absolute toe (BDT s): \{f(abs_toe, 0)}")
  let (re1, re2, re3) = @bds.encode_d1(msg)
  let diff = diff_bits(sf1, re1) + diff_bits(sf2, re2) + diff_bits(sf3, re3)
  println(
    "roundtrip: re-encoded 900 bits differ in \{diff} bit(s)" +
    (if diff == 0 { " — bit-exact ✔" } else { "" }),
  )
}
