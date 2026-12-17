function _M0TPB5ArrayGUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0TP46yydawx7moonsat3src3bds8Geodetic(param0, param1, param2) {
  this.lat = param0;
  this.lon = param1;
  this.height = param2;
}
function _M0TP46yydawx7moonsat3src3bds4Ecef(param0, param1, param2) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
}
function _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8GeodeticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0TP46yydawx7moonsat3src3bds6BitVec(param0) {
  this.bits = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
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
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP46yydawx7moonsat3src3bds3dpi = 3.14159265358979312;
var _M0FP46yydawx7moonsat3src3bds8p__fraidN5tupleS48 = { _0: 16, _1: 3 };
var _M0FP46yydawx7moonsat3src3bds8p__fraid = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__fraidN5tupleS48], 1);
var _M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS49 = { _0: 19, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS50 = { _0: 31, _1: 12 };
var _M0FP46yydawx7moonsat3src3bds6p__sow = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS49, _M0FP46yydawx7moonsat3src3bds6p__sowN5tupleS50], 2);
var _M0FP46yydawx7moonsat3src3bds14word1__cw__pos = new _M0TPB5ArrayGiE([16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], 15);
var _M0FP46yydawx7moonsat3src3bds8cw1__pos = new _M0TPB5ArrayGiE([1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29], 15);
var _M0FP46yydawx7moonsat3src3bds8cw2__pos = new _M0TPB5ArrayGiE([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30], 15);
var _M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS51 = { _0: 226, _1: 7 };
var _M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS52 = { _0: 241, _1: 17 };
var _M0FP46yydawx7moonsat3src3bds5p__a0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS51, _M0FP46yydawx7moonsat3src3bds5p__a0N5tupleS52], 2);
var _M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS53 = { _0: 258, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS54 = { _0: 271, _1: 17 };
var _M0FP46yydawx7moonsat3src3bds5p__a1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS53, _M0FP46yydawx7moonsat3src3bds5p__a1N5tupleS54], 2);
var _M0FP46yydawx7moonsat3src3bds5p__a2N5tupleS55 = { _0: 215, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds5p__a2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__a2N5tupleS55], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha0N5tupleS56 = { _0: 127, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha0N5tupleS56], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha1N5tupleS57 = { _0: 135, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha1N5tupleS57], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha2N5tupleS58 = { _0: 151, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha2N5tupleS58], 1);
var _M0FP46yydawx7moonsat3src3bds9p__alpha3N5tupleS59 = { _0: 159, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds9p__alpha3 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__alpha3N5tupleS59], 1);
var _M0FP46yydawx7moonsat3src3bds7p__aodcN5tupleS60 = { _0: 44, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds7p__aodc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__aodcN5tupleS60], 1);
var _M0FP46yydawx7moonsat3src3bds7p__aodeN5tupleS61 = { _0: 288, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds7p__aode = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__aodeN5tupleS61], 1);
var _M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS62 = { _0: 167, _1: 6 };
var _M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS63 = { _0: 181, _1: 2 };
var _M0FP46yydawx7moonsat3src3bds8p__beta0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS62, _M0FP46yydawx7moonsat3src3bds8p__beta0N5tupleS63], 2);
var _M0FP46yydawx7moonsat3src3bds8p__beta1N5tupleS64 = { _0: 183, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds8p__beta1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta1N5tupleS64], 1);
var _M0FP46yydawx7moonsat3src3bds8p__beta2N5tupleS65 = { _0: 191, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds8p__beta2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta2N5tupleS65], 1);
var _M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS66 = { _0: 199, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS67 = { _0: 211, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds8p__beta3 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS66, _M0FP46yydawx7moonsat3src3bds8p__beta3N5tupleS67], 2);
var _M0FP46yydawx7moonsat3src3bds8p__sath1N5tupleS68 = { _0: 43, _1: 1 };
var _M0FP46yydawx7moonsat3src3bds8p__sath1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__sath1N5tupleS68], 1);
var _M0FP46yydawx7moonsat3src3bds7p__tgd1N5tupleS69 = { _0: 99, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds7p__tgd1 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__tgd1N5tupleS69], 1);
var _M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS70 = { _0: 109, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS71 = { _0: 121, _1: 6 };
var _M0FP46yydawx7moonsat3src3bds7p__tgd2 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS70, _M0FP46yydawx7moonsat3src3bds7p__tgd2N5tupleS71], 2);
var _M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS72 = { _0: 74, _1: 9 };
var _M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS73 = { _0: 91, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds6p__toc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS72, _M0FP46yydawx7moonsat3src3bds6p__tocN5tupleS73], 2);
var _M0FP46yydawx7moonsat3src3bds7p__uraiN5tupleS74 = { _0: 49, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds7p__urai = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__uraiN5tupleS74], 1);
var _M0FP46yydawx7moonsat3src3bds5p__wnN5tupleS75 = { _0: 61, _1: 13 };
var _M0FP46yydawx7moonsat3src3bds5p__wn = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__wnN5tupleS75], 1);
var _M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS76 = { _0: 199, _1: 4 };
var _M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS77 = { _0: 211, _1: 14 };
var _M0FP46yydawx7moonsat3src3bds6p__crc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS76, _M0FP46yydawx7moonsat3src3bds6p__crcN5tupleS77], 2);
var _M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS78 = { _0: 225, _1: 8 };
var _M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS79 = { _0: 241, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds6p__crs = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS78, _M0FP46yydawx7moonsat3src3bds6p__crsN5tupleS79], 2);
var _M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS80 = { _0: 67, _1: 16 };
var _M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS81 = { _0: 91, _1: 2 };
var _M0FP46yydawx7moonsat3src3bds6p__cuc = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS80, _M0FP46yydawx7moonsat3src3bds6p__cucN5tupleS81], 2);
var _M0FP46yydawx7moonsat3src3bds6p__cusN5tupleS82 = { _0: 181, _1: 18 };
var _M0FP46yydawx7moonsat3src3bds6p__cus = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cusN5tupleS82], 1);
var _M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS83 = { _0: 43, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS84 = { _0: 61, _1: 6 };
var _M0FP46yydawx7moonsat3src3bds11p__delta__n = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS83, _M0FP46yydawx7moonsat3src3bds11p__delta__nN5tupleS84], 2);
var _M0FP46yydawx7moonsat3src3bds4p__eN5tupleS85 = { _0: 133, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds4p__eN5tupleS86 = { _0: 151, _1: 22 };
var _M0FP46yydawx7moonsat3src3bds4p__e = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds4p__eN5tupleS85, _M0FP46yydawx7moonsat3src3bds4p__eN5tupleS86], 2);
var _M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS87 = { _0: 93, _1: 20 };
var _M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS88 = { _0: 121, _1: 12 };
var _M0FP46yydawx7moonsat3src3bds5p__m0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS87, _M0FP46yydawx7moonsat3src3bds5p__m0N5tupleS88], 2);
var _M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS89 = { _0: 251, _1: 12 };
var _M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS90 = { _0: 271, _1: 20 };
var _M0FP46yydawx7moonsat3src3bds10p__sqrt__a = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS89, _M0FP46yydawx7moonsat3src3bds10p__sqrt__aN5tupleS90], 2);
var _M0FP46yydawx7moonsat3src3bds10p__toe__hiN5tupleS91 = { _0: 291, _1: 2 };
var _M0FP46yydawx7moonsat3src3bds10p__toe__hi = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds10p__toe__hiN5tupleS91], 1);
var _M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS92 = { _0: 106, _1: 7 };
var _M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS93 = { _0: 121, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds6p__cic = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS92, _M0FP46yydawx7moonsat3src3bds6p__cicN5tupleS93], 2);
var _M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS94 = { _0: 164, _1: 9 };
var _M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS95 = { _0: 181, _1: 9 };
var _M0FP46yydawx7moonsat3src3bds6p__cis = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS94, _M0FP46yydawx7moonsat3src3bds6p__cisN5tupleS95], 2);
var _M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS96 = { _0: 66, _1: 17 };
var _M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS97 = { _0: 91, _1: 15 };
var _M0FP46yydawx7moonsat3src3bds5p__i0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS96, _M0FP46yydawx7moonsat3src3bds5p__i0N5tupleS97], 2);
var _M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS98 = { _0: 190, _1: 13 };
var _M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS99 = { _0: 211, _1: 1 };
var _M0FP46yydawx7moonsat3src3bds7p__idot = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS98, _M0FP46yydawx7moonsat3src3bds7p__idotN5tupleS99], 2);
var _M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS100 = { _0: 252, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS101 = { _0: 271, _1: 21 };
var _M0FP46yydawx7moonsat3src3bds8p__omega = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS100, _M0FP46yydawx7moonsat3src3bds8p__omegaN5tupleS101], 2);
var _M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS102 = { _0: 212, _1: 21 };
var _M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS103 = { _0: 241, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds9p__omega0 = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS102, _M0FP46yydawx7moonsat3src3bds9p__omega0N5tupleS103], 2);
var _M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS104 = { _0: 132, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS105 = { _0: 151, _1: 13 };
var _M0FP46yydawx7moonsat3src3bds13p__omega__dot = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS104, _M0FP46yydawx7moonsat3src3bds13p__omega__dotN5tupleS105], 2);
var _M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS106 = { _0: 43, _1: 10 };
var _M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS107 = { _0: 61, _1: 5 };
var _M0FP46yydawx7moonsat3src3bds10p__toe__lo = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS106, _M0FP46yydawx7moonsat3src3bds10p__toe__loN5tupleS107], 2);
var _M0FP46yydawx7moonsat3src3bds6p__preN5tupleS108 = { _0: 1, _1: 11 };
var _M0FP46yydawx7moonsat3src3bds6p__pre = new _M0TPB5ArrayGUiiEE([_M0FP46yydawx7moonsat3src3bds6p__preN5tupleS108], 1);
var _M0FP46yydawx7moonsat3src3bds11eph2pos__exN6recordS110 = new _M0TP46yydawx7moonsat3src3bds8PosClock(0, 0, 0, 0);
var _M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS236 = new _M0DTP46yydawx7moonsat3src3bds7D1Error16BchUncorrectable(1);
var _M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS237 = new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds6BitVecRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS236);
var _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS14 = new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err("invalid hex");
var _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS15 = new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessagesE3Err("expected 900 bits (225 hex chars)");
function _M0FP36yydawx7moonsat6webapi1f(x, nd) {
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
function _M0FP36yydawx7moonsat6webapi11decode__hex(hex) {
  const _bind = _M0MP46yydawx7moonsat3src3bds6BitVec9from__hex(hex);
  let bits;
  if (_bind === undefined) {
    return _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS14;
  } else {
    const _Some = _bind;
    bits = _Some;
  }
  if (bits.bits.length !== 900) {
    return _M0FP36yydawx7moonsat6webapi11decode__hexN6constrS15;
  }
  const _bind$2 = _M0FP46yydawx7moonsat3src3bds10decode__d1(_M0FP36yydawx7moonsat6webapi5slice(bits, 1, 300), _M0FP36yydawx7moonsat6webapi5slice(bits, 301, 300), _M0FP36yydawx7moonsat6webapi5slice(bits, 601, 300), 11);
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
function _M0FP36yydawx7moonsat6webapi12decode__json(hex) {
  const _bind = _M0FP36yydawx7moonsat6webapi11decode__hex(hex);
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
  const _p$2 = `,\"week\":${_M0MPC15int645Int6418to__string_2einner(msg.week, 10)}`;
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = `,\"sow\":${_M0MPC15int645Int6418to__string_2einner(msg.sow, 10)}`;
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = `,\"urai\":${_M0MPC15int645Int6418to__string_2einner(msg.urai, 10)}`;
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = `,\"sath1\":${msg.sath1 ? "true" : "false"}`;
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = `,\"aodc\":${_M0MPC15int645Int6418to__string_2einner(msg.aodc, 10)}`;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = `,\"aode\":${_M0MPC15int645Int6418to__string_2einner(msg.aode, 10)}`;
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = `,\"toe\":${_M0FP36yydawx7moonsat6webapi1f(eph.toe, 0)}`;
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = `,\"toc\":${_M0FP36yydawx7moonsat6webapi1f(eph.toc, 0)}`;
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = `,\"a\":${_M0FP36yydawx7moonsat6webapi1f(eph.a, 3)}`;
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = `,\"e\":${_M0FP36yydawx7moonsat6webapi1f(eph.ecc, 10)}`;
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = `,\"i0\":${_M0FP36yydawx7moonsat6webapi1f(eph.i0, 7)}`;
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = `,\"omega0\":${_M0FP36yydawx7moonsat6webapi1f(eph.omega0, 7)}`;
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = `,\"omega\":${_M0FP36yydawx7moonsat6webapi1f(eph.omega, 7)}`;
  sb.val = `${sb.val}${_p$14}`;
  const _p$15 = `,\"m0\":${_M0FP36yydawx7moonsat6webapi1f(eph.m0, 7)}`;
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = `,\"x\":${_M0FP36yydawx7moonsat6webapi1f(st.x, 3)}`;
  sb.val = `${sb.val}${_p$16}`;
  const _p$17 = `,\"y\":${_M0FP36yydawx7moonsat6webapi1f(st.y, 3)}`;
  sb.val = `${sb.val}${_p$17}`;
  const _p$18 = `,\"z\":${_M0FP36yydawx7moonsat6webapi1f(st.z, 3)}`;
  sb.val = `${sb.val}${_p$18}`;
  const _p$19 = `,\"vx\":${_M0FP36yydawx7moonsat6webapi1f(st.vx, 3)}`;
  sb.val = `${sb.val}${_p$19}`;
  const _p$20 = `,\"vy\":${_M0FP36yydawx7moonsat6webapi1f(st.vy, 3)}`;
  sb.val = `${sb.val}${_p$20}`;
  const _p$21 = `,\"vz\":${_M0FP36yydawx7moonsat6webapi1f(st.vz, 3)}`;
  sb.val = `${sb.val}${_p$21}`;
  const _p$22 = `,\"clk\":${_M0FP36yydawx7moonsat6webapi1f(st.clock_bias, 12)}`;
  sb.val = `${sb.val}${_p$22}`;
  const _p$23 = "}";
  sb.val = `${sb.val}${_p$23}`;
  return sb.val;
}
function _M0FP36yydawx7moonsat6webapi11track__json(hex) {
  const _bind = _M0FP36yydawx7moonsat6webapi11decode__hex(hex);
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
  const _p = "{\"ok\":true,\"track\":[";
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
function _M0FP46yydawx7moonsat3src3bds8wrap__tk(tk) {
  return tk > 302400 ? tk - 604800 : tk < -302400 ? tk + 604800 : tk;
}
function _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t, geo) {
  if (eph.a <= 0) {
    return _M0FP46yydawx7moonsat3src3bds11eph2pos__exN6recordS110;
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
function _M0FP46yydawx7moonsat3src3bds7eph2pos(eph, t) {
  const _p = eph.prn;
  return _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t, _p <= 5 || _p >= 59 && _p <= 63);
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
  return _M0FP46yydawx7moonsat3src3bds18ecef__to__geodetic(new _M0TP46yydawx7moonsat3src3bds4Ecef(_x, _y, _z));
}
function _M0FP46yydawx7moonsat3src3bds13ground__track(eph, t0, t1, step) {
  const out = new _M0TPB5ArrayGRP46yydawx7moonsat3src3bds8GeodeticE([], 0);
  let t = t0;
  while (true) {
    if (t <= t1) {
      _M0MPC15array5Array4pushGRP46yydawx7moonsat3src3bds8GeodeticE(out, _M0FP46yydawx7moonsat3src3bds8subpoint(eph, t));
      t = t + step;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP46yydawx7moonsat3src3bds20satellite__state__ex(eph, t, geo) {
  const p0 = _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t, geo);
  const p1 = _M0FP46yydawx7moonsat3src3bds11eph2pos__ex(eph, t + 0.001, geo);
  return new _M0TP46yydawx7moonsat3src3bds14SatelliteState(p0.x, p0.y, p0.z, (p1.x - p0.x) / 0.001, (p1.y - p0.y) / 0.001, (p1.z - p0.z) / 0.001, p0.dts, (p1.dts - p0.dts) / 0.001);
}
function _M0FP46yydawx7moonsat3src3bds16satellite__state(eph, t) {
  const _p = eph.prn;
  return _M0FP46yydawx7moonsat3src3bds20satellite__state__ex(eph, t, _p <= 5 || _p >= 59 && _p <= 63);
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
function _M0MP46yydawx7moonsat3src3bds6BitVec3new(n_bits) {
  return new _M0TP46yydawx7moonsat3src3bds6BitVec($make_array_len_and_init(n_bits, false));
}
function _M0MP46yydawx7moonsat3src3bds9D1Message13to__ephemeris(self) {
  const sqrt_a = $f64_convert_i64(BigInt.asIntN(64, self.sqrt_a_raw)) * 1.9073486328125e-06;
  const toe = $f64_convert_i64(BigInt.asIntN(64, self.toe_raw)) * 8;
  return new _M0TP46yydawx7moonsat3src3bds9Ephemeris(self.prn, sqrt_a * sqrt_a, $f64_convert_i64(BigInt.asIntN(64, self.ecc_raw)) * 1.16415321826934814e-10, $f64_convert_i64(BigInt.asIntN(64, self.i0_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.omega0_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.omega_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.m0_raw)) * 1.46291807926715962e-09, $f64_convert_i64(BigInt.asIntN(64, self.delta_n_raw)) * 3.57037810695472082e-13, $f64_convert_i64(BigInt.asIntN(64, self.omega_dot_raw)) * 3.57037810695472082e-13, $f64_convert_i64(BigInt.asIntN(64, self.idot_raw)) * 3.57037810695472082e-13, $f64_convert_i64(BigInt.asIntN(64, self.cuc_raw)) * 4.65661287307739258e-10, $f64_convert_i64(BigInt.asIntN(64, self.cus_raw)) * 4.65661287307739258e-10, $f64_convert_i64(BigInt.asIntN(64, self.crc_raw)) * 0.015625, $f64_convert_i64(BigInt.asIntN(64, self.crs_raw)) * 0.015625, $f64_convert_i64(BigInt.asIntN(64, self.cic_raw)) * 4.65661287307739258e-10, $f64_convert_i64(BigInt.asIntN(64, self.cis_raw)) * 4.65661287307739258e-10, toe, toe, $f64_convert_i64(BigInt.asIntN(64, self.toc_raw)) * 8, $f64_convert_i64(BigInt.asIntN(64, self.af0_raw)) * 1.16415321826934814e-10, $f64_convert_i64(BigInt.asIntN(64, self.af1_raw)) * 8.88178419700125232e-16, $f64_convert_i64(BigInt.asIntN(64, self.af2_raw)) * 1.35525271560688054e-20);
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
    return _M0FP46yydawx7moonsat3src3bds19normalize__subframeN6constrS237;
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
function _M0FP46yydawx7moonsat3src3bds14decode__header(bits) {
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
  return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds14SubframeHeaderRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(new _M0TP46yydawx7moonsat3src3bds14SubframeHeader(Number(BigInt.asIntN(32, id)) | 0, _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(bits, _M0FP46yydawx7moonsat3src3bds6p__sow)));
}
function _M0FP46yydawx7moonsat3src3bds9check__id(hdr, want) {
  if (hdr.id !== want) {
    return new _M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE3Err(new _M0DTP46yydawx7moonsat3src3bds7D1Error13BadSubframeId(hdr.id));
  }
  return new _M0DTPB6ResultGuRP46yydawx7moonsat3src3bds7D1ErrorE2Ok(undefined);
}
function _M0MP46yydawx7moonsat3src3bds6BitVec11get__signed(self, segs) {
  const len = _M0FP46yydawx7moonsat3src3bds9segs__len(segs);
  const raw = _M0MP46yydawx7moonsat3src3bds6BitVec13get__unsigned(self, segs);
  const sign_bit = BigInt.asUintN(64, 1n << BigInt(len - 1 & 63));
  return BigInt.asIntN(64, raw) >= BigInt.asIntN(64, sign_bit) && len < 63 ? BigInt.asUintN(64, raw - BigInt.asUintN(64, 1n << BigInt(len & 63))) : raw;
}
function _M0FP46yydawx7moonsat3src3bds11decode__sf1(bits) {
  const _bind = _M0FP46yydawx7moonsat3src3bds14decode__header(bits);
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
function _M0FP46yydawx7moonsat3src3bds11decode__sf2(bits) {
  const _bind = _M0FP46yydawx7moonsat3src3bds14decode__header(bits);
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
function _M0FP46yydawx7moonsat3src3bds11decode__sf3(bits) {
  const _bind = _M0FP46yydawx7moonsat3src3bds14decode__header(bits);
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
        const _bind$4 = _M0FP46yydawx7moonsat3src3bds11decode__sf1(_b1);
        if (_bind$4.$tag === 0) {
          const _Err = _bind$4;
          const _e = _Err._0;
          return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
        } else {
          const _Ok$4 = _bind$4;
          const _sf1 = _Ok$4._0;
          const _bind$5 = _M0FP46yydawx7moonsat3src3bds11decode__sf2(_b2);
          if (_bind$5.$tag === 0) {
            const _Err = _bind$5;
            const _e = _Err._0;
            return new _M0DTPB6ResultGRP46yydawx7moonsat3src3bds9D1MessageRP46yydawx7moonsat3src3bds7D1ErrorE3Err(_e);
          } else {
            const _Ok$5 = _bind$5;
            const _sf2 = _Ok$5._0;
            const _bind$6 = _M0FP46yydawx7moonsat3src3bds11decode__sf3(_b3);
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
    default: {
      const _BchUncorrectable = self;
      const _word = _BchUncorrectable._0;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "BCH uncorrectable in word ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _word);
      return _string_builder$3.val;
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
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP46yydawx7moonsat3src3bds8GeodeticEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPB18UninitializedArray12unsafe__blitGRP46yydawx7moonsat3src3bds8GeodeticE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP46yydawx7moonsat3src3bds8GeodeticEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP46yydawx7moonsat3src3bds8GeodeticE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP46yydawx7moonsat3src3bds8GeodeticE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP46yydawx7moonsat3src3bds8GeodeticE(src, allocate_len, len, src_offset, dst_offset) {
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
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP46yydawx7moonsat3src3bds8GeodeticE(src, allocate_len, src_offset, dst_offset, len);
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
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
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
function _M0MPC15array5Array8capacityGRP46yydawx7moonsat3src3bds8GeodeticE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP46yydawx7moonsat3src3bds8GeodeticE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP46yydawx7moonsat3src3bds8GeodeticE(old_buf, new_capacity, copy_len, 0, 0);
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
function _M0MPC15array5Array7reallocGRP46yydawx7moonsat3src3bds8GeodeticE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP46yydawx7moonsat3src3bds8GeodeticE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP46yydawx7moonsat3src3bds8GeodeticE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP46yydawx7moonsat3src3bds8GeodeticE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP46yydawx7moonsat3src3bds8GeodeticE(self, self.len + 1 | 0);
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
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math5atan2(_tmp, _tmp$2) {
  return Math.atan2(_tmp, _tmp$2);
}
export { _M0FP36yydawx7moonsat6webapi12decode__json as decodeJson, _M0FP36yydawx7moonsat6webapi11track__json as trackJson }
