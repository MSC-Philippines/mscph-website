/**
 * Geometry and tokens from Figma: file h5bKcBPYzLSiwatiL4vsCi, frame "MSC 1"
 * (node 568:1853). All numbers are in design pixels on the 7393×7317 frame.
 * `u()` turns them into CSS lengths that scale with the rendered artboard
 * width via container query units.
 */
export const FRAME = { w: 7393, h: 7317 } as const;

/** Design px → CSS length relative to the artboard (needs `container-type`). */
export const u = (px: number) => `calc(100cqw * ${px} / ${FRAME.w})`;

export const colors = {
  gradientFrom: "rgb(5 74 208)",
  gradientTo: "rgb(4 56 157)",
  gradient:
    "linear-gradient(179.419deg, rgb(5 74 208) 0.507%, rgb(4 56 157) 102.62%)",
  labelStroke: "#e23c08", // r .886 g .235 b .031
  star: "#feb308", // r .996 g .702 b .031
  starBackground: "rgb(5 74 208 / 0.1)",
} as const;

/**
 * Big wordmark letters: Inter Extra Bold 2000px, white, drop shadow 0 4 4 25%.
 * `x` is the slot's right edge (the design positions them with translate-x-full).
 */
export const letters = [
  { id: "568:1888", ch: "M", x: 3366.52, y: 1455.96, w: 1909.04, h: 2467.737, rotate: 1.51 },
  { id: "568:1889", ch: "S", x: 4705.38, y: 1388.96, w: 1699.624, h: 2603.723, rotate: -9.43 },
  { id: "568:1890", ch: "C", x: 6025.57, y: 1408.54, w: 1764.888, h: 2564.863, rotate: -5.96 },
  { id: "568:1891", ch: "P", x: 3702.81, y: 3244, w: 1460.808, h: 2500.33, rotate: 3.76 },
  { id: "568:1892", ch: "H", x: 5152.53, y: 3229, w: 1681.53, h: 2529.581, rotate: -4.48 },
] as const;

/** Labels: Instrument Sans Bold 250px, white, 45px #E23C08 OUTSIDE stroke. */
export const labels = [
  { id: "568:1894", text: "MICROSOFT", x: 2048, y: 2090, w: 0, h: 0, rotate: 0 },
  { id: "568:1895", text: "STUDENT", x: 4467.39, y: 3166.4, w: 1219.616, h: 423.638, rotate: 5.77 },
  { id: "568:1896", text: "COMMUNITY", x: 6494.86, y: 2931.04, w: 1614.648, h: 402.131, rotate: -3.5 },
] as const;

/** Yellow stars (#FEB308). In Figma each also has a "Dither" shader effect. */
export const stars = [
  { id: "568:1897", src: "/hero/star-11.svg", x: 863, y: 3503, box: 1397.586, size: 1094.787, rotate: 19.51 },
  { id: "568:1898", src: "/hero/star-13.svg", x: 3526, y: 877, box: 908.458, size: 666.093, rotate: 60.34 },
  { id: "568:1899", src: "/hero/star-12.svg", x: 5315, y: 3924, box: 1140.979, size: 860.445, rotate: -24.66 },
] as const;

/** "Star Background" cells: 1055×1045, rgba(5,74,208,.1), screen blend. */
export const starBackgrounds: ReadonlyArray<readonly [number, number]> = [
  [0, 6272], [1055, 5227], [0, 4182], [2110, 6272], [3165, 6272],
  [5284, 6272], [6338, 5227], [5283, 4182], [1055, 3137], [3168, 5227],
  [4220, 3157], [3169, 1045], [2110, 0], [6338, 1036], [0, 1037],
];

/** The "#AchieveMore" slot (568:1893), now "Coming soon in 2027": Instrument Sans SemiBold 200px, centered. */
export const tagline = { y: 5530, fontSize: 200 } as const;
