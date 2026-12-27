///|
fn bridge_sample_hex() -> String {
  let msg : @bds.D1Message = {
    prn: 11,
    week: 900L,
    sow: 302400L,
    urai: 3L,
    sath1: false,
    aodc: 7L,
    aode: 9L,
    toc_raw: 30240L,
    af0_raw: 12345L,
    af1_raw: -67L,
    af2_raw: -3L,
    tgd1_raw: -25L,
    tgd2_raw: 7L,
    alpha0: -12L,
    alpha1: 34L,
    alpha2: -56L,
    alpha3: 78L,
    beta0: 90L,
    beta1: -123L,
    beta2: 45L,
    beta3: -6L,
    delta_n_raw: 1000L,
    cuc_raw: -1234L,
    cus_raw: 2345L,
    crc_raw: 1500L,
    crs_raw: -1600L,
    cic_raw: -2200L,
    cis_raw: 3300L,
    m0_raw: 123456789L,
    omega0_raw: -234567890L,
    i0_raw: 987654321L,
    omega_raw: -345678901L,
    omega_dot_raw: -2670000L,
    idot_raw: -150L,
    sqrt_a_raw: 2702145997L,
    ecc_raw: 1717987L,
    toe_raw: 30239L,
  }
  let (a, b, c) = @bds.encode_d1(msg)
  a.to_hex() + b.to_hex() + c.to_hex()
}

///|
test "webapi spp_json solves and validates inputs" {
  let ok_res = spp_json(39.9042, 116.4074, 432000.0, 10.0, 0.0)
  assert_true(ok_res.has_prefix("{\"ok\":true"))
  assert_true(!ok_res.contains("\"iono\":null") && !ok_res.contains("\"noIono\":null"))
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
  assert_true(fs.contains("\"toeMinAbs\":661478400"))
  // invalid text must be rejected and keep previous records intact
  assert_eq(set_rinex_text("not a rinex file"), -1)
  let sc2 = scene_json(432000.0, 39.9042, 116.4074, 3600.0, 12, 5.0)
  assert_true(sc2.contains("\"gdop\":1.48"))
}

///|
test "webapi decode_json/track_json take explicit PRN for GEO and non-GEO models" {
  let hex = bridge_sample_hex()
  let d_geo = decode_json(hex, 1)
  assert_true(d_geo.has_prefix("{\"ok\":true"))
  assert_true(d_geo.contains("\"prn\":1"))
  assert_true(d_geo.contains("\"orbitClass\":\"GEO\""))
  let d_meo = decode_json(hex, 11)
  assert_true(d_meo.contains("\"prn\":11"))
  assert_true(d_meo != d_geo)
  assert_true(!decode_json(hex, 0).has_prefix("{\"ok\":true"))
  assert_true(!decode_json(hex, 64).has_prefix("{\"ok\":true"))
  assert_true(!decode_json("zz", 11).has_prefix("{\"ok\":true"))
  let t_geo = track_json(hex, 1)
  assert_true(t_geo.has_prefix("{\"ok\":true"))
  assert_true(t_geo.contains("\"prn\":1"))
  assert_true(track_json(hex, 11) != t_geo)
}

///|
test "webapi bridges reject NaN/Inf inputs with ok:false" {
  let one = 39.9 / 39.9
  let inf_v = (one * 1.0e308) * 1.0e308
  let nan_v = inf_v - inf_v
  assert_true(spp_json(nan_v, 116.4, 432000.0, 10.0, 0.0).has_prefix("{\"ok\":false"))
  assert_true(spp_json(39.9, 116.4, nan_v, 10.0, 0.0).has_prefix("{\"ok\":false"))
  assert_true(spp_json(39.9, 116.4, 432000.0, 10.0, inf_v).has_prefix("{\"ok\":false"))
  assert_true(scene_json(nan_v, 39.9, 116.4, 3600.0, 4, 5.0).has_prefix("{\"ok\":false"))
  assert_true(scene_json(432000.0, 39.9, 116.4, 3600.0, -1, 5.0).has_prefix("{\"ok\":false"))
  assert_true(scene_json(432000.0, nan_v, 116.4, 3600.0, 4, 5.0).has_prefix("{\"ok\":false"))
  assert_true(frame_series_json(nan_v, 39.9, 116.4, 5.0).has_prefix("{\"ok\":false"))
  // Out-of-range trail_n and trail_span are clamped/rejected safely.
  let big_trail = scene_json(432000.0, 39.9, 116.4, 3600.0, 100000, 5.0)
  assert_true(big_trail.has_prefix("{\"ok\":true"))
}

///|
test "webapi set_rinex_text deduplicates by PRN and restores default cleanly" {
  let full = @bds.sample_rinex_text()
  let lines = full.split("\n").to_array()
  let first_rec : Array[String] = []
  let mut found = false
  for l in lines {
    let s = l.to_owned()
    if s.has_prefix("C") && !found {
      found = true
    }
    if found && first_rec.length() < 8 {
      first_rec.push(s)
    }
  }
  assert_eq(first_rec.length(), 8)
  let hdr_lines : Array[String] = []
  for l in lines {
    let s = l.to_owned()
    hdr_lines.push(s)
    if s.contains("END OF HEADER") {
      break
    }
  }
  let two_same = hdr_lines.join("\n") + "\n" + first_rec.join("\n") + "\n" + first_rec.join("\n") + "\n"
  let n_dedup = set_rinex_text(two_same)
  let sc_one = scene_json(432000.0, 39.9042, 116.4074, 3600.0, 4, 5.0)
  // Restore bundled sample before asserting so other tests never see temp state.
  let n_restore = set_rinex_text(full)
  assert_eq(n_dedup, 1)
  assert_true(sc_one.has_prefix("{\"ok\":true"))
  assert_eq(n_restore, 37)
  let sc_after = scene_json(432000.0, 39.9042, 116.4074, 3600.0, 12, 5.0)
  assert_true(sc_after.contains("\"gdop\":1.48"))
}

///|
test "webapi negative paths cover short/bad hex, track errors and null SPP branch" {
  let short_track = track_json("ab", 11)
  assert_true(short_track.has_prefix("{\"ok\":false"))
  assert_true(track_json("zz", 11).has_prefix("{\"ok\":false"))
  assert_true(track_json(bridge_sample_hex(), 0).has_prefix("{\"ok\":false"))
  let short_decode = decode_json("abcd", 11)
  assert_true(short_decode.has_prefix("{\"ok\":false"))
  assert_true(short_decode.contains("expected 900 bits"))
  let sb = StringBuilder()
  for _ in 0..<225 {
    sb.write_string("0")
  }
  let zero_frame = decode_json(sb.to_string(), 11)
  assert_true(zero_frame.has_prefix("{\"ok\":false"))
  let inf_v = (1.0 * 1.0e308) * 1.0e308
  assert_eq(f(inf_v, 3), "null")
  assert_eq(f(inf_v - inf_v, 4), "null")
  let null_branch = spp_branch(
    [],
    [],
    432000.0,
    None,
    10.0,
    { x: 1.0, y: 2.0, z: 3.0 },
    { lat: 0.0, lon: 0.0, height: 0.0 },
  )
  assert_eq(null_branch, "null")
}
