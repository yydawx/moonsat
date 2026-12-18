// Signal-quality helpers: URA bounds and satellite health.

///|
/// URA bound (metres, 1-sigma) for a 4-bit URAI per ICD table 5-4:
/// 2^(N/2+1) for N < 6, 2^(N-2) for 6 <= N < 15; None for N = 15
/// (satellite unusable / no accuracy prediction) and invalid indices.
pub fn ura_from_index(idx : Int) -> Double? {
  if idx < 0 || idx >= 15 {
    None
  } else if idx < 6 {
    let mut v = 2.0
    for _ in 0..<(idx / 2) {
      v = v * 2.0
    }
    if idx % 2 == 1 {
      v = v * 1.4142135623730951
    }
    Some(v)
  } else {
    let mut v = 1.0
    for _ in 0..<(idx - 2) {
      v = v * 2.0
    }
    Some(v)
  }
}

///|
/// URA bound for a decoded message (None when URAI == 15).
pub fn D1Message::ura(self : D1Message) -> Double? {
  ura_from_index(self.urai.to_int())
}

///|
/// True when the satellite autonomously reports itself healthy
/// (SatH1 = 0 means available).
pub fn D1Message::is_healthy(self : D1Message) -> Bool {
  !self.sath1
}
