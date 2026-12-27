function _M0TPB5ArrayGORP46yydawx7moonsat3src3bds9IonoModelE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0TP46yydawx7moonsat3src3bds8PosClock(param0, param1, param2, param3) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
  this.dts = param3;
}
function _M0DTP46yydawx7moonsat3src3bds7D1Error9BadLength(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds7D1Error9BadLength.prototype.$tag = 0;
function _M0DTP46yydawx7moonsat3src3bds7D1Error11BadPreamble() {}
_M0DTP46yydawx7moonsat3src3bds7D1Error11BadPreamble.prototype.$tag = 1;
var _M0DTP46yydawx7moonsat3src3bds7D1Error11BadPreamble__ = new _M0DTP46yydawx7moonsat3src3bds7D1Error11BadPreamble();
function _M0DTP46yydawx7moonsat3src3bds7D1Error13BadSubframeId(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds7D1Error13BadSubframeId.prototype.$tag = 2;
function _M0DTP46yydawx7moonsat3src3bds7D1Error16BchUncorrectable(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds7D1Error16BchUncorrectable.prototype.$tag = 3;
function _M0DTP46yydawx7moonsat3src3bds7D1Error14BadAlmanacPage(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds7D1Error14BadAlmanacPage.prototype.$tag = 4;
function _M0DTP46yydawx7moonsat3src3bds7D1Error10BadUtcPage(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds7D1Error10BadUtcPage.prototype.$tag = 5;
function _M0DTP46yydawx7moonsat3src3bds7D1Error9BadD2Page(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds7D1Error9BadD2Page.prototype.$tag = 6;
function _M0DTP46yydawx7moonsat3src3bds7D1Error8BadField(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds7D1Error8BadField.prototype.$tag = 7;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE2Ok.prototype.$tag = 1;
function _M0TP46yydawx7moonsat3src3bds8Geodetic(param0, param1, param2) {
  this.lat = param0;
  this.lon = param1;
  this.height = param2;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE2Ok.prototype.$tag = 1;
function _M0DTP46yydawx7moonsat3src3bds10RinexError11NoHeaderEnd() {}
_M0DTP46yydawx7moonsat3src3bds10RinexError11NoHeaderEnd.prototype.$tag = 0;
var _M0DTP46yydawx7moonsat3src3bds10RinexError11NoHeaderEnd__ = new _M0DTP46yydawx7moonsat3src3bds10RinexError11NoHeaderEnd();
function _M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord.prototype.$tag = 1;
function _M0DTP46yydawx7moonsat3src3bds10RinexError9BadNumber(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds10RinexError9BadNumber.prototype.$tag = 2;
function _M0DTP46yydawx7moonsat3src3bds10RinexError16BadSemiMajorAxis(param0) {
  this._0 = param0;
}
_M0DTP46yydawx7moonsat3src3bds10RinexError16BadSemiMajorAxis.prototype.$tag = 3;
function _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE2Ok.prototype.$tag = 1;
var _M0FP36yydawx7moonsat6webapi20js__strict__num__ffi = function(x) {
   return Number.isFinite(x);
 };
var _M0FP36yydawx7moonsat6webapi27js__strict__int__range__ffi = function(x, lo, hi) {
   return Number.isInteger(x) && x >= lo && x <= hi;
 };
var _M0FP36yydawx7moonsat6webapi23js__strict__string__ffi = function(s) {
   return typeof s === "string";
 };
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TP46yydawx7moonsat3src3bds4Ecef(param0, param1, param2) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
}
function _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB5ArrayGRP46yydawx7moonsat3src3bds6SatObsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP46yydawx7moonsat3src3bds9EphemerisE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP46yydawx7moonsat3src3bds6SatObs(param0, param1, param2) {
  this.prn = param0;
  this.pr = param1;
  this.tgd = param2;
}
function _M0TPB5ArrayGRP46yydawx7moonsat3src3bds4EcefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP46yydawx7moonsat3src3bds3Enu(param0, param1, param2) {
  this.e = param0;
  this.n = param1;
  this.u = param2;
}
function _M0TP46yydawx7moonsat3src3bds3Dop(param0, param1, param2, param3, param4) {
  this.gdop = param0;
  this.pdop = param1;
  this.hdop = param2;
  this.vdop = param3;
  this.tdop = param4;
}
function _M0TP46yydawx7moonsat3src3bds9LookAngle(param0, param1, param2) {
  this.az = param0;
  this.el = param1;
  this.range = param2;
}
function _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8GeodeticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE2Ok.prototype.$tag = 1;
function _M0TP46yydawx7moonsat3src3bds14SubframeHeader(param0, param1) {
  this.id = param0;
  this.sow = param1;
}
function _M0TP46yydawx7moonsat3src3bds6BitVec(param0) {
  this.bits = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TP46yydawx7moonsat3src3bds14SatelliteState(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
  this.vx = param3;
  this.vy = param4;
  this.vz = param5;
  this.clock_bias = param6;
  this.clock_drift = param7;
}
function _M0TPB5ArrayGRP46yydawx7moonsat3src3bds6SppSatE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP46yydawx7moonsat3src3bds6SppSat(param0, param1, param2) {
  this.eph = param0;
  this.tgd = param1;
  this.pr = param2;
}
function _M0TP46yydawx7moonsat3src3bds9SppResult(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
  this.lat = param3;
  this.lon = param4;
  this.height = param5;
  this.clock_bias = param6;
  this.iterations = param7;
  this.used = param8;
  this.rms = param9;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPB6ResultGiRP46yydawx7moonsat3src3bds10RinexErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGiRP46yydawx7moonsat3src3bds10RinexErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGiRP46yydawx7moonsat3src3bds10RinexErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGiRP46yydawx7moonsat3src3bds10RinexErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP46yydawx7moonsat3src3bds9Ephemeris(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
  this.prn = param0;
  this.a = param1;
  this.ecc = param2;
  this.i0 = param3;
  this.omega0 = param4;
  this.omega = param5;
  this.m0 = param6;
  this.delta_n = param7;
  this.omega_dot = param8;
  this.i_dot = param9;
  this.cuc = param10;
  this.cus = param11;
  this.crc = param12;
  this.crs = param13;
  this.cic = param14;
  this.cis = param15;
  this.toe = param16;
  this.toes = param17;
  this.toc = param18;
  this.af0 = param19;
  this.af1 = param20;
  this.af2 = param21;
}
function _M0TP46yydawx7moonsat3src3bds8RinexNav(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.prn = param0;
  this.week = param1;
  this.toc = param2;
  this.eph = param3;
  this.ura = param4;
  this.healthy = param5;
  this.tgd1 = param6;
  this.tgd2 = param7;
  this.aode = param8;
  this.aodc = param9;
}
function _M0TPB5ArrayGUsRPB5ArrayGdEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP46yydawx7moonsat3src3bds9IonoModel(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.alpha0 = param0;
  this.alpha1 = param1;
  this.alpha2 = param2;
  this.alpha3 = param3;
  this.beta0 = param4;
  this.beta1 = param5;
  this.beta2 = param6;
  this.beta3 = param7;
}
function _M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf1RP46yydawx7moonsat3src3bds7D1ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf1RP46yydawx7moonsat3src3bds7D1ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf1RP46yydawx7moonsat3src3bds7D1ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf1RP46yydawx7moonsat3src3bds7D1ErrorE2Ok.prototype.$tag = 1;
function _M0TP46yydawx7moonsat3src3bds3Sf1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this.sow = param0;
  this.sath1 = param1;
  this.aodc = param2;
  this.urai = param3;
  this.week = param4;
  this.toc_raw = param5;
  this.tgd1_raw = param6;
  this.tgd2_raw = param7;
  this.alpha0 = param8;
  this.alpha1 = param9;
  this.alpha2 = param10;
  this.alpha3 = param11;
  this.beta0 = param12;
  this.beta1 = param13;
  this.beta2 = param14;
  this.beta3 = param15;
  this.af2_raw = param16;
  this.af0_raw = param17;
  this.af1_raw = param18;
  this.aode = param19;
}
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf2RP46yydawx7moonsat3src3bds7D1ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf2RP46yydawx7moonsat3src3bds7D1ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf2RP46yydawx7moonsat3src3bds7D1ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf2RP46yydawx7moonsat3src3bds7D1ErrorE2Ok.prototype.$tag = 1;
function _M0TP46yydawx7moonsat3src3bds3Sf2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.sow = param0;
  this.delta_n_raw = param1;
  this.cuc_raw = param2;
  this.m0_raw = param3;
  this.ecc_raw = param4;
  this.cus_raw = param5;
  this.crc_raw = param6;
  this.crs_raw = param7;
  this.sqrt_a_raw = param8;
  this.toe_hi = param9;
}
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf3RP46yydawx7moonsat3src3bds7D1ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf3RP46yydawx7moonsat3src3bds7D1ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf3RP46yydawx7moonsat3src3bds7D1ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf3RP46yydawx7moonsat3src3bds7D1ErrorE2Ok.prototype.$tag = 1;
function _M0TP46yydawx7moonsat3src3bds3Sf3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.sow = param0;
  this.toe_lo = param1;
  this.i0_raw = param2;
  this.cic_raw = param3;
  this.omega_dot_raw = param4;
  this.cis_raw = param5;
  this.idot_raw = param6;
  this.omega0_raw = param7;
  this.omega_raw = param8;
}
function _M0TP46yydawx7moonsat3src3bds9D1Message(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35, param36) {
  this.prn = param0;
  this.week = param1;
  this.sow = param2;
  this.urai = param3;
  this.sath1 = param4;
  this.aodc = param5;
  this.aode = param6;
  this.toc_raw = param7;
  this.af0_raw = param8;
  this.af1_raw = param9;
  this.af2_raw = param10;
  this.tgd1_raw = param11;
  this.tgd2_raw = param12;
  this.alpha0 = param13;
  this.alpha1 = param14;
  this.alpha2 = param15;
  this.alpha3 = param16;
  this.beta0 = param17;
  this.beta1 = param18;
  this.beta2 = param19;
  this.beta3 = param20;
  this.delta_n_raw = param21;
  this.cuc_raw = param22;
  this.cus_raw = param23;
  this.crc_raw = param24;
  this.crs_raw = param25;
  this.cic_raw = param26;
  this.cis_raw = param27;
  this.m0_raw = param28;
  this.omega0_raw = param29;
  this.i0_raw = param30;
  this.omega_raw = param31;
  this.omega_dot_raw = param32;
  this.idot_raw = param33;
  this.sqrt_a_raw = param34;
  this.ecc_raw = param35;
  this.toe_raw = param36;
}
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE2Ok.prototype.$tag = 1;
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGlRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0DTPC16result6ResultGlRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP36yydawx7moonsat6webapi7g__iono = new _M0TPB5ArrayGORP46yydawx7moonsat3src3bds9IonoModelE([], 0);
var _M0FP36yydawx7moonsat6webapi7g__recs = new _M0TPB5ArrayGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE([], 0);
var _M0FP46yydawx7moonsat3src3bds3dpi = 3.14159265358979312;
var _M0FP46yydawx7moonsat3src3bds8c__light = 299792458;
var _M0FP46yydawx7moonsat3src3bds9omge__bds = 7.292115e-05;
var _M0FP46yydawx7moonsat3src3bds8p__fraidN5tupleS268 = { _0: 16, _1: 3 };
var _M0FP46yydawx7moonsat3src3bds8p__fraid = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__fraidN5tupleS268], 1);
var _M0FP46yydawx7moonsat3src3bds6p__preN5tupleS269 = { _0: 1, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds6p__pre = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__preN5tupleS269], 1);
var _M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS270 = { _0: 19, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS271 = { _0: 31, _1: 12 };
var _M0FP46yydawx7moonsat3src3bds6p__sow = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS270, _M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS271], 2);
var _M0FP46yydawx7moonsat3src3bds8cw1__pos = new _M0TPB5ArrayGiE([1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29], 15);
var _M0FP46yydawx7moonsat3src3bds8cw2__pos = new _M0TPB5ArrayGiE([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30], 15);
var _M0FP46yydawx7moonsat3src3bds14word1__cw__pos = new _M0TPB5ArrayGiE([16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], 15);
var _M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS272 = { _0: 226, _1: 7 };
var _M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS273 = { _0: 241, _1: 17 };
var _M0FP46yydawx7moonsat3src3bds5p__a0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS272, _M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS273], 2);
var _M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS274 = { _0: 258, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS275 = { _0: 271, _1: 17 };
var _M0FP46yydawx7moonsat3src3bds5p__a1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS274, _M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS275], 2);
var _M0FP46yydawx7moonsat3src3bds5p__a2N5tupleS276 = { _0: 215, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds5p__a2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__a2N5tupleS276], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha0N5tupleS277 = { _0: 127, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha0N5tupleS277], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha1N5tupleS278 = { _0: 135, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha1N5tupleS278], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha2N5tupleS279 = { _0: 151, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha2N5tupleS279], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha3N5tupleS280 = { _0: 159, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha3 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha3N5tupleS280], 1);
var _M0FP46yydawx7moonsat3src3bds7p__aodcN5tupleS281 = { _0: 44, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds7p__aodc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__aodcN5tupleS281], 1);
var _M0FP46yydawx7moonsat3src3bds7p__aodeN5tupleS282 = { _0: 288, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds7p__aode = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__aodeN5tupleS282], 1);
var _M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS283 = { _0: 167, _1: 6 };
var _M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS284 = { _0: 181, _1: 2 };
var _M0FP46yydawx7moonsat3src3bds8p__beta0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS283, _M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS284], 2);
var _M0FP46yydawx7moonsat3src3bds8p__beta1N5tupleS285 = { _0: 183, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds8p__beta1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta1N5tupleS285], 1);
var _M0FP46yydawx7moonsat3src3bds8p__beta2N5tupleS286 = { _0: 191, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds8p__beta2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta2N5tupleS286], 1);
var _M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS287 = { _0: 199, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS288 = { _0: 211, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds8p__beta3 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS287, _M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS288], 2);
var _M0FP46yydawx7moonsat3src3bds8p__sath1N5tupleS289 = { _0: 43, _1: 1 };
var _M0FP46yydawx7moonsat3src3bds8p__sath1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__sath1N5tupleS289], 1);
var _M0FP46yydawx7moonsat3src3bds7p__tgd1N5tupleS290 = { _0: 99, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds7p__tgd1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__tgd1N5tupleS290], 1);
var _M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS291 = { _0: 109, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS292 = { _0: 121, _1: 6 };
var _M0FP46yydawx7moonsat3src3bds7p__tgd2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS291, _M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS292], 2);
var _M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS293 = { _0: 74, _1: 9 };
var _M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS294 = { _0: 91, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds6p__toc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS293, _M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS294], 2);
var _M0FP46yydawx7moonsat3src3bds7p__uraiN5tupleS295 = { _0: 49, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds7p__urai = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__uraiN5tupleS295], 1);
var _M0FP46yydawx7moonsat3src3bds5p__wnN5tupleS296 = { _0: 61, _1: 13 };
var _M0FP46yydawx7moonsat3src3bds5p__wn = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__wnN5tupleS296], 1);
var _M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS297 = { _0: 199, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS298 = { _0: 211, _1: 14 };
var _M0FP46yydawx7moonsat3src3bds6p__crc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS297, _M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS298], 2);
var _M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS299 = { _0: 225, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS300 = { _0: 241, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds6p__crs = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS299, _M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS300], 2);
var _M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS301 = { _0: 67, _1: 16 };
var _M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS302 = { _0: 91, _1: 2 };
var _M0FP46yydawx7moonsat3src3bds6p__cuc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS301, _M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS302], 2);
var _M0FP46yydawx7moonsat3src3bds6p__cusN5tupleS303 = { _0: 181, _1: 18 };
var _M0FP46yydawx7moonsat3src3bds6p__cus = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cusN5tupleS303], 1);
var _M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS304 = { _0: 43, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS305 = { _0: 61, _1: 6 };
var _M0FP46yydawx7moonsat3src3bds11p__delta__n = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS304, _M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS305], 2);
var _M0FP46yydawx7moonsat3src3bds4p__eN5tupleS306 = { _0: 133, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds4p__eN5tupleS307 = { _0: 151, _1: 22 };
var _M0FP46yydawx7moonsat3src3bds4p__e = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds4p__eN5tupleS306, _M0FP46yydawx7moonsat3src3bds4p__eN5tupleS307], 2);
var _M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS308 = { _0: 93, _1: 20 };
var _M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS309 = { _0: 121, _1: 12 };
var _M0FP46yydawx7moonsat3src3bds5p__m0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS308, _M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS309], 2);
var _M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS310 = { _0: 251, _1: 12 };
var _M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS311 = { _0: 271, _1: 20 };
var _M0FP46yydawx7moonsat3src3bds10p__sqrt__a = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS310, _M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS311], 2);
var _M0FP46yydawx7moonsat3src3bds10p__toe__hiN5tupleS312 = { _0: 291, _1: 2 };
var _M0FP46yydawx7moonsat3src3bds10p__toe__hi = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds10p__toe__hiN5tupleS312], 1);
var _M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS313 = { _0: 106, _1: 7 };
var _M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS314 = { _0: 121, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds6p__cic = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS313, _M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS314], 2);
var _M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS315 = { _0: 164, _1: 9 };
var _M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS316 = { _0: 181, _1: 9 };
var _M0FP46yydawx7moonsat3src3bds6p__cis = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS315, _M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS316], 2);
var _M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS317 = { _0: 66, _1: 17 };
var _M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS318 = { _0: 91, _1: 15 };
var _M0FP46yydawx7moonsat3src3bds5p__i0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS317, _M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS318], 2);
var _M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS319 = { _0: 190, _1: 13 };
var _M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS320 = { _0: 211, _1: 1 };
var _M0FP46yydawx7moonsat3src3bds7p__idot = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS319, _M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS320], 2);
var _M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS321 = { _0: 252, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS322 = { _0: 271, _1: 21 };
var _M0FP46yydawx7moonsat3src3bds8p__omega = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS321, _M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS322], 2);
var _M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS323 = { _0: 212, _1: 21 };
var _M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS324 = { _0: 241, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds9p__omega0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS323, _M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS324], 2);
var _M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS325 = { _0: 132, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS326 = { _0: 151, _1: 13 };
var _M0FP46yydawx7moonsat3src3bds13p__omega__dot = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS325, _M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS326], 2);
var _M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS327 = { _0: 43, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS328 = { _0: 61, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds10p__toe__lo = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS327, _M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS328], 2);
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS1504 = 4294967295n;
var _M0MPB4Iter4nextN6constrS1538GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS1539GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS1546GcE = 0;
var _M0MPB4Iter4nextN6constrS1547GcE = 0;
var _M0MPB4Iter4IterN6constrS1558GRPC16string10StringViewE = 0;
var _M0MPB4Iter4IterN6constrS1564GcE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv14base__err__str = "invalid base";
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2114 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2115 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2116 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2117 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2118 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2119 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2120 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2121 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2122 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2123 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2124 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2125 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2126 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2127 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2128 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2129 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2130 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2131 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2132 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2133 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2134 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2135 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2136 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2137 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2138 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2139 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2140 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2141 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2142 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2143 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2144 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2145 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2146 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2147 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2148 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2149 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2150 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2151 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2152 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2153 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2154 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2155 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2156 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2157 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2158 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2159 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2160 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2161 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2162 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2163 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2164 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2165 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2166 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2167 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2168 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2169 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2170 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2171 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2172 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2173 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2174 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS2114, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2115, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2116, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2117, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2118, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2119, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2120, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2121, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2122, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2123, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2124, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2125, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2126, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2127, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2128, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2129, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2130, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2131, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2132, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2133, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2134, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2135, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2136, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2137, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2138, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2139, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2140, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2141, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2142, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2143, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2144, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2145, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2146, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2147, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2148, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2149, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2150, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2151, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2152, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2153, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2154, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2155, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2156, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2157, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2158, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2159, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2160, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2161, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2162, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2163, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2164, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2165, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2166, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2167, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2168, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2169, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2170, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2171, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2172, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2173, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2174];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS2372 = 0n;
var _M0FP46yydawx7moonsat3src3bds11eph2pos__exN6recordS459 = new _M0TP46yydawx7moonsat3src3bds8PosClock(0, 0, 0, 0);
var _M0FP46yydawx7moonsat3src3bds11eph2pos__exN6recordS460 = new _M0TP46yydawx7moonsat3src3bds8PosClock(0, 0, 0, 0);
var _M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS588 = new _M0DTP46yydawx7moonsat3src3bds7D1Error16BchUncorrectable(1);
var _M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS589 = new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS588);
var _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS25 = new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err("hex must be string and PRN an integer in 1..63");
var _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS26 = new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err("invalid hex");
var _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS27 = new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err("expected 900 bits (225 hex chars)");
var _M0FP46yydawx7moonsat3src3bds8subpointN6recordS512 = new _M0TP46yydawx7moonsat3src3bds8Geodetic(0, 0, 0);
var _M0MPC16string10StringView4findN6constrS1731 = 0;
var _M0FPC28internal7strconv17parse__scientificN8exp__numS2244 = 0n;
var _M0MPC16string10StringView4trimN6recordS2024 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS823 = new _M0TPC16string10StringView("D", 0, 1);
var _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS824 = new _M0TPC16string10StringView("E", 0, 1);
var _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS825 = new _M0TPC16string10StringView("d", 0, 1);
var _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS826 = new _M0TPC16string10StringView("e", 0, 1);
var _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6constrS827 = new _M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE2Ok(0);
var _M0FP46yydawx7moonsat3src3bds10rnx__sliceN6recordS810 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS949 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS950 = new _M0TPC16string10StringView("END OF HEADER", 0, 13);
var _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS951 = new _M0TPC16string10StringView("BDSA", 0, 4);
var _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS952 = new _M0TPC16string10StringView("BDSB", 0, 4);
var _M0FPC28internal7strconv20parse__int64_2einnerN6recordS2378 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS850 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS851 = new _M0TPC16string10StringView("END OF HEADER", 0, 13);
var _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS852 = new _M0TPC16string10StringView("C", 0, 1);
var _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS853 = new _M0TPC16string10StringView("COMMENT", 0, 7);
var _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6constrS854 = new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord("bad PRN field");
var _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6constrS855 = new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6constrS854);
var _M0FP46yydawx7moonsat3src3bds19sample__rinex__textN6recordS782 = new _M0TPC16string10StringView("\n", 0, 1);
function _M0FP36yydawx7moonsat6webapi11strict__num(x) {
  return _M0FP36yydawx7moonsat6webapi20js__strict__num__ffi(x);
}
function _M0FP36yydawx7moonsat6webapi18strict__int__range(x, lo, hi) {
  return _M0FP36yydawx7moonsat6webapi27js__strict__int__range__ffi(x, lo, hi);
}
function _M0FP36yydawx7moonsat6webapi14strict__string(s) {
  return _M0FP36yydawx7moonsat6webapi23js__strict__string__ffi(s);
}
function _M0FP36yydawx7moonsat6webapi6finite(x) {
  return _M0FP36yydawx7moonsat6webapi11strict__num(x);
}
function _M0FP36yydawx7moonsat6webapi15valid__lat__lon(lat, lon) {
  return _M0FP36yydawx7moonsat6webapi6finite(lat) && (_M0FP36yydawx7moonsat6webapi6finite(lon) && (lat >= -90 && (lat <= 90 && (lon >= -180 && lon <= 180))));
}
function _M0FP36yydawx7moonsat6webapi7pos__ok(x, y, z) {
  return _M0FP36yydawx7moonsat6webapi6finite(x) && (_M0FP36yydawx7moonsat6webapi6finite(y) && (_M0FP36yydawx7moonsat6webapi6finite(z) && !(x === 0 && (y === 0 && z === 0))));
}
function _M0FP36yydawx7moonsat6webapi1f(x, nd) {
  if (!_M0FP36yydawx7moonsat6webapi6finite(x)) {
    return "null";
  }
  let s = 1;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < nd) {
      s = s * 10;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const v = x * s;
  const r = v >= 0 ? $i64_trunc_f64(v + 0.5) : $i64_trunc_f64(v - 0.5);
  return String($f64_convert_i64(BigInt.asIntN(64, r)) / s);
}
function _M0FP36yydawx7moonsat6webapi5slice(bits, start, n) {
  const out = _M0MP46yydawx7moonsat3src3bds6BitVec3new(n);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _p = i + 1 | 0;
      const _p$2 = start + i | 0;
      const _tmp$2 = bits.bits;
      const _tmp$3 = _p$2 - 1 | 0;
      const _p$3 = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
      const _tmp$4 = out.bits;
      const _tmp$5 = _p - 1 | 0;
      if (_tmp$5 >>> 0 < _tmp$4.length) {
        _tmp$4[_tmp$5] = _p$3;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP36yydawx7moonsat6webapi11decode__hex(hex, prn) {
  if (!_M0FP36yydawx7moonsat6webapi14strict__string(hex) || !_M0FP36yydawx7moonsat6webapi18strict__int__range(prn, 1, 63)) {
    return _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS25;
  }
  const _bind = _M0MP46yydawx7moonsat3src3bds6BitVec9from__hex(hex);
  let bits;
  if (_bind === undefined) {
    return _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS26;
  } else {
    const _Some = _bind;
    bits = _Some;
  }
  if (bits.bits.length !== 900) {
    return _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS27;
  }
  const _bind$2 = _M0FP46yydawx7moonsat3src3bds10decode__d1(_M0FP36yydawx7moonsat6webapi5slice(bits, 1, 300), _M0FP36yydawx7moonsat6webapi5slice(bits, 301, 300), _M0FP36yydawx7moonsat6webapi5slice(bits, 601, 300), prn);
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    const _m = _Ok._0;
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE2Ok(_m);
  } else {
    const _Err = _bind$2;
    const _e = _Err._0;
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err(_M0MP46yydawx7moonsat3src3bds7D1Error8to__text(_e));
  }
}
function _M0FP36yydawx7moonsat6webapi12decode__json(hex, prn) {
  const _bind = _M0FP36yydawx7moonsat6webapi11decode__hex(hex, prn);
  let msg;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    msg = _Ok._0;
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return `{\"ok\":false,\"error\":\"${_e}\"}`;
  }
  const eph = _M0MP46yydawx7moonsat3src3bds9D1Message13to__ephemeris(msg);
  const st = _M0FP46yydawx7moonsat3src3bds16satellite__state(eph, eph.toe);
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":true";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = `,\"prn\":${_M0MPC13int3Int18to__string_2einner(prn, 10)}`;
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = `,\"orbitClass\":\"${_M0FP46yydawx7moonsat3src3bds12orbit__class(prn, eph.a)}\"`;
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = `,\"week\":${_M0MPC15int645Int6418to__string_2einner(msg.week, 10)}`;
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = `,\"sow\":${_M0MPC15int645Int6418to__string_2einner(msg.sow, 10)}`;
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = `,\"urai\":${_M0MPC15int645Int6418to__string_2einner(msg.urai, 10)}`;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = `,\"sath1\":${msg.sath1 ? "true" : "false"}`;
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = `,\"aodc\":${_M0MPC15int645Int6418to__string_2einner(msg.aodc, 10)}`;
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = `,\"aode\":${_M0MPC15int645Int6418to__string_2einner(msg.aode, 10)}`;
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = `,\"toe\":${_M0FP36yydawx7moonsat6webapi1f(eph.toe, 0)}`;
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = `,\"toc\":${_M0FP36yydawx7moonsat6webapi1f(eph.toc, 0)}`;
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = `,\"a\":${_M0FP36yydawx7moonsat6webapi1f(eph.a, 3)}`;
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = `,\"e\":${_M0FP36yydawx7moonsat6webapi1f(eph.ecc, 10)}`;
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = `,\"i0\":${_M0FP36yydawx7moonsat6webapi1f(eph.i0, 7)}`;
  sb.val = `${sb.val}${_p$14}`;
  const _p$15 = `,\"omega0\":${_M0FP36yydawx7moonsat6webapi1f(eph.omega0, 7)}`;
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = `,\"omega\":${_M0FP36yydawx7moonsat6webapi1f(eph.omega, 7)}`;
  sb.val = `${sb.val}${_p$16}`;
  const _p$17 = `,\"m0\":${_M0FP36yydawx7moonsat6webapi1f(eph.m0, 7)}`;
  sb.val = `${sb.val}${_p$17}`;
  const _p$18 = `,\"x\":${_M0FP36yydawx7moonsat6webapi1f(st.x, 3)}`;
  sb.val = `${sb.val}${_p$18}`;
  const _p$19 = `,\"y\":${_M0FP36yydawx7moonsat6webapi1f(st.y, 3)}`;
  sb.val = `${sb.val}${_p$19}`;
  const _p$20 = `,\"z\":${_M0FP36yydawx7moonsat6webapi1f(st.z, 3)}`;
  sb.val = `${sb.val}${_p$20}`;
  const _p$21 = `,\"vx\":${_M0FP36yydawx7moonsat6webapi1f(st.vx, 3)}`;
  sb.val = `${sb.val}${_p$21}`;
  const _p$22 = `,\"vy\":${_M0FP36yydawx7moonsat6webapi1f(st.vy, 3)}`;
  sb.val = `${sb.val}${_p$22}`;
  const _p$23 = `,\"vz\":${_M0FP36yydawx7moonsat6webapi1f(st.vz, 3)}`;
  sb.val = `${sb.val}${_p$23}`;
  const _p$24 = `,\"clk\":${_M0FP36yydawx7moonsat6webapi1f(st.clock_bias, 12)}`;
  sb.val = `${sb.val}${_p$24}`;
  const _p$25 = "}";
  sb.val = `${sb.val}${_p$25}`;
  return sb.val;
}
function _M0FP36yydawx7moonsat6webapi11track__json(hex, prn) {
  const _bind = _M0FP36yydawx7moonsat6webapi11decode__hex(hex, prn);
  let msg;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    msg = _Ok._0;
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return `{\"ok\":false,\"error\":\"${_e}\"}`;
  }
  const eph = _M0MP46yydawx7moonsat3src3bds9D1Message13to__ephemeris(msg);
  const track = _M0FP46yydawx7moonsat3src3bds13ground__track(eph, eph.toe, eph.toe + 86400, 600);
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = `{\"ok\":true,\"prn\":${_M0MPC13int3Int18to__string_2einner(prn, 10)},\"orbitClass\":\"${_M0FP46yydawx7moonsat3src3bds12orbit__class(prn, eph.a)}\",\"track\":[`;
  sb.val = `${sb.val}${_p}`;
  const _bind$2 = track.len;
  const _bind$3 = track.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const p = _bind$3[i];
      if (i > 0) {
        const _p$2 = ",";
        sb.val = `${sb.val}${_p$2}`;
      }
      const _p$2 = `[${_M0FP36yydawx7moonsat6webapi1f(p.lat * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3)},${_M0FP36yydawx7moonsat6webapi1f(p.lon * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3)}]`;
      sb.val = `${sb.val}${_p$2}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "]}";
  sb.val = `${sb.val}${_p$2}`;
  return sb.val;
}
function _M0FP36yydawx7moonsat6webapi11spp__branch(obs, ephs, t, model, mask_deg, truth, origin) {
  const _bind = _M0FP46yydawx7moonsat3src3bds10solve__spp(obs, ephs, t, model, mask_deg * 3.14159265358979312 / 180);
  if (_bind === undefined) {
    return "null";
  } else {
    const _Some = _bind;
    const _r = _Some;
    const dx = _r.x - truth.x;
    const dy = _r.y - truth.y;
    const dz = _r.z - truth.z;
    const err3d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const enu = _M0FP46yydawx7moonsat3src3bds13ecef__to__enu(new _M0TP46yydawx7moonsat3src3bds4Ecef(_r.x, _r.y, _r.z), origin);
    const err_h = Math.sqrt(enu.e * enu.e + enu.n * enu.n);
    const lat = _r.lat * 180 / _M0FP46yydawx7moonsat3src3bds3dpi;
    const lon = _r.lon * 180 / _M0FP46yydawx7moonsat3src3bds3dpi;
    return `{\"lat\":${_M0FP36yydawx7moonsat6webapi1f(lat, 6)},\"lon\":${_M0FP36yydawx7moonsat6webapi1f(lon, 6)},\"h\":${_M0FP36yydawx7moonsat6webapi1f(_r.height, 2)},\"err3d\":${_M0FP36yydawx7moonsat6webapi1f(err3d, 4)},\"errH\":${_M0FP36yydawx7moonsat6webapi1f(err_h, 4)},\"errV\":${_M0FP36yydawx7moonsat6webapi1f(Math.abs(enu.u), 4)},\"used\":${_M0MPC13int3Int18to__string_2einner(_r.used, 10)},\"iters\":${_M0MPC13int3Int18to__string_2einner(_r.iterations, 10)},\"rms\":${_M0FP36yydawx7moonsat6webapi1f(_r.rms, 4)},\"clkM\":${_M0FP36yydawx7moonsat6webapi1f(_r.clock_bias * _M0FP46yydawx7moonsat3src3bds8c__light, 4)}}`;
  }
}
function _M0FP36yydawx7moonsat6webapi14ensure__active() {
  if (_M0FP36yydawx7moonsat6webapi7g__recs.len === 0) {
    const txt = _M0FP46yydawx7moonsat3src3bds19sample__rinex__text();
    const _bind = _M0FP46yydawx7moonsat3src3bds17parse__rinex__nav(txt);
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _rs = _Ok._0;
      _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(_M0FP36yydawx7moonsat6webapi7g__recs, _rs);
    } else {
      _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(_M0FP36yydawx7moonsat6webapi7g__recs, new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavE([], 0));
    }
    _M0MPC15array5Array4pushGORP46yydawx7moonsat3src3bds9IonoModelE(_M0FP36yydawx7moonsat6webapi7g__iono, _M0FP46yydawx7moonsat3src3bds18parse__rinex__iono(txt));
    return;
  } else {
    return;
  }
}
function _M0FP36yydawx7moonsat6webapi12active__iono() {
  _M0FP36yydawx7moonsat6webapi14ensure__active();
  if (0 >= _M0FP36yydawx7moonsat6webapi7g__iono.len) {
    $panic();
  }
  return _M0FP36yydawx7moonsat6webapi7g__iono.buf[0];
}
function _M0FP36yydawx7moonsat6webapi12active__recs() {
  _M0FP36yydawx7moonsat6webapi14ensure__active();
  if (0 >= _M0FP36yydawx7moonsat6webapi7g__recs.len) {
    $panic();
  }
  return _M0FP36yydawx7moonsat6webapi7g__recs.buf[0];
}
function _M0FP36yydawx7moonsat6webapi9spp__json(lat_deg, lon_deg, sow, mask_deg, noise_m) {
  if (!_M0FP36yydawx7moonsat6webapi15valid__lat__lon(lat_deg, lon_deg) || (!_M0FP36yydawx7moonsat6webapi6finite(mask_deg) || (mask_deg < 0 || (mask_deg > 85 || (!_M0FP36yydawx7moonsat6webapi6finite(noise_m) || (noise_m < 0 || (!_M0FP36yydawx7moonsat6webapi6finite(sow) || (sow < 0 || sow >= 604800)))))))) {
    return "{\"ok\":false,\"error\":\"参数超出范围或非有限数值\"}";
  }
  const recs = _M0FP36yydawx7moonsat6webapi12active__recs();
  const iono_model = _M0FP36yydawx7moonsat6webapi12active__iono();
  const _bind = lat_deg * 3.14159265358979312 / 180;
  const _bind$2 = lon_deg * 3.14159265358979312 / 180;
  const origin = new _M0TP46yydawx7moonsat3src3bds8Geodetic(_bind, _bind$2, 50);
  const truth = _M0FP46yydawx7moonsat3src3bds18geodetic__to__ecef(origin);
  let seed = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, $i64_trunc_f64(lat_deg * 1000) * 1000003n) + BigInt.asUintN(64, $i64_trunc_f64(lon_deg * 1000) * 97n)) + BigInt.asUintN(64, $i64_trunc_f64(sow) * 31n)) + 12345n);
  const _tmp = seed;
  if (2147483646n === 0n) {
    $panic();
  }
  const _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp) % BigInt.asIntN(64, 2147483646n)) + 2147483646n);
  if (2147483646n === 0n) {
    $panic();
  }
  seed = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$2) % BigInt.asIntN(64, 2147483646n)) + 1n);
  const obs = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds6SatObsE([], 0);
  const ephs = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds9EphemerisE([], 0);
  const _bind$3 = recs.len;
  const _bind$4 = recs.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$3) {
      const r = _bind$4[_];
      _L: {
        if (!r.healthy) {
          break _L;
        }
        const e = r.eph;
        let _tmp$4;
        if (!(e.a > 0)) {
          _tmp$4 = true;
        } else {
          const _p = e.a;
          _tmp$4 = _p > _M0FPB18double__max__value || _p < _M0FPB18double__min__value;
        }
        if (_tmp$4) {
          break _L;
        }
        const st0 = _M0FP46yydawx7moonsat3src3bds16satellite__state(e, sow - 0.075);
        if (!_M0FP36yydawx7moonsat6webapi7pos__ok(st0.x, st0.y, st0.z)) {
          break _L;
        }
        const la0 = _M0FP46yydawx7moonsat3src3bds11look__angle(new _M0TP46yydawx7moonsat3src3bds4Ecef(st0.x, st0.y, st0.z), origin);
        if (!(la0.el >= mask_deg * 3.14159265358979312 / 180)) {
          break _L;
        }
        let tau = 0.075;
        let rho_exact = 0;
        let b_sv = 0;
        let xs_e = 0;
        let ys_e = 0;
        let zs_e = 0;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < 6) {
            const st = _M0FP46yydawx7moonsat3src3bds16satellite__state(e, sow - tau);
            if (!_M0FP36yydawx7moonsat6webapi7pos__ok(st.x, st.y, st.z)) {
              rho_exact = -1;
              break;
            }
            const ang = _M0FP46yydawx7moonsat3src3bds9omge__bds * tau;
            const ca = _M0FPC14math3cos(ang);
            const sa = _M0FPC14math3sin(ang);
            xs_e = st.x * ca + st.y * sa;
            ys_e = -st.x * sa + st.y * ca;
            zs_e = st.z;
            const dx = xs_e - truth.x;
            const dy = ys_e - truth.y;
            const dz = zs_e - truth.z;
            rho_exact = Math.sqrt(dx * dx + dy * dy + dz * dz);
            b_sv = st.clock_bias - r.tgd1;
            tau = rho_exact / _M0FP46yydawx7moonsat3src3bds8c__light;
            _tmp$5 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (rho_exact <= 0 || !_M0FP36yydawx7moonsat6webapi6finite(rho_exact)) {
          break _L;
        }
        const la = _M0FP46yydawx7moonsat3src3bds11look__angle(new _M0TP46yydawx7moonsat3src3bds4Ecef(xs_e, ys_e, zs_e), origin);
        let iono_m;
        if (iono_model === undefined) {
          iono_m = 0;
        } else {
          const _Some = iono_model;
          const _m = _Some;
          iono_m = _M0FP46yydawx7moonsat3src3bds8c__light * _M0FP46yydawx7moonsat3src3bds18iono__slant__delay(_m, _bind, _bind$2, la.az, la.el, sow);
        }
        let pr = rho_exact + 12 - _M0FP46yydawx7moonsat3src3bds8c__light * b_sv + iono_m;
        if (noise_m > 0) {
          let u = 0;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < 2) {
              const _tmp$7 = BigInt.asUintN(64, BigInt.asUintN(64, seed * 1103515245n) + 12345n);
              if (2147483647n === 0n) {
                $panic();
              }
              seed = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$7) % BigInt.asIntN(64, 2147483647n));
              u = u + $f64_convert_i64(BigInt.asIntN(64, seed)) / 2147483647;
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          pr = pr + (u - 1) * noise_m * 2.449;
        }
        if (!_M0FP36yydawx7moonsat6webapi6finite(pr)) {
          break _L;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(obs, new _M0TP46yydawx7moonsat3src3bds6SatObs(r.prn, pr, r.tgd1));
        _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(ephs, e);
        break _L;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (obs.len < 4) {
    return "{\"ok\":false,\"error\":\"仰角截止以上可见星不足 4 颗，请降低截止仰角\"}";
  }
  const n_vis = obs.len;
  const with_iono = _M0FP36yydawx7moonsat6webapi11spp__branch(obs, ephs, sow, iono_model, mask_deg, truth, origin);
  const without_iono = _M0FP36yydawx7moonsat6webapi11spp__branch(obs, ephs, sow, undefined, mask_deg, truth, origin);
  if (with_iono === "null" || without_iono === "null") {
    return "{\"ok\":false,\"error\":\"SPP 未收敛或几何条件不足\"}";
  }
  return `{\"ok\":true,\"sow\":${_M0FP36yydawx7moonsat6webapi1f(sow, 0)},\"visible\":${_M0MPC13int3Int18to__string_2einner(n_vis, 10)},\"iono\":${with_iono},\"noIono\":${without_iono}}`;
}
function _M0FP36yydawx7moonsat6webapi16set__rinex__text(text) {
  if (!_M0FP36yydawx7moonsat6webapi14strict__string(text)) {
    return -1;
  }
  const _bind = _M0FP46yydawx7moonsat3src3bds17parse__rinex__nav(text);
  if (_bind.$tag === 0) {
    return -1;
  } else {
    const _Ok = _bind;
    const _rs = _Ok._0;
    const dedup = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavE([], 0);
    const _bind$2 = _rs.len;
    const _bind$3 = _rs.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const r = _bind$3[_];
        let idx = -1;
        const _bind$4 = dedup.len;
        const _bind$5 = dedup.buf;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < _bind$4) {
            const old = _bind$5[j];
            if (old.prn === r.prn) {
              idx = j;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (idx < 0) {
          _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(dedup, r);
        } else {
          const _bind$6 = idx;
          if (_bind$6 < 0 || _bind$6 >= dedup.len) {
            $panic();
          }
          const _p = dedup.buf[_bind$6].week;
          const _bind$7 = idx;
          if (_bind$7 < 0 || _bind$7 >= dedup.len) {
            $panic();
          }
          const _p$2 = dedup.buf[_bind$7].toc;
          const old_abs = (_p + 0) * 604800 + _p$2;
          const _p$3 = r.week;
          const _p$4 = r.toc;
          const new_abs = (_p$3 + 0) * 604800 + _p$4;
          if (new_abs > old_abs) {
            const _bind$8 = idx;
            if (_bind$8 < 0 || _bind$8 >= dedup.len) {
              $panic();
            }
            dedup.buf[_bind$8] = r;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (dedup.len === 0) {
      return -1;
    } else {
      _M0FP36yydawx7moonsat6webapi14ensure__active();
      if (0 >= _M0FP36yydawx7moonsat6webapi7g__recs.len) {
        $panic();
      }
      _M0FP36yydawx7moonsat6webapi7g__recs.buf[0] = dedup;
      const _bind$4 = _M0FP46yydawx7moonsat3src3bds18parse__rinex__iono(text);
      if (0 >= _M0FP36yydawx7moonsat6webapi7g__iono.len) {
        $panic();
      }
      _M0FP36yydawx7moonsat6webapi7g__iono.buf[0] = _bind$4;
      return dedup.len;
    }
  }
}
function _M0FP36yydawx7moonsat6webapi14group__of__rec(r) {
  const _bind = _M0FP46yydawx7moonsat3src3bds12orbit__class(r.prn, r.eph.a);
  switch (_bind) {
    case "GEO": {
      return 0;
    }
    case "IGSO": {
      return 1;
    }
    default: {
      return 2;
    }
  }
}
function _M0FP36yydawx7moonsat6webapi11scene__json(t_sow, obs_lat, obs_lon, trail_span, trail_n, mask_deg) {
  if (!_M0FP36yydawx7moonsat6webapi6finite(t_sow) || (t_sow < 0 || (t_sow >= 604800 || (!_M0FP36yydawx7moonsat6webapi15valid__lat__lon(obs_lat, obs_lon) || (!_M0FP36yydawx7moonsat6webapi6finite(mask_deg) || (mask_deg < -90 || (mask_deg > 90 || (!_M0FP36yydawx7moonsat6webapi6finite(trail_span) || (trail_span < 0 || (trail_span > 604800 || !_M0FP36yydawx7moonsat6webapi18strict__int__range(trail_n, 0, 1000000))))))))))) {
    return "{\"ok\":false,\"error\":\"sceneJson 参数超出范围或非有限数值\"}";
  }
  const obs = new _M0TP46yydawx7moonsat3src3bds8Geodetic(obs_lat * 3.14159265358979312 / 180, obs_lon * 3.14159265358979312 / 180, 50);
  const recs = _M0FP36yydawx7moonsat6webapi12active__recs();
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = `{\"ok\":true,\"t\":${_M0FP36yydawx7moonsat6webapi1f(t_sow, 1)},\"sats\":[`;
  sb.val = `${sb.val}${_p}`;
  const ecefs = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds4EcefE([], 0);
  let wrote = 0;
  const k = trail_n < 2 ? 2 : trail_n > 120 ? 120 : trail_n;
  const _bind = recs.len;
  const _bind$2 = recs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const r = _bind$2[_];
      _L: {
        if (!r.healthy) {
          break _L;
        }
        const st = _M0FP46yydawx7moonsat3src3bds16satellite__state(r.eph, t_sow);
        if (!_M0FP36yydawx7moonsat6webapi7pos__ok(st.x, st.y, st.z)) {
          break _L;
        }
        const e = new _M0TP46yydawx7moonsat3src3bds4Ecef(st.x, st.y, st.z);
        _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(ecefs, e);
        const g = _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(e);
        const la = _M0FP46yydawx7moonsat3src3bds11look__angle(e, obs);
        if (wrote > 0) {
          const _p$2 = ",";
          sb.val = `${sb.val}${_p$2}`;
        }
        wrote = wrote + 1 | 0;
        const grp = _M0FP36yydawx7moonsat6webapi14group__of__rec(r);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "[";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, r.prn);
        const _p$3 = ",";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, grp);
        const _p$4 = ",";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(g.lat * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
        const _p$5 = ",";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(g.lon * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
        const _p$6 = ",";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(la.az * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
        const _p$7 = ",";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(la.el * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
        const _p$8 = ",";
        _string_builder.val = `${_string_builder.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(g.height / 1000, 1));
        const _p$9 = ",[";
        _string_builder.val = `${_string_builder.val}${_p$9}`;
        const _p$10 = _string_builder.val;
        sb.val = `${sb.val}${_p$10}`;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < k) {
            const ts = t_sow - trail_span * (((k - 1 | 0) - j | 0) + 0) / ((k - 1 | 0) + 0);
            const _bind$3 = _M0FP46yydawx7moonsat3src3bds19satellite__position(r.eph, ts);
            const _tx = _bind$3._0;
            const _ty = _bind$3._1;
            const _tz = _bind$3._2;
            const tg = _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(new _M0TP46yydawx7moonsat3src3bds4Ecef(_tx, _ty, _tz));
            if (j > 0) {
              const _p$11 = ",";
              sb.val = `${sb.val}${_p$11}`;
            }
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36yydawx7moonsat6webapi1f(tg.lat * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
            const _p$11 = ",";
            _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36yydawx7moonsat6webapi1f(tg.lon * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
            const _p$12 = _string_builder$2.val;
            sb.val = `${sb.val}${_p$12}`;
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$11 = "]]";
        sb.val = `${sb.val}${_p$11}`;
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "],\"dop\":";
  sb.val = `${sb.val}${_p$2}`;
  let nvis = 0;
  const _bind$3 = ecefs.len;
  const _bind$4 = ecefs.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = _bind$4[_];
      if (_M0FP46yydawx7moonsat3src3bds11look__angle(e, obs).el >= mask_deg * 3.14159265358979312 / 180) {
        nvis = nvis + 1 | 0;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = _M0FP46yydawx7moonsat3src3bds3dop(ecefs, obs, mask_deg * 3.14159265358979312 / 180);
  if (_bind$5 === undefined) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$3 = "{\"nvis\":";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, nvis);
    const _p$4 = ",\"gdop\":null,\"hdop\":null,\"vdop\":null}";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    const _p$5 = _string_builder.val;
    sb.val = `${sb.val}${_p$5}`;
  } else {
    const _Some = _bind$5;
    const _v = _Some;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$3 = "{\"nvis\":";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, nvis);
    const _p$4 = ",\"gdop\":";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(_v.gdop, 3));
    const _p$5 = ",\"hdop\":";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(_v.hdop, 3));
    const _p$6 = ",\"vdop\":";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(_v.vdop, 3));
    const _p$7 = "}";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    const _p$8 = _string_builder.val;
    sb.val = `${sb.val}${_p$8}`;
  }
  const _p$3 = "}";
  sb.val = `${sb.val}${_p$3}`;
  return sb.val;
}
function _M0FP36yydawx7moonsat6webapi19frame__series__json(day_start_sow, obs_lat, obs_lon, mask_deg) {
  if (!_M0FP36yydawx7moonsat6webapi6finite(day_start_sow) || (day_start_sow < 0 || (day_start_sow >= 604800 || (!_M0FP36yydawx7moonsat6webapi15valid__lat__lon(obs_lat, obs_lon) || (!_M0FP36yydawx7moonsat6webapi6finite(mask_deg) || (mask_deg < -90 || mask_deg > 90)))))) {
    return "{\"ok\":false,\"error\":\"frameSeriesJson 参数超出范围或非有限数值\"}";
  }
  const obs = new _M0TP46yydawx7moonsat3src3bds8Geodetic(obs_lat * 3.14159265358979312 / 180, obs_lon * 3.14159265358979312 / 180, 50);
  const recs = _M0FP36yydawx7moonsat6webapi12active__recs();
  const healthy = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavE([], 0);
  let min_toe = 1000000000;
  let max_toe = -1;
  let max_toc = -1;
  let min_toe_abs = 1e+30;
  let max_toe_abs = -1e+30;
  let max_toc_abs = -1e+30;
  let wk = 0;
  const _bind = recs.len;
  const _bind$2 = recs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const r = _bind$2[_];
      _L: {
        if (!r.healthy) {
          break _L;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(healthy, r);
        if (r.eph.toe < min_toe) {
          min_toe = r.eph.toe;
        }
        if (r.eph.toe > max_toe) {
          max_toe = r.eph.toe;
        }
        if (r.toc > max_toc) {
          max_toc = r.toc;
        }
        const _p = r.week;
        const _p$2 = r.toc;
        const toc_abs = (_p + 0) * 604800 + _p$2;
        const toe_abs = toc_abs + _M0FP46yydawx7moonsat3src3bds8wrap__tk(r.eph.toe - r.toc);
        if (toe_abs < min_toe_abs) {
          min_toe_abs = toe_abs;
        }
        if (toe_abs > max_toe_abs) {
          max_toe_abs = toe_abs;
        }
        if (toc_abs > max_toc_abs) {
          max_toc_abs = toc_abs;
        }
        wk = r.week;
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (min_toe > 100000000) {
    min_toe = 0;
  }
  const t_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const s_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind$3 = healthy.len;
  const _bind$4 = healthy.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const r = _bind$4[i];
      if (i > 0) {
        const _p = ",";
        t_sb.val = `${t_sb.val}${_p}`;
        const _p$2 = ",";
        s_sb.val = `${s_sb.val}${_p$2}`;
      }
      const _p = "[";
      t_sb.val = `${t_sb.val}${_p}`;
      const _p$2 = "[";
      s_sb.val = `${s_sb.val}${_p$2}`;
      let _tmp$3 = 0;
      while (true) {
        const j = _tmp$3;
        if (j < 73) {
          const t = day_start_sow + (j + 0) * 1200;
          const _bind$5 = _M0FP46yydawx7moonsat3src3bds19satellite__position(r.eph, t);
          const _x = _bind$5._0;
          const _y = _bind$5._1;
          const _z = _bind$5._2;
          if (j > 0) {
            const _p$3 = ",";
            t_sb.val = `${t_sb.val}${_p$3}`;
            const _p$4 = ",";
            s_sb.val = `${s_sb.val}${_p$4}`;
          }
          const g = _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(new _M0TP46yydawx7moonsat3src3bds4Ecef(_x, _y, _z));
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(g.lat * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
          const _p$3 = ",";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(g.lon * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
          const _p$4 = _string_builder.val;
          t_sb.val = `${t_sb.val}${_p$4}`;
          const la = _M0FP46yydawx7moonsat3src3bds11look__angle(new _M0TP46yydawx7moonsat3src3bds4Ecef(_x, _y, _z), obs);
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36yydawx7moonsat6webapi1f(la.az * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
          const _p$5 = ",";
          _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36yydawx7moonsat6webapi1f(la.el * 180 / _M0FP46yydawx7moonsat3src3bds3dpi, 3));
          const _p$6 = _string_builder$2.val;
          s_sb.val = `${s_sb.val}${_p$6}`;
          _tmp$3 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$3 = "]";
      t_sb.val = `${t_sb.val}${_p$3}`;
      const _p$4 = "]";
      s_sb.val = `${s_sb.val}${_p$4}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const d_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp$3 = 0;
  while (true) {
    const j = _tmp$3;
    if (j < 145) {
      const t = day_start_sow + (j + 0) * 600;
      const ecefs = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds4EcefE([], 0);
      const _bind$5 = healthy.len;
      const _bind$6 = healthy.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$5) {
          const r = _bind$6[_];
          const _bind$7 = _M0FP46yydawx7moonsat3src3bds19satellite__position(r.eph, t);
          const _x = _bind$7._0;
          const _y = _bind$7._1;
          const _z = _bind$7._2;
          _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(ecefs, new _M0TP46yydawx7moonsat3src3bds4Ecef(_x, _y, _z));
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let nv = 0;
      const _bind$7 = ecefs.len;
      const _bind$8 = ecefs.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$7) {
          const e = _bind$8[_];
          if (_M0FP46yydawx7moonsat3src3bds11look__angle(e, obs).el >= mask_deg * 3.14159265358979312 / 180) {
            nv = nv + 1 | 0;
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (j > 0) {
        const _p = ",";
        d_sb.val = `${d_sb.val}${_p}`;
      }
      const _bind$9 = _M0FP46yydawx7moonsat3src3bds3dop(ecefs, obs, mask_deg * 3.14159265358979312 / 180);
      if (_bind$9 === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "[";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(t, 0));
        const _p$2 = ",";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, nv);
        const _p$3 = ",null,null,null]";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        const _p$4 = _string_builder.val;
        d_sb.val = `${d_sb.val}${_p$4}`;
      } else {
        const _Some = _bind$9;
        const _v = _Some;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "[";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(t, 0));
        const _p$2 = ",";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, nv);
        const _p$3 = ",";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(_v.gdop, 3));
        const _p$4 = ",";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(_v.hdop, 3));
        const _p$5 = ",";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(_v.vdop, 3));
        const _p$6 = "]";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        const _p$7 = _string_builder.val;
        d_sb.val = `${d_sb.val}${_p$7}`;
      }
      _tmp$3 = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":true,\"meta\":{\"week\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, wk);
  const _p$2 = ",\"toeMin\":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(min_toe, 0));
  const _p$3 = ",\"toeMax\":";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(max_toe, 0));
  const _p$4 = ",\"tocMax\":";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(max_toc, 0));
  const _p$5 = ",\"toeMinAbs\":";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(min_toe_abs, 0));
  const _p$6 = ",\"toeMaxAbs\":";
  _string_builder.val = `${_string_builder.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(max_toe_abs, 0));
  const _p$7 = ",\"tocMaxAbs\":";
  _string_builder.val = `${_string_builder.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36yydawx7moonsat6webapi1f(max_toc_abs, 0));
  const _p$8 = "},\"tracks\":[";
  _string_builder.val = `${_string_builder.val}${_p$8}`;
  return `${_string_builder.val}${t_sb.val}],\"sky\":[${s_sb.val}],\"dop\":[${d_sb.val}]}`;
}
function _M0FP46yydawx7moonsat3src3bds4inv4(m) {
  const a = new _M0TPB5ArrayGdE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 4) {
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < 4) {
          const _bind = (Math.imul(i, 4) | 0) + j | 0;
          if (_bind < 0 || _bind >= m.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGdE(a, m.buf[_bind]);
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$3 = 0;
      while (true) {
        const j = _tmp$3;
        if (j < 4) {
          _M0MPC15array5Array4pushGdE(a, i === j ? 1 : 0);
          _tmp$3 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let max_diag = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < 4) {
      const _bind = (Math.imul(i, 4) | 0) + i | 0;
      if (_bind < 0 || _bind >= m.len) {
        $panic();
      }
      const d = Math.abs(m.buf[_bind]);
      if (d > max_diag) {
        max_diag = d;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3;
  if (!(max_diag > 0)) {
    _tmp$3 = true;
  } else {
    const _p = max_diag;
    _tmp$3 = _p > _M0FPB18double__max__value || _p < _M0FPB18double__min__value;
  }
  if (_tmp$3) {
    return undefined;
  }
  const piv_tol = max_diag * 1e-12;
  let _tmp$4 = 0;
  while (true) {
    const col = _tmp$4;
    if (col < 4) {
      let piv = col;
      const _bind = (Math.imul(col, 8) | 0) + col | 0;
      if (_bind < 0 || _bind >= a.len) {
        $panic();
      }
      let best = Math.abs(a.buf[_bind]);
      const _bind$2 = col + 1 | 0;
      let _tmp$5 = _bind$2;
      while (true) {
        const r = _tmp$5;
        if (r < 4) {
          const _bind$3 = (Math.imul(r, 8) | 0) + col | 0;
          if (_bind$3 < 0 || _bind$3 >= a.len) {
            $panic();
          }
          const v = Math.abs(a.buf[_bind$3]);
          if (v > best) {
            best = v;
            piv = r;
          }
          _tmp$5 = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$6;
      if (!(best > piv_tol)) {
        _tmp$6 = true;
      } else {
        const _p = best;
        _tmp$6 = _p > _M0FPB18double__max__value || _p < _M0FPB18double__min__value;
      }
      if (_tmp$6) {
        return undefined;
      }
      if (piv !== col) {
        let _tmp$7 = 0;
        while (true) {
          const j = _tmp$7;
          if (j < 8) {
            const _bind$3 = (Math.imul(col, 8) | 0) + j | 0;
            if (_bind$3 < 0 || _bind$3 >= a.len) {
              $panic();
            }
            const tmp = a.buf[_bind$3];
            const _bind$4 = (Math.imul(col, 8) | 0) + j | 0;
            const _bind$5 = (Math.imul(piv, 8) | 0) + j | 0;
            if (_bind$5 < 0 || _bind$5 >= a.len) {
              $panic();
            }
            const _bind$6 = a.buf[_bind$5];
            if (_bind$4 < 0 || _bind$4 >= a.len) {
              $panic();
            }
            a.buf[_bind$4] = _bind$6;
            const _bind$7 = (Math.imul(piv, 8) | 0) + j | 0;
            if (_bind$7 < 0 || _bind$7 >= a.len) {
              $panic();
            }
            a.buf[_bind$7] = tmp;
            _tmp$7 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      const _bind$3 = (Math.imul(col, 8) | 0) + col | 0;
      if (_bind$3 < 0 || _bind$3 >= a.len) {
        $panic();
      }
      const d = a.buf[_bind$3];
      let _tmp$7 = 0;
      while (true) {
        const j = _tmp$7;
        if (j < 8) {
          const _bind$4 = (Math.imul(col, 8) | 0) + j | 0;
          const _bind$5 = (Math.imul(col, 8) | 0) + j | 0;
          if (_bind$5 < 0 || _bind$5 >= a.len) {
            $panic();
          }
          const _bind$6 = a.buf[_bind$5] / d;
          if (_bind$4 < 0 || _bind$4 >= a.len) {
            $panic();
          }
          a.buf[_bind$4] = _bind$6;
          _tmp$7 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$8 = 0;
      while (true) {
        const r = _tmp$8;
        if (r < 4) {
          let _tmp$9;
          if (r !== col) {
            const _bind$4 = (Math.imul(r, 8) | 0) + col | 0;
            if (_bind$4 < 0 || _bind$4 >= a.len) {
              $panic();
            }
            _tmp$9 = a.buf[_bind$4] !== 0;
          } else {
            _tmp$9 = false;
          }
          if (_tmp$9) {
            const _bind$4 = (Math.imul(r, 8) | 0) + col | 0;
            if (_bind$4 < 0 || _bind$4 >= a.len) {
              $panic();
            }
            const f = a.buf[_bind$4];
            let _tmp$10 = 0;
            while (true) {
              const j = _tmp$10;
              if (j < 8) {
                const _bind$5 = (Math.imul(r, 8) | 0) + j | 0;
                const _bind$6 = (Math.imul(r, 8) | 0) + j | 0;
                if (_bind$6 < 0 || _bind$6 >= a.len) {
                  $panic();
                }
                const _tmp$11 = a.buf[_bind$6];
                const _bind$7 = (Math.imul(col, 8) | 0) + j | 0;
                if (_bind$7 < 0 || _bind$7 >= a.len) {
                  $panic();
                }
                const _bind$8 = _tmp$11 - f * a.buf[_bind$7];
                if (_bind$5 < 0 || _bind$5 >= a.len) {
                  $panic();
                }
                a.buf[_bind$5] = _bind$8;
                _tmp$10 = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          _tmp$8 = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$4 = col + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGdE([], 0);
  let _tmp$5 = 0;
  while (true) {
    const i = _tmp$5;
    if (i < 4) {
      let _tmp$6 = 0;
      while (true) {
        const j = _tmp$6;
        if (j < 4) {
          const _bind = ((Math.imul(i, 8) | 0) + 4 | 0) + j | 0;
          if (_bind < 0 || _bind >= a.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGdE(out, a.buf[_bind]);
          _tmp$6 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$5 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP46yydawx7moonsat3src3bds18geodetic__to__ecef(g) {
  const sin_lat = _M0FPC14math3sin(g.lat);
  const cos_lat = _M0FPC14math3cos(g.lat);
  const sin_lon = _M0FPC14math3sin(g.lon);
  const cos_lon = _M0FPC14math3cos(g.lon);
  const n = 6378137 / Math.sqrt(1 - 0.00669438002290078694 * sin_lat * sin_lat);
  return new _M0TP46yydawx7moonsat3src3bds4Ecef((n + g.height) * cos_lat * cos_lon, (n + g.height) * cos_lat * sin_lon, (n * 0.993305619977099208 + g.height) * sin_lat);
}
function _M0FP46yydawx7moonsat3src3bds13ecef__to__enu(p, origin) {
  const o = _M0FP46yydawx7moonsat3src3bds18geodetic__to__ecef(origin);
  const dx = p.x - o.x;
  const dy = p.y - o.y;
  const dz = p.z - o.z;
  const sin_lat = _M0FPC14math3sin(origin.lat);
  const cos_lat = _M0FPC14math3cos(origin.lat);
  const sin_lon = _M0FPC14math3sin(origin.lon);
  const cos_lon = _M0FPC14math3cos(origin.lon);
  return new _M0TP46yydawx7moonsat3src3bds3Enu(-sin_lon * dx + cos_lon * dy, -sin_lat * cos_lon * dx - sin_lat * sin_lon * dy + cos_lat * dz, cos_lat * cos_lon * dx + cos_lat * sin_lon * dy + sin_lat * dz);
}
function _M0FP46yydawx7moonsat3src3bds13dop__weighted(sats, weights, obs, mask) {
  const rows = new _M0TPB5ArrayGdE([], 0);
  const ws = new _M0TPB5ArrayGdE([], 0);
  const _bind = sats.len;
  const _bind$2 = sats.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const s = _bind$2[i];
      _L: {
        let w;
        if (i < weights.len) {
          if (i < 0 || i >= weights.len) {
            $panic();
          }
          w = weights.buf[i];
        } else {
          w = 1;
        }
        if (!(w > 0) || (w > _M0FPB18double__max__value || w < _M0FPB18double__min__value)) {
          break _L;
        }
        if (s.x === 0 && (s.y === 0 && s.z === 0)) {
          break _L;
        }
        const enu = _M0FP46yydawx7moonsat3src3bds13ecef__to__enu(s, obs);
        const rng = Math.sqrt(enu.e * enu.e + enu.n * enu.n + enu.u * enu.u);
        if (!(rng > 0) || (rng > _M0FPB18double__max__value || rng < _M0FPB18double__min__value)) {
          break _L;
        }
        const el = _M0FPC14math5atan2(enu.u, Math.sqrt(enu.e * enu.e + enu.n * enu.n));
        if (!(el >= mask)) {
          break _L;
        }
        _M0MPC15array5Array4pushGdE(rows, -enu.e / rng);
        _M0MPC15array5Array4pushGdE(rows, -enu.n / rng);
        _M0MPC15array5Array4pushGdE(rows, -enu.u / rng);
        _M0MPC15array5Array4pushGdE(rows, 1);
        _M0MPC15array5Array4pushGdE(ws, w);
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const used = ws.len;
  if (used < 4) {
    return undefined;
  }
  let sum_w = 0;
  const _bind$3 = ws.len;
  const _bind$4 = ws.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const w = _bind$4[_];
      sum_w = sum_w + w;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3;
  if (!(sum_w > 0)) {
    _tmp$3 = true;
  } else {
    const _p = sum_w;
    _tmp$3 = _p > _M0FPB18double__max__value || _p < _M0FPB18double__min__value;
  }
  if (_tmp$3) {
    return undefined;
  }
  const norm_w = (used + 0) / sum_w;
  const g = new _M0TPB5ArrayGdE([], 0);
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < 4) {
      let _tmp$5 = 0;
      while (true) {
        const j = _tmp$5;
        if (j < 4) {
          let acc = 0;
          let _tmp$6 = 0;
          while (true) {
            const k = _tmp$6;
            if (k < used) {
              const _tmp$7 = acc;
              if (k < 0 || k >= ws.len) {
                $panic();
              }
              const _tmp$8 = ws.buf[k];
              const _bind$5 = (Math.imul(k, 4) | 0) + i | 0;
              if (_bind$5 < 0 || _bind$5 >= rows.len) {
                $panic();
              }
              const _tmp$9 = _tmp$8 * rows.buf[_bind$5];
              const _bind$6 = (Math.imul(k, 4) | 0) + j | 0;
              if (_bind$6 < 0 || _bind$6 >= rows.len) {
                $panic();
              }
              acc = _tmp$7 + _tmp$9 * rows.buf[_bind$6];
              _tmp$6 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGdE(g, acc * norm_w);
          _tmp$5 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = _M0FP46yydawx7moonsat3src3bds4inv4(g);
  if (_bind$5 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$5;
    const _q = _Some;
    if (0 >= _q.len) {
      $panic();
    }
    const _tmp$5 = _q.buf[0];
    if (5 >= _q.len) {
      $panic();
    }
    const _tmp$6 = _tmp$5 + _q.buf[5];
    if (10 >= _q.len) {
      $panic();
    }
    const _tmp$7 = _tmp$6 + _q.buf[10];
    if (15 >= _q.len) {
      $panic();
    }
    const sgd = _tmp$7 + _q.buf[15];
    if (0 >= _q.len) {
      $panic();
    }
    const _tmp$8 = _q.buf[0];
    if (5 >= _q.len) {
      $panic();
    }
    const _tmp$9 = _tmp$8 + _q.buf[5];
    if (10 >= _q.len) {
      $panic();
    }
    const spd = _tmp$9 + _q.buf[10];
    if (0 >= _q.len) {
      $panic();
    }
    const _tmp$10 = _q.buf[0];
    if (5 >= _q.len) {
      $panic();
    }
    const shd = _tmp$10 + _q.buf[5];
    if (10 >= _q.len) {
      $panic();
    }
    const svd = _q.buf[10];
    if (15 >= _q.len) {
      $panic();
    }
    const std_ = _q.buf[15];
    return !(sgd >= 0) || (!(spd >= 0) || (!(shd >= 0) || (!(svd >= 0) || !(std_ >= 0)))) ? undefined : new _M0TP46yydawx7moonsat3src3bds3Dop(Math.sqrt(sgd), Math.sqrt(spd), Math.sqrt(shd), Math.sqrt(svd), Math.sqrt(std_));
  }
}
function _M0FP46yydawx7moonsat3src3bds3dop(sats, obs, mask) {
  const weights = new _M0TPB5ArrayGdE([], 0);
  const _bind = sats.len;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      _M0MPC15array5Array4pushGdE(weights, 1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP46yydawx7moonsat3src3bds13dop__weighted(sats, weights, obs, mask);
}
function _M0FP46yydawx7moonsat3src3bds11look__angle(sat, obs) {
  const enu = _M0FP46yydawx7moonsat3src3bds13ecef__to__enu(sat, obs);
  const rng = Math.sqrt(enu.e * enu.e + enu.n * enu.n + enu.u * enu.u);
  const el = rng === 0 ? 0 : _M0FPC14math5atan2(enu.u, Math.sqrt(enu.e * enu.e + enu.n * enu.n));
  let az = _M0FPC14math5atan2(enu.e, enu.n);
  if (az < 0) {
    az = az + 6.28318530717958623;
    if (az >= 6.28318530717958623) {
      az = 0;
    }
  }
  return new _M0TP46yydawx7moonsat3src3bds9LookAngle(az, el, rng);
}
function _M0FP46yydawx7moonsat3src3bds8wrap__tk(tk) {
  const r = tk - 604800 * _M0MPC16double6Double5floor(tk / 604800);
  return r > 302400 ? r - 604800 : r;
}
function _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t, geo) {
  let _tmp;
  if (!(eph.a > 0)) {
    _tmp = true;
  } else {
    let _tmp$2;
    const _p = eph.a;
    if (_p > _M0FPB18double__max__value || _p < _M0FPB18double__min__value) {
      _tmp$2 = true;
    } else {
      let _tmp$3;
      const _p$2 = eph.ecc;
      if (_p$2 !== _p$2) {
        _tmp$3 = true;
      } else {
        const _p$3 = eph.ecc;
        _tmp$3 = _p$3 > _M0FPB18double__max__value || _p$3 < _M0FPB18double__min__value;
      }
      _tmp$2 = _tmp$3;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return _M0FP46yydawx7moonsat3src3bds11eph2pos__exN6recordS459;
  }
  const tk = _M0FP46yydawx7moonsat3src3bds8wrap__tk(t - eph.toe);
  const m = eph.m0 + (Math.sqrt(3.986004418e+14 / (eph.a * eph.a * eph.a)) + eph.delta_n) * tk;
  let e = m;
  let ek = 0;
  let n = 0;
  while (true) {
    if (Math.abs(e - ek) > 1e-12 && n < 30) {
      ek = e;
      e = e - (e - eph.ecc * _M0FPC14math3sin(e) - m) / (1 - eph.ecc * _M0FPC14math3cos(e));
      n = n + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (n >= 30) {
    return _M0FP46yydawx7moonsat3src3bds11eph2pos__exN6recordS460;
  }
  const sin_e = _M0FPC14math3sin(e);
  const cos_e = _M0FPC14math3cos(e);
  const u0 = _M0FPC14math5atan2(Math.sqrt(1 - eph.ecc * eph.ecc) * sin_e, cos_e - eph.ecc) + eph.omega;
  const r = eph.a * (1 - eph.ecc * cos_e);
  const i = eph.i0 + eph.i_dot * tk;
  const sin2u = _M0FPC14math3sin(2 * u0);
  const cos2u = _M0FPC14math3cos(2 * u0);
  const u = u0 + eph.cus * sin2u + eph.cuc * cos2u;
  const rr = r + eph.crs * sin2u + eph.crc * cos2u;
  const ii = i + eph.cis * sin2u + eph.cic * cos2u;
  const x = rr * _M0FPC14math3cos(u);
  const y = rr * _M0FPC14math3sin(u);
  const cos_i = _M0FPC14math3cos(ii);
  const o = geo ? eph.omega0 + eph.omega_dot * tk - 7.292115e-05 * eph.toes : eph.omega0 + (eph.omega_dot - 7.292115e-05) * tk - 7.292115e-05 * eph.toes;
  const sin_o = _M0FPC14math3sin(o);
  const cos_o = _M0FPC14math3cos(o);
  const xg = x * cos_o - y * cos_i * sin_o;
  const yg = x * sin_o + y * cos_i * cos_o;
  const zg = y * _M0FPC14math3sin(ii);
  let xyz;
  if (geo) {
    const sino = _M0FPC14math3sin(7.292115e-05 * tk);
    const coso = _M0FPC14math3cos(7.292115e-05 * tk);
    xyz = { _0: xg * coso + yg * sino * 0.996194698091745545 + zg * sino * -0.0871557427476582, _1: -xg * sino + yg * coso * 0.996194698091745545 + zg * coso * -0.0871557427476582, _2: -yg * -0.0871557427476582 + zg * 0.996194698091745545 };
  } else {
    xyz = { _0: xg, _1: yg, _2: zg };
  }
  const tck = _M0FP46yydawx7moonsat3src3bds8wrap__tk(t - eph.toc);
  let dts = eph.af0 + eph.af1 * tck + eph.af2 * tck * tck;
  dts = dts - 2 * Math.sqrt(3.986004418e+14 * eph.a) * eph.ecc * sin_e / 89875517873681760;
  return new _M0TP46yydawx7moonsat3src3bds8PosClock(xyz._0, xyz._1, xyz._2, dts);
}
function _M0FP46yydawx7moonsat3src3bds12is__geo__prn(prn) {
  return prn >= 1 && prn <= 5 || prn >= 59 && prn <= 63;
}
function _M0FP46yydawx7moonsat3src3bds7eph2pos(eph, t) {
  return _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t, _M0FP46yydawx7moonsat3src3bds12is__geo__prn(eph.prn));
}
function _M0FP46yydawx7moonsat3src3bds19satellite__position(eph, t) {
  const p = _M0FP46yydawx7moonsat3src3bds7eph2pos(eph, t);
  return { _0: p.x, _1: p.y, _2: p.z, _3: p.dts };
}
function _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(p) {
  const rho = Math.sqrt(p.x * p.x + p.y * p.y);
  const lon = _M0FPC14math5atan2(p.y, p.x);
  if (rho < 1e-09) {
    const lat = p.z >= 0 ? 1.57079632679489656 : -1.57079632679489656;
    return new _M0TP46yydawx7moonsat3src3bds8Geodetic(lat, 0, Math.abs(p.z) - 6356752.31414035615);
  }
  let lat = _M0FPC14math5atan2(p.z, rho * 0.993305619977099208);
  let h = 0;
  let i = 0;
  while (true) {
    if (i < 12) {
      const sin_lat = _M0FPC14math3sin(lat);
      const n = 6378137 / Math.sqrt(1 - 0.00669438002290078694 * sin_lat * sin_lat);
      h = rho / _M0FPC14math3cos(lat) - n;
      const next = _M0FPC14math5atan2(p.z, rho * (1 - 0.00669438002290078694 * n / (n + h)));
      const done = Math.abs(next - lat) < 1e-13;
      lat = next;
      i = i + 1 | 0;
      if (done) {
        i = 12;
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0TP46yydawx7moonsat3src3bds8Geodetic(lat, lon, h);
}
function _M0FP46yydawx7moonsat3src3bds8subpoint(eph, t) {
  const _bind = _M0FP46yydawx7moonsat3src3bds19satellite__position(eph, t);
  const _x = _bind._0;
  const _y = _bind._1;
  const _z = _bind._2;
  if (_x === 0 && (_y === 0 && _z === 0)) {
    return _M0FP46yydawx7moonsat3src3bds8subpointN6recordS512;
  }
  return _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(new _M0TP46yydawx7moonsat3src3bds4Ecef(_x, _y, _z));
}
function _M0FP46yydawx7moonsat3src3bds13ground__track(eph, t0, t1, step) {
  const out = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8GeodeticE([], 0);
  if (!(step > 0) || (step > _M0FPB18double__max__value || step < _M0FPB18double__min__value || (t0 !== t0 || (t1 !== t1 || (t1 > _M0FPB18double__max__value || t1 < _M0FPB18double__min__value))))) {
    return out;
  }
  let t = t0;
  while (true) {
    if (t <= t1) {
      _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(out, _M0FP46yydawx7moonsat3src3bds8subpoint(eph, t));
      const next = t + step;
      if (!(next > t) || (next > _M0FPB18double__max__value || next < _M0FPB18double__min__value)) {
        break;
      }
      t = next;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(self, segs) {
  let value = 0n;
  const _bind = segs.len;
  const _bind$2 = segs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      const _start = seg._0;
      const _len = seg._1;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < _len) {
          const _p = _start + j | 0;
          const _tmp$3 = self.bits;
          const _tmp$4 = _p - 1 | 0;
          const bit = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
          value = BigInt.asUintN(64, BigInt.asUintN(64, value << BigInt(1 & 63)) | (bit ? 1n : 0n));
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return value;
}
function _M0FP46yydawx7moonsat3src3bds20decode__header__norm(bits) {
  if (bits.bits.length !== 300) {
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds7D1Error9BadLength(bits.bits.length));
  }
  if (BigInt.asUintN(64, _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds6p__pre)) !== BigInt.asUintN(64, 1810n)) {
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_M0DTP46yydawx7moonsat3src3bds7D1Error11BadPreamble__);
  }
  const id = _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds8p__fraid);
  if (BigInt.asIntN(64, id) < BigInt.asIntN(64, 1n) || BigInt.asIntN(64, id) > BigInt.asIntN(64, 5n)) {
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds7D1Error13BadSubframeId(Number(BigInt.asIntN(32, id)) | 0));
  }
  const sow = _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds6p__sow);
  if (BigInt.asIntN(64, sow) >= BigInt.asIntN(64, 604800n)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "SOW out of week range 0..604799: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGlE(_string_builder, sow);
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds7D1Error8BadField(_string_builder.val));
  }
  return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(new _M0TP46yydawx7moonsat3src3bds14SubframeHeader(Number(BigInt.asIntN(32, id)) | 0, sow));
}
function _M0FP46yydawx7moonsat3src3bds9poly__rem(dividend) {
  let rem = dividend;
  let i = 14;
  while (true) {
    if (i >= 4) {
      if ((rem >> i & 1) === 1) {
        rem = rem ^ 19 << (i - 4 | 0);
      }
      i = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return rem & 15;
}
function _M0FP46yydawx7moonsat3src3bds15bch15__syndrome(codeword) {
  return _M0FP46yydawx7moonsat3src3bds9poly__rem(codeword);
}
function _M0FP46yydawx7moonsat3src3bds14bch15__correct(codeword) {
  const syn = _M0FP46yydawx7moonsat3src3bds15bch15__syndrome(codeword);
  if (syn === 0) {
    return { _0: codeword, _1: true };
  }
  let _tmp = 0;
  while (true) {
    const pos = _tmp;
    if (pos < 15) {
      const err = 1 << (14 - pos | 0);
      if (_M0FP46yydawx7moonsat3src3bds15bch15__syndrome(err) === syn) {
        const fixed = codeword ^ err;
        if (_M0FP46yydawx7moonsat3src3bds15bch15__syndrome(fixed) === 0) {
          return { _0: fixed, _1: true };
        }
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: codeword, _1: false };
}
function _M0FP46yydawx7moonsat3src3bds8read__cw(bits, base, positions) {
  let v = 0;
  const _bind = positions.len;
  const _bind$2 = positions.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      const _p = (base + p | 0) - 1 | 0;
      const _tmp$2 = bits.bits;
      const _tmp$3 = _p - 1 | 0;
      const bit = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
      v = v << 1 | (bit ? 1 : 0);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return v;
}
function _M0FP46yydawx7moonsat3src3bds9write__cw(bits, base, positions, cw) {
  const n = positions.len;
  const _bind = positions.len;
  const _bind$2 = positions.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const p = _bind$2[i];
      const bit = (cw >> ((n - 1 | 0) - i | 0) & 1) === 1;
      const _p = (base + p | 0) - 1 | 0;
      const _tmp$2 = bits.bits;
      const _tmp$3 = _p - 1 | 0;
      if (_tmp$3 >>> 0 < _tmp$2.length) {
        _tmp$2[_tmp$3] = bit;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP46yydawx7moonsat3src3bds13write__info11(bits, start, info) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 11) {
      const _p = start + i | 0;
      const _p$2 = (info >> (10 - i | 0) & 1) === 1;
      const _tmp$2 = bits.bits;
      const _tmp$3 = _p - 1 | 0;
      if (_tmp$3 >>> 0 < _tmp$2.length) {
        _tmp$2[_tmp$3] = _p$2;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP46yydawx7moonsat3src3bds6BitVec3new(n_bits) {
  return new _M0TP46yydawx7moonsat3src3bds6BitVec($make_array_len_and_init(n_bits, false));
}
function _M0FP46yydawx7moonsat3src3bds19normalize__subframe(bits) {
  const n = bits.bits.length;
  if (n !== 300) {
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds7D1Error9BadLength(n));
  }
  const out = _M0MP46yydawx7moonsat3src3bds6BitVec3new(n);
  let _tmp = 1;
  let _tmp$2 = true;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      const _tmp$3 = bits.bits;
      const _tmp$4 = i - 1 | 0;
      const _p = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      const _tmp$5 = out.bits;
      const _tmp$6 = i - 1 | 0;
      if (_tmp$6 >>> 0 < _tmp$5.length) {
        _tmp$5[_tmp$6] = _p;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      _tmp$2 = i < 15;
      continue;
    } else {
      break;
    }
  }
  const cw = _M0FP46yydawx7moonsat3src3bds8read__cw(bits, 1, _M0FP46yydawx7moonsat3src3bds14word1__cw__pos);
  const _bind = _M0FP46yydawx7moonsat3src3bds14bch15__correct(cw);
  const _fixed = _bind._0;
  const _ok = _bind._1;
  if (!_ok) {
    return _M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS589;
  }
  _M0FP46yydawx7moonsat3src3bds9write__cw(out, 1, _M0FP46yydawx7moonsat3src3bds14word1__cw__pos, _fixed);
  let _tmp$3 = 2;
  let _tmp$4 = true;
  while (true) {
    const w = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      const base = Math.imul(w - 1 | 0, 30) | 0;
      const cw1 = _M0FP46yydawx7moonsat3src3bds8read__cw(bits, base + 1 | 0, _M0FP46yydawx7moonsat3src3bds8cw1__pos);
      const cw2 = _M0FP46yydawx7moonsat3src3bds8read__cw(bits, base + 1 | 0, _M0FP46yydawx7moonsat3src3bds8cw2__pos);
      const _bind$2 = _M0FP46yydawx7moonsat3src3bds14bch15__correct(cw1);
      const _f1 = _bind$2._0;
      const _ok1 = _bind$2._1;
      const _bind$3 = _M0FP46yydawx7moonsat3src3bds14bch15__correct(cw2);
      const _f2 = _bind$3._0;
      const _ok2 = _bind$3._1;
      if (!_ok1 || !_ok2) {
        return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds7D1Error16BchUncorrectable(w));
      }
      _M0FP46yydawx7moonsat3src3bds13write__info11(out, base + 1 | 0, _f1 >> 4 & 2047);
      _M0FP46yydawx7moonsat3src3bds13write__info11(out, base + 12 | 0, _f2 >> 4 & 2047);
      _tmp$3 = w + 1 | 0;
      _tmp$4 = w < 10;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(out);
}
function _M0FP46yydawx7moonsat3src3bds9segs__len(segs) {
  let n = 0;
  const _bind = segs.len;
  const _bind$2 = segs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const seg = _bind$2[_];
      n = n + seg._1 | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(self, segs) {
  const len = _M0FP46yydawx7moonsat3src3bds9segs__len(segs);
  const raw = _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(self, segs);
  const sign_bit = BigInt.asUintN(64, 1n << BigInt(len - 1 & 63));
  return BigInt.asIntN(64, raw) >= BigInt.asIntN(64, sign_bit) && len < 63 ? BigInt.asUintN(64, raw - BigInt.asUintN(64, 1n << BigInt(len & 63))) : raw;
}
function _M0FP46yydawx7moonsat3src3bds9find__eph(ephs, prn) {
  const _bind = ephs.len;
  const _bind$2 = ephs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = _bind$2[_];
      if (e.prn === prn) {
        return e;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP46yydawx7moonsat3src3bds14has__seen__prn(seen, prn) {
  const _bind = seen.len;
  const _bind$2 = seen.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      if (p === prn) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP46yydawx7moonsat3src3bds15orbit__pos__bad(x, y, z) {
  return x !== x || (y !== y || (z !== z || (x > _M0FPB18double__max__value || x < _M0FPB18double__min__value || (y > _M0FPB18double__max__value || y < _M0FPB18double__min__value || (z > _M0FPB18double__max__value || z < _M0FPB18double__min__value || x === 0 && (y === 0 && z === 0))))));
}
function _M0FP46yydawx7moonsat3src3bds18iono__slant__delay(model, lat, lon, az, el, t_sow) {
  const ratio = 0.944469124833407392 * _M0FPC14math3cos(el);
  const psi = 1.57079632679489656 - el - _M0FPC14math4asin(ratio);
  const phi_m = _M0FPC14math4asin(_M0FPC14math3sin(lat) * _M0FPC14math3cos(psi) + _M0FPC14math3cos(lat) * _M0FPC14math3sin(psi) * _M0FPC14math3cos(az));
  const lam_m = lon + _M0FPC14math4asin(_M0FPC14math3sin(psi) * _M0FPC14math3sin(az) / _M0FPC14math3cos(phi_m));
  const x = Math.abs(phi_m / 3.14159265358979312);
  const a2 = model.alpha0 + x * (model.alpha1 + x * (model.alpha2 + x * model.alpha3));
  const amp = a2 < 0 ? 0 : a2;
  const a4_raw = model.beta0 + x * (model.beta1 + x * (model.beta2 + x * model.beta3));
  const per = a4_raw >= 172800 ? 172800 : a4_raw < 72000 ? 72000 : a4_raw;
  const tt_raw = t_sow + lam_m * 13750.9870831397584;
  const tt = tt_raw - 86400 * _M0MPC16double6Double5floor(tt_raw / 86400);
  const iz = Math.abs(tt - 50400) < per / 4 ? 5e-09 + amp * _M0FPC14math3cos(6.28318530717958623 * (tt - 50400) / per) : 5e-09;
  return iz / Math.sqrt(1 - ratio * ratio);
}
function _M0FP46yydawx7moonsat3src3bds20satellite__state__ex(eph, t, geo) {
  const p0 = _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t, geo);
  const p1 = _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t + 0.001, geo);
  return new _M0TP46yydawx7moonsat3src3bds14SatelliteState(p0.x, p0.y, p0.z, (p1.x - p0.x) / 0.001, (p1.y - p0.y) / 0.001, (p1.z - p0.z) / 0.001, p0.dts, (p1.dts - p0.dts) / 0.001);
}
function _M0FP46yydawx7moonsat3src3bds16satellite__state(eph, t) {
  return _M0FP46yydawx7moonsat3src3bds20satellite__state__ex(eph, t, _M0FP46yydawx7moonsat3src3bds12is__geo__prn(eph.prn));
}
function _M0FP46yydawx7moonsat3src3bds10solve__spp(obs, ephs, t, iono, min_el) {
  if (t !== t || (t > _M0FPB18double__max__value || t < _M0FPB18double__min__value || min_el !== min_el)) {
    return undefined;
  }
  const preps = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds6SppSatE([], 0);
  const clk_est = new _M0TPB5ArrayGdE([], 0);
  const seen = new _M0TPB5ArrayGiE([], 0);
  const _bind = obs.len;
  const _bind$2 = obs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const o = _bind$2[_];
      _L: {
        let _tmp$2;
        const _p = o.pr;
        if (_p !== _p) {
          _tmp$2 = true;
        } else {
          let _tmp$3;
          const _p$2 = o.pr;
          if (_p$2 > _M0FPB18double__max__value || _p$2 < _M0FPB18double__min__value) {
            _tmp$3 = true;
          } else {
            let _tmp$4;
            const _p$3 = o.tgd;
            if (_p$3 !== _p$3) {
              _tmp$4 = true;
            } else {
              const _p$4 = o.tgd;
              _tmp$4 = _p$4 > _M0FPB18double__max__value || _p$4 < _M0FPB18double__min__value;
            }
            _tmp$3 = _tmp$4;
          }
          _tmp$2 = _tmp$3;
        }
        if (_tmp$2) {
          break _L;
        }
        if (_M0FP46yydawx7moonsat3src3bds14has__seen__prn(seen, o.prn)) {
          break _L;
        }
        const _bind$3 = _M0FP46yydawx7moonsat3src3bds9find__eph(ephs, o.prn);
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _e = _Some;
          let _tmp$3;
          if (!(_e.a > 0)) {
            _tmp$3 = true;
          } else {
            const _p$2 = _e.a;
            _tmp$3 = _p$2 > _M0FPB18double__max__value || _p$2 < _M0FPB18double__min__value;
          }
          if (_tmp$3) {
            break _L;
          }
          const st0 = _M0FP46yydawx7moonsat3src3bds16satellite__state(_e, t - o.pr / 299792458);
          if (_M0FP46yydawx7moonsat3src3bds15orbit__pos__bad(st0.x, st0.y, st0.z)) {
            break _L;
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(preps, new _M0TP46yydawx7moonsat3src3bds6SppSat(_e, o.tgd, o.pr));
          _M0MPC15array5Array4pushGdE(clk_est, st0.clock_bias - o.tgd);
          _M0MPC15array5Array4pushGiE(seen, o.prn);
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (preps.len < 4) {
    return undefined;
  }
  let x = 0;
  let y = 0;
  let z = 0;
  let bc = 0;
  let iter = 0;
  let converged = false;
  while (true) {
    if (iter < 12 && !converged) {
      const g = _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(new _M0TP46yydawx7moonsat3src3bds4Ecef(x, y, z));
      const normal = new _M0TPB5ArrayGdE([], 0);
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < 16) {
          _M0MPC15array5Array4pushGdE(normal, 0);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let rhs_buf = [0, 0, 0, 0];
      let rhs_len = 4;
      let used = 0;
      const _bind$3 = preps.len;
      const _bind$4 = preps.buf;
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < _bind$3) {
          const s = _bind$4[i];
          _L: {
            const _tmp$4 = t - s.pr / 299792458 + bc / 299792458;
            if (i < 0 || i >= clk_est.len) {
              $panic();
            }
            const t_tx = _tmp$4 - clk_est.buf[i];
            const st = _M0FP46yydawx7moonsat3src3bds16satellite__state(s.eph, t_tx);
            const xs = st.x;
            const ys = st.y;
            const zs = st.z;
            if (_M0FP46yydawx7moonsat3src3bds15orbit__pos__bad(xs, ys, zs)) {
              break _L;
            }
            const clk = st.clock_bias - s.tgd;
            if (i < 0 || i >= clk_est.len) {
              $panic();
            }
            clk_est.buf[i] = clk;
            let iono_m = 0;
            if (iter > 0) {
              const la = _M0FP46yydawx7moonsat3src3bds11look__angle(new _M0TP46yydawx7moonsat3src3bds4Ecef(xs, ys, zs), g);
              if (!(la.el >= min_el)) {
                break _L;
              }
              if (iono === undefined) {
              } else {
                const _Some = iono;
                const _m = _Some;
                iono_m = 299792458 * _M0FP46yydawx7moonsat3src3bds18iono__slant__delay(_m, g.lat, g.lon, la.az, la.el, t);
              }
            }
            const dx = xs - x;
            const dy = ys - y;
            const dz = zs - z;
            const rho = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (!(rho > 0) || (rho > _M0FPB18double__max__value || rho < _M0FPB18double__min__value)) {
              break _L;
            }
            const sagnac = 7.292115e-05 * (xs * y - ys * x) / 299792458;
            const rho_s = rho + sagnac;
            const pc = s.pr + 299792458 * clk - iono_m;
            const omc = pc - rho_s - bc;
            const h0 = -dx / rho;
            const h1 = -dy / rho;
            const h2 = -dz / rho;
            if (0 >= normal.len) {
              $panic();
            }
            const _bind$5 = normal.buf[0] + h0 * h0;
            if (0 >= normal.len) {
              $panic();
            }
            normal.buf[0] = _bind$5;
            if (1 >= normal.len) {
              $panic();
            }
            const _bind$6 = normal.buf[1] + h0 * h1;
            if (1 >= normal.len) {
              $panic();
            }
            normal.buf[1] = _bind$6;
            if (2 >= normal.len) {
              $panic();
            }
            const _bind$7 = normal.buf[2] + h0 * h2;
            if (2 >= normal.len) {
              $panic();
            }
            normal.buf[2] = _bind$7;
            if (3 >= normal.len) {
              $panic();
            }
            const _bind$8 = normal.buf[3] + h0 * 1;
            if (3 >= normal.len) {
              $panic();
            }
            normal.buf[3] = _bind$8;
            if (4 >= normal.len) {
              $panic();
            }
            const _bind$9 = normal.buf[4] + h1 * h0;
            if (4 >= normal.len) {
              $panic();
            }
            normal.buf[4] = _bind$9;
            if (5 >= normal.len) {
              $panic();
            }
            const _bind$10 = normal.buf[5] + h1 * h1;
            if (5 >= normal.len) {
              $panic();
            }
            normal.buf[5] = _bind$10;
            if (6 >= normal.len) {
              $panic();
            }
            const _bind$11 = normal.buf[6] + h1 * h2;
            if (6 >= normal.len) {
              $panic();
            }
            normal.buf[6] = _bind$11;
            if (7 >= normal.len) {
              $panic();
            }
            const _bind$12 = normal.buf[7] + h1 * 1;
            if (7 >= normal.len) {
              $panic();
            }
            normal.buf[7] = _bind$12;
            if (8 >= normal.len) {
              $panic();
            }
            const _bind$13 = normal.buf[8] + h2 * h0;
            if (8 >= normal.len) {
              $panic();
            }
            normal.buf[8] = _bind$13;
            if (9 >= normal.len) {
              $panic();
            }
            const _bind$14 = normal.buf[9] + h2 * h1;
            if (9 >= normal.len) {
              $panic();
            }
            normal.buf[9] = _bind$14;
            if (10 >= normal.len) {
              $panic();
            }
            const _bind$15 = normal.buf[10] + h2 * h2;
            if (10 >= normal.len) {
              $panic();
            }
            normal.buf[10] = _bind$15;
            if (11 >= normal.len) {
              $panic();
            }
            const _bind$16 = normal.buf[11] + h2 * 1;
            if (11 >= normal.len) {
              $panic();
            }
            normal.buf[11] = _bind$16;
            if (12 >= normal.len) {
              $panic();
            }
            const _bind$17 = normal.buf[12] + 1 * h0;
            if (12 >= normal.len) {
              $panic();
            }
            normal.buf[12] = _bind$17;
            if (13 >= normal.len) {
              $panic();
            }
            const _bind$18 = normal.buf[13] + 1 * h1;
            if (13 >= normal.len) {
              $panic();
            }
            normal.buf[13] = _bind$18;
            if (14 >= normal.len) {
              $panic();
            }
            const _bind$19 = normal.buf[14] + 1 * h2;
            if (14 >= normal.len) {
              $panic();
            }
            normal.buf[14] = _bind$19;
            if (15 >= normal.len) {
              $panic();
            }
            const _bind$20 = normal.buf[15] + 1;
            if (15 >= normal.len) {
              $panic();
            }
            normal.buf[15] = _bind$20;
            if (0 >= rhs_len) {
              $panic();
            }
            const _bind$21 = rhs_buf[0] + h0 * omc;
            if (0 >= rhs_len) {
              $panic();
            }
            rhs_buf[0] = _bind$21;
            if (1 >= rhs_len) {
              $panic();
            }
            const _bind$22 = rhs_buf[1] + h1 * omc;
            if (1 >= rhs_len) {
              $panic();
            }
            rhs_buf[1] = _bind$22;
            if (2 >= rhs_len) {
              $panic();
            }
            const _bind$23 = rhs_buf[2] + h2 * omc;
            if (2 >= rhs_len) {
              $panic();
            }
            rhs_buf[2] = _bind$23;
            if (3 >= rhs_len) {
              $panic();
            }
            const _bind$24 = rhs_buf[3] + 1 * omc;
            if (3 >= rhs_len) {
              $panic();
            }
            rhs_buf[3] = _bind$24;
            used = used + 1 | 0;
            break _L;
          }
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (used < 4) {
        return undefined;
      }
      const _bind$5 = _M0FP46yydawx7moonsat3src3bds4inv4(normal);
      let inv;
      if (_bind$5 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$5;
        inv = _Some;
      }
      let delta_buf = [0, 0, 0, 0];
      let delta_len = 4;
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < 4) {
          let acc = 0;
          let _tmp$5 = 0;
          while (true) {
            const j = _tmp$5;
            if (j < 4) {
              const _tmp$6 = acc;
              const _bind$6 = (Math.imul(i, 4) | 0) + j | 0;
              if (_bind$6 < 0 || _bind$6 >= inv.len) {
                $panic();
              }
              const _tmp$7 = inv.buf[_bind$6];
              if (j < 0 || j >= rhs_len) {
                $panic();
              }
              acc = _tmp$6 + _tmp$7 * rhs_buf[j];
              _tmp$5 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$6 = acc;
          if (i < 0 || i >= delta_len) {
            $panic();
          }
          delta_buf[i] = _bind$6;
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$5 = x;
      if (0 >= delta_len) {
        $panic();
      }
      x = _tmp$5 + delta_buf[0];
      const _tmp$6 = y;
      if (1 >= delta_len) {
        $panic();
      }
      y = _tmp$6 + delta_buf[1];
      const _tmp$7 = z;
      if (2 >= delta_len) {
        $panic();
      }
      z = _tmp$7 + delta_buf[2];
      const _tmp$8 = bc;
      if (3 >= delta_len) {
        $panic();
      }
      bc = _tmp$8 + delta_buf[3];
      iter = iter + 1 | 0;
      if (0 >= delta_len) {
        $panic();
      }
      const _tmp$9 = Math.abs(delta_buf[0]);
      if (1 >= delta_len) {
        $panic();
      }
      const _tmp$10 = _tmp$9 + Math.abs(delta_buf[1]);
      if (2 >= delta_len) {
        $panic();
      }
      const _tmp$11 = _tmp$10 + Math.abs(delta_buf[2]);
      if (3 >= delta_len) {
        $panic();
      }
      if (_tmp$11 + Math.abs(delta_buf[3]) < 0.001) {
        converged = true;
      }
      continue;
    } else {
      break;
    }
  }
  if (!converged) {
    return undefined;
  }
  const g = _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(new _M0TP46yydawx7moonsat3src3bds4Ecef(x, y, z));
  let used = 0;
  let sq = 0;
  const _bind$3 = preps.len;
  const _bind$4 = preps.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const s = _bind$4[i];
      _L: {
        const _tmp$3 = t - s.pr / 299792458 + bc / 299792458;
        if (i < 0 || i >= clk_est.len) {
          $panic();
        }
        const t_tx = _tmp$3 - clk_est.buf[i];
        const st = _M0FP46yydawx7moonsat3src3bds16satellite__state(s.eph, t_tx);
        if (_M0FP46yydawx7moonsat3src3bds15orbit__pos__bad(st.x, st.y, st.z)) {
          break _L;
        }
        const la = _M0FP46yydawx7moonsat3src3bds11look__angle(new _M0TP46yydawx7moonsat3src3bds4Ecef(st.x, st.y, st.z), g);
        if (!(la.el >= min_el)) {
          break _L;
        }
        const clk = st.clock_bias - s.tgd;
        let iono_m = 0;
        if (iono === undefined) {
        } else {
          const _Some = iono;
          const _m = _Some;
          iono_m = 299792458 * _M0FP46yydawx7moonsat3src3bds18iono__slant__delay(_m, g.lat, g.lon, la.az, la.el, t);
        }
        const dx = st.x - x;
        const dy = st.y - y;
        const dz = st.z - z;
        const rho = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (!(rho > 0) || (rho > _M0FPB18double__max__value || rho < _M0FPB18double__min__value)) {
          break _L;
        }
        const sagnac = 7.292115e-05 * (st.x * y - st.y * x) / 299792458;
        const omc = s.pr + 299792458 * clk - iono_m - (rho + sagnac) - bc;
        sq = sq + omc * omc;
        used = used + 1 | 0;
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (used < 4) {
    return undefined;
  }
  const rms = Math.sqrt(sq / (used + 0));
  let _tmp$3;
  if (rms !== rms) {
    _tmp$3 = true;
  } else {
    let _tmp$4;
    if (rms > _M0FPB18double__max__value || rms < _M0FPB18double__min__value) {
      _tmp$4 = true;
    } else {
      let _tmp$5;
      const _p = x;
      if (_p !== _p) {
        _tmp$5 = true;
      } else {
        let _tmp$6;
        const _p$2 = y;
        if (_p$2 !== _p$2) {
          _tmp$6 = true;
        } else {
          let _tmp$7;
          const _p$3 = z;
          if (_p$3 !== _p$3) {
            _tmp$7 = true;
          } else {
            let _tmp$8;
            const _p$4 = bc;
            if (_p$4 !== _p$4) {
              _tmp$8 = true;
            } else {
              let _tmp$9;
              const _p$5 = x;
              if (_p$5 > _M0FPB18double__max__value || _p$5 < _M0FPB18double__min__value) {
                _tmp$9 = true;
              } else {
                let _tmp$10;
                const _p$6 = y;
                if (_p$6 > _M0FPB18double__max__value || _p$6 < _M0FPB18double__min__value) {
                  _tmp$10 = true;
                } else {
                  let _tmp$11;
                  const _p$7 = z;
                  if (_p$7 > _M0FPB18double__max__value || _p$7 < _M0FPB18double__min__value) {
                    _tmp$11 = true;
                  } else {
                    const _p$8 = bc;
                    _tmp$11 = _p$8 > _M0FPB18double__max__value || _p$8 < _M0FPB18double__min__value;
                  }
                  _tmp$10 = _tmp$11;
                }
                _tmp$9 = _tmp$10;
              }
              _tmp$8 = _tmp$9;
            }
            _tmp$7 = _tmp$8;
          }
          _tmp$6 = _tmp$7;
        }
        _tmp$5 = _tmp$6;
      }
      _tmp$4 = _tmp$5;
    }
    _tmp$3 = _tmp$4;
  }
  if (_tmp$3) {
    return undefined;
  }
  return new _M0TP46yydawx7moonsat3src3bds9SppResult(x, y, z, g.lat, g.lon, g.height, bc / 299792458, iter, used, rms);
}
function _M0FP46yydawx7moonsat3src3bds19sample__rinex__text() {
  const lines = new _M0TPB5ArrayGsE(["     3.04           N: GNSS NAV DATA    M: MIXED            RINEX VERSION / TYPE", "BDSA   2.2352D-08 -3.7253D-08 -3.5763D-07  8.3447D-07 W 02  IONOSPHERIC CORR", "BDSB   9.6256D+04  2.4576D+05 -1.7695D+06  1.3107D+06 W 02  IONOSPHERIC CORR", "                                                            END OF HEADER", "C01 2026 12 18 00 00 00-8.761417120700E-07 5.240252676230E-14 0.000000000000E+00", "     1.000000000000E+00 1.978593750000E+02-5.028780897480E-10-1.603628401220E-01", "     6.300862878560E-06 4.488519625740E-04-9.840819984670E-06 6.493325181960E+03", "     4.320000000000E+05-1.052394509320E-07-2.957971415820E+00-2.933666110040E-08", "     8.358699460240E-02 2.940156250000E+02-6.348684690490E-01 1.664712199090E-09", "    -2.385813664430E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 4.499999928240E-09 4.500000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C02 2026 12 18 00 00 00-4.153698682790E-07 1.687538997430E-13 0.000000000000E+00", "     1.000000000000E+00-1.247500000000E+02-4.764127016440E-09-1.716031815700E+00", "    -4.262197762730E-06 2.737302565950E-04-6.762798875570E-06 6.493478633880E+03", "     4.320000000000E+05 8.847564458850E-09-2.509572764000E+00-3.259629011150E-09", "     5.655484615920E-02 2.003750000000E+02-5.736670717650E-01 5.641663569360E-09", "    -9.536111503040E-11 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 4.729999858450E-08 4.730000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C03 2026 12 18 00 00 00-4.115281626580E-07 6.661338147750E-14 0.000000000000E+00", "     1.000000000000E+00-7.700000000000E+01-6.830641666500E-09-2.656719929880E+00", "    -2.617016434670E-06 4.714027745650E-04-9.310431778430E-06 6.493312747960E+03", "     4.320000000000E+05-4.190951585770E-09-2.649352074640E+00 7.497146725650E-08", "     4.312097184160E-02 2.807343750000E+02 1.037671307110E+00 7.811753962340E-09", "    -1.332198348550E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 3.530000114440E-08 3.530000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C04 2026 12 18 00 00 00-5.782349035140E-07 3.037570195370E-13 0.000000000000E+00", "     1.000000000000E+00 2.888437500000E+02-7.504241153190E-09 2.385559226400E+00", "     9.371899068360E-06 2.839497756210E-04-6.547663360830E-06 6.493398303990E+03", "     4.320000000000E+05 1.071020960810E-07 3.104795029580E+00-1.476146280770E-07", "     3.800342400090E-02 1.918437500000E+02-2.610598984120E+00 8.672861259480E-09", "    -3.443000557650E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 4.170000167390E-08 4.170000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C06 2026 12 18 00 00 00 3.238396020610E-04 1.826983009320E-12 0.000000000000E+00", "     1.000000000000E+00-9.260937500000E+01 5.653806932320E-10-1.131516470530E+00", "    -3.241468220950E-06 2.890431438570E-03 1.293746754530E-05 6.493119037630E+03", "     4.320000000000E+05 3.539025783540E-08-8.007514389000E-01-2.537854015830E-07", "     1.028867574360E+00-1.321562500000E+02-2.190967737110E+00-1.832219176430E-09", "     3.796586714500E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 2.299999968260E-09 2.300000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C07 2026 12 18 00 00 00-3.967562224720E-05-9.992007221630E-13 0.000000000000E+00", "     1.000000000000E+00-2.229062500000E+02 1.116475077100E-09-2.848754472440E+00", "    -7.233116775750E-06 4.129177192230E-03 1.772865653040E-05 6.493014259340E+03", "     4.320000000000E+05-2.090819180010E-07 1.318595445390E+00 1.271255314350E-07", "     9.637662627680E-01-2.932500000000E+02-2.640102890650E+00-1.845791170330E-09", "    -2.350097891010E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 6.400000085450E-09 6.400000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C08 2026 12 18 00 00 00-2.984085585920E-04-3.758771072170E-12 0.000000000000E+00", "     1.000000000000E+00 2.125468750000E+02 1.610067065760E-09 1.547501735090E+00", "     6.933696568010E-06 4.150763736110E-03-7.171183824540E-07 6.493114566800E+03", "     4.320000000000E+05 2.407468855380E-07-2.841508103760E+00 2.281740307810E-07", "     9.516859329220E-01 2.511406250000E+02-2.822519296890E+00-2.566535477930E-09", "    -7.250302004180E-11 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 9.000000189550E-10 9.000000000000E-10", "     4.320000000000E+05 1.000000000000E+00", "C09 2026 12 18 00 00 00 6.664218381050E-05-2.498978801670E-11 0.000000000000E+00", "     1.000000000000E+00-1.027500000000E+02 4.660908431260E-10-1.498389167200E+00", "    -3.568828105930E-06 6.372658186590E-03 1.312419772150E-05 6.493633005140E+03", "     4.320000000000E+05-1.750886440280E-07-7.928196155710E-01-1.471489667890E-07", "     1.055625804560E+00-1.226875000000E+02-2.244254239960E+00-1.826147494940E-09", "     3.664438352850E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-1.039999997230E-08 2.600000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C10 2026 12 18 00 00 00-8.696985896680E-04 1.265654248070E-12 0.000000000000E+00", "     1.000000000000E+00-1.910468750000E+02 1.086830985160E-09 2.800026739780E+00", "    -6.005167961120E-06 1.100557867900E-02 1.922016963360E-05 6.492871122360E+03", "     4.320000000000E+05-9.732320904730E-08 1.392558838210E+00 1.108273863790E-07", "     9.637305324560E-01-3.421875000000E+02-2.203084508250E+00-1.809361081440E-09", "    -2.100087477070E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-3.600000075820E-09 4.000000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C11 2026 12 18 00 00 00-9.349485626440E-04 5.149658477420E-12 0.000000000000E+00", "     1.000000000000E+00 6.390625000000E+00 4.438399162850E-09-6.611931912700E-01", "     3.217719495300E-07 3.620706265790E-04 3.705266863110E-06 5.282637376790E+03", "     4.320000000000E+05-1.164153218270E-08-2.545784736550E+00-6.519258022310E-09", "     9.480022554590E-01 2.818906250000E+02-4.752192432920E-01-7.263873998080E-09", "    -1.082187934610E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 2.900000017900E-09 2.900000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C12 2026 12 18 00 00 00 5.493144271900E-04-5.247358103590E-12 0.000000000000E+00", "     1.000000000000E+00-4.171875000000E+00 3.625865317560E-09-1.561037621610E+00", "    -2.756714820860E-07 2.174589317290E-04 7.268972694870E-06 5.282647483830E+03", "     4.320000000000E+05-6.286427378650E-08-4.460773694840E-01-1.583248376850E-08", "     9.762352153380E-01 2.223593750000E+02-1.640070047520E+00-6.817069672600E-09", "     2.410814705820E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 8.000000106810E-10 8.000000000000E-10", "     4.320000000000E+05 1.000000000000E+00", "C13 2026 12 18 00 00 00-9.558423189450E-04-7.775113886050E-12 0.000000000000E+00", "     1.000000000000E+00-1.968750000000E+00 4.419826960680E-09 5.358035334540E-01", "     3.632158041000E-08 3.195202443750E-04 4.066620022060E-06 5.282636262890E+03", "     4.320000000000E+05 3.818422555920E-08-2.546094705490E+00 1.164153218270E-08", "     9.479218856660E-01 2.713125000000E+02 6.858956704680E-01-7.324233655160E-09", "    -2.489389407350E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 1.400000004810E-09 1.400000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C14 2026 12 18 00 00 00-2.068900503220E-04 7.533529355900E-12 0.000000000000E+00", "     1.000000000000E+00-2.062500000000E+00 3.575148919300E-09 1.680827743970E+00", "    -1.243315637110E-07 9.216740727420E-05 6.821937859060E-06 5.282646577840E+03", "     4.320000000000E+05-7.171183824540E-08-4.458474309470E-01 1.299194991590E-07", "     9.762000731200E-01 2.307656250000E+02-9.668985415370E-01-6.728494554520E-09", "     2.353669468350E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 3.159999906190E-08 3.160000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C19 2026 12 18 00 00 00-9.480878943580E-04-3.185007813040E-12 0.000000000000E+00", "     1.000000000000E+00-7.500000000000E+00 3.233706125410E-09-2.847557909310E+00", "    -4.582107067110E-07 8.178469724950E-04 7.214955985550E-06 5.282636245730E+03", "     4.320000000000E+05 2.328306436540E-09-4.296593075950E-01-2.188608050350E-08", "     9.925519525960E-01 2.334218750000E+02-7.680505165470E-01-6.574202413350E-09", "     2.196520065310E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 9.299999881310E-09 9.300000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C20 2026 12 18 00 00 00-8.718229364600E-04-2.229327833450E-13 0.000000000000E+00", "     1.000000000000E+00-7.328125000000E+00 3.272636318440E-09-2.743953010810E+00", "    -3.799796104430E-07 6.171957356860E-04 7.562339305880E-06 5.282635372160E+03", "     4.320000000000E+05 5.029141902920E-08-4.290337623610E-01 7.636845111850E-08", "     9.925367484880E-01 2.243906250000E+02-1.584883183370E-01-6.532772116180E-09", "     2.428672592530E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 1.190000009640E-08 1.190000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C21 2026 12 18 00 00 00-8.450404275210E-04-8.677503160470E-13 0.000000000000E+00", "     1.000000000000E+00-4.484375000000E+00 3.268350425630E-09 1.538941695240E+00", "    -2.500601112840E-07 5.883545381950E-04 6.935093551870E-06 5.282633478160E+03", "     4.320000000000E+05-2.281740307810E-08-4.285857890500E-01 9.080395102500E-08", "     9.918290604040E-01 2.366718750000E+02-4.475660656430E-01-6.585631460840E-09", "     2.621537769000E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 1.110000003020E-08 1.110000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C22 2026 12 18 00 00 00 4.506915574890E-04-1.305622276960E-12 0.000000000000E+00", "     1.000000000000E+00-7.171875000000E+00 3.209062241750E-09 1.283464604400E+00", "    -3.674067556860E-07 5.048173479740E-04 7.287599146370E-06 5.282636854170E+03", "     4.320000000000E+05-4.051253199580E-08-4.286531154660E-01-2.468004822730E-08", "     9.918385401130E-01 2.318125000000E+02 5.862740579710E-01-6.571345151470E-09", "     2.007226466180E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 1.340000022050E-08 1.340000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C23 2026 12 18 00 00 00-4.850542172790E-04-4.804157072160E-12 0.000000000000E+00", "     1.000000000000E+00-1.078125000000E+00 4.076955535850E-09 2.115443949050E+00", "    -1.396983861920E-09 3.303450066600E-04 1.174677163360E-05 5.282650053020E+03", "     4.320000000000E+05 1.350417733190E-08 1.647179408070E+00-7.916241884230E-09", "     9.434467695220E-01 1.120937500000E+02 8.556119157850E-01-6.866714597650E-09", "    -9.536111503040E-11 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 2.200000004390E-08 2.200000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C24 2026 12 18 00 00 00-9.399681584910E-04 9.036327242029E-12 0.000000000000E+00", "     1.000000000000E+00 9.218750000000E+00 4.119100148483E-09-2.780549410438E+00", "     2.994202077389E-07 1.014659414068E-03 1.042708754539E-05 5.282660560608E+03", "     4.320000000000E+05 2.188608050346E-08 1.646988492870E+00-5.122274160385E-09", "     9.434396363334E-01 1.400312500000E+02 1.058640510067E+00-6.873857752338E-09", "    -6.500270762369E-11 0.000000000000E+00 1.093000000000E+03", "     2.000000000000E+00 0.000000000000E+00 4.100000000000E-09 4.100000000000E-09", "     4.320000000000E+05 0.000000000000E+00", "C25 2026 12 18 00 00 00 6.988425739110E-04-8.528289185961E-12 0.000000000000E+00", "     1.000000000000E+00 1.059375000000E+01 3.981951578552E-09 2.728494649508E+00", "     4.791654646397E-07 7.745600305498E-04 1.122336834669E-05 5.282670255661E+03", "     4.320000000000E+05 1.210719347000E-08 1.624746542404E+00 1.396983861923E-09", "     9.450739791532E-01 1.254843750000E+02 9.629798155632E-01-6.825641458221E-09", "    -9.214669542259E-11 0.000000000000E+00 1.093000000000E+03", "     2.000000000000E+00 0.000000000000E+00 4.000000000000E-10 4.000000000000E-10", "     4.320000000000E+05 0.000000000000E+00", "C26 2026 12 18 00 00 00-7.441558409482E-04-5.471179065353E-12 0.000000000000E+00", "     1.000000000000E+00 8.890625000000E+00 4.071955327570E-09-1.957645139115E+00", "     4.144385457039E-07 1.162217115052E-03 9.977258741856E-06 5.282659837723E+03", "     4.320000000000E+05 1.164153218269E-08 1.625387746712E+00 4.656612873077E-09", "     9.451204341168E-01 1.464687500000E+02 9.526392522658E-01-6.852071130552E-09", "    -4.178745490094E-11 0.000000000000E+00 1.093000000000E+03", "     2.000000000000E+00 0.000000000000E+00-5.000000000000E-09-5.000000000000E-09", "     4.320000000000E+05 0.000000000000E+00", "C27 2026 12 18 00 00 00 7.228647591550E-04 4.783728968500E-12 0.000000000000E+00", "     1.000000000000E+00 2.234375000000E+00 4.439827793790E-09-1.322110016830E+00", "     1.266598701480E-07 5.532753420990E-04 3.777910023930E-06 5.282657159810E+03", "     4.320000000000E+05-8.847564458850E-09-2.544893886740E+00 3.399327397350E-08", "     9.454554043210E-01 2.784062500000E+02 1.430349909420E+00-7.319233446880E-09", "    -2.057228548970E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-4.299999911690E-09-4.300000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C28 2026 12 18 00 00 00 5.892313783990E-04 3.567812711940E-12 0.000000000000E+00", "     1.000000000000E+00-3.593750000000E+00 4.459471469170E-09 1.729024318860E+00", "    -1.182779669760E-07 2.179368166250E-04 3.838911652570E-06 5.282628280640E+03", "     4.320000000000E+05 7.450580596920E-09-2.545235899430E+00-5.122274160390E-09", "     9.453294368340E-01 2.747812500000E+02-9.423742560020E-01-7.329948178910E-09", "    -2.457245211270E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-4.299999911690E-09-4.300000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C29 2026 12 18 00 00 00 3.964756615460E-05 5.299760630350E-12 0.000000000000E+00", "     1.000000000000E+00 7.218750000000E+00 4.526974280940E-09-2.574610118270E+00", "     3.948807716370E-07 1.336085842920E-04 3.697350621220E-06 5.282654680250E+03", "     4.320000000000E+05 6.891787052150E-08-2.586527553650E+00 8.381903171540E-09", "     9.431125658870E-01 2.790000000000E+02 1.104235424130E+00-7.341377226400E-09", "    -1.232194182980E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 2.000000026700E-10 2.000000000000E-10", "     4.320000000000E+05 1.000000000000E+00", "C30 2026 12 18 00 00 00 5.853140028190E-04 6.802558516480E-12 0.000000000000E+00", "     1.000000000000E+00 1.078125000000E+01 4.542689221240E-09-1.366966967730E+00", "     5.559995770450E-07 5.472983466460E-04 3.613065928220E-06 5.282646265030E+03", "     4.320000000000E+05 3.166496753690E-08-2.586069315050E+00 4.284083843230E-08", "     9.430685247380E-01 2.808906250000E+02 6.758024163980E-01-7.339234280000E-09", "    -1.371485699310E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-9.699999914400E-09-9.700000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C31 2026 12 18 00 00 00 6.377927493300E-04-9.235279208040E-12 0.000000000000E+00", "     1.000000000000E+00 6.375000000000E+00 4.515545233440E-09 2.393468566140E+00", "     3.068707883360E-07 7.942776428540E-04 4.262197762730E-06 5.282665664670E+03", "     4.320000000000E+05-4.796311259270E-08-2.589307710970E+00-2.328306436540E-08", "     9.385985946390E-01 2.638437500000E+02 8.467731344480E-01-7.273874414640E-09", "    -1.842933908450E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-1.400000004810E-09-1.400000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C32 2026 12 18 00 00 00-8.969884365800E-04-8.437694987150E-13 0.000000000000E+00", "     1.000000000000E+00-4.531250000000E+00 3.287994101010E-09-1.286906435170E+00", "    -1.275911927220E-07 4.952884046360E-04 7.720198482280E-06 5.282633691790E+03", "     4.320000000000E+05-9.778887033460E-09-4.372660178620E-01 3.725290298460E-09", "     9.913749574660E-01 2.215000000000E+02-7.588279123200E-01-6.589560195920E-09", "     3.085842823450E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-8.199999790290E-09-8.200000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C33 2026 12 18 00 00 00-9.515155106783E-04-4.968470079803E-12 0.000000000000E+00", "     1.000000000000E+00-4.953125000000E+00 3.331210186847E-09-5.822667874174E-01", "    -3.697350621223E-07 3.321076510474E-04 7.599592208862E-06 5.282635354996E+03", "     4.320000000000E+05 5.820766091347E-08-4.373598362613E-01 2.002343535423E-08", "     9.914069953722E-01 2.237500000000E+02 1.121930892925E-01-6.665634793302E-09", "     2.417957860507E-10 0.000000000000E+00 1.093000000000E+03", "     2.000000000000E+00 0.000000000000E+00-4.510000000000E-08-4.510000000000E-08", "     4.320000000000E+05 0.000000000000E+00", "C34 2026 12 18 00 00 00 9.433119557800E-04-1.908695423940E-12 0.000000000000E+00", "     1.000000000000E+00 2.000000000000E+00 4.536974697490E-09 1.620667581550E+00", "     1.746229827400E-07 5.773857701570E-04 4.299916327000E-06 5.282663862230E+03", "     4.320000000000E+05-7.310882210730E-08-2.586158140510E+00-1.210719347000E-08", "     9.412196303530E-01 2.645000000000E+02 8.515792870100E-01-7.294232405490E-09", "    -1.564350875780E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-6.200000068900E-09-6.200000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C35 2026 12 18 00 00 00-6.908990908414E-04-1.686029094117E-11 0.000000000000E+00", "     1.000000000000E+00 9.281250000000E+00 4.445185159804E-09-2.984700909916E+00", "     4.009343683720E-07 8.908471791074E-04 4.210509359837E-06 5.282618087769E+03", "     4.320000000000E+05 1.722946763039E-08-2.586154475897E+00-1.066364347935E-07", "     9.412950847414E-01 2.648437500000E+02 7.321643285317E-01-7.321733551020E-09", "    -1.710785546799E-10 0.000000000000E+00 1.093000000000E+03", "     2.000000000000E+00 0.000000000000E+00-2.700000000000E-09-2.700000000000E-09", "     4.320000000000E+05 0.000000000000E+00", "C36 2026 12 18 00 00 00 1.889792038130E-04-6.594724766270E-12 0.000000000000E+00", "     1.000000000000E+00-1.273437500000E+01 4.073741116240E-09 1.020082588910E+00", "    -5.764886736870E-07 4.655227530750E-04 1.022126525640E-05 5.282651994710E+03", "     4.320000000000E+05 1.909211277960E-08 1.647279607720E+00 2.561137080190E-08", "     9.449047049020E-01 1.470468750000E+02-4.330405091900E-01-6.828141562360E-09", "    -4.750197864810E-11 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-2.069999993640E-08-2.070000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C37 2026 12 18 00 00 00-8.400997612630E-04 3.486988475740E-12 0.000000000000E+00", "     1.000000000000E+00-1.342187500000E+01 3.983023051750E-09 1.778091524580E+00", "    -6.612390279770E-07 6.922488100830E-04 1.110183075070E-05 5.282674346920E+03", "     4.320000000000E+05 1.257285475730E-08 1.647148735060E+00-2.002343535420E-08", "     9.449188205990E-01 1.240000000000E+02 3.877822228120E-01-6.852785446020E-09", "    -1.110760553350E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-1.679999961370E-08-1.680000000000E-08", "     4.320000000000E+05 1.000000000000E+00", "C38 2026 12 18 00 00 00 1.519615761940E-04 6.181721801110E-13 0.000000000000E+00", "     1.000000000000E+00 1.875000000000E+00 4.629478550650E-09 8.202361106290E-01", "     2.449378371240E-07 5.810324801130E-04 4.089437425140E-06 5.282660203930E+03", "     4.320000000000E+05 2.561137080190E-08-2.590056540700E+00 5.634501576420E-08", "     9.381286409830E-01 2.670625000000E+02 7.883879349280E-01-7.429952344480E-09", "    -2.200091642650E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-3.300000051000E-09-3.300000000000E-09", "     4.320000000000E+05 1.000000000000E+00", "C39 2026 12 18 00 00 00-8.594078244641E-04 6.408207298136E-12 0.000000000000E+00", "     1.000000000000E+00 3.125000000000E-02 3.912305820384E-09-9.672391015510E-01", "     1.266598701477E-07 7.947116391733E-04 9.889248758554E-06 5.282665763855E+03", "     4.320000000000E+05 9.313225746155E-09 1.654903418033E+00-6.519258022308E-09", "     9.488470058007E-01 1.540000000000E+02 7.967623685108E-01-6.820641249943E-09", "    -2.285809498855E-11 0.000000000000E+00 1.093000000000E+03", "     2.000000000000E+00 0.000000000000E+00 1.930000000000E-08 1.930000000000E-08", "     4.320000000000E+05 0.000000000000E+00", "C40 2026 12 18 00 00 00-4.586493596435E-04-4.416911281169E-12 0.000000000000E+00", "     1.000000000000E+00-8.281250000000E+00 3.968022426918E-09 6.499516079505E-01", "    -5.243346095085E-07 1.157638733275E-03 1.072511076927E-05 5.282647642136E+03", "     4.320000000000E+05-4.470348358154E-08 1.655459743835E+00-8.847564458847E-09", "     9.488716091569E-01 1.374375000000E+02 7.429849059722E-01-6.795997366283E-09", "    -9.536111503035E-11 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00 1.810000000000E-08 1.810000000000E-08", "     4.320000000000E+05 0.000000000000E+00 0.000000000000E+00 0.000000000000E+00", "C41 2026 12 18 00 00 00-9.481043089181E-04 4.546585330445E-12 0.000000000000E+00", "     1.000000000000E+00-3.515625000000E+00 3.289065574212E-09-2.893347673830E-02", "    -1.159496605396E-07 1.675246632658E-03 7.878988981247E-06 5.282629707336E+03", "     4.320000000000E+05 1.257285475731E-08-4.351564651220E-01-6.798654794693E-08", "     9.902316708952E-01 2.193437500000E+02-1.180415660113E+00-6.622418707464E-09", "     2.653681965077E-10 0.000000000000E+00 1.093000000000E+03", "     2.000000000000E+00 0.000000000000E+00-2.400000000000E-08-2.400000000000E-08", "     4.320000000000E+05 0.000000000000E+00", "C42 2026 12 18 00 00 00-9.500141022730E-04-6.680878072980E-12 0.000000000000E+00", "     1.000000000000E+00 2.015625000000E+00 3.353353966370E-09 1.289972666120E+00", "    -3.725290298460E-09 1.386702759190E-03 6.907153874640E-06 5.282633855820E+03", "     4.320000000000E+05 4.144385457040E-08-4.345476790780E-01-1.210719347000E-08", "     9.902587656010E-01 2.347812500000E+02-9.360255528790E-01-6.692778781100E-09", "     2.803688213440E-10 0.000000000000E+00 1.093000000000E+03 0.000000000000E+00", "     2.000000000000E+00 0.000000000000E+00-3.270000092930E-08-3.270000000000E-08", "     4.320000000000E+05 1.000000000000E+00"], 300);
  return `${_M0MPC15array5Array4joinGsE(lines, _M0FP46yydawx7moonsat3src3bds19sample__rinex__textN6recordS782)}\n`;
}
function _M0FP46yydawx7moonsat3src3bds17days__from__civil(y, m, d) {
  const y2 = m <= 2 ? y - 1 | 0 : y;
  const era = (y2 >= 0 ? y2 : y2 - 399 | 0) / 400 | 0;
  const yoe = y2 - (Math.imul(era, 400) | 0) | 0;
  const mp = m + (m > 2 ? -3 : 9) | 0;
  const doy = ((((Math.imul(153, mp) | 0) + 2 | 0) / 5 | 0) + d | 0) - 1 | 0;
  const doe = (((Math.imul(yoe, 365) | 0) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) + doy | 0;
  return BigInt.asUintN(64, BigInt(((Math.imul(era, 146097) | 0) + doe | 0) - 719468 | 0));
}
function _M0FP46yydawx7moonsat3src3bds14civil__to__bdt(year, month, day, hour, minute, second) {
  const bdt_epoch_days = _M0FP46yydawx7moonsat3src3bds17days__from__civil(2006, 1, 1);
  const secs = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, _M0FP46yydawx7moonsat3src3bds17days__from__civil(year, month, day) - bdt_epoch_days) * 86400n) + BigInt.asUintN(64, BigInt(((Math.imul(hour, 3600) | 0) + (Math.imul(minute, 60) | 0) | 0) + second | 0)));
  let _tmp;
  if (BigInt.asIntN(64, secs) >= BigInt.asIntN(64, 0n)) {
    if (604800n === 0n) {
      $panic();
    }
    _tmp = BigInt.asUintN(64, BigInt.asIntN(64, secs) / BigInt.asIntN(64, 604800n));
  } else {
    const _tmp$2 = BigInt.asUintN(64, secs - 604799n);
    if (604800n === 0n) {
      $panic();
    }
    _tmp = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$2) / BigInt.asIntN(64, 604800n));
  }
  const week = Number(BigInt.asIntN(32, _tmp)) | 0;
  const sow = $f64_convert_i64(BigInt.asIntN(64, BigInt.asUintN(64, secs - BigInt.asUintN(64, BigInt.asUintN(64, BigInt(week)) * 604800n))));
  return { _0: week, _1: sow };
}
function _M0FP46yydawx7moonsat3src3bds9strip__cr(s) {
  let _tmp;
  if ((s.end - s.start | 0) > 0) {
    const _bind = (s.end - s.start | 0) - 1 | 0;
    if (_bind < 0 || _bind >= (s.end - s.start | 0)) {
      $panic();
    }
    _tmp = s.str.charCodeAt(s.start + _bind | 0) === 13;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = (s.end - s.start | 0) - 1 | 0;
    const _bind$2 = s.str;
    const _bind$3 = s.start;
    const _bind$4 = s.end;
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$2, _bind$3, _bind$3, _bind$4, _bind);
    return new _M0TPC16string10StringView(_bind$2, _bind$3, _bind$5);
  } else {
    return s;
  }
}
function _M0FP46yydawx7moonsat3src3bds10rnx__slice(s, start, end) {
  if (start >= (s.end - s.start | 0)) {
    return _M0FP46yydawx7moonsat3src3bds10rnx__sliceN6recordS810;
  } else {
    const e = end > (s.end - s.start | 0) ? s.end - s.start | 0 : end;
    const _bind = s.str;
    const _bind$2 = s.start;
    const _bind$3 = s.end;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, _bind$2, _bind$3, start);
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, _bind$2, _bind$4, _bind$3, e);
    return new _M0TPC16string10StringView(_bind, _bind$4, _bind$5);
  }
}
function _M0FP46yydawx7moonsat3src3bds10rnx__field(line, row, col) {
  return row === 0 ? _M0FP46yydawx7moonsat3src3bds10rnx__slice(line, 23 + (Math.imul(19, col) | 0) | 0, 23 + (Math.imul(19, col + 1 | 0) | 0) | 0) : _M0FP46yydawx7moonsat3src3bds10rnx__slice(line, 4 + (Math.imul(19, col) | 0) | 0, 4 + (Math.imul(19, col + 1 | 0) | 0) | 0);
}
function _M0FP46yydawx7moonsat3src3bds13rnx__parse__f(s) {
  const t = _M0MPC16string10StringView12replace__all(_M0MPC16string10StringView12replace__all(_M0MPC16string10StringView4trim(s, undefined), _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS823, _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS824), _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS825, _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6recordS826);
  if ((t.end - t.start | 0) === 0) {
    return _M0FP46yydawx7moonsat3src3bds13rnx__parse__fN6constrS827;
  }
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(t);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    if (_bind$2 !== _bind$2 || (_bind$2 > _M0FPB18double__max__value || _bind$2 < _M0FPB18double__min__value)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, t);
      return new _M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadNumber(_string_builder.val));
    } else {
      return new _M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE2Ok(_bind$2);
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, t);
  return new _M0DTPB6ResultGdRP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadNumber(_string_builder.val));
}
function _M0FP46yydawx7moonsat3src3bds15days__in__month(y, m) {
  if (m === 4 || (m === 6 || (m === 9 || m === 11))) {
    return 30;
  } else {
    if (m === 2) {
      const leap = (y % 4 | 0) === 0 && (y % 100 | 0) !== 0 || (y % 400 | 0) === 0;
      return leap ? 29 : 28;
    } else {
      return 31;
    }
  }
}
function _M0FP46yydawx7moonsat3src3bds13rnx__parse__i(s) {
  const _bind = _M0FP46yydawx7moonsat3src3bds13rnx__parse__f(s);
  if (_bind.$tag === 0) {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPB6ResultGiRP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
  } else {
    const _Ok = _bind;
    const _v = _Ok._0;
    return new _M0DTPB6ResultGiRP46yydawx7moonsat3src3bds10RinexErrorE2Ok(_M0MPC16double6Double7to__int(_v));
  }
}
function _M0FP46yydawx7moonsat3src3bds8rnx__get(lines, base, idx) {
  const li = idx < 3 ? 0 : idx < 27 ? 1 + ((idx - 3 | 0) / 4 | 0) | 0 : 7;
  const col = idx < 3 ? idx : idx < 27 ? (idx - 3 | 0) % 4 | 0 : idx - 27 | 0;
  const _bind = base + li | 0;
  if (_bind < 0 || _bind >= lines.len) {
    $panic();
  }
  return _M0FP46yydawx7moonsat3src3bds10rnx__field(lines.buf[_bind], li, col);
}
function _M0FP46yydawx7moonsat3src3bds17parse__rinex__nav(text) {
  const lines = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  const _it = _M0MPC16string6String5split(text, _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS850);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _raw = _Some;
      const s = _M0FP46yydawx7moonsat3src3bds9strip__cr(_raw);
      _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(lines, s);
      continue;
    }
  }
  let hdr_end = -1;
  const _bind = lines.len;
  const _bind$2 = lines.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const l = _bind$2[i];
      if (_M0MPC16string10StringView8contains(l, _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS851)) {
        hdr_end = i;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (hdr_end < 0) {
    return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_M0DTP46yydawx7moonsat3src3bds10RinexError11NoHeaderEnd__);
  }
  const out = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavE([], 0);
  let i = hdr_end + 1 | 0;
  while (true) {
    if (i < lines.len) {
      const _bind$3 = i;
      if (_bind$3 < 0 || _bind$3 >= lines.len) {
        $panic();
      }
      const l = lines.buf[_bind$3];
      let _tmp$2;
      if ((l.end - l.start | 0) < 3) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _bind$4 = l.str;
        const _bind$5 = l.start;
        const _bind$6 = l.end;
        const _bind$7 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$4, _bind$5, _bind$6, 0);
        const _bind$8 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$4, _bind$5, _bind$7, _bind$6, 1);
        if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(new _M0TPC16string10StringView(_bind$4, _bind$7, _bind$8), _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS852)) {
          _tmp$3 = true;
        } else {
          _tmp$3 = _M0MPC16string10StringView11has__prefix(l, _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6recordS853);
        }
        _tmp$2 = _tmp$3;
      }
      if (_tmp$2) {
        i = i + 1 | 0;
        continue;
      }
      if ((i + 8 | 0) > lines.len) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "truncated 8-line record at line ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord(_string_builder.val));
      }
      const prn_s = _M0MPC16string10StringView4trim(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 1, 3), undefined);
      let prn;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$4 = _M0FPC28internal7strconv18parse__int_2einner(prn_s, 0);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            prn = _ok._0;
          } else {
            const _err = _bind$4;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        return _M0FP46yydawx7moonsat3src3bds17parse__rinex__navN6constrS855;
      }
      if (prn < 1 || prn > 63) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "BDS PRN out of range 1..63: ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, prn);
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord(_string_builder.val));
      }
      const _bind$4 = _M0FP46yydawx7moonsat3src3bds13rnx__parse__i(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 4, 8));
      let y;
      if (_bind$4.$tag === 0) {
        const _Err = _bind$4;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
      } else {
        const _Ok = _bind$4;
        y = _Ok._0;
      }
      const _bind$5 = _M0FP46yydawx7moonsat3src3bds13rnx__parse__i(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 9, 11));
      let mo;
      if (_bind$5.$tag === 0) {
        const _Err = _bind$5;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
      } else {
        const _Ok = _bind$5;
        mo = _Ok._0;
      }
      const _bind$6 = _M0FP46yydawx7moonsat3src3bds13rnx__parse__i(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 12, 14));
      let d;
      if (_bind$6.$tag === 0) {
        const _Err = _bind$6;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
      } else {
        const _Ok = _bind$6;
        d = _Ok._0;
      }
      const _bind$7 = _M0FP46yydawx7moonsat3src3bds13rnx__parse__i(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 15, 17));
      let hh;
      if (_bind$7.$tag === 0) {
        const _Err = _bind$7;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
      } else {
        const _Ok = _bind$7;
        hh = _Ok._0;
      }
      const _bind$8 = _M0FP46yydawx7moonsat3src3bds13rnx__parse__i(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 18, 20));
      let mm;
      if (_bind$8.$tag === 0) {
        const _Err = _bind$8;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
      } else {
        const _Ok = _bind$8;
        mm = _Ok._0;
      }
      const _bind$9 = _M0FP46yydawx7moonsat3src3bds13rnx__parse__i(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 21, 23));
      let ss;
      if (_bind$9.$tag === 0) {
        const _Err = _bind$9;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
      } else {
        const _Ok = _bind$9;
        ss = _Ok._0;
      }
      if (y < 1 || (y > 9999 || (mo < 1 || (mo > 12 || (d < 1 || (d > _M0FP46yydawx7moonsat3src3bds15days__in__month(y, mo) || (hh < 0 || (hh > 23 || (mm < 0 || (mm > 59 || (ss < 0 || ss > 60))))))))))) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "invalid BDT epoch fields on line ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord(_string_builder.val));
      }
      let _tmp$3 = 1;
      while (true) {
        const k = _tmp$3;
        if (k < 8) {
          const _bind$10 = i + k | 0;
          if (_bind$10 < 0 || _bind$10 >= lines.len) {
            $panic();
          }
          const nl = lines.buf[_bind$10];
          const _bind$11 = _M0MPC16string10StringView4trim(_M0FP46yydawx7moonsat3src3bds10rnx__slice(nl, 0, 4), undefined);
          if ((_bind$11.end - _bind$11.start | 0) > 0) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "expected continuation line for C";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, prn);
            return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord(_string_builder.val));
          }
          _tmp$3 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v = new _M0TPB5ArrayGdE([], 0);
      let _tmp$4 = 0;
      while (true) {
        const idx = _tmp$4;
        if (idx < 29) {
          const _bind$10 = _M0FP46yydawx7moonsat3src3bds13rnx__parse__f(_M0FP46yydawx7moonsat3src3bds8rnx__get(lines, i, idx));
          if (_bind$10.$tag === 0) {
            const _Err = _bind$10;
            const _e = _Err._0;
            return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(_e);
          } else {
            const _Ok = _bind$10;
            const _x = _Ok._0;
            _M0MPC15array5Array4pushGdE(v, _x);
          }
          _tmp$4 = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (10 >= v.len) {
        $panic();
      }
      const sqrt_a = v.buf[10];
      if (!(sqrt_a > 2500) || (sqrt_a > _M0FPB18double__max__value || sqrt_a < _M0FPB18double__min__value)) {
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError16BadSemiMajorAxis(prn));
      }
      let _tmp$5;
      if (8 >= v.len) {
        $panic();
      }
      if (v.buf[8] >= 0) {
        if (8 >= v.len) {
          $panic();
        }
        _tmp$5 = v.buf[8] < 1;
      } else {
        _tmp$5 = false;
      }
      if (!_tmp$5) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "eccentricity out of range for C";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, prn);
        return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds10RinexError9BadRecord(_string_builder.val));
      }
      const _bind$10 = _M0FP46yydawx7moonsat3src3bds14civil__to__bdt(y, mo, d, hh, mm, ss);
      const _week = _bind$10._0;
      const _sow_clock = _bind$10._1;
      const _tmp$6 = sqrt_a * sqrt_a;
      if (8 >= v.len) {
        $panic();
      }
      const _tmp$7 = v.buf[8];
      if (15 >= v.len) {
        $panic();
      }
      const _tmp$8 = v.buf[15];
      if (13 >= v.len) {
        $panic();
      }
      const _tmp$9 = v.buf[13];
      if (17 >= v.len) {
        $panic();
      }
      const _tmp$10 = v.buf[17];
      if (6 >= v.len) {
        $panic();
      }
      const _tmp$11 = v.buf[6];
      if (5 >= v.len) {
        $panic();
      }
      const _tmp$12 = v.buf[5];
      if (18 >= v.len) {
        $panic();
      }
      const _tmp$13 = v.buf[18];
      if (19 >= v.len) {
        $panic();
      }
      const _tmp$14 = v.buf[19];
      if (7 >= v.len) {
        $panic();
      }
      const _tmp$15 = v.buf[7];
      if (9 >= v.len) {
        $panic();
      }
      const _tmp$16 = v.buf[9];
      if (16 >= v.len) {
        $panic();
      }
      const _tmp$17 = v.buf[16];
      if (4 >= v.len) {
        $panic();
      }
      const _tmp$18 = v.buf[4];
      if (12 >= v.len) {
        $panic();
      }
      const _tmp$19 = v.buf[12];
      if (14 >= v.len) {
        $panic();
      }
      const _tmp$20 = v.buf[14];
      if (11 >= v.len) {
        $panic();
      }
      const _tmp$21 = v.buf[11];
      if (11 >= v.len) {
        $panic();
      }
      const _tmp$22 = v.buf[11];
      if (0 >= v.len) {
        $panic();
      }
      const _tmp$23 = v.buf[0];
      if (1 >= v.len) {
        $panic();
      }
      const _tmp$24 = v.buf[1];
      if (2 >= v.len) {
        $panic();
      }
      const eph = new _M0TP46yydawx7moonsat3src3bds9Ephemeris(prn, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _sow_clock, _tmp$23, _tmp$24, v.buf[2]);
      if (23 >= v.len) {
        $panic();
      }
      const _tmp$25 = v.buf[23];
      if (24 >= v.len) {
        $panic();
      }
      const _tmp$26 = v.buf[24] === 0;
      if (25 >= v.len) {
        $panic();
      }
      const _tmp$27 = v.buf[25];
      if (26 >= v.len) {
        $panic();
      }
      const _tmp$28 = v.buf[26];
      if (3 >= v.len) {
        $panic();
      }
      const _tmp$29 = _M0MPC16double6Double7to__int(v.buf[3]);
      if (28 >= v.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(out, new _M0TP46yydawx7moonsat3src3bds8RinexNav(prn, _week, _sow_clock, eph, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _M0MPC16double6Double7to__int(v.buf[28])));
      i = i + 8 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavERP46yydawx7moonsat3src3bds10RinexErrorE2Ok(out);
}
function _M0FP46yydawx7moonsat3src3bds18header__iono__vals(l) {
  const vals = new _M0TPB5ArrayGdE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 4) {
      const s = _M0MPC16string10StringView4trim(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 5 + (Math.imul(12, i) | 0) | 0, 17 + (Math.imul(12, i) | 0) | 0), undefined);
      const _bind = _M0FP46yydawx7moonsat3src3bds13rnx__parse__f(s);
      let x;
      if (_bind.$tag === 1) {
        const _Ok = _bind;
        x = _Ok._0;
      } else {
        return undefined;
      }
      _M0MPC15array5Array4pushGdE(vals, x);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return vals;
}
function _M0FP46yydawx7moonsat3src3bds15non__zero__iono(l) {
  const _bind = _M0FP46yydawx7moonsat3src3bds18header__iono__vals(l);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _v = _Some;
    let _tmp;
    if (0 >= _v.len) {
      $panic();
    }
    if (_v.buf[0] === 0) {
      let _tmp$2;
      if (1 >= _v.len) {
        $panic();
      }
      if (_v.buf[1] === 0) {
        let _tmp$3;
        if (2 >= _v.len) {
          $panic();
        }
        if (_v.buf[2] === 0) {
          if (3 >= _v.len) {
            $panic();
          }
          _tmp$3 = _v.buf[3] === 0;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return undefined;
    } else {
      return _v;
    }
  }
}
function _M0FP46yydawx7moonsat3src3bds18parse__rinex__iono(text) {
  const alphas = new _M0TPB5ArrayGUsRPB5ArrayGdEEE([], 0);
  const betas = new _M0TPB5ArrayGUsRPB5ArrayGdEEE([], 0);
  const _it = _M0MPC16string6String5split(text, _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS949);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _raw = _Some;
      const l = _M0FP46yydawx7moonsat3src3bds9strip__cr(_raw);
      if (_M0MPC16string10StringView8contains(l, _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS950)) {
        break;
      }
      const tag = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_M0FP46yydawx7moonsat3src3bds10rnx__slice(l, 53, 60), undefined));
      if (_M0MPC16string10StringView11has__prefix(l, _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS951)) {
        const _bind$2 = _M0FP46yydawx7moonsat3src3bds15non__zero__iono(l);
        if (_bind$2 === undefined) {
        } else {
          const _Some$2 = _bind$2;
          const _v = _Some$2;
          _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(alphas, { _0: tag, _1: _v });
        }
      } else {
        if (_M0MPC16string10StringView11has__prefix(l, _M0FP46yydawx7moonsat3src3bds18parse__rinex__ionoN6recordS952)) {
          const _bind$2 = _M0FP46yydawx7moonsat3src3bds15non__zero__iono(l);
          if (_bind$2 === undefined) {
          } else {
            const _Some$2 = _bind$2;
            const _v = _Some$2;
            _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(betas, { _0: tag, _1: _v });
          }
        }
      }
      continue;
    }
  }
  if (alphas.len === 0 || betas.len === 0) {
    return undefined;
  }
  let ai = -1;
  let bi = -1;
  const _bind = alphas.len;
  const _bind$2 = alphas.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const a = _bind$2[i];
      const _bind$3 = betas.len;
      const _bind$4 = betas.buf;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < _bind$3) {
          const b = _bind$4[j];
          if (a._0.length > 0 && a._0 === b._0) {
            ai = i;
            bi = j;
            break;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (ai >= 0) {
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (ai < 0) {
    let ua = -1;
    let ub = -1;
    const _bind$3 = alphas.len;
    const _bind$4 = alphas.buf;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        const a = _bind$4[i];
        if (a._0.length === 0) {
          ua = i;
          break;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$5 = betas.len;
    const _bind$6 = betas.buf;
    let _tmp$3 = 0;
    while (true) {
      const j = _tmp$3;
      if (j < _bind$5) {
        const b = _bind$6[j];
        if (b._0.length === 0) {
          ub = j;
          break;
        }
        _tmp$3 = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (ua < 0 || ub < 0) {
      return undefined;
    }
    ai = ua;
    bi = ub;
  }
  const _bind$3 = ai;
  if (_bind$3 < 0 || _bind$3 >= alphas.len) {
    $panic();
  }
  const a = alphas.buf[_bind$3]._1;
  const _bind$4 = bi;
  if (_bind$4 < 0 || _bind$4 >= betas.len) {
    $panic();
  }
  const b = betas.buf[_bind$4]._1;
  if (0 >= a.len) {
    $panic();
  }
  const _tmp$2 = a.buf[0];
  if (1 >= a.len) {
    $panic();
  }
  const _tmp$3 = a.buf[1];
  if (2 >= a.len) {
    $panic();
  }
  const _tmp$4 = a.buf[2];
  if (3 >= a.len) {
    $panic();
  }
  const _tmp$5 = a.buf[3];
  if (0 >= b.len) {
    $panic();
  }
  const _tmp$6 = b.buf[0];
  if (1 >= b.len) {
    $panic();
  }
  const _tmp$7 = b.buf[1];
  if (2 >= b.len) {
    $panic();
  }
  const _tmp$8 = b.buf[2];
  if (3 >= b.len) {
    $panic();
  }
  return new _M0TP46yydawx7moonsat3src3bds9IonoModel(_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, b.buf[3]);
}
function _M0FP46yydawx7moonsat3src3bds12orbit__class(prn, a) {
  return _M0FP46yydawx7moonsat3src3bds12is__geo__prn(prn) ? "GEO" : a > 35000000 ? "IGSO" : "MEO";
}
function _M0MP46yydawx7moonsat3src3bds9D1Message13to__ephemeris(self) {
  const sqrt_a = $f64_convert_i64(BigInt.asIntN(64, self.sqrt_a_raw)) * 1.9073486328125e-06;
  const toe = $f64_convert_i64(BigInt.asIntN(64, self.toe_raw)) * 8;
  return new _M0TP46yydawx7moonsat3src3bds9Ephemeris(self.prn, sqrt_a * sqrt_a, $f64_convert_i64(BigInt.asIntN(64, self.ecc_raw)) * 1.16415321826934814e-10, $f64_convert_i64(BigInt.asIntN(64, self.i0_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.omega0_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.omega_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.m0_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.delta_n_raw)) * 3.57157734196083893e-13, $f64_convert_i64(BigInt.asIntN(64, self.omega_dot_raw)) * 3.57157734196083893e-13, $f64_convert_i64(BigInt.asIntN(64, self.idot_raw)) * 3.57157734196083893e-13, $f64_convert_i64(BigInt.asIntN(64, self.cuc_raw)) * 4.65661287307739258e-10, $f64_convert_i64(BigInt.asIntN(64, self.cus_raw)) * 4.65661287307739258e-10, $f64_convert_i64(BigInt.asIntN(64, self.crc_raw)) * 0.015625, $f64_convert_i64(BigInt.asIntN(64, self.crs_raw)) * 0.015625, $f64_convert_i64(BigInt.asIntN(64, self.cic_raw)) * 4.65661287307739258e-10, $f64_convert_i64(BigInt.asIntN(64, self.cis_raw)) * 4.65661287307739258e-10, toe, toe, $f64_convert_i64(BigInt.asIntN(64, self.toc_raw)) * 8, $f64_convert_i64(BigInt.asIntN(64, self.af0_raw)) * 1.16415321826934814e-10, $f64_convert_i64(BigInt.asIntN(64, self.af1_raw)) * 8.88178419700125232e-16, $f64_convert_i64(BigInt.asIntN(64, self.af2_raw)) * 1.35525271560688054e-20);
}
function _M0FP46yydawx7moonsat3src3bds9check__id(hdr, want) {
  if (hdr.id !== want) {
    return new _M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds7D1Error13BadSubframeId(hdr.id));
  }
  return new _M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(undefined);
}
function _M0FP46yydawx7moonsat3src3bds17decode__sf1__norm(bits) {
  const _bind = _M0FP46yydawx7moonsat3src3bds20decode__header__norm(bits);
  if (_bind.$tag === 0) {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf1RP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
  } else {
    const _Ok = _bind;
    const _hdr = _Ok._0;
    const _bind$2 = _M0FP46yydawx7moonsat3src3bds9check__id(_hdr, 1);
    if (_bind$2.$tag === 0) {
      const _Err = _bind$2;
      const _e = _Err._0;
      return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf1RP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
    } else {
      return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf1RP46yydawx7moonsat3src3bds7D1ErrorE2Ok(new _M0TP46yydawx7moonsat3src3bds3Sf1(_hdr.sow, BigInt.asUintN(64, _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds8p__sath1)) === BigInt.asUintN(64, 1n), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds7p__aodc), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds7p__urai), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds5p__wn), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds6p__toc), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds7p__tgd1), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds7p__tgd2), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds9p__alpha0), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds9p__alpha1), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds9p__alpha2), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds9p__alpha3), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds8p__beta0), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds8p__beta1), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds8p__beta2), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds8p__beta3), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds5p__a2), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds5p__a0), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds5p__a1), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds7p__aode)));
    }
  }
}
function _M0FP46yydawx7moonsat3src3bds17decode__sf2__norm(bits) {
  const _bind = _M0FP46yydawx7moonsat3src3bds20decode__header__norm(bits);
  if (_bind.$tag === 0) {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf2RP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
  } else {
    const _Ok = _bind;
    const _hdr = _Ok._0;
    const _bind$2 = _M0FP46yydawx7moonsat3src3bds9check__id(_hdr, 2);
    if (_bind$2.$tag === 0) {
      const _Err = _bind$2;
      const _e = _Err._0;
      return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf2RP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
    } else {
      return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf2RP46yydawx7moonsat3src3bds7D1ErrorE2Ok(new _M0TP46yydawx7moonsat3src3bds3Sf2(_hdr.sow, _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds11p__delta__n), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds6p__cuc), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds5p__m0), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds4p__e), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds6p__cus), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds6p__crc), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds6p__crs), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds10p__sqrt__a), _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds10p__toe__hi)));
    }
  }
}
function _M0FP46yydawx7moonsat3src3bds17decode__sf3__norm(bits) {
  const _bind = _M0FP46yydawx7moonsat3src3bds20decode__header__norm(bits);
  if (_bind.$tag === 0) {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf3RP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
  } else {
    const _Ok = _bind;
    const _hdr = _Ok._0;
    const _bind$2 = _M0FP46yydawx7moonsat3src3bds9check__id(_hdr, 3);
    if (_bind$2.$tag === 0) {
      const _Err = _bind$2;
      const _e = _Err._0;
      return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf3RP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
    } else {
      return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds3Sf3RP46yydawx7moonsat3src3bds7D1ErrorE2Ok(new _M0TP46yydawx7moonsat3src3bds3Sf3(_hdr.sow, _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds10p__toe__lo), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds5p__i0), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds6p__cic), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds13p__omega__dot), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds6p__cis), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds7p__idot), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds9p__omega0), _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(bits, _M0FP46yydawx7moonsat3src3bds8p__omega)));
    }
  }
}
function _M0FP46yydawx7moonsat3src3bds14build__message(sf1, sf2, sf3, prn) {
  return new _M0TP46yydawx7moonsat3src3bds9D1Message(prn, sf1.week, sf1.sow, sf1.urai, sf1.sath1, sf1.aodc, sf1.aode, sf1.toc_raw, sf1.af0_raw, sf1.af1_raw, sf1.af2_raw, sf1.tgd1_raw, sf1.tgd2_raw, sf1.alpha0, sf1.alpha1, sf1.alpha2, sf1.alpha3, sf1.beta0, sf1.beta1, sf1.beta2, sf1.beta3, sf2.delta_n_raw, sf2.cuc_raw, sf2.cus_raw, sf2.crc_raw, sf2.crs_raw, sf3.cic_raw, sf3.cis_raw, sf2.m0_raw, sf3.omega0_raw, sf3.i0_raw, sf3.omega_raw, sf3.omega_dot_raw, sf3.idot_raw, sf2.sqrt_a_raw, sf2.ecc_raw, BigInt.asUintN(64, BigInt.asUintN(64, sf2.toe_hi << BigInt(15 & 63)) | sf3.toe_lo));
}
function _M0FP46yydawx7moonsat3src3bds10decode__d1(sf1_bits, sf2_bits, sf3_bits, prn) {
  const _bind = _M0FP46yydawx7moonsat3src3bds19normalize__subframe(sf1_bits);
  if (_bind.$tag === 0) {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
  } else {
    const _Ok = _bind;
    const _b1 = _Ok._0;
    const _bind$2 = _M0FP46yydawx7moonsat3src3bds19normalize__subframe(sf2_bits);
    if (_bind$2.$tag === 0) {
      const _Err = _bind$2;
      const _e = _Err._0;
      return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
    } else {
      const _Ok$2 = _bind$2;
      const _b2 = _Ok$2._0;
      const _bind$3 = _M0FP46yydawx7moonsat3src3bds19normalize__subframe(sf3_bits);
      if (_bind$3.$tag === 0) {
        const _Err = _bind$3;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
      } else {
        const _Ok$3 = _bind$3;
        const _b3 = _Ok$3._0;
        const _bind$4 = _M0FP46yydawx7moonsat3src3bds17decode__sf1__norm(_b1);
        if (_bind$4.$tag === 0) {
          const _Err = _bind$4;
          const _e = _Err._0;
          return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
        } else {
          const _Ok$4 = _bind$4;
          const _sf1 = _Ok$4._0;
          const _bind$5 = _M0FP46yydawx7moonsat3src3bds17decode__sf2__norm(_b2);
          if (_bind$5.$tag === 0) {
            const _Err = _bind$5;
            const _e = _Err._0;
            return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
          } else {
            const _Ok$5 = _bind$5;
            const _sf2 = _Ok$5._0;
            const _bind$6 = _M0FP46yydawx7moonsat3src3bds17decode__sf3__norm(_b3);
            if (_bind$6.$tag === 0) {
              const _Err = _bind$6;
              const _e = _Err._0;
              return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
            } else {
              const _Ok$6 = _bind$6;
              const _sf3 = _Ok$6._0;
              return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(_M0FP46yydawx7moonsat3src3bds14build__message(_sf1, _sf2, _sf3, prn));
            }
          }
        }
      }
    }
  }
}
function _M0MP46yydawx7moonsat3src3bds7D1Error8to__text(self) {
  switch (self.$tag) {
    case 0: {
      const _BadLength = self;
      const _n = _BadLength._0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bad subframe length ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _n);
      const _p$2 = " (expected 300)";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return _string_builder.val;
    }
    case 1: {
      return "bad preamble";
    }
    case 2: {
      const _BadSubframeId = self;
      const _id = _BadSubframeId._0;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "bad subframe id ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _id);
      return _string_builder$2.val;
    }
    case 3: {
      const _BchUncorrectable = self;
      const _word = _BchUncorrectable._0;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "BCH uncorrectable in word ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _word);
      return _string_builder$3.val;
    }
    case 4: {
      const _BadAlmanacPage = self;
      const _page = _BadAlmanacPage._0;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "not an almanac page (page ";
      _string_builder$4.val = `${_string_builder$4.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _page);
      const _p$6 = ")";
      _string_builder$4.val = `${_string_builder$4.val}${_p$6}`;
      return _string_builder$4.val;
    }
    case 5: {
      const _BadUtcPage = self;
      const _page$2 = _BadUtcPage._0;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "not the UTC parameter page (page ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _page$2);
      const _p$8 = ")";
      _string_builder$5.val = `${_string_builder$5.val}${_p$8}`;
      return _string_builder$5.val;
    }
    case 6: {
      const _BadD2Page = self;
      const _page$3 = _BadD2Page._0;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$9 = "not a D2 subframe 1 navigation page (page ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _page$3);
      const _p$10 = ")";
      _string_builder$6.val = `${_string_builder$6.val}${_p$10}`;
      return _string_builder$6.val;
    }
    default: {
      const _BadField = self;
      return _BadField._0;
    }
  }
}
function _M0MP46yydawx7moonsat3src3bds6BitVec9from__hex(hex) {
  const values = new _M0TPB5ArrayGiE([], 0);
  const _bind = hex.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = hex.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = hex.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const v = _decoded_char >= 48 && _decoded_char <= 57 ? _decoded_char - 48 | 0 : _decoded_char >= 97 && _decoded_char <= 102 ? (_decoded_char - 97 | 0) + 10 | 0 : _decoded_char >= 65 && _decoded_char <= 70 ? (_decoded_char - 65 | 0) + 10 | 0 : -1;
      if (v >= 0) {
        _M0MPC15array5Array4pushGiE(values, v);
      } else {
        if (_decoded_char !== 32 && (_decoded_char !== 10 && (_decoded_char !== 13 && _decoded_char !== 9))) {
          return undefined;
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const bv = _M0MP46yydawx7moonsat3src3bds6BitVec3new(Math.imul(values.len, 4) | 0);
  const _bind$2 = values.len;
  const _bind$3 = values.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$2) {
      const v = _bind$3[i];
      let _tmp$3 = 0;
      while (true) {
        const j = _tmp$3;
        if (j < 4) {
          const _p = ((Math.imul(i, 4) | 0) + j | 0) + 1 | 0;
          const _p$2 = (v >> (3 - j | 0) & 1) === 1;
          const _tmp$4 = bv.bits;
          const _tmp$5 = _p - 1 | 0;
          if (_tmp$5 >>> 0 < _tmp$4.length) {
            _tmp$4[_tmp$5] = _p$2;
          } else {
            $oob();
          }
          _tmp$3 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return bv;
}
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGORP46yydawx7moonsat3src3bds9IonoModelEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGORP46yydawx7moonsat3src3bds9IonoModelE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGORP46yydawx7moonsat3src3bds9IonoModelEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGORP46yydawx7moonsat3src3bds9IonoModelE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGORP46yydawx7moonsat3src3bds9IonoModelE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGlE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGlE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGORP46yydawx7moonsat3src3bds9IonoModelE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGORP46yydawx7moonsat3src3bds9IonoModelE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS1504);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS1504);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS1504));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGlE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC15int645Int64PB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS1539GRPC16string10StringViewE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS1538GRPC16string10StringViewE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS1547GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS1546GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRPC16string10StringViewE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS1558GRPC16string10StringViewE;
  }
  return new _M0TPB4IterGRPC16string10StringViewE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS1564GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS1731;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGORP46yydawx7moonsat3src3bds9IonoModelE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGORP46yydawx7moonsat3src3bds9IonoModelE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGORP46yydawx7moonsat3src3bds9IonoModelE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array7reallocGORP46yydawx7moonsat3src3bds9IonoModelE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGORP46yydawx7moonsat3src3bds9IonoModelE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGORP46yydawx7moonsat3src3bds9IonoModelE(self, new_cap);
}
function _M0MPC15array5Array4pushGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRPB5ArrayGRP46yydawx7moonsat3src3bds8RinexNavEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGORP46yydawx7moonsat3src3bds9IonoModelE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGORP46yydawx7moonsat3src3bds9IonoModelE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS2024;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPC16string10StringView12replace__all(self, old, new$$) {
  const len = self.end - self.start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
  const old_len = old.end - old.start | 0;
  const new$2 = _M0MPC16string10StringView9to__owned(new$$);
  if (old_len === 0) {
    buf.val = `${buf.val}${new$2}`;
    const _bind = self.str;
    const _bind$2 = self.start;
    const _bind$3 = self.end;
    let _tmp = _bind$2;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind$3) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$4 = _bind.charCodeAt(_string_index);
          if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
            const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
            if (_bind$5 >= 56320 && _bind$5 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$4;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        buf.val = `${buf.val}${new$2}`;
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = buf.val;
    return new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length);
  } else {
    const first_end = _M0MPC16string10StringView4find(self, old);
    if (first_end === undefined) {
      return self;
    } else {
      const _Some = first_end;
      const _end = _Some;
      let _tmp = self;
      let _tmp$2 = _end;
      while (true) {
        const view = _tmp;
        const end = _tmp$2;
        const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
        _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
        buf.val = `${buf.val}${new$2}`;
        if ((end + old_len | 0) <= len) {
          const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
          const _bind = _M0MPC16string10StringView4find(next_view, old);
          if (_bind === undefined) {
            _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
            break;
          } else {
            const _Some$2 = _bind;
            const _next_end = _Some$2;
            _tmp = next_view;
            _tmp$2 = _next_end;
            continue;
          }
        } else {
          break;
        }
      }
      const _bind = buf.val;
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    }
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0IPC15int645Int64PB4Show10to__string(self) {
  return _M0MPC15int645Int6418to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math4asin(_tmp) {
  return Math.asin(_tmp);
}
function _M0FPC14math5atan2(_tmp, _tmp$2) {
  return Math.atan2(_tmp, _tmp$2);
}
function _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE() {
  return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv14base__err__str));
}
function _M0FPC28internal7strconv25check__and__consume__base(view, base) {
  if (base === 0) {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$3;
                    break _L$4;
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$4;
                    break _L$4;
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$5;
                    break _L$3;
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$6;
                    break _L$3;
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$7;
                    break _L$2;
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$8;
                    break _L$2;
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 10, _1: view, _2: false });
  } else {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$3;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$4;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$5;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$6;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$7;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$8;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return base >= 2 && base <= 36 ? new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: base, _1: view, _2: false }) : _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE();
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGlE() {
  return new _M0DTPC16result6ResultGlRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGiE() {
  return new _M0DTPC16result6ResultGiRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS2244, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS2372;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv19overflow__threshold(base, neg) {
  if (!neg) {
    if (base === 10) {
      return 922337203685477581n;
    } else {
      if (base === 16) {
        return 576460752303423488n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775807n) / BigInt.asIntN(64, _tmp)) + 1n);
      }
    }
  } else {
    if (base === 10) {
      return 17524406870024074036n;
    } else {
      if (base === 16) {
        return 17870283321406128128n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775808n) / BigInt.asIntN(64, _tmp));
      }
    }
  }
}
function _M0FPC28internal7strconv20parse__int64_2einner(str, radix) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(str, _M0FPC28internal7strconv20parse__int64_2einnerN6recordS2378)) {
    let neg;
    let rest;
    _L: {
      let rest$2;
      _L$2: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          switch (_x) {
            case 43: {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = false;
              rest = _x$2;
              break _L;
            }
            case 45: {
              const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = true;
              rest = _x$3;
              break _L;
            }
            default: {
              rest$2 = str;
              break _L$2;
            }
          }
        } else {
          rest$2 = str;
          break _L$2;
        }
      }
      neg = false;
      rest = rest$2;
      break _L;
    }
    const _bind = _M0FPC28internal7strconv25check__and__consume__base(rest, radix);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    const _num_base = _bind$2._0;
    const _rest = _bind$2._1;
    const _allow_underscore = _bind$2._2;
    const overflow_threshold = _M0FPC28internal7strconv19overflow__threshold(_num_base, neg);
    let has_digit;
    if ((_rest.end - _rest.start | 0) >= 1) {
      const _x = _rest.str.charCodeAt(_rest.start);
      if (_x >= 48 && _x <= 57) {
        has_digit = true;
      } else {
        if (_x >= 97 && _x <= 122) {
          has_digit = true;
        } else {
          if (_x >= 65 && _x <= 90) {
            has_digit = true;
          } else {
            if ((_rest.end - _rest.start | 0) >= 2) {
              if (_x === 95) {
                const _x$2 = _rest.str.charCodeAt(_rest.start + 1 | 0);
                has_digit = _x$2 >= 48 && _x$2 <= 57 ? true : _x$2 >= 97 && _x$2 <= 122 ? true : _x$2 >= 65 && _x$2 <= 90;
              } else {
                has_digit = false;
              }
            } else {
              has_digit = false;
            }
          }
        }
      }
    } else {
      has_digit = false;
    }
    if (has_digit) {
      let _break_value;
      _L$2: {
        let _tmp = _rest;
        let _tmp$2 = 0n;
        let _tmp$3 = _allow_underscore;
        while (true) {
          const rest$2 = _tmp;
          const acc = _tmp$2;
          const allow_underscore = _tmp$3;
          let acc$2;
          let rest$3;
          let c;
          _L$3: {
            _L$4: {
              if ((rest$2.end - rest$2.start | 0) === 1) {
                const _x = rest$2.str.charCodeAt(rest$2.start);
                if (_x === 95) {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                } else {
                  const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                  const _tmp$4 = rest$2.str;
                  const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                  let _tmp$5;
                  if (_bind$3 === undefined) {
                    _tmp$5 = rest$2.end;
                  } else {
                    const _Some = _bind$3;
                    _tmp$5 = _Some;
                  }
                  const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                  acc$2 = acc;
                  rest$3 = _x$2;
                  c = _c;
                  break _L$4;
                }
              } else {
                if ((rest$2.end - rest$2.start | 0) >= 1) {
                  const _x = rest$2.str.charCodeAt(rest$2.start);
                  if (_x === 95) {
                    if (allow_underscore === false) {
                      const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _ok._0;
                      } else {
                        return _bind$3;
                      }
                    } else {
                      const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                      _tmp = _x$2;
                      _tmp$3 = false;
                      continue;
                    }
                  } else {
                    const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                    const _tmp$4 = rest$2.str;
                    const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                    let _tmp$5;
                    if (_bind$3 === undefined) {
                      _tmp$5 = rest$2.end;
                    } else {
                      const _Some = _bind$3;
                      _tmp$5 = _Some;
                    }
                    const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                    acc$2 = acc;
                    rest$3 = _x$2;
                    c = _c;
                    break _L$4;
                  }
                } else {
                  _break_value = acc;
                  break _L$2;
                }
              }
              break _L$3;
            }
            const c$2 = c;
            let d;
            if (c$2 >= 48 && c$2 <= 57) {
              d = c$2 - 48 | 0;
            } else {
              if (c$2 >= 97 && c$2 <= 122) {
                d = c$2 + -87 | 0;
              } else {
                if (c$2 >= 65 && c$2 <= 90) {
                  d = c$2 + -55 | 0;
                } else {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGiE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    d = _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            }
            if (d < _num_base) {
              if (neg) {
                if (BigInt.asIntN(64, acc$2) >= BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) - BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) <= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              } else {
                if (BigInt.asIntN(64, acc$2) < BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) + BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) >= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            } else {
              const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                return _bind$3;
              }
            }
          }
          continue;
        }
      }
      return new _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(_break_value);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv18parse__int_2einner(str, radix) {
  const _bind = _M0FPC28internal7strconv20parse__int64_2einner(str, radix);
  let n;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    n = _ok._0;
  } else {
    return _bind;
  }
  if (BigInt.asIntN(64, n) < BigInt.asIntN(64, 18446744071562067968n) || BigInt.asIntN(64, n) > BigInt.asIntN(64, 2147483647n)) {
    const _bind$2 = _M0FPC28internal7strconv10range__errGuE();
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
  }
  return new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(Number(BigInt.asIntN(32, n)) | 0);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGlE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
export { _M0FP36yydawx7moonsat6webapi12decode__json as decodeJson, _M0FP36yydawx7moonsat6webapi11track__json as trackJson, _M0FP36yydawx7moonsat6webapi9spp__json as sppJson, _M0FP36yydawx7moonsat6webapi16set__rinex__text as setRinexText, _M0FP36yydawx7moonsat6webapi11scene__json as sceneJson, _M0FP36yydawx7moonsat6webapi19frame__series__json as frameSeriesJson }
