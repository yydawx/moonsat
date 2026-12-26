// JS-backend strict boundary checks (link-core passes raw JS values without
// type coercion, so Number.isFinite / Number.isInteger / typeof are required).

///|
extern "js" fn js_strict_num_ffi(x : Double) -> Bool =
  #| function(x) {
  #|   return Number.isFinite(x);
  #| }

///|
fn strict_num(x : Double) -> Bool {
  js_strict_num_ffi(x)
}

///|
extern "js" fn js_strict_int_range_ffi(x : Int, lo : Int, hi : Int) -> Bool =
  #| function(x, lo, hi) {
  #|   return Number.isInteger(x) && x >= lo && x <= hi;
  #| }

///|
fn strict_int_range(x : Int, lo : Int, hi : Int) -> Bool {
  js_strict_int_range_ffi(x, lo, hi)
}

///|
extern "js" fn js_strict_string_ffi(s : String) -> Bool =
  #| function(s) {
  #|   return typeof s === "string";
  #| }

///|
fn strict_string(s : String) -> Bool {
  js_strict_string_ffi(s)
}
