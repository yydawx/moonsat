// D1 almanac health and week information (ICD 5.2.4.16, 5.2.4.17):
// subframe 5 page 7 carries Hea1..19, page 8 carries Hea20..30 plus WNa
// and toa2. Extended health page 24 (when AmEpID == "11") carries Hea31..43
// selected by AmID at bits 216..217. Each Hea is 9 bits in normalized data
// order (positions cross-checked with gnss-sdr D1_HEA1..30).

///|
let p_health_pnum : Array[(Int, Int)] = [(44, 7)]

///|
let p_hea_slots : Array[Array[(Int, Int)]] = [
  [(51, 2), (61, 7)],
  [(68, 9)],
  [(77, 6), (91, 3)],
  [(94, 9)],
  [(103, 9)],
  [(112, 1), (121, 8)],
  [(129, 9)],
  [(138, 5), (151, 4)],
  [(155, 9)],
  [(164, 9)],
  [(181, 9)],
  [(190, 9)],
  [(199, 4), (211, 5)],
  [(216, 9)],
  [(225, 8), (241, 1)],
  [(242, 9)],
  [(251, 9)],
  [(260, 3), (271, 6)],
  [(277, 9)],
]

///|
let p_w_na : Array[(Int, Int)] = [(190, 8)]

///|
let p_toa2 : Array[(Int, Int)] = [(198, 5), (211, 3)]

///|
let p_amid_health : Array[(Int, Int)] = [(216, 2)]

///|
/// Decoded satellite health page (subframe 5 page 7, 8 or 24).
pub(all) struct HealthPage {
  page : Int
  wna : Int
  toa2_raw : Int64
  /// (satellite id, 9-bit Hea value) pairs.
  items : Array[(Int, Int64)]
}

///|
/// Whether a 9-bit Hea value marks the satellite usable for B1I ranging:
/// clock healthy (bit 9 = 0), B1I signal normal (bit 8 = 0) and navigation
/// data available (bit 2 = 0). Bit positions per ICD table 5-16.
pub fn hea_b1i_usable(hea : Int64) -> Bool {
  (hea & 0x100L) == 0L && (hea & 0x80L) == 0L && (hea & 0x02L) == 0L
}

///|
/// Decode subframe 5 page 7 (Hea1..19), page 8 (Hea20..30 + WNa + toa2) or
/// page 24 (extended Hea31..43 selected by AmID, table 5-17).
pub fn decode_almanac_health(bits : BitVec) -> Result[HealthPage, D1Error] {
  match normalize_subframe(bits) {
    Err(e) => Err(e)
    Ok(b) => {
      let hdr = match decode_header_norm(b) {
        Err(e) => return Err(e)
        Ok(h) => h
      }
      let page = b.get_unsigned(p_health_pnum).to_int()
      if hdr.id != 5 || (page != 7 && page != 8 && page != 24) {
        return Err(BadAlmanacPage(page))
      }
      let items : Array[(Int, Int64)] = []
      let mut wna = 0
      let mut toa2 = 0L
      if page == 7 {
        for i in 0..<19 {
          items.push((i + 1, b.get_unsigned(p_hea_slots[i])))
        }
      } else if page == 8 {
        for i in 0..<11 {
          items.push((20 + i, b.get_unsigned(p_hea_slots[i])))
        }
        wna = b.get_unsigned(p_w_na).to_int()
        toa2 = b.get_unsigned(p_toa2)
      } else {
        let amid = b.get_unsigned(p_amid_health).to_int()
        if amid < 1 || amid > 3 {
          return Err(BadAlmanacPage(page))
        }
        let n = if amid == 3 { 7 } else { 13 }
        for i in 0..<n {
          let sat = if amid == 1 {
            31 + i
          } else if amid == 2 {
            44 + i
          } else {
            57 + i
          }
          items.push((sat, b.get_unsigned(p_hea_slots[i])))
        }
      }
      Ok({ page, wna, toa2_raw: toa2, items })
    }
  }
}

///|
/// Encode a subframe 5 health page (page 7, 8 or 24). For page 24 pass
/// `wna` holding the 2-bit AmID selector (1..3). `items` values `.1` are
/// written into slots in array order (indices `.0` are labels for callers).
/// Returns a zero-length `BitVec` for unsupported `page` values.
pub fn encode_almanac_health(
  page : Int,
  wna : Int,
  toa2_raw : Int64,
  items : Array[(Int, Int64)],
  sow : Int64,
) -> BitVec {
  if page != 7 && page != 8 && page != 24 {
    return BitVec::new(0)
  }
  let bits = BitVec::new(subframe_bits)
  fill_header(bits, 5, sow)
  bits.set_unsigned(p_health_pnum, page.to_int64())
  if page == 7 {
    for i in 0..<items.length().min(19) {
      bits.set_unsigned(p_hea_slots[i], items[i].1)
    }
  } else if page == 8 {
    for i in 0..<items.length().min(11) {
      bits.set_unsigned(p_hea_slots[i], items[i].1)
    }
    bits.set_unsigned(p_w_na, wna.to_int64())
    bits.set_unsigned(p_toa2, toa2_raw)
  } else {
    for i in 0..<items.length().min(13) {
      bits.set_unsigned(p_hea_slots[i], items[i].1)
    }
    bits.set_unsigned(p_amid_health, wna.to_int64())
  }
  seal_subframe(bits)
  bits
}
