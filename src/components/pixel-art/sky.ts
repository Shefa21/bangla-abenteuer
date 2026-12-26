import { chapters } from "@/data/chapters";
import { biomeArt } from "./biomes";
import { Grid, glow, hash, ramp, smoothNoise } from "./grid";
import { groundTone } from "./ground";

export const SKY_HEIGHT = 120;

const day = ["#86cdf0", "#a5dcf3", "#c6e9f3", "#e4f1ea", "#fdeedd", "#ffdcd3"].map((hex) => glow(hex));
const night = ["#14173a", "#1c1f4b", "#2a285f", "#3d3272", "#574081", "#76508b"].map((hex) => glow(hex));

/** Above the drawn part the sky goes on in this colour. */
export const skyTop = { day: "#86cdf0", night: "#14173a" };

const farHills = ramp("#c9d3ee #b4bfe3");
const blossomHills = ramp("#ffd9e2 #f7b3c8 #e08fae #c0749a");
const greenHills = ramp("#b4dc80 #8cc268 #68a458 #4a854e");

/** Sky with hills, whose lower edge runs into the ground of the first chapter. */
export function drawSky(w: number, isNight: boolean): Grid {
  const grid = new Grid(w, SKY_HEIGHT);
  const middle = Math.floor(w / 2);
  const bands = isNight ? night : day;
  const ground = biomeArt(chapters[0]!.biome).ground;

  for (let y = 0; y < SKY_HEIGHT; y++) {
    for (let px = 0; px < w; px++) {
      // Two neighbouring bands meet in a checked pattern.
      const position = (y / (SKY_HEIGHT - 30)) * (bands.length - 1);
      const dither = ((px & 1) * 2 + ((px ^ y) & 1)) / 4 + 0.125;
      grid.set(px, y, bands[Math.min(bands.length - 1, Math.floor(position + (position % 1 > 0.3 ? dither * 0.7 : 0)))]!);
    }
  }

  const hill = (x: number, base: number, height: number, cell: number, seed: number) =>
    base - Math.round(smoothNoise(x, 0, cell, seed) * height + smoothNoise(x, 0, cell / 4, seed + 1) * height * 0.2);

  for (let px = 0; px < w; px++) {
    const x = px - middle;
    const far = hill(x, 96, 34, 70, 50);
    for (let y = far; y < SKY_HEIGHT; y++) grid.set(px, y, farHills[y < far + 2 ? 0 : 1]!);
  }
  // A band of blossoming woods, then green ones
  for (const [tones, base, height, seed, step, r] of [[blossomHills, 100, 16, 60, 6, 6], [greenHills, 110, 12, 70, 7, 7]] as const) {
    for (let px = -8; px < w + 8; px += step) {
      const x = px - (middle % step);
      const top = hill(x - middle + (middle % step), base, height, 48, seed);
      grid.puff(x, top, r + hash(x - middle, seed) * 2, tones, seed + x);
      for (let dx = 0; dx < step; dx++) for (let y = top + 3; y < SKY_HEIGHT; y++) grid.set(x + dx, y, tones[hash((x + dx) >> 1, y, seed) > 0.75 ? 3 : 2]!);
    }
  }
  for (let px = 0; px < w; px++) {
    const x = px - middle;
    const edge = hill(x, 114, 7, 40, 80) - (hash(x, 1, 81) > 0.6 ? 1 : 0);
    for (let y = edge; y < SKY_HEIGHT; y++) grid.set(px, y, y === edge ? ground.tones[0]! : groundTone(x, y - SKY_HEIGHT, ground));
  }
  return grid;
}
