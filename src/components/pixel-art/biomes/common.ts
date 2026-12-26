import { color, hash, type Color, type Grid } from "../grid";
import { clay, cloth, evergreen, green, iron, pane, pink, plaster, rose, smallHeart, sparkle, stone, sun, trunk, water, white, wood } from "../palette";
import { animated, still, swaying, type Sheet } from "../sheet";

/** Props that fit into several biomes. */
export const leafTree = swaying(36, 42, 28, (grid) => {
  trunk(grid, 18, 24, 38, 5);
  const balls: [number, number, number][] = [[18, 25, 7], [9, 23, 7], [27, 23, 7], [7, 15, 6.5], [29, 15, 6.5], [18, 17, 9], [13, 9, 7], [23, 8, 7]];
  balls.forEach(([x, y, r], i) => grid.puff(x, y, r, green, i + 40, 0.86));
  sparkle(grid, green, green[0]!, 5);
  grid.outline().shadow(18, 38, 14, 3);
});

export const lantern = still(
  18,
  40,
  (grid, night) => {
    const glass = night ? pane(true) : [color("#fff6cf"), color("#ffe08a"), color("#f2bd5a")];
    grid.rect(8, 16, 3, 20, (x) => iron[x - 7]!).rect(6, 34, 7, 3, (_x, y) => iron[y === 34 ? 1 : 2]!).rect(7, 22, 5, 1, iron[1]!);
    grid.rect(5, 6, 9, 9, (x, y) => (x === 5 || x === 13 ? iron[2]! : glass[x < 8 && y < 11 ? 0 : y > 12 ? 2 : 1]!)).rect(9, 6, 1, 9, iron[2]!);
    grid.polygon([[9, 1], [10, 1], [16, 6], [3, 6]], (x) => iron[x < 9 ? 1 : 2]!).rect(4, 15, 11, 1, iron[3]!);
    grid.line(4, 29, 13, 25, green[2]!, 2).line(5, 33, 13, 31, green[1]!, 2);
    for (const [x, y] of [[4, 28], [11, 25], [7, 32], [12, 30]] as const) grid.rect(x, y, 2, 2, (px) => pink[px === x ? 1 : 2]!);
    grid.outline().shadow(9.5, 36.5, 8, 2);
  },
  { lights: [[9, 10, 15]], litByDay: true },
);

export const bench = still(38, 28, (grid) => {
  for (const x of [5, 30]) grid.rect(x, 5, 3, 20, (px) => wood[px === x ? 2 : 3]!);
  for (const y of [5, 10]) grid.rect(3, y, 32, 4, (x, py) => wood[py === y ? 0 : hash(x >> 2, py, 4) > 0.7 || py === y + 3 ? 2 : 1]!);
  grid.rect(2, 16, 34, 5, (x, y) => wood[y === 16 ? 0 : y === 20 ? 3 : hash(x >> 2, y, 7) > 0.7 ? 2 : 1]!);
  // Cushion, and a book left open
  grid.rect(6, 9, 9, 8, (x, y) => rose[x + y < 17 ? 0 : y > 14 ? 2 : 1]!);
  smallHeart(grid, 8, 11, [white, white, pink[1]!]);
  grid.rows(21, 13, [".www.www.", "wllwwllww", "wwwwcwwww", "cccc.cccc"], { w: white, l: plaster[2]!, c: water[3]! });
  grid.outline().shadow(19, 25, 17, 2.4);
});

export const flowerBed = still(28, 16, (grid) => {
  const petal = [rose, pink, [white, white, plaster[2]!, plaster[3]!], sun];
  for (let i = 0; i < 11; i++) {
    const x = 3 + ((i * 7) % 23);
    const y = 5 + Math.floor(hash(i, 2) * 5) + (i > 5 ? 2 : 0);
    const tones = petal[i % petal.length]!;
    grid.line(x, y, x, y + 4, green[2]!).set(x - 1, y + 3, green[1]!).set(x + 1, y + 2, green[1]!);
    grid.rows(x - 1, y - 3, ["a.b", "abb", "bbc", ".c."], { a: tones[0]!, b: tones[1]!, c: tones[2]! });
  }
  grid.outline().shadow(14, 13, 13, 2);
});

export const fence = still(32, 18, (grid) => {
  grid.rect(0, 6, 32, 2, (_x, y) => plaster[y === 6 ? 0 : 2]!).rect(0, 11, 32, 2, (_x, y) => plaster[y === 11 ? 0 : 2]!);
  for (let x = 2; x < 32; x += 6) grid.rect(x, 3, 3, 12, (px) => (px === x ? white : plaster[px === x + 1 ? 1 : 2]!)).set(x + 1, 2, white);
  grid.outline().shadow(16, 15, 15, 1.4);
});

export const stones = still(16, 11, (grid) => {
  grid.puff(5, 6, 4.4, stone, 2, 0.75).puff(11, 7, 3.4, stone, 3, 0.7);
  grid.set(4, 3, green[1]!).set(5, 3, green[2]!).set(6, 3, green[1]!);
  grid.outline().shadow(8, 9, 7.5, 1.4);
});

export const roseBush = still(26, 20, (grid) => {
  grid.puff(7, 12, 6, green, 1).puff(19, 12, 6, green, 2).puff(13, 9, 7.5, green, 3);
  for (const [x, y] of [[6, 9], [12, 5], [18, 9], [9, 13], [15, 11], [21, 13], [3, 13]] as const) {
    grid.rows(x - 1, y - 1, [".ab", "abb", "bc."], { a: rose[0]!, b: rose[1]!, c: rose[2]! });
  }
  grid.outline().shadow(13, 17, 12, 2);
});

function pot(grid: Grid, x: number, y: number, w: number, h: number) {
  grid.rect(x, y, w, 2, (px) => clay[px < x + w / 2 ? 0 : 1]!);
  for (let py = 2; py < h; py++) {
    const inset = 1 + Math.floor(py / 4);
    grid.rect(x + inset, y + py, w - 2 * inset, 1, (px) => (py === 4 ? plaster[1]! : clay[px < x + w * 0.35 ? 1 : px < x + w * 0.7 ? 2 : 3]!));
  }
}

export const pottedPalm = swaying(28, 40, 26, (grid) => {
  for (let i = 0; i < 9; i++) {
    const angle = Math.PI * (0.02 + i * 0.12);
    const reach = 12 - Math.abs(i - 4) * 0.4;
    for (let t = 0; t <= 1; t += 0.05) {
      const x = 14 + Math.cos(angle) * reach * t;
      const y = 26 - Math.sin(angle) * 20 * t + t * t * 9;
      const wide = t > 0.15 && t < 0.9 ? 2 : 1;
      grid.rect(x, y, wide, t > 0.3 && t < 0.8 ? 2 : 1, evergreen[i % 3 === 0 ? 0 : t > 0.6 ? 1 : 2]!);
    }
  }
  pot(grid, 8, 26, 12, 11);
  grid.outline().shadow(14, 37, 10, 2);
});

export const pottedFlowers = still(20, 24, (grid) => {
  grid.puff(10, 10, 7, green, 31, 0.8);
  for (const [i, [x, y]] of ([[5, 8], [10, 5], [14, 9], [8, 12], [12, 13]] as const).entries()) {
    const petal = [pink, sun, rose][i % 3]!;
    grid.rows(x - 1, y - 1, [".a.", "abc", ".c."], { a: petal[0]!, b: petal[1]!, c: petal[2]! });
  }
  pot(grid, 4, 14, 12, 8);
  grid.outline().shadow(10, 21.6, 8, 1.6);
});

export const bananaPlant = swaying(34, 44, 26, (grid) => {
  grid.rect(15, 20, 5, 20, (x, y) => (y % 6 === 0 ? evergreen[2]! : x < 17 ? evergreen[0]! : x < 19 ? evergreen[1]! : evergreen[2]!));
  // Broad leaves with a light rib
  const leaves: [number, number, number][] = [[-0.25, 15, 3], [3.4, 15, 3], [0.45, 16, 3.4], [2.7, 16, 3.4], [1.05, 17, 3.4], [2.05, 17, 3.4], [1.55, 17, 3]];
  for (const [angle, reach, wide] of leaves) {
    for (let t = 0; t <= 1; t += 0.03) {
      const x = 17 + Math.cos(angle) * reach * t;
      const y = 21 - Math.sin(angle) * reach * 1.15 * t + t * t * 5;
      const half = Math.sin(Math.min(1, t * 1.15) * Math.PI) * wide;
      for (let d = -half; d <= half; d += 0.6) grid.set(x + Math.sin(angle) * d, y + Math.abs(Math.cos(angle)) * d, evergreen[Math.abs(d) < 0.5 ? 0 : d < 0 ? 1 : 2]!);
    }
  }
  grid.rows(20, 23, ["yy.", "yYy", "YyY", ".Yy", "..r"], { y: sun[1]!, Y: sun[2]!, r: rose[2]! });
  grid.outline().shadow(17, 40, 10, 2.2);
});

const icons: Record<string, [string[], Record<string, Color>]> = {
  hand: [[".s.s.s.", ".s.s.s.", ".s.s.s.s", ".sssssss", "ssssssS.", ".sssssS.", "..sssS.."], { s: sun[1]!, S: sun[2]! }],
  heart: [["rr.rr", "rrrrr", "rrrrr", ".rrr.", "..r.."], { r: rose[1]! }],
  wow: [["rr", "rr", "rr", "rr", "..", "rr"], { r: cloth[2]! }],
  what: [[".rrr.", "r...r", "...r.", "..r..", ".....", "..r.."], { r: water[3]! }],
  laugh: [[".yyyyy.", "yyyyyyy", "yoyyyoy", "yyyyyyy", "yoooooy", "yyoooyy", ".yyyyy."], { y: sun[1]!, o: color("#5a3120") }],
  yum: [["....b", "...bb", "..aab", ".aaaab", "aaaabbb"], { a: sun[1]!, b: sun[2]! }],
  dots: [["o.o.o"], { o: iron[2]! }],
};

/** A speech bubble that pops up and down a little. */
export function bubble(icon: keyof typeof icons & string): Sheet {
  const [rows, colors] = icons[icon]!;
  return animated(
    20,
    21,
    4,
    (grid, _night, frame) => {
      const y = [2, 1, 1, 2][frame]!;
      grid.rect(3, y, 14, 12, white).rect(2, y + 1, 16, 10, white).rect(3, y + 11, 14, 1, plaster[1]!);
      grid.rows(8, y + 12, ["wwww", "wwww", ".ww.", ".ww."], { w: white });
      grid.rows(10 - Math.ceil(rows[0]!.length / 2), y + 6 - Math.ceil(rows.length / 2), rows, colors);
      grid.outline(0.75);
    },
    { motion: "ripple", upright: true },
  );
}
