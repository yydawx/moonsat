// Klobuchar-type ionospheric delay model for B1I single-frequency users
// (BDS ICD 5.2.4.7).
//
// Angles are radians unless noted. Coefficients carry the ICD table 5-5
// scale factors (alpha_n in s/pi^n, beta_n in s/pi^n).

///|
pub(all) struct IonoModel {
  alpha0 : Double
  alpha1 : Double
  alpha2 : Double
  alpha3 : Double
  beta0 : Double
  beta1 : Double
  beta2 : Double
  beta3 : Double
}

///|
/// Build the physical-unit model from decoded D1 ionosphere coefficients
/// (subframe 1 fields alpha0..3, beta0..3).
pub fn IonoModel::from_d1(msg : D1Message) -> IonoModel {
  {
    alpha0: msg.alpha0.to_double() * 9.313225746154785e-10, // 2^-30 s
    alpha1: msg.alpha1.to_double() * 7.450580596923828e-9, // 2^-27 s/pi
    alpha2: msg.alpha2.to_double() * 5.960464477539063e-8, // 2^-24 s/pi^2
    alpha3: msg.alpha3.to_double() * 5.960464477539063e-8, // 2^-24 s/pi^3
    beta0: msg.beta0.to_double() * 2048.0, // 2^11 s
    beta1: msg.beta1.to_double() * 16384.0, // 2^14 s/pi
    beta2: msg.beta2.to_double() * 65536.0, // 2^16 s/pi^2
    beta3: msg.beta3.to_double() * 65536.0, // 2^16 s/pi^3
  }
}

///|
/// B1I ionospheric delay along the receiver-to-satellite path (seconds).
///
/// Labeled arguments prevent swapping consecutive angle/time Doubles:
/// `lat`/`lon` user geodetic latitude/longitude (rad); `az`/`el` satellite
/// azimuth/elevation (rad); `t_sow` reception time as BDT seconds of week.
pub fn iono_slant_delay(
  model : IonoModel,
  lat~ : Double,
  lon~ : Double,
  az~ : Double,
  el~ : Double,
  t_sow~ : Double,
) -> Double {
  let ratio = 6378000.0 / (6378000.0 + 375000.0) * @math.cos(el)
  let psi = dpi / 2.0 - el - @math.asin(ratio)
  let phi_m = @math.asin(
    @math.sin(lat) * @math.cos(psi) + @math.cos(lat) * @math.sin(psi) * @math.cos(az),
  )
  let lam_m = lon + @math.asin(@math.sin(psi) * @math.sin(az) / @math.cos(phi_m))
  let x = (phi_m / dpi).abs()
  let a2 = model.alpha0 + x * (model.alpha1 + x * (model.alpha2 + x * model.alpha3))
  let amp = if a2 < 0.0 { 0.0 } else { a2 }
  let a4_raw = model.beta0 + x * (model.beta1 + x * (model.beta2 + x * model.beta3))
  let per = if a4_raw >= 172800.0 {
    172800.0
  } else if a4_raw < 72000.0 {
    72000.0
  } else {
    a4_raw
  }
  let tt_raw = t_sow + lam_m * (43200.0 / dpi)
  let tt = tt_raw - 86400.0 * (tt_raw / 86400.0).floor()
  let iz = if (tt - 50400.0).abs() < per / 4.0 {
    5.0e-9 + amp * @math.cos(2.0 * dpi * (tt - 50400.0) / per)
  } else {
    5.0e-9
  }
  iz / (1.0 - ratio * ratio).sqrt()
}
