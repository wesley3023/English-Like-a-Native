import type { ArtId } from "@/art/sizes";
import type { Pic, Placed, Stroke } from "@/content/types";

type Item = Placed | Stroke;

/** put("cup", centre, bottom, width, state?, extra?) */
export const put = (
  a: ArtId,
  cx: number,
  base: number,
  w: number,
  s?: string,
  extra?: { rot?: number; flip?: boolean },
): Placed => ({ a, cx, base, w, s, ...extra });

const TINTS = {
  sand: "#F8EEDC",
  sky: "#DCEFF6",
  mint: "#E3F0E6",
  rose: "#FAE8E2",
} as const;

/** A picture on a plain colour. */
export const plain = (alt: string, tint: keyof typeof TINTS, ...items: Item[]): Pic => ({
  alt,
  bg: TINTS[tint],
  items,
});

export const kitchen = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "kitchen", crop: [250, 150, 600], items });
export const living = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "living", crop: [60, 110, 640], items });
export const bedroom = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "bedroom", crop: [300, 60, 620], items });
export const park = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "park", crop: [300, 120, 640], items });
export const street = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "street", crop: [180, 150, 640], items });
export const store = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "store", crop: [58, 80, 620], items });
export const restaurant = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "restaurant", crop: [350, 70, 590], items });
export const clinic = (alt: string, ...items: Item[]): Pic => ({ alt, bg: "clinic", crop: [330, 70, 600], items });

/** A small arrow that points down at one thing. */
export const mark = (x: number, y: number): Stroke => ({ d: `M${x - 13} ${y - 20} h26 l-13 20 Z`, fill: "#D9483B" });
