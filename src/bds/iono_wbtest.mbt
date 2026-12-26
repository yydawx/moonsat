///|
fn analytic_iono() -> IonoModel {
  {
    alpha0: 1.0e-8,
    alpha1: 0.0,
    alpha2: 0.0,
    alpha3: 0.0,
    beta0: 100000.0,
    beta1: 0.0,
    beta2: 0.0,
    beta3: 0.0,
  }
}

///|
test "iono slant delay matches ICD reference values" {
  let lat = deg(39.9042)
  let lon = deg(116.4074)
  let d1 = iono_slant_delay(analytic_iono(), lat=lat, lon=lon, az=deg(45.0), el=deg(30.0), t_sow=302400.0)
  if (d1 - 1.201838734950994e-08).abs() > 1.0e-17 {
    fail("reference vector 1 mismatch: \{d1}")
  }
  let d2 = iono_slant_delay(analytic_iono(), lat=lat, lon=lon, az=deg(120.0), el=deg(70.0), t_sow=259200.0)
  if (d2 - 7.163845274251192e-09).abs() > 1.0e-17 {
    fail("reference vector 2 mismatch: \{d2}")
  }
}

///|
test "iono model clamps A2 and A4 per ICD" {
  let lat = deg(39.9042)
  let lon = deg(116.4074)
  // negative amplitude is clamped to zero
  let neg : IonoModel = {
    alpha0: -1.0e-8, alpha1: 0.0, alpha2: 0.0, alpha3: 0.0,
    beta0: 100000.0, beta1: 0.0, beta2: 0.0, beta3: 0.0,
  }
  let dn = iono_slant_delay(neg, lat=lat, lon=lon, az=deg(45.0), el=deg(30.0), t_sow=302400.0)
  if (dn - 8.690940901669911e-09).abs() > 1.0e-17 {
    fail("A2 clamp mismatch: \{dn}")
  }
  // period below 72000 and above 172800 are clamped
  let low : IonoModel = {
    alpha0: 1.0e-8, alpha1: 0.0, alpha2: 0.0, alpha3: 0.0,
    beta0: 1000.0, beta1: 0.0, beta2: 0.0, beta3: 0.0,
  }
  let dl = iono_slant_delay(low, lat=lat, lon=lon, az=deg(45.0), el=deg(30.0), t_sow=302400.0)
  if (dl - 8.690940901669911e-09).abs() > 1.0e-17 {
    fail("A4 lower clamp mismatch: \{dl}")
  }
  let high : IonoModel = {
    alpha0: 1.0e-8, alpha1: 0.0, alpha2: 0.0, alpha3: 0.0,
    beta0: 300000.0, beta1: 0.0, beta2: 0.0, beta3: 0.0,
  }
  let dh = iono_slant_delay(high, lat=lat, lon=lon, az=deg(45.0), el=deg(30.0), t_sow=302400.0)
  if (dh - 2.083146160188591e-08).abs() > 1.0e-17 {
    fail("A4 upper clamp mismatch: \{dh}")
  }
}

///|
test "iono model scales D1 coefficients" {
  let msg = sample_d1()
  let m = IonoModel::from_d1(msg)
  if (m.alpha0 - (-12.0 * 9.313225746154785e-10)).abs() > 1.0e-25 {
    fail("alpha0 scaling wrong: \{m.alpha0}")
  }
  if (m.beta3 - (-6.0 * 65536.0)).abs() > 1.0e-9 {
    fail("beta3 scaling wrong: \{m.beta3}")
  }
  // physical sanity: delay is finite and positive for an arbitrary geometry
  let d = iono_slant_delay(m, lat=deg(30.0), lon=deg(120.0), az=deg(10.0), el=deg(45.0), t_sow=100000.0)
  if !(d > 0.0 && d < 1.0e-6) {
    fail("unexpected delay magnitude: \{d}")
  }
}
