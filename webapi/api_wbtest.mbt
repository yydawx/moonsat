///|
test "webapi spp_json solves and validates inputs" {
  let ok_res = spp_json(39.9042, 116.4074, 432000.0, 10.0, 0.0)
  assert_true(ok_res.has_prefix("{\"ok\":true"))
  let bad = spp_json(39.9042, 116.4074, 432000.0, 89.0, 0.0)
  assert_true(bad.has_prefix("{\"ok\":false"))
}

///|
test "webapi live scene and series JSON expose real positions and meta" {
  let sc = scene_json(432000.0, 39.9042, 116.4074, 3600.0, 12, 5.0)
  assert_true(sc.has_prefix("{\"ok\":true"))
  assert_true(sc.contains("\"gdop\":1.48"))
  let fs = frame_series_json(432000.0, 39.9042, 116.4074, 5.0)
  assert_true(fs.has_prefix("{\"ok\":true"))
  assert_true(fs.contains("\"week\":1093"))
  // invalid text must be rejected and keep previous records intact
  assert_eq(set_rinex_text("not a rinex file"), -1)
  let sc2 = scene_json(432000.0, 39.9042, 116.4074, 3600.0, 12, 5.0)
  assert_true(sc2.contains("\"gdop\":1.48"))
}
