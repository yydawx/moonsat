// Pure MoonBit counterparts for non-JS targets (typed callers guarantee
// value types; still guard NaN/Infinity values).

///|
fn strict_num(x : Double) -> Bool {
  !x.is_nan() && !x.is_inf()
}

///|
fn strict_int_range(x : Int, lo : Int, hi : Int) -> Bool {
  x >= lo && x <= hi
}

///|
fn strict_string(_s : String) -> Bool {
  true
}
