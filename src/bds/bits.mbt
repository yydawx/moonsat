// MSB-first bit vector addressed by 1-based transmitted bit positions,
// mirroring how the BDS ICD numbers navigation-message bits.

///|
pub(all) struct BitVec {
  bits : FixedArray[Bool]
}

///|
pub fn BitVec::new(n_bits : Int) -> BitVec {
  { bits: FixedArray::make(n_bits, false) }
}

///|
pub fn BitVec::length(self : BitVec) -> Int {
  self.bits.length()
}

///|
pub fn BitVec::get(self : BitVec, pos : Int) -> Bool {
  self.bits[pos - 1]
}

///|
pub fn BitVec::set(self : BitVec, pos : Int, v : Bool) -> Unit {
  self.bits[pos - 1] = v
}

///|
/// Read an unsigned field given the ICD "transmitted bit segments"
/// (1-based start, length), most-significant bit first.
pub fn BitVec::get_unsigned(self : BitVec, segs : Array[(Int, Int)]) -> Int64 {
  let mut value : Int64 = 0L
  for seg in segs {
    let (start, len) = seg
    for j in 0..<len {
      let bit = self.get(start + j)
      value = (value << 1) | (if bit { 1L } else { 0L })
    }
  }
  value
}

///|
/// Total number of information bits addressed by `segs`.
pub fn segs_len(segs : Array[(Int, Int)]) -> Int {
  let mut n = 0
  for seg in segs {
    n = n + seg.1
  }
  n
}

///|
/// Read a two's-complement field, sign-extended from `segs_len(segs)`.
pub fn BitVec::get_signed(self : BitVec, segs : Array[(Int, Int)]) -> Int64 {
  let len = segs_len(segs)
  let raw = self.get_unsigned(segs)
  let sign_bit = 1L << (len - 1)
  if raw >= sign_bit && len < 63 {
    raw - (1L << len)
  } else {
    raw
  }
}

///|
/// Write the low `segs_len(segs)` bits of `value`, most-significant first.
pub fn BitVec::set_unsigned(self : BitVec, segs : Array[(Int, Int)], value : Int64) -> Unit {
  let len = segs_len(segs)
  let mut pos = 0
  for seg in segs {
    let (start, n) = seg
    for j in 0..<n {
      let bit_index = len - pos - 1
      let bit = ((value >> bit_index) & 1L) == 1L
      self.set(start + j, bit)
      pos = pos + 1
    }
  }
}

///|
/// Build a BitVec from a '0'/'1' string (test helper).
pub fn BitVec::from_string(s : String) -> BitVec {
  let chars : Array[Char] = []
  for c in s {
    chars.push(c)
  }
  let bv = BitVec::new(chars.length())
  for i, c in chars {
    bv.set(i + 1, c == '1')
  }
  bv
}

///|
/// Parse a hex string (whitespace ignored) into a bit vector, MSB-first.
pub fn BitVec::from_hex(hex : String) -> BitVec? {
  let values : Array[Int] = []
  for c in hex {
    let v = if c >= '0' && c <= '9' {
      c.to_int() - '0'.to_int()
    } else if c >= 'a' && c <= 'f' {
      c.to_int() - 'a'.to_int() + 10
    } else if c >= 'A' && c <= 'F' {
      c.to_int() - 'A'.to_int() + 10
    } else {
      -1
    }
    if v >= 0 {
      values.push(v)
    } else if c != ' ' && c != '\n' && c != '\r' && c != '\t' {
      return None
    }
  }
  let bv = BitVec::new(values.length() * 4)
  for i, v in values {
    for j in 0..<4 {
      bv.set(i * 4 + j + 1, ((v >> (3 - j)) & 1) == 1)
    }
  }
  Some(bv)
}

///|
/// Render as a '0'/'1' string (test helper).
pub fn BitVec::to_string(self : BitVec) -> String {
  let sb = StringBuilder()
  for i in 1..=self.length() {
    sb.write_string(if self.get(i) { "1" } else { "0" })
  }
  sb.to_string()
}

///|
let hex_digits : Array[String] = [
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e",
  "f",
]

///|
/// Hex string of the bit vector, MSB-first, padded to whole nibbles.
pub fn BitVec::to_hex(self : BitVec) -> String {
  let sb = StringBuilder()
  let n = self.length()
  let mut i = 1
  while i <= n {
    let mut v = 0
    for _ in 0..<4 {
      v = (v << 1) | (if i <= n && self.get(i) { 1 } else { 0 })
      i = i + 1
    }
    sb.write_string(hex_digits[v])
  }
  sb.to_string()
}
