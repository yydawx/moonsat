/// BDS broadcast ephemeris model and constants.
///
/// Values follow the BDS SIS ICD (B1I) and match the RTKLIB reference
/// implementation used as the conformance oracle (see vendor/rtklib_ref).

///|
pub let mu_bds : Double = 3.986004418e14

///|
pub let omge_bds : Double = 7.292115e-5

///|
pub let c_light : Double = 299792458.0

///|
/// sin(-5 deg), used by the BDS GEO special rotation (ICD / RTKLIB).
pub let sin_5 : Double = -0.0871557427476582

///|
/// cos(-5 deg), used by the BDS GEO special rotation (ICD / RTKLIB).
pub let cos_5 : Double = 0.9961946980917456

///|
pub let rtol_kepler : Double = 1.0e-12

///|
pub let max_iter_kepler : Int = 30

///|
/// Broadcast ephemeris parameters needed for orbit and clock computation.
///
/// Note: `a` is the semi-major axis in metres (not the transmitted
/// square-root field). Decode `sqrtA` from the navigation message and
/// square it before constructing this struct.
pub(all) struct Ephemeris {
  /// BDS PRN 1..63; PRN 1..5 are GEO and use the special rotation.
  prn : Int
  /// Semi-major axis (m).
  a : Double
  /// Eccentricity.
  ecc : Double
  /// Inclination at reference time (rad).
  i0 : Double
  /// Longitude of ascending node at reference time (rad).
  omega0 : Double
  /// Argument of perigee (rad).
  omega : Double
  /// Mean anomaly at reference time (rad).
  m0 : Double
  /// Mean motion correction (rad/s).
  delta_n : Double
  /// Rate of right ascension (rad/s).
  omega_dot : Double
  /// Rate of inclination (rad/s).
  i_dot : Double
  /// Amplitude of cosine harmonic correction to argument of latitude (rad).
  cuc : Double
  /// Amplitude of sine harmonic correction to argument of latitude (rad).
  cus : Double
  /// Amplitude of cosine harmonic correction to orbit radius (m).
  crc : Double
  /// Amplitude of sine harmonic correction to orbit radius (m).
  crs : Double
  /// Amplitude of cosine harmonic correction to inclination (rad).
  cic : Double
  /// Amplitude of sine harmonic correction to inclination (rad).
  cis : Double
  /// Ephemeris reference time (s), same time base as query time `t`.
  toe : Double
  /// `toe` expressed as seconds of week (s), used by the GEO rotation term.
  toes : Double
  /// Clock reference time (s).
  toc : Double
  /// Clock bias (s).
  af0 : Double
  /// Clock drift (s/s).
  af1 : Double
  /// Clock drift rate (s/s^2).
  af2 : Double
}

///|
/// Satellite state in ECEF frame at a given instant.
pub(all) struct SatelliteState {
  x : Double
  y : Double
  z : Double
  vx : Double
  vy : Double
  vz : Double
  /// Satellite clock bias (s).
  clock_bias : Double
  /// Satellite clock drift (s/s).
  clock_drift : Double
}
