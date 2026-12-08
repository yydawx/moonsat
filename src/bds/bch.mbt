// BCH(15,11,1) coding used by the BDS D1 navigation message.
//
// Generator g(x) = x^4 + x + 1 (ICD 5.1.3). A 15-bit codeword is the
// 11 information bits followed by the 4-bit remainder of info(x)*x^4
// divided by g(x). Transmitted MSB-first; two codewords are interleaved
// bit-by-bit into each 30-bit navigation word.

///|
const BCH_GEN : Int = 0b10011 // x^4 + x + 1

///|
/// Remainder of a 15-bit polynomial divided by g(x).
fn poly_rem(dividend : Int) -> Int {
  let mut rem = dividend
  let mut i = 14
  while i >= 4 {
    if ((rem >> i) & 1) == 1 {
      rem = rem ^ (BCH_GEN << (i - 4))
    }
    i = i - 1
  }
  rem & 0xF
}

///|
/// Encode 11 info bits into a 15-bit codeword (info << 4 | parity).
pub fn bch15_encode(info : Int) -> Int {
  (info << 4) | poly_rem(info << 4)
}

///|
/// Remainder ("syndrome") of a received 15-bit codeword.
pub fn bch15_syndrome(codeword : Int) -> Int {
  poly_rem(codeword)
}

///|
/// True when the codeword is a multiple of g(x).
pub fn bch15_is_valid(codeword : Int) -> Bool {
  bch15_syndrome(codeword) == 0
}

///|
/// Correct a single-bit error if possible.
/// Returns (corrected_codeword, corrected_ok).
pub fn bch15_correct(codeword : Int) -> (Int, Bool) {
  let syn = bch15_syndrome(codeword)
  if syn == 0 {
    return (codeword, true)
  }
  for pos in 0..<15 {
    let err = 1 << (14 - pos)
    if bch15_syndrome(err) == syn {
      let fixed = codeword ^ err
      if bch15_syndrome(fixed) == 0 {
        return (fixed, true)
      }
    }
  }
  (codeword, false)
}
