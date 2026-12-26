import type * as MoonBit from "./moonbit.d.ts";

export function sppJson(lat_deg: MoonBit.Double,
                        lon_deg: MoonBit.Double,
                        sow: MoonBit.Double,
                        mask_deg: MoonBit.Double,
                        noise_m: MoonBit.Double): MoonBit.String;

export function trackJson(hex: MoonBit.String): MoonBit.String;

export function decodeJson(hex: MoonBit.String): MoonBit.String;
