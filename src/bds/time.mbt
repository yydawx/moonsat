// BDT time helpers.
//
// BDS time is organised as a week number (WN) plus seconds of week (SOW).
// The ICD (table 5-11 footnote) requires the time difference used for orbit
// computation to be normalised to half a week: tk > 302400 s loses one week,
// tk < -302400 s gains one week.

///|
pub let secs_per_week : Double = 604800.0

///|
pub let half_week : Double = 302400.0

///|
/// Absolute BDT seconds from week number and seconds of week.
pub fn bdt_seconds(week : Int, sow : Double) -> Double {
  week.to_double() * secs_per_week + sow
}

///|
/// Split absolute BDT seconds into (week, seconds of week).
pub fn bdt_split(t : Double) -> (Int, Double) {
  let w = (t / secs_per_week).floor()
  let sow = t - w * secs_per_week
  (w.to_int(), sow)
}

///|
/// Normalise a time difference modulo one week to (-half_week, half_week]
/// (ICD table 5-11 half-week normalisation). Handles arbitrary week offsets,
/// so a query time in SOW or absolute BDT seconds can both pair with a SOW toe.
pub fn wrap_tk(tk : Double) -> Double {
  let r = tk - secs_per_week * (tk / secs_per_week).floor()
  if r > half_week {
    r - secs_per_week
  } else {
    r
  }
}
