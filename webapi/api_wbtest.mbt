///|
test "webapi spp_json solves and validates inputs" {
  let ok_res = spp_json(39.9042, 116.4074, 432000.0, 10.0, 0.0)
  assert_true(ok_res.has_prefix("{\"ok\":true"))
  let bad = spp_json(39.9042, 116.4074, 432000.0, 89.0, 0.0)
  assert_true(bad.has_prefix("{\"ok\":false"))
}
