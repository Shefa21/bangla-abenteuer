import type { Sprite } from "./PixelSprite";

const WIDTH = 20;
const HEIGHT = 22;
/** From here on down it is the side of the tile, not its face. */
const SIDE = 19;

/** The colours come from daylight.css, so a tile changes with the time of day. */
const palette = {
  o: "var(--node-edge)",
  a: "var(--tile-light)",
  b: "var(--tile)",
  c: "var(--tile-dark)",
  d: "var(--tile-side)",
};

/** A thick tile with cut corners, lit from the top left. `mark` paints details on its face. */
function tile(mark: (x: number, y: number) => keyof typeof palette | undefined): Sprite {
  const pixel = (x: number, y: number) => {
    const corner = Math.min(x, WIDTH - 1 - x) + Math.min(y, HEIGHT - 1 - y);
    if (corner < 2) return ".";
    if (corner === 2 || x === 0 || x === WIDTH - 1 || y === 0 || y === HEIGHT - 1) return "o";
    if (y >= SIDE) return "d";
    return mark(x, y) ?? (x === 1 || y === 1 ? "a" : x === WIDTH - 2 || y === SIDE - 1 ? "c" : "b");
  };
  return { rows: Array.from({ length: HEIGHT }, (_, y) => Array.from({ length: WIDTH }, (_, x) => pixel(x, y)).join("")), palette };
}

/** Paints single spots, written as "x,y". */
const spots = (light: string, dark: string) => {
  const [lit, shaded] = [new Set(light.split(" ")), new Set(dark.split(" "))];
  return (x: number, y: number) => (shaded.has(`${x},${y}`) ? "c" : lit.has(`${x},${y}`) ? "a" : undefined);
};

/** Three boards with grain and four nails: a finished level. */
export const plaque = tile((x, y) => {
  if ((x === 3 || x === 16) && (y === 3 || y === 16)) return "d";
  if (y === 7 || y === 13) return "c";
  if (y === 8 || y === 14) return "a";
  return spots("", "5,4 6,4 7,4 12,5 13,5 14,5 3,10 4,10 5,10 14,11 15,11 16,11 6,16 7,16 11,17 12,17 13,17")(x, y);
});

/** A mossy green stone: the level that comes next. */
export const steppingStone = tile(
  spots("2,2 3,2 2,3 4,2 15,4 16,4 16,5 3,14 4,14 4,15", "17,17 16,17 17,16 15,17 17,15 3,6 4,6 3,7 14,15 15,15 5,17 6,17"),
);

/** Worn stone with cracks: a locked level. */
export const weatheredStone = tile(
  spots(
    "2,2 3,2 2,3 6,4 14,8 4,13 16,11",
    "14,1 14,2 13,3 13,4 14,5 15,6 2,10 3,11 3,12 4,16 5,17 17,17 16,17 17,16 17,13 16,14 7,2 5,7",
  ),
);
