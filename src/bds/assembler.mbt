// Streaming D1 assembler: feed raw 300-bit subframes, get a message once
// SF1+SF2+SF3 with consistent SOW (6 s steps) have been collected.
//
// The push API is functional: it returns the updated assembler and an
// optional completed message, so no mutable state is shared.

///|
pub(all) struct D1Assembler {
  prn : Int
  sf1 : Sf1?
  sf2 : Sf2?
  sf3 : Sf3?
}

///|
pub fn D1Assembler::new(prn : Int) -> D1Assembler {
  { prn, sf1: None, sf2: None, sf3: None }
}

///|
fn sow_step(a : Int, b : Int) -> Int {
  let mut d = (b - a) % 604800
  if d < 0 {
    d = d + 604800
  }
  d
}

///|
/// Feed one raw subframe. Corrupt subframes or SOW values outside a week
/// (or not 6 s aligned) are ignored; a completed and SOW-consistent set
/// (t, t+6, t+12) yields a message and resets the state. When three slots
/// disagree in SOW, the largest SOW-compatible subset is retained so a
/// single late/stale subframe cannot discard a fresh SF1+SF2 pair.
pub fn D1Assembler::push(
  self : D1Assembler,
  bits : BitVec,
) -> (D1Assembler, D1Message?) {
  let norm = match normalize_subframe(bits) {
    Err(_) => return (self, None)
    Ok(b) => b
  }
  let hdr = match decode_header(norm) {
    Err(_) => return (self, None)
    Ok(h) => h
  }
  if hdr.sow < 0L || hdr.sow >= 604800L || hdr.sow % 6L != 0L {
    return (self, None)
  }
  let candidate = match hdr.id {
    1 =>
      match decode_sf1(norm) {
        Err(_) => return (self, None)
        Ok(v) => { prn: self.prn, sf1: Some(v), sf2: self.sf2, sf3: self.sf3 }
      }
    2 =>
      match decode_sf2(norm) {
        Err(_) => return (self, None)
        Ok(v) => { prn: self.prn, sf1: self.sf1, sf2: Some(v), sf3: self.sf3 }
      }
    3 =>
      match decode_sf3(norm) {
        Err(_) => return (self, None)
        Ok(v) => { prn: self.prn, sf1: self.sf1, sf2: self.sf2, sf3: Some(v) }
      }
    _ => return (self, None)
  }
  match (candidate.sf1, candidate.sf2, candidate.sf3) {
    (Some(a), Some(b), Some(c)) =>
      if sow_step(a.sow.to_int(), b.sow.to_int()) == 6 &&
        sow_step(a.sow.to_int(), c.sow.to_int()) == 12 {
        (D1Assembler::new(self.prn), Some(build_message(a, b, c, self.prn)))
      } else if sow_step(a.sow.to_int(), b.sow.to_int()) == 6 {
        ({ prn: self.prn, sf1: Some(a), sf2: Some(b), sf3: None }, None)
      } else if sow_step(b.sow.to_int(), c.sow.to_int()) == 6 {
        ({ prn: self.prn, sf1: None, sf2: Some(b), sf3: Some(c) }, None)
      } else if sow_step(a.sow.to_int(), c.sow.to_int()) == 12 {
        ({ prn: self.prn, sf1: Some(a), sf2: None, sf3: Some(c) }, None)
      } else {
        // SOW sequence broke beyond a compatible pair: keep only the latest.
        let fresh = D1Assembler::new(self.prn)
        let kept = match hdr.id {
          1 => { prn: fresh.prn, sf1: candidate.sf1, sf2: None, sf3: None }
          2 => { prn: fresh.prn, sf1: None, sf2: candidate.sf2, sf3: None }
          _ => { prn: fresh.prn, sf1: None, sf2: None, sf3: candidate.sf3 }
        }
        (kept, None)
      }
    _ => (candidate, None)
  }
}
