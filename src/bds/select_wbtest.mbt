///|
test "selector prefers the closest toe" {
  let base = sample_d1()
  let a = base.with_ephemeris_time(900L, 70000L) // toe = 560000 s
  let b = base.with_ephemeris_time(900L, 71000L) // toe = 568000 s
  let msgs = [a, b]
  let near_a = bdt_seconds(900, 561000.0)
  match select_ephemeris(msgs, near_a, 7200.0) {
    Some(m) =>
      if m.toe_raw != 70000L {
        fail("expected message A")
      }
    None => fail("no selection near A")
  }
  let near_b = bdt_seconds(900, 567000.0)
  match select_ephemeris(msgs, near_b, 7200.0) {
    Some(m) =>
      if m.toe_raw != 71000L {
        fail("expected message B")
      }
    None => fail("no selection near B")
  }
}

///|
test "selector normalises across the week boundary" {
  let base = sample_d1()
  // toe at the very end of week 900.
  let late = base.with_ephemeris_time(900L, 75300L) // toe = 602400 s
  let t = bdt_seconds(901, 3000.0)
  match select_ephemeris([late], t, 86400.0) {
    Some(_) => ()
    None => fail("week-boundary selection failed")
  }
  // toe at the very start of week 900, query just before the boundary.
  let early = base.with_ephemeris_time(900L, 0L) // toe = 0 s
  let t2 = bdt_seconds(899, 604000.0)
  match select_ephemeris([early], t2, 86400.0) {
    Some(_) => ()
    None => fail("pre-boundary selection failed")
  }
}

///|
test "selector rejects messages outside max_age" {
  let base = sample_d1()
  let a = base.with_ephemeris_time(900L, 70000L)
  match select_ephemeris([a], bdt_seconds(900, 0.0), 3600.0) {
    Some(_) => fail("stale message selected")
    None => ()
  }
}
