// D1 encoder: inverse of the field extraction in d1.mbt, used for
// round-trip tests and synthetic subframe generation.

///|
let word1_info_pos : Array[Int] = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26]

///|
let data1_info_pos : Array[Int] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

///|
let data2_info_pos : Array[Int] = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]

///|
fn fill_header(bits : BitVec, id : Int, sow : Int64) -> Unit {
  let pre = 0b11100010010
  for i in 1..=11 {
    bits.set(i, ((pre >> (11 - i)) & 1) == 1)
  }
  bits.set_unsigned(p_fraid, id.to_int64())
  bits.set_unsigned(p_sow, sow)
}

///|
fn seal_word1(bits : BitVec) -> Unit {
  let info = read_cw(bits, 1, word1_info_pos)
  write_cw(bits, 1, word1_cw_pos, bch15_encode(info))
}

///|
/// ICD 5.1.3: group the 22 data bits 11+11 in order, BCH-code each group,
/// then interleave the two codewords bit-by-bit into the 30-bit word.
fn seal_interleaved(bits : BitVec, word : Int) -> Unit {
  let base = (word - 1) * word_bits
  let d1 = read_cw(bits, base + 1, data1_info_pos)
  let d2 = read_cw(bits, base + 1, data2_info_pos)
  write_cw(bits, base + 1, cw1_pos, bch15_encode(d1))
  write_cw(bits, base + 1, cw2_pos, bch15_encode(d2))
}

///|
fn seal_subframe(bits : BitVec) -> Unit {
  seal_word1(bits)
  for w in 2..=10 {
    seal_interleaved(bits, w)
  }
}

///|
pub fn encode_sf1(msg : D1Message) -> BitVec {
  let bits = BitVec::new(subframe_bits)
  fill_header(bits, 1, msg.sow)
  bits.set_unsigned(p_sath1, if msg.sath1 { 1L } else { 0L })
  bits.set_unsigned(p_aodc, msg.aodc)
  bits.set_unsigned(p_urai, msg.urai)
  bits.set_unsigned(p_wn, msg.week)
  bits.set_unsigned(p_toc, msg.toc_raw)
  bits.set_unsigned(p_tgd1, msg.tgd1_raw)
  bits.set_unsigned(p_tgd2, msg.tgd2_raw)
  bits.set_unsigned(p_alpha0, msg.alpha0)
  bits.set_unsigned(p_alpha1, msg.alpha1)
  bits.set_unsigned(p_alpha2, msg.alpha2)
  bits.set_unsigned(p_alpha3, msg.alpha3)
  bits.set_unsigned(p_beta0, msg.beta0)
  bits.set_unsigned(p_beta1, msg.beta1)
  bits.set_unsigned(p_beta2, msg.beta2)
  bits.set_unsigned(p_beta3, msg.beta3)
  bits.set_unsigned(p_a2, msg.af2_raw)
  bits.set_unsigned(p_a0, msg.af0_raw)
  bits.set_unsigned(p_a1, msg.af1_raw)
  bits.set_unsigned(p_aode, msg.aode)
  seal_subframe(bits)
  bits
}

///|
pub fn encode_sf2(msg : D1Message) -> BitVec {
  let bits = BitVec::new(subframe_bits)
  fill_header(bits, 2, msg.sow)
  bits.set_unsigned(p_delta_n, msg.delta_n_raw)
  bits.set_unsigned(p_cuc, msg.cuc_raw)
  bits.set_unsigned(p_m0, msg.m0_raw)
  bits.set_unsigned(p_e, msg.ecc_raw)
  bits.set_unsigned(p_cus, msg.cus_raw)
  bits.set_unsigned(p_crc, msg.crc_raw)
  bits.set_unsigned(p_crs, msg.crs_raw)
  bits.set_unsigned(p_sqrt_a, msg.sqrt_a_raw)
  bits.set_unsigned(p_toe_hi, (msg.toe_raw >> 15) & 0x3L)
  seal_subframe(bits)
  bits
}

///|
pub fn encode_sf3(msg : D1Message) -> BitVec {
  let bits = BitVec::new(subframe_bits)
  fill_header(bits, 3, msg.sow)
  bits.set_unsigned(p_toe_lo, msg.toe_raw & 0x7FFFL)
  bits.set_unsigned(p_i0, msg.i0_raw)
  bits.set_unsigned(p_cic, msg.cic_raw)
  bits.set_unsigned(p_omega_dot, msg.omega_dot_raw)
  bits.set_unsigned(p_cis, msg.cis_raw)
  bits.set_unsigned(p_idot, msg.idot_raw)
  bits.set_unsigned(p_omega0, msg.omega0_raw)
  bits.set_unsigned(p_omega, msg.omega_raw)
  seal_subframe(bits)
  bits
}

///|
pub fn encode_d1(msg : D1Message) -> (BitVec, BitVec, BitVec) {
  (encode_sf1(msg), encode_sf2(msg), encode_sf3(msg))
}

// ---------------------------------------------------------------------------
// Raw -> physical units (ICD table 5-10, 5-7).
// ---------------------------------------------------------------------------

///|
let two_n19 : Double = 1.9073486328125e-6 // 2^-19

///|
let two_n33 : Double = 1.1641532182693481e-10 // 2^-33

///|
let two_n31 : Double = 4.656612873077393e-10 // 2^-31

///|
let two_n43_pi : Double = 3.570378106954721e-13 // pi * 2^-43

///|
let two_n31_pi : Double = 1.4629180792671596e-9 // pi * 2^-31

///|
let two_n6 : Double = 0.015625 // 2^-6

///|
let two_n50 : Double = 8.881784197001252e-16 // 2^-50

///|
let two_n66 : Double = 1.3552527156068805e-20 // 2^-66

///|
pub fn D1Message::to_ephemeris(self : D1Message) -> Ephemeris {
  let sqrt_a = self.sqrt_a_raw.to_double() * two_n19
  let toe = self.toe_raw.to_double() * 8.0
  {
    prn: self.prn,
    a: sqrt_a * sqrt_a,
    ecc: self.ecc_raw.to_double() * two_n33,
    i0: self.i0_raw.to_double() * two_n31_pi,
    omega0: self.omega0_raw.to_double() * two_n31_pi,
    omega: self.omega_raw.to_double() * two_n31_pi,
    m0: self.m0_raw.to_double() * two_n31_pi,
    delta_n: self.delta_n_raw.to_double() * two_n43_pi,
    omega_dot: self.omega_dot_raw.to_double() * two_n43_pi,
    i_dot: self.idot_raw.to_double() * two_n43_pi,
    cuc: self.cuc_raw.to_double() * two_n31,
    cus: self.cus_raw.to_double() * two_n31,
    crc: self.crc_raw.to_double() * two_n6,
    crs: self.crs_raw.to_double() * two_n6,
    cic: self.cic_raw.to_double() * two_n31,
    cis: self.cis_raw.to_double() * two_n31,
    toe,
    toes: toe,
    toc: self.toc_raw.to_double() * 8.0,
    af0: self.af0_raw.to_double() * two_n33,
    af1: self.af1_raw.to_double() * two_n50,
    af2: self.af2_raw.to_double() * two_n66,
  }
}
