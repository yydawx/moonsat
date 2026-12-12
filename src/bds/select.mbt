// Ephemeris selection: pick the broadcast message whose toe is closest to
// a query time, normalising the time difference to half a week (ICD 5-11).

///|
/// Select the message whose ephemeris reference time (toe) is closest to
/// `t_abs` (absolute BDT seconds), provided the time difference is within
/// `max_age` seconds. Returns None when the set is empty or all messages
/// are too old/far.
pub fn select_ephemeris(
  msgs : Array[D1Message],
  t_abs : Double,
  max_age : Double,
) -> D1Message? {
  let mut best : D1Message? = None
  let mut best_dt = max_age
  for m in msgs {
    let toe_abs = bdt_seconds(m.week.to_int(), m.toe_raw.to_double() * 8.0)
    let dt = wrap_tk(t_abs - toe_abs).abs()
    if dt <= best_dt {
      best_dt = dt
      best = Some(m)
    }
  }
  best
}
