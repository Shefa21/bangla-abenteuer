import { Grid, color, ramp, type Color } from "./grid.ts";

/**
 * The logo: two speech bubbles on plum, one with the Bangla letter ব, one with the German ü,
 * whose dots are hearts. The app shows it with <AppLogo>, and "npm run icons" makes the icon files from it.
 */
const SIZE = 64;
const outline = color("#141019");
const plum = ramp("#6a4364 #4a2c4a #331d35");
const border = ramp("#d9a24e #9a6a3a");
const emerald = ramp("#5fb48b #2f8a63 #1f6b4c #134a35");
const coral = ramp("#f79a80 #e26a55 #b94a3e #7f2f2c");
const gold = ramp("#ffe09a #f4b942 #b87a26");
const cream = ramp("#ffffff #f5ebd6 #cdb795");
const heart = ramp("#ffc2cf #ff6b8b #c93f63");
const leaf = ramp("#7cc07f #3f8a55");

/** A ball of colour with light from the top left. */
function bubble(grid: Grid, cx: number, cy: number, rx: number, ry: number, tones: Color[], tail: [number, number][]) {
  const shape = new Grid(SIZE, SIZE).polygon(tail, tones[2]!);
  shape.ellipse(cx, cy, rx, ry, (x, y) => {
    const light = -((x - cx) / rx) * 0.5 - ((y - cy) / ry) * 0.85;
    return tones[light > 0.86 ? 0 : light > -0.62 ? 1 : 2]!;
  });
  // The dark line around it, one pixel wide
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      if (!shape.get(x, y) && (shape.get(x - 1, y) || shape.get(x + 1, y) || shape.get(x, y - 1) || shape.get(x, y + 1))) grid.set(x, y, outline);
  grid.stamp(shape, 0, 0);
}

/** Draws something with a hard shadow, so that it stands out. */
function raised(grid: Grid, shadow: Color, paint: (layer: Grid) => void) {
  const layer = new Grid(SIZE, SIZE);
  paint(layer);
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      if (!layer.get(x, y) && (layer.get(x - 1, y) || layer.get(x, y - 1) || layer.get(x - 1, y - 1))) grid.set(x, y, shadow);
  grid.stamp(layer, 0, 0);
}

const smallHeart = ["HH.hh", "Hhhhh", "hhhhd", ".hhd.", "..d.."];
const bigHeart = [".HHh.hhh.", "HHhhhhhhh", "HhhhhhhhD", "hhhhhhhhD", ".hhhhhhD.", "..hhhhD..", "...hhD...", "....D...."];
const hearts = { H: heart[0]!, h: heart[1]!, d: heart[2]!, D: heart[2]! };
/** Light, so that they read as the dots of the ü. */
const dots = { H: cream[0]!, h: color("#ffd0d8"), d: color("#ffb3c1") };
const flower = [".yyy.", "yyyyY", "yyoyY", "yyyyY", ".YYY."];
const flowers = { y: gold[1]!, Y: gold[2]!, o: coral[2]! };

function letters(grid: Grid) {
  bubble(grid, 20, 27, 15.6, 14.4, emerald, [[9, 35], [20, 40], [7, 47]]);
  raised(grid, emerald[3]!, (g) => {
    g.rect(10, 18, 18, 3, gold[1]!).rect(22, 21, 4, 17, gold[1]!);
    g.line(20, 21, 12, 28, gold[1]!, 4).line(12, 28, 21, 36, gold[1]!, 4);
    // Light on the upper edges
    for (let y = SIZE - 1; y > 0; y--) for (let x = 0; x < SIZE; x++) if (g.get(x, y) && !g.get(x, y - 1)) g.set(x, y, gold[0]!);
  });
  bubble(grid, 43, 38, 16, 14, coral, [[44, 50], [55, 45], [56, 56]]);
  raised(grid, coral[3]!, (g) => {
    g.rect(36, 36, 4, 9, cream[1]!).rect(46, 36, 4, 12, cream[1]!).rect(37, 45, 10, 3, cream[1]!).rect(36, 36, 4, 1, cream[0]!).rect(46, 36, 4, 1, cream[0]!);
    g.rows(35, 29, smallHeart, dots).rows(46, 29, smallHeart, dots);
  });
}

/** What goes with the letters: a heart, a compass, marigolds and sparkles. */
function decorations(grid: Grid) {
  raised(grid, plum[2]!, (g) => g.rows(33, 9, bigHeart, hearts));
  raised(grid, plum[2]!, (g) => {
    g.ellipse(51, 14, 7.6, 7.6, gold[2]!).ellipse(51, 14, 6.6, 6.6, gold[1]!).ellipse(51, 14, 5, 5, cream[1]!);
    // The needle points north-east.
    g.rows(48, 11, ["....rrr", "...rrr.", "..rrrr.", ".ppgrr.", ".pppp..", ".ppp...", "ppp...."], { r: heart[2]!, p: plum[1]!, g: gold[0]! });
  });
  raised(grid, plum[2]!, (g) => {
    g.line(6, 57, 18, 58, leaf[1]!, 2).rect(13, 52, 2, 1, leaf[0]!).rect(5, 50, 1, 2, leaf[0]!).rect(19, 55, 2, 2, leaf[0]!);
    g.rows(6, 51, flower, flowers).rows(13, 54, flower, flowers);
  });
  raised(grid, plum[2]!, (g) => g.rect(39, 57, 4, 2, leaf[1]!).rect(38, 55, 2, 2, leaf[0]!).rect(47, 57, 2, 2, leaf[0]!).rows(42, 54, flower, flowers));
  for (const [x, y, reach] of [[27, 50, 2], [32, 55, 1], [6, 11, 1]] as const) {
    grid.rect(x - reach, y, 2 * reach + 1, 1, gold[0]!).rect(x, y - reach, 1, 2 * reach + 1, gold[0]!).set(x, y, cream[0]!);
  }
}

/** Rounded corners: how far they reach into the first rows. */
const corner = [10, 7, 5, 4, 3, 2, 2, 1, 1, 1];

function insideBadge(x: number, y: number, inset = 0): boolean {
  const row = Math.min(y, SIZE - 1 - y) - inset;
  const column = Math.min(x, SIZE - 1 - x) - inset;
  return row >= 0 && column >= (corner[row] ?? 0);
}

function badge(): Grid {
  const grid = new Grid(SIZE, SIZE);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!insideBadge(x, y)) continue;
      const line = insideBadge(x, y, 3) && !insideBadge(x, y, 4);
      const tone = !insideBadge(x, y, 2) ? (y < SIZE / 2 ? plum[0]! : plum[2]!) : line ? border[y < SIZE / 2 ? 0 : 1]! : plum[1]!;
      grid.set(x, y, insideBadge(x, y, 1) ? tone : outline);
    }
  }
  decorations(grid);
  letters(grid);
  return grid;
}

/** Set by hand for browser tabs, where the bubbles would be too small to read: every line is a whole pixel wide at 16 x 16. */
const tab = [
  "..oooooooooooo..",
  ".oeeeeeetttttto.",
  "oeeeeehehtttttto",
  "oeeeeehhhtttttto",
  "oeeeeeehttttttto",
  "oeggggggtcctccto",
  "oeeeeggettttttto",
  "oeeegggetcctccto",
  "oeeggegetcctccto",
  "oeggeegetcctccto",
  "oeeggegetcctccto",
  "oeeegggetcctccto",
  "oeeeeggetcccccto",
  "oeeeeegettccccto",
  ".oeeeeeetttttto.",
  "..oooooooooooo..",
];

export const logo = badge();
export const tabLogo = Grid.fromRows(tab, { o: outline, e: emerald[2]!, t: coral[2]!, g: gold[1]!, c: cream[1]!, h: heart[1]! });

/** The same picture on a plain square with extra space around it, for phones that cut out their own shape. */
export function squareLogo(room: number): Grid {
  const front = new Grid(SIZE, SIZE);
  decorations(front);
  letters(front);
  const size = SIZE + 2 * room;
  return new Grid(size, size).rect(0, 0, size, size, plum[1]!).stamp(front, room, room);
}

export const hex = (value: Color) => `#${(value & 0xffffff).toString(16).padStart(6, "0")}`;

/** One SVG path per colour. */
export function logoPaths(grid: Grid): { fill: string; d: string }[] {
  const paths = new Map<Color, string>();
  for (let y = 0; y < grid.h; y++) {
    for (let x = 0; x < grid.w; ) {
      const tone = grid.get(x, y);
      const from = x;
      while (x < grid.w && grid.get(x, y) === tone) x++;
      if (tone) paths.set(tone, `${paths.get(tone) ?? ""}M${from} ${y}h${x - from}v1H${from}z`);
    }
  }
  return [...paths].map(([tone, d]) => ({ fill: hex(tone), d }));
}
