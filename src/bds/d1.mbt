// BDS B1I D1 navigation message decoding and encoding (ICD 5.2).
//
// Frame hierarchy: superframe (36000 bit / 12 min) = 24 main frames
// (1500 bit / 30 s) = 5 subframes (300 bit / 6 s) = 10 words (30 bit).
// Word 1: preamble (11) + reserved (4) + one BCH(15,11) codeword.
// Words 2..10: two interleaved BCH(15,11) codewords (22 info bits each).
//
// Field positions below are 1-based ICD data-order positions within the
// normalized 300-bit layout produced by `normalize_subframe` (info bits in
// positions 1..22 of each word slot with parity slots at 23..30; word 1
// codeword info at 16..26 and parity at 27..30), cross-checked against the
// ICD layout figures (5-8/5-9/5-10) and gnss-sdr's D1 field tables. They are
// NOT raw on-air interleaved positions for words 2..10.

///|
pub(all) enum D1Error {
  BadLength(Int)
  BadPreamble
  BadSubframeId(Int)
  BchUncorrectable(Int)
  BadAlmanacPage(Int)
  BadUtcPage(Int)
  BadD2Page(Int)
}

// --- constant field positions (normalized data-order position, length) -----

///|
let p_pre : Array[(Int, Int)] = [(1, 11)]

///|
let p_fraid : Array[(Int, Int)] = [(16, 3)]

///|
let p_sow : Array[(Int, Int)] = [(19, 8), (31, 12)]

// Subframe 1
///|
let p_sath1 : Array[(Int, Int)] = [(43, 1)]

///|
let p_aodc : Array[(Int, Int)] = [(44, 5)]

///|
let p_urai : Array[(Int, Int)] = [(49, 4)]

///|
let p_wn : Array[(Int, Int)] = [(61, 13)]

///|
let p_toc : Array[(Int, Int)] = [(74, 9), (91, 8)]

///|
let p_tgd1 : Array[(Int, Int)] = [(99, 10)]

///|
let p_tgd2 : Array[(Int, Int)] = [(109, 4), (121, 6)]

///|
let p_alpha0 : Array[(Int, Int)] = [(127, 8)]

///|
let p_alpha1 : Array[(Int, Int)] = [(135, 8)]

///|
let p_alpha2 : Array[(Int, Int)] = [(151, 8)]

///|
let p_alpha3 : Array[(Int, Int)] = [(159, 8)]

///|
let p_beta0 : Array[(Int, Int)] = [(167, 6), (181, 2)]

///|
let p_beta1 : Array[(Int, Int)] = [(183, 8)]

///|
let p_beta2 : Array[(Int, Int)] = [(191, 8)]

///|
let p_beta3 : Array[(Int, Int)] = [(199, 4), (211, 4)]

///|
let p_a2 : Array[(Int, Int)] = [(215, 11)]

///|
let p_a0 : Array[(Int, Int)] = [(226, 7), (241, 17)]

///|
let p_a1 : Array[(Int, Int)] = [(258, 5), (271, 17)]

///|
let p_aode : Array[(Int, Int)] = [(288, 5)]

// Subframe 2
///|
let p_delta_n : Array[(Int, Int)] = [(43, 10), (61, 6)]

///|
let p_cuc : Array[(Int, Int)] = [(67, 16), (91, 2)]

///|
let p_m0 : Array[(Int, Int)] = [(93, 20), (121, 12)]

///|
let p_e : Array[(Int, Int)] = [(133, 10), (151, 22)]

///|
let p_cus : Array[(Int, Int)] = [(181, 18)]

///|
let p_crc : Array[(Int, Int)] = [(199, 4), (211, 14)]

///|
let p_crs : Array[(Int, Int)] = [(225, 8), (241, 10)]

///|
let p_sqrt_a : Array[(Int, Int)] = [(251, 12), (271, 20)]

///|
let p_toe_hi : Array[(Int, Int)] = [(291, 2)]

// Subframe 3
///|
let p_toe_lo : Array[(Int, Int)] = [(43, 10), (61, 5)]

///|
let p_i0 : Array[(Int, Int)] = [(66, 17), (91, 15)]

///|
let p_cic : Array[(Int, Int)] = [(106, 7), (121, 11)]

///|
let p_omega_dot : Array[(Int, Int)] = [(132, 11), (151, 13)]

///|
let p_cis : Array[(Int, Int)] = [(164, 9), (181, 9)]

///|
let p_idot : Array[(Int, Int)] = [(190, 13), (211, 1)]

///|
let p_omega0 : Array[(Int, Int)] = [(212, 21), (241, 11)]

///|
let p_omega : Array[(Int, Int)] = [(252, 11), (271, 21)]

///|
pub let subframe_bits : Int = 300

///|
pub let word_bits : Int = 30

///|
pub let preamble : String = "11100010010"

///|
/// PRN 1..5 are GEO in D1 terms; D1 itself is broadcast by MEO/IGSO,
/// the field is exposed for orbit selection only.
pub(all) struct D1Message {
  prn : Int
  week : Int64
  sow : Int64
  urai : Int64
  sath1 : Bool
  aodc : Int64
  aode : Int64
  toc_raw : Int64
  af0_raw : Int64
  af1_raw : Int64
  af2_raw : Int64
  tgd1_raw : Int64
  tgd2_raw : Int64
  alpha0 : Int64
  alpha1 : Int64
  alpha2 : Int64
  alpha3 : Int64
  beta0 : Int64
  beta1 : Int64
  beta2 : Int64
  beta3 : Int64
  delta_n_raw : Int64
  cuc_raw : Int64
  cus_raw : Int64
  crc_raw : Int64
  crs_raw : Int64
  cic_raw : Int64
  cis_raw : Int64
  m0_raw : Int64
  omega0_raw : Int64
  i0_raw : Int64
  omega_raw : Int64
  omega_dot_raw : Int64
  idot_raw : Int64
  sqrt_a_raw : Int64
  ecc_raw : Int64
  toe_raw : Int64
}

// ---------------------------------------------------------------------------
// Word-level BCH normalisation.
// ---------------------------------------------------------------------------

///|
/// Read a 15-bit codeword assembled from local word positions (1-based).
fn read_cw(bits : BitVec, base : Int, positions : Array[Int]) -> Int {
  let mut v = 0
  for p in positions {
    let bit = bits.get(base + p - 1)
    v = (v << 1) | (if bit { 1 } else { 0 })
  }
  v
}

///|
fn write_cw(bits : BitVec, base : Int, positions : Array[Int], cw : Int) -> Unit {
  let n = positions.length()
  for i, p in positions {
    let bit = ((cw >> (n - 1 - i)) & 1) == 1
    bits.set(base + p - 1, bit)
  }
}

///|
let cw1_pos : Array[Int] = [
  1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29,
]

///|
let cw2_pos : Array[Int] = [
  2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30,
]

///|
let word1_cw_pos : Array[Int] = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]

///|
fn write_info11(bits : BitVec, start : Int, info : Int) -> Unit {
  for i in 0..<11 {
    bits.set(start + i, ((info >> (10 - i)) & 1) == 1)
  }
}

///|
/// Single-bit-correct and DE-INTERLEAVE the BCH codewords of a raw 300-bit
/// subframe, restoring data-order positions for field extraction.
///
/// ICD 5.1.3: the data bits are grouped 11+11 in order, each group is
/// BCH(15,11)-coded, and the two codewords are interleaved bit-by-bit.
/// Decoding therefore restores data order before field extraction; the field
/// tables (`p_*`) match positions in this returned `BitVec`. Note BCH(15,11)
/// is a perfect t=1 code: every 15-bit word maps to a codeword within distance
/// 1, so multi-bit errors are miscorrected rather than reported via
/// `BchUncorrectable` (kept defensively).
pub fn normalize_subframe(bits : BitVec) -> Result[BitVec, D1Error] {
  let n = bits.length()
  if n != subframe_bits {
    return Err(BadLength(n))
  }
  let out = BitVec::new(n)
  // Word 1: preamble/reserved are unprotected; one BCH codeword over
  // transmitted bits 16..30, no interleaving.
  for i in 1..=15 {
    out.set(i, bits.get(i))
  }
  let cw = read_cw(bits, 1, word1_cw_pos)
  let (fixed, ok) = bch15_correct(cw)
  if !ok {
    return Err(BchUncorrectable(1))
  }
  write_cw(out, 1, word1_cw_pos, fixed)
  // Words 2..10: gather the two interleaved codewords (odd/even with the
  // parity pairs), correct them, then write the recovered information
  // bits back in data order: D1..D11 and D12..D22.
  for w in 2..=10 {
    let base = (w - 1) * word_bits
    let cw1 = read_cw(bits, base + 1, cw1_pos)
    let cw2 = read_cw(bits, base + 1, cw2_pos)
    let (f1, ok1) = bch15_correct(cw1)
    let (f2, ok2) = bch15_correct(cw2)
    if !ok1 || !ok2 {
      return Err(BchUncorrectable(w))
    }
    write_info11(out, base + 1, (f1 >> 4) & 0x7FF)
    write_info11(out, base + 12, (f2 >> 4) & 0x7FF)
  }
  Ok(out)
}

// ---------------------------------------------------------------------------
// Header + field extraction.
// ---------------------------------------------------------------------------

///|
pub(all) struct SubframeHeader {
  id : Int
  sow : Int64
}

///|
///|
/// Extract FraID and SOW from a NORMALIZED subframe (`normalize_subframe`
/// output). Raw on-air frames must be normalized first (or use
/// `decode_header_raw`); on-air bits give wrong SOW values here.
pub fn decode_header(bits : BitVec) -> Result[SubframeHeader, D1Error] {
  if bits.length() != subframe_bits {
    return Err(BadLength(bits.length()))
  }
  if bits.get_unsigned(p_pre) != 0b11100010010L {
    return Err(BadPreamble)
  }
  let id = bits.get_unsigned(p_fraid)
  if id < 1L || id > 5L {
    return Err(BadSubframeId(id.to_int()))
  }
  Ok({ id: id.to_int(), sow: bits.get_unsigned(p_sow) })
}

///|
fn check_id(hdr : SubframeHeader, want : Int) -> Result[Unit, D1Error] {
  if hdr.id != want {
    return Err(BadSubframeId(hdr.id))
  }
  Ok(())
}

///|
pub(all) struct Sf1 {
  sow : Int64
  sath1 : Bool
  aodc : Int64
  urai : Int64
  week : Int64
  toc_raw : Int64
  tgd1_raw : Int64
  tgd2_raw : Int64
  alpha0 : Int64
  alpha1 : Int64
  alpha2 : Int64
  alpha3 : Int64
  beta0 : Int64
  beta1 : Int64
  beta2 : Int64
  beta3 : Int64
  af2_raw : Int64
  af0_raw : Int64
  af1_raw : Int64
  aode : Int64
}

///|
///|
/// Extract SF1 fields from a NORMALIZED subframe (`normalize_subframe`
/// output). For a raw on-air subframe use `decode_sf1_raw` instead.
pub fn decode_sf1(bits : BitVec) -> Result[Sf1, D1Error] {
  match decode_header(bits) {
    Err(e) => Err(e)
    Ok(hdr) =>
      match check_id(hdr, 1) {
        Err(e) => Err(e)
        Ok(_) =>
          Ok({
            sow: hdr.sow,
            sath1: bits.get_unsigned(p_sath1) == 1L,
            aodc: bits.get_unsigned(p_aodc),
            urai: bits.get_unsigned(p_urai),
            week: bits.get_unsigned(p_wn),
            toc_raw: bits.get_unsigned(p_toc),
            tgd1_raw: bits.get_signed(p_tgd1),
            tgd2_raw: bits.get_signed(p_tgd2),
            alpha0: bits.get_signed(p_alpha0),
            alpha1: bits.get_signed(p_alpha1),
            alpha2: bits.get_signed(p_alpha2),
            alpha3: bits.get_signed(p_alpha3),
            beta0: bits.get_signed(p_beta0),
            beta1: bits.get_signed(p_beta1),
            beta2: bits.get_signed(p_beta2),
            beta3: bits.get_signed(p_beta3),
            af2_raw: bits.get_signed(p_a2),
            af0_raw: bits.get_signed(p_a0),
            af1_raw: bits.get_signed(p_a1),
            aode: bits.get_unsigned(p_aode),
          })
      }
  }
}

///|
pub(all) struct Sf2 {
  sow : Int64
  delta_n_raw : Int64
  cuc_raw : Int64
  m0_raw : Int64
  ecc_raw : Int64
  cus_raw : Int64
  crc_raw : Int64
  crs_raw : Int64
  sqrt_a_raw : Int64
  toe_hi : Int64
}

///|
///|
/// Extract SF2 fields from a NORMALIZED subframe (`normalize_subframe`
/// output). For a raw on-air subframe use `decode_sf2_raw` instead.
pub fn decode_sf2(bits : BitVec) -> Result[Sf2, D1Error] {
  match decode_header(bits) {
    Err(e) => Err(e)
    Ok(hdr) =>
      match check_id(hdr, 2) {
        Err(e) => Err(e)
        Ok(_) =>
          Ok({
            sow: hdr.sow,
            delta_n_raw: bits.get_signed(p_delta_n),
            cuc_raw: bits.get_signed(p_cuc),
            m0_raw: bits.get_signed(p_m0),
            ecc_raw: bits.get_unsigned(p_e),
            cus_raw: bits.get_signed(p_cus),
            crc_raw: bits.get_signed(p_crc),
            crs_raw: bits.get_signed(p_crs),
            sqrt_a_raw: bits.get_unsigned(p_sqrt_a),
            toe_hi: bits.get_unsigned(p_toe_hi),
          })
      }
  }
}

///|
pub(all) struct Sf3 {
  sow : Int64
  toe_lo : Int64
  i0_raw : Int64
  cic_raw : Int64
  omega_dot_raw : Int64
  cis_raw : Int64
  idot_raw : Int64
  omega0_raw : Int64
  omega_raw : Int64
}

///|
///|
/// Extract SF3 fields from a NORMALIZED subframe (`normalize_subframe`
/// output). For a raw on-air subframe use `decode_sf3_raw` instead.
pub fn decode_sf3(bits : BitVec) -> Result[Sf3, D1Error] {
  match decode_header(bits) {
    Err(e) => Err(e)
    Ok(hdr) =>
      match check_id(hdr, 3) {
        Err(e) => Err(e)
        Ok(_) =>
          Ok({
            sow: hdr.sow,
            toe_lo: bits.get_unsigned(p_toe_lo),
            i0_raw: bits.get_signed(p_i0),
            cic_raw: bits.get_signed(p_cic),
            omega_dot_raw: bits.get_signed(p_omega_dot),
            cis_raw: bits.get_signed(p_cis),
            idot_raw: bits.get_signed(p_idot),
            omega0_raw: bits.get_signed(p_omega0),
            omega_raw: bits.get_signed(p_omega),
          })
      }
  }
}

///|
/// Build a message from three decoded subframes.
fn build_message(sf1 : Sf1, sf2 : Sf2, sf3 : Sf3, prn : Int) -> D1Message {
  {
    prn,
    week: sf1.week,
    sow: sf1.sow,
    urai: sf1.urai,
    sath1: sf1.sath1,
    aodc: sf1.aodc,
    aode: sf1.aode,
    toc_raw: sf1.toc_raw,
    af0_raw: sf1.af0_raw,
    af1_raw: sf1.af1_raw,
    af2_raw: sf1.af2_raw,
    tgd1_raw: sf1.tgd1_raw,
    tgd2_raw: sf1.tgd2_raw,
    alpha0: sf1.alpha0,
    alpha1: sf1.alpha1,
    alpha2: sf1.alpha2,
    alpha3: sf1.alpha3,
    beta0: sf1.beta0,
    beta1: sf1.beta1,
    beta2: sf1.beta2,
    beta3: sf1.beta3,
    delta_n_raw: sf2.delta_n_raw,
    cuc_raw: sf2.cuc_raw,
    cus_raw: sf2.cus_raw,
    crc_raw: sf2.crc_raw,
    crs_raw: sf2.crs_raw,
    cic_raw: sf3.cic_raw,
    cis_raw: sf3.cis_raw,
    m0_raw: sf2.m0_raw,
    omega0_raw: sf3.omega0_raw,
    i0_raw: sf3.i0_raw,
    omega_raw: sf3.omega_raw,
    omega_dot_raw: sf3.omega_dot_raw,
    idot_raw: sf3.idot_raw,
    sqrt_a_raw: sf2.sqrt_a_raw,
    ecc_raw: sf2.ecc_raw,
    toe_raw: (sf2.toe_hi << 15) | sf3.toe_lo,
  }
}

///|
/// Copy of the message with a different transmission SOW (test helper and
/// stream assembly).
pub fn D1Message::with_sow(self : D1Message, sow : Int64) -> D1Message {
  {
    prn: self.prn,
    week: self.week,
    sow,
    urai: self.urai,
    sath1: self.sath1,
    aodc: self.aodc,
    aode: self.aode,
    toc_raw: self.toc_raw,
    af0_raw: self.af0_raw,
    af1_raw: self.af1_raw,
    af2_raw: self.af2_raw,
    tgd1_raw: self.tgd1_raw,
    tgd2_raw: self.tgd2_raw,
    alpha0: self.alpha0,
    alpha1: self.alpha1,
    alpha2: self.alpha2,
    alpha3: self.alpha3,
    beta0: self.beta0,
    beta1: self.beta1,
    beta2: self.beta2,
    beta3: self.beta3,
    delta_n_raw: self.delta_n_raw,
    cuc_raw: self.cuc_raw,
    cus_raw: self.cus_raw,
    crc_raw: self.crc_raw,
    crs_raw: self.crs_raw,
    cic_raw: self.cic_raw,
    cis_raw: self.cis_raw,
    m0_raw: self.m0_raw,
    omega0_raw: self.omega0_raw,
    i0_raw: self.i0_raw,
    omega_raw: self.omega_raw,
    omega_dot_raw: self.omega_dot_raw,
    idot_raw: self.idot_raw,
    sqrt_a_raw: self.sqrt_a_raw,
    ecc_raw: self.ecc_raw,
    toe_raw: self.toe_raw,
  }
}

///|
/// Assemble the three basic-navigation subframes into one message.
pub fn decode_d1(
  sf1_bits : BitVec,
  sf2_bits : BitVec,
  sf3_bits : BitVec,
  prn : Int,
) -> Result[D1Message, D1Error] {
  match normalize_subframe(sf1_bits) {
    Err(e) => Err(e)
    Ok(b1) =>
      match normalize_subframe(sf2_bits) {
        Err(e) => Err(e)
        Ok(b2) =>
          match normalize_subframe(sf3_bits) {
            Err(e) => Err(e)
            Ok(b3) =>
              match decode_sf1(b1) {
                Err(e) => Err(e)
                Ok(sf1) =>
                  match decode_sf2(b2) {
                    Err(e) => Err(e)
                    Ok(sf2) =>
                      match decode_sf3(b3) {
                        Err(e) => Err(e)
                        Ok(sf3) => Ok(build_message(sf1, sf2, sf3, prn))
                      }
                  }
              }
          }
      }
  }
}

///|
/// Decode `SubframeHeader` directly from a raw on-air 300-bit subframe.
pub fn decode_header_raw(bits : BitVec) -> Result[SubframeHeader, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => decode_header(b)
  }
}

///|
/// Decode `Sf1` directly from a raw on-air 300-bit subframe.
pub fn decode_sf1_raw(bits : BitVec) -> Result[Sf1, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => decode_sf1(b)
  }
}

///|
/// Decode `Sf2` directly from a raw on-air 300-bit subframe.
pub fn decode_sf2_raw(bits : BitVec) -> Result[Sf2, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => decode_sf2(b)
  }
}

///|
/// Decode `Sf3` directly from a raw on-air 300-bit subframe.
pub fn decode_sf3_raw(bits : BitVec) -> Result[Sf3, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => decode_sf3(b)
  }
}

///|
/// Scan a raw on-air bit stream for D1 subframes starting at the 11-bit
/// preamble (11100010010) and return aligned raw 300-bit subframes. A preamble
/// match is only accepted if the candidate 300-bit window also normalizes to
/// a valid header (FraID 1..5 and SOW within the week); otherwise scanning
/// advances one bit so a false preamble in noise cannot skip a real frame.
pub fn split_subframes(raw : BitVec) -> Array[BitVec] {
  let out : Array[BitVec] = []
  let pre = 0b11100010010
  let n = raw.length()
  let mut i = 1
  while i + subframe_bits - 1 <= n {
    let mut window = 0
    for j in 0..<11 {
      window = (window << 1) | (if raw.get(i + j) { 1 } else { 0 })
    }
    let mut accepted = false
    if window == pre {
      let sf = BitVec::new(subframe_bits)
      for j in 0..<subframe_bits {
        sf.set(j + 1, raw.get(i + j))
      }
      match decode_header_raw(sf) {
        Ok(h) =>
          if h.sow >= 0L && h.sow < 604800L {
            out.push(sf)
            i = i + subframe_bits
            accepted = true
          }
        Err(_) => ()
      }
    }
    if !accepted {
      i = i + 1
    }
  }
  out
}

///|
/// Public field description for documentation, tooling and the web demo.
pub(all) struct FieldSpec {
  name : String
  sf : Int
  segs : Array[(Int, Int)]
}

///|
/// Bit layout of the key D1 fields in 1-based normalized data-order positions
/// (ICD figure positions in `normalize_subframe` output, NOT raw on-air
/// interleaved positions). Returned `segs` arrays are fresh copies; mutating
/// them never affects encoder or decoder tables.
pub fn d1_field_specs() -> Array[FieldSpec] {
  [
    { name: "Pre", sf: 1, segs: p_pre.copy() },
    { name: "FraID", sf: 1, segs: p_fraid.copy() },
    { name: "SOW", sf: 1, segs: p_sow.copy() },
    { name: "SatH1", sf: 1, segs: p_sath1.copy() },
    { name: "AODC", sf: 1, segs: p_aodc.copy() },
    { name: "URAI", sf: 1, segs: p_urai.copy() },
    { name: "WN", sf: 1, segs: p_wn.copy() },
    { name: "t_oc", sf: 1, segs: p_toc.copy() },
    { name: "TGD1", sf: 1, segs: p_tgd1.copy() },
    { name: "TGD2", sf: 1, segs: p_tgd2.copy() },
    { name: "α0", sf: 1, segs: p_alpha0.copy() },
    { name: "α1", sf: 1, segs: p_alpha1.copy() },
    { name: "α2", sf: 1, segs: p_alpha2.copy() },
    { name: "α3", sf: 1, segs: p_alpha3.copy() },
    { name: "β0", sf: 1, segs: p_beta0.copy() },
    { name: "β1", sf: 1, segs: p_beta1.copy() },
    { name: "β2", sf: 1, segs: p_beta2.copy() },
    { name: "β3", sf: 1, segs: p_beta3.copy() },
    { name: "a2", sf: 1, segs: p_a2.copy() },
    { name: "a0", sf: 1, segs: p_a0.copy() },
    { name: "a1", sf: 1, segs: p_a1.copy() },
    { name: "AODE", sf: 1, segs: p_aode.copy() },
    { name: "Δn", sf: 2, segs: p_delta_n.copy() },
    { name: "Cuc", sf: 2, segs: p_cuc.copy() },
    { name: "M0", sf: 2, segs: p_m0.copy() },
    { name: "e", sf: 2, segs: p_e.copy() },
    { name: "Cus", sf: 2, segs: p_cus.copy() },
    { name: "Crc", sf: 2, segs: p_crc.copy() },
    { name: "Crs", sf: 2, segs: p_crs.copy() },
    { name: "√A", sf: 2, segs: p_sqrt_a.copy() },
    { name: "t_oe(hi)", sf: 2, segs: p_toe_hi.copy() },
    { name: "t_oe(lo)", sf: 3, segs: p_toe_lo.copy() },
    { name: "i0", sf: 3, segs: p_i0.copy() },
    { name: "Cic", sf: 3, segs: p_cic.copy() },
    { name: "Ωdot", sf: 3, segs: p_omega_dot.copy() },
    { name: "Cis", sf: 3, segs: p_cis.copy() },
    { name: "IDOT", sf: 3, segs: p_idot.copy() },
    { name: "Ω0", sf: 3, segs: p_omega0.copy() },
    { name: "ω", sf: 3, segs: p_omega.copy() },
  ]
}

///|
/// Human-readable description of a decode error.
pub fn D1Error::to_text(self : D1Error) -> String {
  match self {
    BadLength(n) => "bad subframe length \{n} (expected 300)"
    BadPreamble => "bad preamble"
    BadSubframeId(id) => "bad subframe id \{id}"
    BchUncorrectable(word) => "BCH uncorrectable in word \{word}"
    BadAlmanacPage(page) => "not an almanac page (page \{page})"
    BadUtcPage(page) => "not the UTC parameter page (page \{page})"
    BadD2Page(page) => "not a D2 subframe 1 navigation page (page \{page})"
  }
}

///|
/// Copy of the message with a different week number and ephemeris
/// reference time (toe raw 17-bit value, LSB 8 s).
pub fn D1Message::with_ephemeris_time(
  self : D1Message,
  week : Int64,
  toe_raw : Int64,
) -> D1Message {
  {
    prn: self.prn,
    week,
    sow: self.sow,
    urai: self.urai,
    sath1: self.sath1,
    aodc: self.aodc,
    aode: self.aode,
    toc_raw: self.toc_raw,
    af0_raw: self.af0_raw,
    af1_raw: self.af1_raw,
    af2_raw: self.af2_raw,
    tgd1_raw: self.tgd1_raw,
    tgd2_raw: self.tgd2_raw,
    alpha0: self.alpha0,
    alpha1: self.alpha1,
    alpha2: self.alpha2,
    alpha3: self.alpha3,
    beta0: self.beta0,
    beta1: self.beta1,
    beta2: self.beta2,
    beta3: self.beta3,
    delta_n_raw: self.delta_n_raw,
    cuc_raw: self.cuc_raw,
    cus_raw: self.cus_raw,
    crc_raw: self.crc_raw,
    crs_raw: self.crs_raw,
    cic_raw: self.cic_raw,
    cis_raw: self.cis_raw,
    m0_raw: self.m0_raw,
    omega0_raw: self.omega0_raw,
    i0_raw: self.i0_raw,
    omega_raw: self.omega_raw,
    omega_dot_raw: self.omega_dot_raw,
    idot_raw: self.idot_raw,
    sqrt_a_raw: self.sqrt_a_raw,
    ecc_raw: self.ecc_raw,
    toe_raw,
  }
}
