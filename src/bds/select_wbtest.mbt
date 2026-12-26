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

///|
test "selector can exclude unhealthy satellites" {
  let base = sample_d1().with_ephemeris_time(900L, 70000L) // toe = 560000 s
  let bad_src = base.with_ephemeris_time(900L, 71000L) // toe = 568000 s
  let (b1, b2, b3) = encode_d1(bad_src)
  let n1 = match normalize_subframe(b1) {
    Ok(v) => v
    Err(_) => fail("sf1 normalization failed")
  }
  n1.set(43, !n1.get(43)) // flip SatH1 in data order, then re-seal
  seal_subframe(n1)
  let bad = match decode_d1(n1, b2, b3, 11) {
    Ok(m) => m
    Err(e) => fail("unhealthy frame decode failed: " + e.to_text())
  }
  if bad.is_healthy() {
    fail("SatH1 flip not reflected in is_healthy")
  }
  if bad.toe_raw != 71000L || bad.week != 900L {
    fail("unhealthy frame lost its ephemeris fields")
  }
  let t = bdt_seconds(900, 567000.0) // closer to bad (568000) than good (560000)
  match select_ephemeris_ex([base, bad], t, 7200.0) {
    Some(m) =>
      if m.toe_raw != 71000L {
        fail("default healthy_only=false should keep the closest message")
      }
    None => fail("no selection with filter off")
  }
  match select_ephemeris_ex([base, bad], t, 7200.0, healthy_only=true) {
    Some(m) =>
      if m.toe_raw != 70000L {
        fail("healthy filter on picked an unhealthy message")
      }
    None => fail("no healthy selection")
  }
  match select_ephemeris_ex([bad], t, 7200.0, healthy_only=true) {
    Some(_) => fail("unhealthy-only set selected a message")
    None => ()
  }
}
