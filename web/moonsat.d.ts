import type * as MoonBit from "./moonbit.d.ts";

export function frameSeriesJson(day_start_sow: MoonBit.Double,
                                obs_lat: MoonBit.Double,
                                obs_lon: MoonBit.Double,
                                mask_deg: MoonBit.Double): MoonBit.String;

export function sceneJson(t_sow: MoonBit.Double,
                          obs_lat: MoonBit.Double,
                          obs_lon: MoonBit.Double,
                          trail_span: MoonBit.Double,
                          trail_n: MoonBit.Int,
                          mask_deg: MoonBit.Double): MoonBit.String;

export function setRinexText(text: MoonBit.String): MoonBit.Int;

export function sppJson(lat_deg: MoonBit.Double,
                        lon_deg: MoonBit.Double,
                        sow: MoonBit.Double,
                        mask_deg: MoonBit.Double,
                        noise_m: MoonBit.Double): MoonBit.String;

export function trackJson(hex: MoonBit.String): MoonBit.String;

export function trackJsonPrn(hex: MoonBit.String,
                             prn: MoonBit.Int): MoonBit.String;

export function decodeJson(hex: MoonBit.String): MoonBit.String;

export function decodeJsonPrn(hex: MoonBit.String,
                              prn: MoonBit.Int): MoonBit.String;
