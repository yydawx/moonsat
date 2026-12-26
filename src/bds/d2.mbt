// BDS B1I D2 navigation message (GEO broadcast, ICD 5.3).
//
// Frame hierarchy: superframe 180000 bit / 6 min = 120 main frames
// (1500 bit / 3 s) = 5 subframes (300 bit / 0.6 s) = 10 words (30 bit).
// The word-level BCH(15,11) + 11+11 interleaving is identical to D1, so
// normalization is shared. This module decodes subframe 1 pages 1..10
// (basic navigation message of the broadcasting satellite): each 3 s page
// carries 150 bits of a 10-page cycle and some fields are split MSB/LSB
// across adjacent pages (bit positions and splits cross-checked against
// gnss-sdr's D2_* field tables).
//
// Subframes 2..4 (integrity / differential corrections) and subframe 5
// (ionosphere grid, almanac, time offsets) are out of scope here.

// --- header fields ---------------------------------------------------------

///|
let p_d2_pnum1 : Array[(Int, Int)] = [(43, 4)]

///|
let p_d2_pnum2 : Array[(Int, Int)] = [(44, 4)]

///|
let p_d2_pnum5 : Array[(Int, Int)] = [(44, 7)]

// --- page 1: clock / health / group delay ----------------------------------

///|
let d2_sat_h1 : Array[(Int, Int)] = [(47, 1)]

///|
let d2_aodc : Array[(Int, Int)] = [(48, 5)]

///|
let d2_urai : Array[(Int, Int)] = [(61, 4)]

///|
let d2_wn : Array[(Int, Int)] = [(65, 13)]

///|
let d2_toc : Array[(Int, Int)] = [(78, 5), (91, 12)]

///|
let d2_tgd1 : Array[(Int, Int)] = [(103, 10)]

///|
let d2_tgd2 : Array[(Int, Int)] = [(121, 10)]

// --- page 2: ionosphere coefficients ---------------------------------------

///|
let d2_alpha0 : Array[(Int, Int)] = [(47, 6), (61, 2)]

///|
let d2_alpha1 : Array[(Int, Int)] = [(63, 8)]

///|
let d2_alpha2 : Array[(Int, Int)] = [(71, 8)]

///|
let d2_alpha3 : Array[(Int, Int)] = [(79, 4), (91, 4)]

///|
let d2_beta0 : Array[(Int, Int)] = [(95, 8)]

///|
let d2_beta1 : Array[(Int, Int)] = [(103, 8)]

///|
let d2_beta2 : Array[(Int, Int)] = [(111, 2), (121, 6)]

///|
let d2_beta3 : Array[(Int, Int)] = [(127, 8)]

// --- pages 3..4: clock offset / delta_n / Cuc ------------------------------

///|
let d2_a0 : Array[(Int, Int)] = [(101, 12), (121, 12)]

///|
let d2_a1_msb : Array[(Int, Int)] = [(133, 4)]

///|
let d2_a1_lsb : Array[(Int, Int)] = [(47, 6), (61, 12)]

///|
let d2_a2 : Array[(Int, Int)] = [(73, 10), (91, 1)]

///|
let d2_aode : Array[(Int, Int)] = [(92, 5)]

///|
let d2_delta_n : Array[(Int, Int)] = [(97, 16)]

///|
let d2_cuc_msb : Array[(Int, Int)] = [(121, 14)]

///|
let d2_cuc_lsb : Array[(Int, Int)] = [(47, 4)]

// --- pages 5..6: M0 / Cus / e / sqrt(A) ------------------------------------

///|
let d2_m0 : Array[(Int, Int)] = [(51, 2), (61, 22), (91, 8)]

///|
let d2_cus : Array[(Int, Int)] = [(99, 14), (121, 4)]

///|
let d2_e_msb : Array[(Int, Int)] = [(125, 10)]

///|
let d2_e_lsb : Array[(Int, Int)] = [(47, 6), (61, 16)]

///|
let d2_sqrt_a : Array[(Int, Int)] = [(77, 6), (91, 22), (121, 4)]

///|
let d2_cic_msb : Array[(Int, Int)] = [(125, 10)]

// --- pages 7..8: Cic / Cis / toe / i0 / Crc / Crs --------------------------

///|
let d2_cic_lsb : Array[(Int, Int)] = [(47, 6), (61, 2)]

///|
let d2_cis : Array[(Int, Int)] = [(63, 18)]

///|
let d2_toe : Array[(Int, Int)] = [(81, 2), (91, 15)]

///|
let d2_i0_msb : Array[(Int, Int)] = [(106, 7), (121, 14)]

///|
let d2_i0_lsb : Array[(Int, Int)] = [(47, 6), (61, 5)]

///|
let d2_crc : Array[(Int, Int)] = [(66, 17), (91, 1)]

///|
let d2_crs : Array[(Int, Int)] = [(92, 18)]

///|
let d2_omega_dot_msb : Array[(Int, Int)] = [(110, 3), (121, 16)]

// --- pages 9..10: omega_dot / omega0 / omega / IDOT ------------------------

///|
let d2_omega_dot_lsb : Array[(Int, Int)] = [(47, 5)]

///|
let d2_omega0 : Array[(Int, Int)] = [(52, 1), (61, 22), (91, 9)]

///|
let d2_omega_msb : Array[(Int, Int)] = [(100, 13), (121, 14)]

///|
let d2_omega_lsb : Array[(Int, Int)] = [(47, 5)]

///|
let d2_idot : Array[(Int, Int)] = [(52, 1), (61, 13)]

///|
/// Decoded D2 subframe header. `page` is 0 for subframe 3/4, which carry no
/// page number of their own.
pub(all) struct D2Header {
  sf : Int
  page : Int
  sow : Int64
}

///|
/// Extract a D2 subframe header from an already-normalized subframe.
fn decode_d2_header_norm(bits : BitVec) -> Result[D2Header, D1Error] {
  if bits.length() != subframe_bits {
    return Err(BadLength(bits.length()))
  }
  if bits.get_unsigned(p_pre) != 0b11100010010L {
    return Err(BadPreamble)
  }
  let sf = bits.get_unsigned(p_fraid).to_int()
  if sf < 1 || sf > 5 {
    return Err(BadSubframeId(sf))
  }
  let page = match sf {
    1 => bits.get_unsigned(p_d2_pnum1).to_int()
    2 => bits.get_unsigned(p_d2_pnum2).to_int()
    5 => bits.get_unsigned(p_d2_pnum5).to_int()
    _ => 0
  }
  let sow = bits.get_unsigned(p_sow)
  if sow >= 604800L {
    return Err(BadField("D2 SOW out of week range 0..604799: \{sow}"))
  }
  Ok({ sf, page, sow })
}

///|
/// Decode a D2 subframe header directly from a raw on-air 300-bit subframe
/// (BCH correction and de-interleaving applied internally).
pub fn decode_d2_header(bits : BitVec) -> Result[D2Header, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => decode_d2_header_norm(b)
  }
}

///|
/// Combine a high part (shifted left by `shift`) and a low part stored on
/// two adjacent pages into a `total`-bit two's-complement value.
fn combine_signed(hi : Int64, shift : Int, total : Int, lo : Int64) -> Int64 {
  let v = (hi << shift) | lo
  if ((v >> (total - 1)) & 1L) == 1L {
    v - (1L << total)
  } else {
    v
  }
}

///|
/// Extract all SF1 navigation fields from 10 normalized pages (index 0 =
/// page 1). Headers/order/SOW must already have been validated.
fn assemble_d2(pages : Array[BitVec], prn : Int, sow : Int64) -> D1Message {
  let p1 = pages[0]
  let p2 = pages[1]
  let p3 = pages[2]
  let p4 = pages[3]
  let p5 = pages[4]
  let p6 = pages[5]
  let p7 = pages[6]
  let p8 = pages[7]
  let p9 = pages[8]
  let p10 = pages[9]
  {
    prn,
    week: p1.get_unsigned(d2_wn),
    sow,
    urai: p1.get_unsigned(d2_urai),
    sath1: p1.get_unsigned(d2_sat_h1) == 1L,
    aodc: p1.get_unsigned(d2_aodc),
    aode: p4.get_unsigned(d2_aode),
    toc_raw: p1.get_unsigned(d2_toc),
    af0_raw: p3.get_signed(d2_a0),
    af1_raw: combine_signed(p3.get_unsigned(d2_a1_msb), 18, 22, p4.get_unsigned(d2_a1_lsb)),
    af2_raw: p4.get_signed(d2_a2),
    tgd1_raw: p1.get_signed(d2_tgd1),
    tgd2_raw: p1.get_signed(d2_tgd2),
    alpha0: p2.get_signed(d2_alpha0),
    alpha1: p2.get_signed(d2_alpha1),
    alpha2: p2.get_signed(d2_alpha2),
    alpha3: p2.get_signed(d2_alpha3),
    beta0: p2.get_signed(d2_beta0),
    beta1: p2.get_signed(d2_beta1),
    beta2: p2.get_signed(d2_beta2),
    beta3: p2.get_signed(d2_beta3),
    delta_n_raw: p4.get_signed(d2_delta_n),
    cuc_raw: combine_signed(p4.get_unsigned(d2_cuc_msb), 4, 18, p5.get_unsigned(d2_cuc_lsb)),
    cus_raw: p5.get_signed(d2_cus),
    crc_raw: p8.get_signed(d2_crc),
    crs_raw: p8.get_signed(d2_crs),
    cic_raw: combine_signed(p6.get_unsigned(d2_cic_msb), 8, 18, p7.get_unsigned(d2_cic_lsb)),
    cis_raw: p7.get_signed(d2_cis),
    m0_raw: p5.get_signed(d2_m0),
    omega0_raw: p9.get_signed(d2_omega0),
    i0_raw: combine_signed(p7.get_unsigned(d2_i0_msb), 11, 32, p8.get_unsigned(d2_i0_lsb)),
    omega_raw: combine_signed(p9.get_unsigned(d2_omega_msb), 5, 32, p10.get_unsigned(d2_omega_lsb)),
    omega_dot_raw: combine_signed(p8.get_unsigned(d2_omega_dot_msb), 5, 24, p9.get_unsigned(d2_omega_dot_lsb)),
    idot_raw: p10.get_signed(d2_idot),
    sqrt_a_raw: p6.get_unsigned(d2_sqrt_a),
    ecc_raw: (p5.get_unsigned(d2_e_msb) << 22) | p6.get_unsigned(d2_e_lsb),
    toe_raw: p7.get_unsigned(d2_toe),
  }
}

///|
/// Decode the 10 raw subframes of a D2 subframe 1 page cycle into a
/// `D1Message` (same raw field semantics, so `to_ephemeris`, the orbit
/// model, ionosphere and selection APIs apply unchanged).
pub fn decode_d2_sf1(pages : Array[BitVec], prn : Int) -> Result[D1Message, D1Error] {
  if pages.length() != 10 {
    return Err(BadD2Page(pages.length()))
  }
  let norm : Array[BitVec] = []
  let mut sow0 = 0L
  for raw in pages {
    let b = match normalize_subframe(raw) {
      Err(e) => return Err(e)
      Ok(v) => v
    }
    let hdr = match decode_d2_header_norm(b) {
      Err(e) => return Err(e)
      Ok(h) => h
    }
    if hdr.sf != 1 {
      return Err(BadD2Page(hdr.page))
    }
    let i = norm.length()
    let expect_sow = if i == 0 {
      sow0 = hdr.sow
      hdr.sow
    } else {
      (sow0 + 3L * i.to_int64()) % 604800L
    }
    if hdr.page != i + 1 || hdr.sow != expect_sow {
      return Err(BadD2Page(hdr.page))
    }
    norm.push(b)
  }
  Ok(assemble_d2(norm, prn, sow0))
}

///|
/// Streaming D2 assembler: feed raw 300-bit subframes; collects subframe 1
/// pages 1..10 as one contiguous cycle (page step +1, SOW step +3 s) and
/// emits a message once page 10 arrives. Any gap restarts the collection
/// (a page 1 always starts a new cycle).
pub struct D2Assembler {
  prn : Int
  pages : Array[BitVec]
  sow0 : Int64
}

///|
pub fn D2Assembler::new(prn : Int) -> D2Assembler {
  { prn, pages: [], sow0: 0L }
}

///|
pub fn D2Assembler::push(
  self : D2Assembler,
  bits : BitVec,
) -> (D2Assembler, D1Message?) {
  let norm = match normalize_subframe(bits) {
    Err(_) => return (self, None)
    Ok(b) => b
  }
  let hdr = match decode_d2_header_norm(norm) {
    Err(_) => return (self, None)
    Ok(h) => h
  }
  if hdr.sf != 1 || hdr.page < 1 || hdr.page > 10 {
    return (self, None)
  }
  if hdr.page == 1 {
    return ({ prn: self.prn, pages: [norm], sow0: hdr.sow }, None)
  }
  let n = self.pages.length()
  if n == 0 {
    return (self, None)
  }
  let expect_sow = (self.sow0 + 3L * n.to_int64()) % 604800L
  if hdr.page != n + 1 || hdr.sow != expect_sow {
    return (D2Assembler::new(self.prn), None)
  }
  let pages : Array[BitVec] = []
  for p in self.pages {
    pages.push(p)
  }
  pages.push(norm)
  if hdr.page == 10 {
    let msg = assemble_d2(pages, self.prn, self.sow0)
    (D2Assembler::new(self.prn), Some(msg))
  } else {
    ({ prn: self.prn, pages, sow0: self.sow0 }, None)
  }
}

///|
/// Encode one D2 subframe 1 page (1..10) from a message's raw fields.
pub fn encode_d2_sf1_page(msg : D1Message, page : Int, sow : Int64) -> BitVec {
  let bits = BitVec::new(subframe_bits)
  fill_header(bits, 1, sow)
  bits.set_unsigned(p_d2_pnum1, page.to_int64())
  match page {
    1 => {
      bits.set_unsigned(d2_sat_h1, if msg.sath1 { 1L } else { 0L })
      bits.set_unsigned(d2_aodc, msg.aodc)
      bits.set_unsigned(d2_urai, msg.urai)
      bits.set_unsigned(d2_wn, msg.week)
      bits.set_unsigned(d2_toc, msg.toc_raw)
      bits.set_unsigned(d2_tgd1, msg.tgd1_raw)
      bits.set_unsigned(d2_tgd2, msg.tgd2_raw)
    }
    2 => {
      bits.set_unsigned(d2_alpha0, msg.alpha0)
      bits.set_unsigned(d2_alpha1, msg.alpha1)
      bits.set_unsigned(d2_alpha2, msg.alpha2)
      bits.set_unsigned(d2_alpha3, msg.alpha3)
      bits.set_unsigned(d2_beta0, msg.beta0)
      bits.set_unsigned(d2_beta1, msg.beta1)
      bits.set_unsigned(d2_beta2, msg.beta2)
      bits.set_unsigned(d2_beta3, msg.beta3)
    }
    3 => {
      bits.set_unsigned(d2_a0, msg.af0_raw)
      bits.set_unsigned(d2_a1_msb, (msg.af1_raw >> 18) & 0xFL)
    }
    4 => {
      bits.set_unsigned(d2_a1_lsb, msg.af1_raw & 0x3FFFFL)
      bits.set_unsigned(d2_a2, msg.af2_raw)
      bits.set_unsigned(d2_aode, msg.aode)
      bits.set_unsigned(d2_delta_n, msg.delta_n_raw)
      bits.set_unsigned(d2_cuc_msb, (msg.cuc_raw >> 4) & 0x3FFFL)
    }
    5 => {
      bits.set_unsigned(d2_cuc_lsb, msg.cuc_raw & 0xFL)
      bits.set_unsigned(d2_m0, msg.m0_raw)
      bits.set_unsigned(d2_cus, msg.cus_raw)
      bits.set_unsigned(d2_e_msb, (msg.ecc_raw >> 22) & 0x3FFL)
    }
    6 => {
      bits.set_unsigned(d2_e_lsb, msg.ecc_raw & 0x3FFFFFL)
      bits.set_unsigned(d2_sqrt_a, msg.sqrt_a_raw)
      bits.set_unsigned(d2_cic_msb, (msg.cic_raw >> 8) & 0x3FFL)
    }
    7 => {
      bits.set_unsigned(d2_cic_lsb, msg.cic_raw & 0xFFL)
      bits.set_unsigned(d2_cis, msg.cis_raw)
      bits.set_unsigned(d2_toe, msg.toe_raw)
      bits.set_unsigned(d2_i0_msb, (msg.i0_raw >> 11) & 0x1FFFFFL)
    }
    8 => {
      bits.set_unsigned(d2_i0_lsb, msg.i0_raw & 0x7FFL)
      bits.set_unsigned(d2_crc, msg.crc_raw)
      bits.set_unsigned(d2_crs, msg.crs_raw)
      bits.set_unsigned(d2_omega_dot_msb, (msg.omega_dot_raw >> 5) & 0x7FFFFL)
    }
    9 => {
      bits.set_unsigned(d2_omega_dot_lsb, msg.omega_dot_raw & 0x1FL)
      bits.set_unsigned(d2_omega0, msg.omega0_raw)
      bits.set_unsigned(d2_omega_msb, (msg.omega_raw >> 5) & 0x7FFFFFFL)
    }
    10 => {
      bits.set_unsigned(d2_omega_lsb, msg.omega_raw & 0x1FL)
      bits.set_unsigned(d2_idot, msg.idot_raw)
    }
    _ => ()
  }
  seal_subframe(bits)
  bits
}
