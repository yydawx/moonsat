// D1 almanac pages (ICD 5.2.4.15): subframe 4 pages 1..24 carry satellites
// 1..24, subframe 5 pages 1..6 carry satellites 25..30. Subframe 5 pages
// 11..23 carry the extended almanac for satellites 31..63 (AmID at bits
// 291..292, table 5-13), gated in the broadcast stream by AmEpID == "11"
// carried on the regular pages. All pages share one 10-field layout.

///|
let p_al_sqrt_a : Array[(Int, Int)] = [(51, 2), (61, 22)]

///|
let p_al_a1 : Array[(Int, Int)] = [(91, 11)]

///|
let p_al_a0 : Array[(Int, Int)] = [(102, 11)]

///|
let p_al_omega0 : Array[(Int, Int)] = [(121, 22), (151, 2)]

///|
let p_al_e : Array[(Int, Int)] = [(153, 17)]

///|
let p_al_delta_i : Array[(Int, Int)] = [(170, 3), (181, 13)]

///|
let p_al_toa : Array[(Int, Int)] = [(194, 8)]

///|
let p_al_omega_dot : Array[(Int, Int)] = [(202, 1), (211, 16)]

///|
let p_al_omega : Array[(Int, Int)] = [(227, 6), (241, 18)]

///|
let p_al_m0 : Array[(Int, Int)] = [(259, 4), (271, 20)]

///|
let p_al_pnum : Array[(Int, Int)] = [(44, 7)]

///|
/// AmID / AmEpID (same 2-bit tail field, interpreted per page type).
let p_al_amid : Array[(Int, Int)] = [(291, 2)]

///|
/// Raw almanac page fields (satellite 1..30).
pub(all) struct Almanac {
  sat_id : Int
  toa_raw : Int64
  sqrt_a_raw : Int64
  ecc_raw : Int64
  omega_raw : Int64
  m0_raw : Int64
  omega0_raw : Int64
  omega_dot_raw : Int64
  delta_i_raw : Int64
  af0_raw : Int64
  af1_raw : Int64
}

///|
/// Decode an almanac page: subframe 4 page 1..24 (satellites 1..24),
/// subframe 5 page 1..6 (satellites 25..30) or subframe 5 page 11..23
/// (extended satellites 31..63 selected by AmID, table 5-13).
pub fn decode_almanac(bits : BitVec) -> Result[Almanac, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => {
      let hdr = match decode_header_norm(b) {
        Err(e) => return Err(e)
        Ok(h) => h
      }
      let page = b.get_unsigned(p_al_pnum).to_int()
      let sat_id = match hdr.id {
        4 =>
          if page >= 1 && page <= 24 {
            page
          } else {
            return Err(BadAlmanacPage(page))
          }
        5 => {
          if page >= 1 && page <= 6 {
            page + 24
          } else if page >= 11 && page <= 23 {
            let amid = b.get_unsigned(p_al_amid).to_int()
            if amid == 1 {
              31 + page - 11
            } else if amid == 2 {
              44 + page - 11
            } else if amid == 3 && page <= 17 {
              57 + page - 11
            } else {
              return Err(BadAlmanacPage(page))
            }
          } else {
            return Err(BadAlmanacPage(page))
          }
        }
        _ => return Err(BadAlmanacPage(page))
      }
      Ok({
        sat_id,
        toa_raw: b.get_unsigned(p_al_toa),
        sqrt_a_raw: b.get_unsigned(p_al_sqrt_a),
        ecc_raw: b.get_unsigned(p_al_e),
        omega_raw: b.get_signed(p_al_omega),
        m0_raw: b.get_signed(p_al_m0),
        omega0_raw: b.get_signed(p_al_omega0),
        omega_dot_raw: b.get_signed(p_al_omega_dot),
        delta_i_raw: b.get_signed(p_al_delta_i),
        af0_raw: b.get_signed(p_al_a0),
        af1_raw: b.get_signed(p_al_a1),
      })
    }
  }
}

///|
/// Encode an almanac page for satellite 1..63. Returns a zero-length
/// `BitVec` if `sat_id` is outside 1..63 (so it cannot decode as another sat).
pub fn encode_almanac(alm : Almanac, sow : Int64) -> BitVec {
  if alm.sat_id < 1 || alm.sat_id > 63 {
    return BitVec::new(0)
  }
  let bits = BitVec::new(subframe_bits)
  if alm.sat_id <= 24 {
    fill_header(bits, 4, sow)
    bits.set_unsigned(p_al_pnum, alm.sat_id.to_int64())
  } else if alm.sat_id <= 30 {
    fill_header(bits, 5, sow)
    bits.set_unsigned(p_al_pnum, (alm.sat_id - 24).to_int64())
  } else {
    let n = alm.sat_id - 31
    let amid = n / 13 + 1
    let page = 11 + n % 13
    fill_header(bits, 5, sow)
    bits.set_unsigned(p_al_pnum, page.to_int64())
    bits.set_unsigned(p_al_amid, amid.to_int64())
  }
  bits.set_unsigned(p_al_toa, alm.toa_raw)
  bits.set_unsigned(p_al_sqrt_a, alm.sqrt_a_raw)
  bits.set_unsigned(p_al_e, alm.ecc_raw)
  bits.set_unsigned(p_al_omega, alm.omega_raw)
  bits.set_unsigned(p_al_m0, alm.m0_raw)
  bits.set_unsigned(p_al_omega0, alm.omega0_raw)
  bits.set_unsigned(p_al_omega_dot, alm.omega_dot_raw)
  bits.set_unsigned(p_al_delta_i, alm.delta_i_raw)
  bits.set_unsigned(p_al_a0, alm.af0_raw)
  bits.set_unsigned(p_al_a1, alm.af1_raw)
  seal_subframe(bits)
  bits
}

///|
/// Almanac satellite position (ECEF m) and clock bias (s) at time `t`
/// (BDT seconds in the same week base as `toa`; `t - toa` normalised modulo
/// week to (-half_week, half_week]).
/// Implements ICD table 5-15; i0 = 0.30*pi for MEO/IGSO and 0 for GEO.
pub fn almanac_position(alm : Almanac, t : Double) -> (Double, Double, Double, Double) {
  let toa = alm.toa_raw.to_double() * 4096.0
  let sqrt_a = alm.sqrt_a_raw.to_double() * 4.8828125e-4 // 2^-11
  let a = sqrt_a * sqrt_a
  let e = alm.ecc_raw.to_double() * 4.76837158203125e-7 // 2^-21
  let ang = dpi / 8388608.0 // pi * 2^-23
  let omega = alm.omega_raw.to_double() * ang
  let m0 = alm.m0_raw.to_double() * ang
  let omega0 = alm.omega0_raw.to_double() * ang
  let omega_dot = alm.omega_dot_raw.to_double() * (dpi / 274877906944.0) // pi * 2^-38
  let delta_i = alm.delta_i_raw.to_double() * (dpi / 524288.0) // pi * 2^-19
  let tk = wrap_tk(t - toa)
  let m = m0 + (mu_bds / (a * a * a)).sqrt() * tk
  let mut ek = m
  let mut prev = 0.0
  let mut n = 0
  while (ek - prev).abs() > rtol_kepler && n < max_iter_kepler {
    prev = ek
    ek = ek - (ek - e * @math.sin(ek) - m) / (1.0 - e * @math.cos(ek))
    n = n + 1
  }
  let sin_e = @math.sin(ek)
  let cos_e = @math.cos(ek)
  let v = @math.atan2((1.0 - e * e).sqrt() * sin_e, cos_e - e)
  let phi = v + omega
  let r = a * (1.0 - e * cos_e)
  let x = r * @math.cos(phi)
  let y = r * @math.sin(phi)
  let i0 = if is_geo_prn(alm.sat_id) { 0.0 } else { 0.30 * dpi }
  let inc = i0 + delta_i
  let om = omega0 + (omega_dot - omge_bds) * tk - omge_bds * toa
  let sin_o = @math.sin(om)
  let cos_o = @math.cos(om)
  let cos_i = @math.cos(inc)
  let sin_i = @math.sin(inc)
  let px = x * cos_o - y * cos_i * sin_o
  let py = x * sin_o + y * cos_i * cos_o
  let pz = y * sin_i
  let af0 = alm.af0_raw.to_double() * 9.5367431640625e-7 // 2^-20
  let af1 = alm.af1_raw.to_double() * 3.637978807091713e-12 // 2^-38
  let clk = af0 + af1 * tk
  (px, py, pz, clk)
}

///|
/// Resolve the 8-bit almanac week number `WNa` to a full BDT week nearest
/// to `week` (within +/-128 weeks, ICD modulo-256 week convention).
pub fn resolve_wna(wna : Int, week : Int) -> Int {
  let mut diff = ((wna - week) % 256 + 256) % 256
  if diff > 128 {
    diff = diff - 256
  }
  week + diff
}

///|
/// Almanac position and clock at an absolute BDT time `t_abs` (in seconds
/// since the BDT epoch, i.e. `week * 604800 + SOW`), anchoring `toa` to
/// almanac week `wna` (ICD 5.2.4.15/5.2.4.16).
pub fn almanac_position_w(
  alm : Almanac,
  wna : Int,
  t_abs : Double,
) -> (Double, Double, Double, Double) {
  let (wk, _) = bdt_split(t_abs)
  let w_full = resolve_wna(wna, wk)
  let toa = alm.toa_raw.to_double() * 4096.0
  let toa_abs = w_full.to_double() * secs_per_week + toa
  let dt = wrap_tk(t_abs - toa_abs)
  almanac_position(alm, toa + dt)
}
