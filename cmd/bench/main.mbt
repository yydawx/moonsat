// Micro-benchmarks: orbit state, D1 decode, BCH encode.
// Run with `moon run --release cmd/bench` (scripts/bench.sh).

extern "C" fn clock() -> Int64 = "clock"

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
fn elapsed(c0 : Int64, c1 : Int64) -> Double {
  // CLOCKS_PER_SEC is 1e6 on POSIX platforms (macOS/Linux).
  (c1 - c0).to_double() / 1.0e6
}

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
fn main {
  let ephs : Array[@bds.Ephemeris] = []
  for p in 0..<3 {
    for s in 0..<8 {
      ephs.push(
        mk_eph(11 + p * 8 + s, 120.0 * p.to_double(), 45.0 * s.to_double() + 15.0 * p.to_double()),
      )
    }
  }

  // 1) orbit state (position + velocity + clock, incl. Kepler iteration)
  let reps = 4000
  let mut acc = 0.0
  let c0 = clock()
  for r in 0..<reps {
    for e in ephs {
      let st = @bds.satellite_state(e, 259200.0 + 600.0 * r.to_double())
      acc = acc + st.x.abs() + st.vx.abs() + st.vy.abs() + st.vz.abs()
    }
  }
  let c1 = clock()
  let secs = elapsed(c0, c1)
  let n = 24 * reps
  println(
    "orbit state   \{n} evals   \{f(secs, 3)} s   \{f(n.to_double() / secs, 0)} states/s   (checksum \{f(acc, 0)})",
  )

  // 2) D1 decode (900-bit frame, BCH check + de-interleave + fields)
  let (b1, b2, b3) = @bds.encode_d1(sample_message())
  let frames = 50000
  let mut ok = 0
  let c2 = clock()
  for _ in 0..<frames {
    match @bds.decode_d1(b1, b2, b3, 11) {
      Ok(_) => ok = ok + 1
      Err(_) => ()
    }
  }
  let c3 = clock()
  let secs2 = elapsed(c2, c3)
  println(
    "D1 decode     \{frames} frames   \{f(secs2, 3)} s   \{f(frames.to_double() / secs2, 0)} frames/s   (ok \{ok})",
  )

  // 3) BCH(15,11) encode micro-benchmark
  let iters = 20000000
  let mut chk = 0
  let c4 = clock()
  for i in 0..<iters {
    chk = (chk + @bds.bch15_encode(i & 0x7FF)) & 0xFFFFFF
  }
  let c5 = clock()
  let secs3 = elapsed(c4, c5)
  println(
    "bch15 encode  \{iters} words   \{f(secs3, 3)} s   \{f(iters.to_double() / secs3, 0)} words/s   (chk \{chk})",
  )
  println("note: CPU-time via libc clock(); use `moon run --release cmd/bench` for representative numbers.")
}
