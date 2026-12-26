import type { Sprite } from "./PixelSprite";

/** x, y and radius of one ball of a cloud, the ones at the back first. */
type Ball = [x: number, y: number, r: number];

/** The colours come from daylight.css: cream with peach by day, lavender with moonlight at night. */
const palette = {
  o: "var(--cloud-rim)",
  u: "var(--cloud-edge)",
  a: "var(--cloud-light)",
  b: "var(--cloud)",
  c: "var(--cloud-shade)",
  d: "var(--cloud-belly)",
  e: "var(--cloud-belly-dark)",
};

/** Round balls on a flat belly, lit from the top left. */
function cloud(width: number, height: number, balls: Ball[]): Sprite {
  const floor = height - 2;
  const ballAt = (x: number, y: number) => (y > floor ? undefined : balls.findLast(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 < r * r));

  const pixel = (x: number, y: number): string => {
    const ball = ballAt(x, y);
    if (!ball) {
      // The light only reaches the edges that face up or left.
      if (ballAt(x, y + 1) || (ballAt(x + 1, y) && y < floor - 8)) return "o";
      return ballAt(x - 1, y) || ballAt(x + 1, y) || ballAt(x, y - 1) ? "u" : ".";
    }
    const [cx, cy, r] = ball;
    // Neighbouring tones meet in a checked pattern.
    const dither = (x + y) % 2 ? 0.07 : -0.07;
    const up = floor - y + dither * 14;
    if (up < 2) return "e";
    if (up < 4) return "d";
    const light = (-(x - cx) * 0.5 - (y - cy) * 0.85) / r + dither;
    if (light > 0.42) return "a";
    if (light > -0.3) return "b";
    return up < 7 ? "d" : "c";
  };
  return { rows: Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => pixel(x, y)).join("")), palette };
}

export const bigCloud = cloud(76, 38, [
  [40, 15, 13], [25, 18, 12], [55, 20, 12], [11, 28, 9], [66, 29, 8], [34, 26, 12], [48, 28, 11], [21, 30, 9], [59, 31, 8],
]);

export const longCloud = cloud(84, 30, [
  [30, 13, 11], [48, 11, 10], [62, 17, 10], [12, 21, 9], [74, 22, 7], [22, 21, 9], [40, 20, 11], [55, 23, 8],
]);

export const smallCloud = cloud(48, 26, [
  [26, 11, 10], [14, 16, 8], [37, 17, 8], [7, 20, 5], [23, 19, 8], [32, 21, 6],
]);

export const spark: Sprite = {
  rows: ["...a...", "...a...", "..aba..", "aabbbaa", "..aba..", "...a...", "...a..."],
  palette: { a: "#cfd4ff", b: "#fffdf0" },
};
