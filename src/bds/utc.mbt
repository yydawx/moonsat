// BDT-to-UTC parameters and conversion (D1 subframe 5 page 10,
// ICD 5.2.4.18).

///|
let p_utc_dtls : Array[(Int, Int)] = [(51, 2), (61, 6)]

///|
let p_utc_dtlsf : Array[(Int, Int)] = [(67, 8)]

///|
let p_utc_wnlsf : Array[(Int, Int)] = [(75, 8)]

///|
let p_utc_a0 : Array[(Int, Int)] = [(91, 22), (121, 10)]

///|
let p_utc_a1 : Array[(Int, Int)] = [(131, 12), (151, 12)]

///|
let p_utc_dn : Array[(Int, Int)] = [(163, 8)]

///|
/// BDT-UTC synchronization parameters (physical units).
pub(all) struct UtcParams {
  /// Clock offset BDT - UTC (s); raw LSB 2^-30 s.
  a0 : Double
  /// Clock rate offset (s/s); raw LSB 2^-50 s/s.
  a1 : Double
  /// Accumulated leap seconds before the next leap event (s).
  dt_ls : Int
  /// Accumulated leap seconds after the next leap event (s).
  dt_lsf : Int
  /// Week number of the leap event (mod 256).
  wn_lsf : Int
  /// Day of week of the leap event (0..6).
  dn : Int
}

///|
/// Decode subframe 5 page 10 from a raw on-air 300-bit subframe (UTC parameters).
/// Rejects DN outside ICD valid range 0..6 with `BadField`.
pub fn decode_utc_params(bits : BitVec) -> Result[UtcParams, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => {
      let hdr = match decode_header_norm(b) {
        Err(e) => return Err(e)
        Ok(h) => h
      }
      let page = b.get_unsigned(p_al_pnum).to_int()
      if hdr.id != 5 || page != 10 {
        return Err(BadUtcPage(page))
      }
      let dn = b.get_unsigned(p_utc_dn).to_int()
      if dn < 0 || dn > 6 {
        return Err(BadField("DN out of ICD range 0..6: \{dn}"))
      }
      Ok({
        a0: b.get_signed(p_utc_a0).to_double() * 9.313225746154785e-10,
        a1: b.get_signed(p_utc_a1).to_double() * 8.881784197001252e-16,
        dt_ls: b.get_signed(p_utc_dtls).to_int(),
        dt_lsf: b.get_signed(p_utc_dtlsf).to_int(),
        wn_lsf: b.get_unsigned(p_utc_wnlsf).to_int(),
        dn,
      })
    }
  }
}

///|
fn round_i64(x : Double) -> Int64 {
  if x >= 0.0 {
    (x + 0.5).to_int64()
  } else {
    (x - 0.5).to_int64()
  }
}

///|
/// Encode subframe 5 page 10 from physical parameters (rounds to the raw
/// quantisation). Returns a zero-length `BitVec` if `dn` is outside 0..6.
pub fn encode_utc_params(params : UtcParams, sow : Int64) -> BitVec {
  if params.dn < 0 || params.dn > 6 {
    return BitVec::new(0)
  }
  let bits = BitVec::new(subframe_bits)
  fill_header(bits, 5, sow)
  bits.set_unsigned(p_al_pnum, 10L)
  bits.set_unsigned(p_utc_dtls, params.dt_ls.to_int64())
  bits.set_unsigned(p_utc_dtlsf, params.dt_lsf.to_int64())
  bits.set_unsigned(p_utc_wnlsf, params.wn_lsf.to_int64())
  bits.set_unsigned(p_utc_a0, round_i64(params.a0 * 1073741824.0))
  bits.set_unsigned(p_utc_a1, round_i64(params.a1 * 1125899906842624.0))
  bits.set_unsigned(p_utc_dn, params.dn.to_int64())
  seal_subframe(bits)
  bits
}

///|
fn pmod(x : Double, m : Double) -> Double {
  x - m * (x / m).floor()
}

///|
/// Convert a BDT time (week number, seconds of week) to UTC seconds of day
/// following ICD 5.2.4.18 (including the leap-second insertion window
/// between day DN + 2/3 and day DN + 5/4 of week WN_LSF).
pub fn utc_from_bdt(params : UtcParams, week : Int, sow : Double) -> Double {
  let wm = ((week % 256) + 256) % 256
  let diff = wm - params.wn_lsf
  let dw = (((diff + 128) % 256) + 256) % 256 - 128
  let b1 = params.dn.to_double() * 86400.0 + 57600.0 // DN + 2/3 day
  let b2 = params.dn.to_double() * 86400.0 + 108000.0 // DN + 5/4 day
  // Compare window bounds against continuous time relative to week WN_LSF so
  // windows crossing Saturday midnight (DN=6, b2 > 604800) extend into dw == 1.
  let t_rel = dw.to_double() * 604800.0 + sow
  if t_rel < b1 {
    let dt = params.dt_ls.to_double() + params.a0 + params.a1 * sow
    pmod(sow - dt, 86400.0)
  } else if t_rel < b2 {
    let dt = params.dt_ls.to_double() + params.a0 + params.a1 * sow
    let w = pmod(sow - dt - 43200.0, 86400.0) + 43200.0
    pmod(w, 86400.0 + params.dt_lsf.to_double() - params.dt_ls.to_double())
  } else {
    let dt = params.dt_lsf.to_double() + params.a0 + params.a1 * sow
    pmod(sow - dt, 86400.0)
  }
}
