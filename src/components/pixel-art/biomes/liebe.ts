import { Grid, color, darker, glow, hash, ramp, type Color } from "../grid";
import { animated, still, swaying } from "../sheet";
import type { BiomeArt } from "./types";

const pink = ramp("#ffe9ee #ffbfd1 #f38fb0 #c95f8b");
const green = ramp("#cdea86 #8ecb60 #539f51 #337048");
const rose = ramp("#ffa9b4 #ec5f7c #bf3659 #862543");
const bark = ramp("#b98058 #925c3f #6d402f #4c2b25");
const wood = ramp("#e8b67c #c98d54 #a0683c #744629");
const plaster = ramp("#fff6df #fae3b8 #e3bf8c #bd9164");
const stone = ramp("#e6e0d6 #c2bab4 #948d92 #696472");
const roof = ramp("#ffa898 #e56f6d #bd4a57 #873345");
const water = ramp("#d5f5f4 #8fd9e8 #5ab4d8 #3c86ba");
const white = color("#fffaf0");
const gold = color("#f7c548");

/** Windows shine by themselves at night. */
function pane(night: boolean): Color[] {
  return night ? [glow("#fff2b0"), glow("#ffcf5c"), glow("#f2a03c")] : [color("#e4fbff"), color("#9adbea"), color("#64aecb")];
}

function isHeart(x: number, y: number): boolean {
  const a = x * x + y * y - 1;
  return a * a * a - x * x * y * y * y < 0;
}

function smallHeart(grid: Grid, x: number, y: number, tones: Color[]) {
  grid.rows(x, y, ["ab.bc", "abbbc", ".bbc.", "..c.."], { a: tones[0]!, b: tones[1]!, c: tones[2]! });
}

function flower(grid: Grid, x: number, y: number, petal: Color, middle: Color = gold) {
  grid.set(x, y - 1, petal).set(x - 1, y, petal).set(x + 1, y, petal).set(x, y + 1, petal).set(x, y, middle);
}

function trunk(grid: Grid, x: number, top: number, bottom: number, width: number) {
  for (let y = top; y <= bottom; y++) {
    const flare = Math.max(0, y - bottom + 3);
    const half = width / 2 + flare * 0.7;
    for (let px = Math.round(x - half); px < Math.round(x + half); px++) {
      const across = (px - x + half) / (2 * half);
      const groove = hash(px, y >> 2, 5) > 0.78 ? 1 : 0;
      grid.set(px, y, bark[Math.min(3, (across < 0.25 ? 0 : across < 0.6 ? 1 : 2) + groove)]!);
    }
  }
}

/** Loose blossoms or leaves that catch the light or fall into shade. */
function sparkle(grid: Grid, tones: Color[], bright: Color, seed: number) {
  for (let y = 1; y < grid.h - 1; y++) {
    for (let x = 1; x < grid.w - 1; x++) {
      const here = grid.get(x, y);
      if (here === tones[1] && hash(x, y, seed) > 0.94) grid.set(x, y, bright).set(x + 1, y, bright);
      if (here === tones[2] && hash(x, y, seed) > 0.95) grid.set(x, y, tones[0]!);
    }
  }
}

const cherryTree = swaying(48, 50, 33, (grid) => {
  trunk(grid, 24, 28, 46, 7);
  grid.line(23, 32, 14, 24, bark[1]!, 3).line(26, 31, 34, 23, bark[2]!, 3);
  const balls: [number, number, number][] = [
    [24, 27, 8], [12, 27, 8], [36, 27, 8], [8, 20, 7.5], [40, 20, 7.5], [17, 22, 9], [32, 22, 9],
    [14, 13, 8.5], [34, 13, 8.5], [24, 16, 10], [24, 8, 8],
  ];
  balls.forEach(([x, y, r], i) => grid.puff(x, y, r, pink, i, 0.82));
  sparkle(grid, pink, white, 3);
  grid.outline().shadow(24, 46, 18, 3.4);
  for (let i = 0; i < 16; i++) grid.set(8 + hash(i, 1) * 32, 44 + hash(i, 2) * 5, pink[1 + (i % 2)]!);
});

const youngCherry = swaying(30, 36, 23, (grid) => {
  trunk(grid, 15, 20, 33, 4);
  const balls: [number, number, number][] = [[9, 19, 6], [21, 19, 6], [7, 12, 6], [23, 12, 6], [15, 15, 7.5], [15, 7, 6.5]];
  balls.forEach(([x, y, r], i) => grid.puff(x, y, r, pink, i + 20, 0.85));
  sparkle(grid, pink, white, 8);
  grid.outline().shadow(15, 33, 11, 2.4);
});

const leafTree = swaying(36, 42, 28, (grid) => {
  trunk(grid, 18, 24, 38, 5);
  const balls: [number, number, number][] = [[18, 25, 7], [9, 23, 7], [27, 23, 7], [7, 15, 6.5], [29, 15, 6.5], [18, 17, 9], [13, 9, 7], [23, 8, 7]];
  balls.forEach(([x, y, r], i) => grid.puff(x, y, r, green, i + 40, 0.86));
  sparkle(grid, green, green[0]!, 5);
  grid.outline().shadow(18, 38, 14, 3);
});

const cottage = still(
  64,
  60,
  (grid, night) => {
    const glass = pane(night);
    // Chimney
    grid.rect(45, 2, 8, 16, (x, y) => (y < 4 ? stone[x < 47 ? 0 : 1]! : stone[(hash((x + (y >> 1)) >> 1, y >> 1, 4) > 0.6 ? 1 : 2) + (x > 50 ? 1 : 0)]!));
    // Walls
    grid.rect(9, 30, 46, 24, (x, y) => (y < 34 ? plaster[3]! : y < 36 ? plaster[2]! : hash(x >> 1, y, 2) > 0.86 ? plaster[2]! : plaster[x < 28 ? 0 : 1]!));
    grid.rect(9, 50, 46, 4, (x, y) => stone[y === 50 ? 0 : (x + (y > 51 ? 3 : 0)) % 6 === 0 ? 3 : hash(Math.floor((x + (y > 51 ? 3 : 0)) / 6), y, 1) > 0.5 ? 1 : 2]!);
    for (const x of [9, 25, 37, 53]) grid.rect(x, 33, 2, 17, (px) => wood[px === x ? 2 : 3]!);
    grid.rect(9, 45, 16, 1, wood[2]!).rect(39, 45, 16, 1, wood[2]!);
    // Roof with rows of shingles
    grid.polygon([[14, 7], [50, 7], [61, 33], [3, 33]], (x, y) => {
      const row = Math.floor((y - 7) / 4);
      const step = (y - 7) % 4;
      const along = x + (row % 2) * 3;
      if (step === 3 || (step === 2 && along % 6 === 0)) return roof[3]!;
      if (along % 6 === 0) return roof[2]!;
      const tone = hash(Math.floor(along / 6), row, 6);
      return roof[step === 0 ? (tone > 0.35 ? 0 : 1) : tone > 0.75 ? 2 : 1]!;
    });
    grid.rect(13, 6, 38, 2, (_x, y) => roof[y === 6 ? 0 : 2]!);
    grid.line(3, 33, 60, 33, roof[3]!);
    // Gable with a heart window
    grid.polygon([[32, 11], [44, 33], [20, 33]], (x, y) => plaster[y < 19 ? 2 : x < 32 ? 0 : 1]!);
    grid.line(31, 10, 18, 33, roof[1]!, 2).line(32, 10, 44, 33, roof[2]!, 2).line(31, 9, 17, 32, roof[0]!).line(33, 9, 46, 32, roof[1]!);
    grid.ellipse(31.5, 25, 5, 5, wood[2]!).ellipse(31.5, 25, 4, 4, glass[1]!);
    smallHeart(grid, 29, 23, rose);
    // Door
    grid.rect(27, 40, 10, 14, wood[3]!).rect(28, 37, 8, 3, wood[3]!).rect(29, 36, 6, 1, wood[3]!);
    grid.rect(28, 40, 8, 14, (x) => (x % 3 === 0 ? color("#2c6b52") : x < 31 ? color("#5cb387") : color("#40926b")));
    grid.rect(29, 37, 6, 3, (x) => (x < 32 ? color("#5cb387") : color("#40926b")));
    grid.rect(30, 40, 4, 3, glass[1]!).set(30, 40, glass[0]!).set(34, 47, gold).set(34, 48, darker(gold, 0.3));
    grid.rect(26, 54, 12, 2, (_x, y) => stone[y === 54 ? 0 : 2]!);
    // Windows with flower boxes
    for (const x of [13, 41]) {
      grid.rect(x - 1, 36, 11, 9, white).rect(x, 37, 9, 7, (px, py) => glass[px - x + py - 37 < 4 ? 0 : py > 41 ? 2 : 1]!);
      grid.rect(x + 4, 37, 1, 7, white).rect(x, 40, 9, 1, white);
      grid.rect(x - 2, 46, 13, 3, (_px, py) => wood[py === 46 ? 1 : 2]!);
      for (let i = 0; i < 13; i++) {
        grid.set(x - 2 + i, 45, green[1 + (i % 2)]!);
        if (i % 2) grid.set(x - 2 + i, 44, [rose[1]!, white, pink[2]!][i % 3]!);
      }
    }
    // Roses climbing up the corner
    const leaves: [number, number, number][] = [[54, 50, 4], [56, 45, 3.5], [54, 40, 3.5], [57, 36, 3.5], [55, 31, 3]];
    leaves.forEach(([x, y, r], i) => grid.puff(x, y, r, green, i + 70));
    for (const [x, y] of [[53, 49], [57, 46], [54, 41], [57, 36], [54, 32], [56, 51]] as const) grid.rect(x, y, 2, 2, (px, py) => rose[px === x && py === y ? 0 : 1]!);
    grid.outline().shadow(32, 55, 31, 4);
  },
  { lights: [[17, 40, 13], [45, 40, 13], [32, 25, 9]], steam: [49, 2] },
);

const heartPond = animated(
  56,
  42,
  4,
  (grid, _night, frame) => {
    const at = (x: number, y: number) => [(x - 27.5) / 19.5, -(y - 21.5) / 14.6] as const;
    for (let y = 0; y < 42; y++) {
      for (let x = 0; x < 56; x++) {
        const [hx, hy] = at(x, y);
        if (isHeart(hx, hy)) {
          const bank = !isHeart(...at(x, y - 3));
          const wave = hash(Math.floor((x + (y % 4) * 5) / 7), y, 9);
          const phase = (Math.floor(wave * 40) + frame) % 4;
          const crest = y % 3 === 0 && wave > 0.45 && phase < 2 && (x + (y % 4) * 5 + phase) % 7 < 4;
          grid.set(x, y, bank ? water[3]! : crest ? water[phase]! : water[hash(x >> 3, y >> 2, 3) > 0.7 ? 1 : 2]!);
        } else if (isHeart(hx * 0.86, hy * 0.82 - 0.03)) {
          const cell = Math.floor((Math.atan2(hy, hx) + Math.PI) * 4.6);
          const edge = Math.abs(((Math.atan2(hy, hx) + Math.PI) * 4.6) % 1) < 0.16;
          grid.set(x, y, edge ? stone[3]! : isHeart(hx * 0.92, hy * 0.9) ? stone[2]! : stone[hash(cell, 1, 2) > 0.5 ? 0 : 1]!);
        }
      }
    }
    const lily = { a: green[0]!, b: green[1]!, c: green[2]!, p: pink[1]!, q: pink[2]!, w: white };
    grid.rows(14, 14, [".abbb..", "abbbbb.", "bb.wpbc", "bbpwqcc", ".bccc.."], lily).rows(34, 20, [".abb.", "abbbc", "b.bcc", ".ccc."], lily);
    for (let i = 0; i < 7; i++) {
      const x = 13 + Math.floor(hash(i, 4) * 28);
      const y = 13 + Math.floor(hash(i, 5) * 12);
      grid.set(x + (frame > 1 ? 1 : 0), y, pink[1]!).set(x + 1 + (frame > 1 ? 1 : 0), y, pink[2]!);
    }
    grid.outline();
  },
  { motion: "ripple" },
);

/** A bush clipped into a heart. */
const heartBush = still(26, 28, (grid) => {
  grid.rect(12, 20, 3, 6, (x) => bark[x === 12 ? 1 : 2]!);
  for (let y = 0; y < 24; y++) {
    for (let x = 0; x < 26; x++) {
      const leaf = hash(x >> 1, y, 12) - 0.5;
      const hx = (x - 12.5) / 9.6;
      const hy = -(y - 11.5) / 9;
      if (!isHeart(hx + leaf * 0.06, hy + leaf * 0.06)) continue;
      const light = -hx * 0.45 + hy * 0.6 + leaf * 0.7;
      grid.set(x, y, green[light > 0.55 ? 0 : light > 0 ? 1 : light > -0.5 ? 2 : 3]!);
    }
  }
  for (const [x, y] of [[6, 7], [16, 6], [11, 11], [19, 11], [8, 14], [14, 17]] as const) {
    grid.rect(x, y, 2, 2, (px, py) => rose[px === x && py === y ? 0 : 1]!).set(x + 1, y + 2, rose[2]!);
  }
  grid.outline().shadow(13, 25.5, 9, 2);
});

const mailbox = still(24, 34, (grid) => {
  grid.rect(10, 17, 4, 14, (x) => wood[x < 11 ? 0 : x < 13 ? 2 : 3]!);
  // Letters that did not fit in any more
  grid.rect(3, 6, 9, 7, (x, y) => (x - 3 === y - 6 || 11 - x === y - 6 ? plaster[2]! : white));
  smallHeart(grid, 5, 8, rose);
  grid.rect(5, 9, 15, 9, (x, y) => rose[y < 11 ? 0 : y > 15 ? 2 : x > 17 ? 2 : 1]!).rect(7, 8, 11, 1, rose[0]!);
  grid.rect(5, 9, 6, 9, (x, y) => (x === 5 || x === 10 || y === 9 || y === 17 ? rose[2]! : rose[3]!));
  grid.rect(4, 11, 6, 5, (x, y) => (y === 11 || x === 4 ? white : plaster[1]!)).rect(6, 13, 2, 2, rose[1]!);
  grid.rect(17, 3, 1, 7, stone[1]!).rect(18, 3, 4, 3, (x) => (x < 20 ? gold : darker(gold, 0.25)));
  grid.puff(7, 29, 4, green, 3).puff(16, 29, 4.5, green, 4);
  flower(grid, 6, 28, pink[1]!);
  flower(grid, 17, 27, white);
  flower(grid, 13, 30, rose[1]!);
  grid.outline().shadow(12, 31.5, 10, 2);
});

const lantern = still(
  18,
  40,
  (grid, night) => {
    const glass = night ? pane(true) : [color("#fff6cf"), color("#ffe08a"), color("#f2bd5a")];
    const iron = ramp("#7a7f9a #565a78 #3d3f5a");
    grid.rect(8, 16, 3, 20, (x) => iron[x - 8]!).rect(6, 34, 7, 3, (_x, y) => iron[y === 34 ? 0 : 1]!).rect(7, 22, 5, 1, iron[0]!);
    grid.rect(5, 6, 9, 9, (x, y) => (x === 5 || x === 13 ? iron[1]! : glass[x < 8 && y < 11 ? 0 : y > 12 ? 2 : 1]!)).rect(9, 6, 1, 9, iron[1]!);
    grid.polygon([[9, 1], [10, 1], [16, 6], [3, 6]], (x) => iron[x < 9 ? 0 : 1]!).rect(4, 15, 11, 1, iron[2]!);
    grid.line(4, 29, 13, 25, green[2]!, 2).line(5, 33, 13, 31, green[1]!, 2);
    for (const [x, y] of [[4, 28], [11, 25], [7, 32], [12, 30]] as const) grid.rect(x, y, 2, 2, (px) => pink[px === x ? 1 : 2]!);
    grid.outline().shadow(9.5, 36.5, 8, 2);
  },
  { lights: [[9, 10, 15]], litByDay: true },
);

const bench = still(38, 28, (grid) => {
  for (const x of [5, 30]) grid.rect(x, 5, 3, 20, (px) => wood[px === x ? 2 : 3]!);
  for (const y of [5, 10]) grid.rect(3, y, 32, 4, (x, py) => wood[py === y ? 0 : hash(x >> 2, py, 4) > 0.7 || py === y + 3 ? 2 : 1]!);
  grid.rect(2, 16, 34, 5, (x, y) => wood[y === 16 ? 0 : y === 20 ? 3 : hash(x >> 2, y, 7) > 0.7 ? 2 : 1]!);
  // Cushion, and a book left open
  grid.rect(6, 9, 9, 8, (x, y) => rose[x + y < 17 ? 0 : y > 14 ? 2 : 1]!);
  smallHeart(grid, 8, 11, [white, white, pink[1]!]);
  grid.rows(21, 13, [".www.www.", "wllwwllww", "wwwwcwwww", "cccc.cccc"], { w: white, l: plaster[2]!, c: water[3]! });
  grid.outline().shadow(19, 25, 17, 2.4);
});

const picnic = still(
  46,
  32,
  (grid) => {
    grid.polygon([[9, 9], [43, 9], [37, 29], [2, 29]], (x, y) => {
      const u = Math.floor((x + (y - 9) * 0.32) / 5);
      const v = Math.floor((y - 9) / 4);
      return [white, pink[1]!, rose[1]!][(u % 2) + (v % 2)]!;
    });
    grid.line(2, 29, 37, 29, rose[2]!);
    // Basket
    grid.rect(26, 7, 12, 9, (x, y) => wood[y === 7 ? 0 : (x + y) % 3 === 0 ? 3 : (x >> 1) % 2 ? 1 : 2]!);
    grid.line(27, 6, 29, 1, wood[2]!).line(29, 1, 35, 1, wood[1]!).line(35, 1, 37, 6, wood[2]!).rect(28, 5, 8, 2, (x) => (x % 2 ? rose[1]! : white));
    // Strawberry cake
    grid.rect(9, 14, 13, 8, (_x, y) => (y < 16 ? white : y === 18 ? rose[1]! : plaster[y > 19 ? 2 : 1]!));
    grid.ellipse(15, 14, 6.5, 2.4, white).rect(8, 22, 15, 1, stone[1]!);
    for (const x of [11, 15, 19]) grid.set(x, 16, white).set(x + 1, 17, white).rect(x - 1, 12, 2, 2, (px) => rose[px === x ? 2 : 1]!);
    // Cup of tea
    grid.rect(27, 20, 7, 5, (x, y) => (y === 20 ? bark[1]! : x < 29 ? white : plaster[1]!)).rect(34, 21, 2, 3, white).rect(26, 25, 9, 1, stone[1]!);
    grid.outline().shadow(23, 28, 21, 3);
  },
  { steam: [30, 18] },
);

const roseBush = still(26, 20, (grid) => {
  grid.puff(7, 12, 6, green, 1).puff(19, 12, 6, green, 2).puff(13, 9, 7.5, green, 3);
  for (const [x, y] of [[6, 9], [12, 5], [18, 9], [9, 13], [15, 11], [21, 13], [3, 13]] as const) {
    grid.rows(x - 1, y - 1, [".ab", "abb", "bc."], { a: rose[0]!, b: rose[1]!, c: rose[2]! });
  }
  grid.outline().shadow(13, 17, 12, 2);
});

const flowerBed = still(28, 16, (grid) => {
  const petal = [rose, pink, [white, white, plaster[2]!, plaster[3]!], ramp("#fff0a0 #ffd24d #e59f2c #b5701f")];
  for (let i = 0; i < 11; i++) {
    const x = 3 + ((i * 7) % 23);
    const y = 5 + Math.floor(hash(i, 2) * 5) + (i > 5 ? 2 : 0);
    const tones = petal[i % petal.length]!;
    grid.line(x, y, x, y + 4, green[2]!).set(x - 1, y + 3, green[1]!).set(x + 1, y + 2, green[1]!);
    grid.rows(x - 1, y - 3, ["a.b", "abb", "bbc", ".c."], { a: tones[0]!, b: tones[1]!, c: tones[2]! });
  }
  grid.outline().shadow(14, 13, 13, 2);
});

const fence = still(32, 18, (grid) => {
  grid.rect(0, 6, 32, 2, (_x, y) => plaster[y === 6 ? 0 : 2]!).rect(0, 11, 32, 2, (_x, y) => plaster[y === 11 ? 0 : 2]!);
  for (let x = 2; x < 32; x += 6) grid.rect(x, 3, 3, 12, (px) => (px === x ? white : plaster[px === x + 1 ? 1 : 2]!)).set(x + 1, 2, white);
  grid.outline().shadow(16, 15, 15, 1.4);
});

const stones = still(16, 11, (grid) => {
  grid.puff(5, 6, 4.4, stone, 2, 0.75).puff(11, 7, 3.4, stone, 3, 0.7);
  grid.set(4, 3, green[1]!).set(5, 3, green[2]!).set(6, 3, green[1]!);
  grid.outline().shadow(8, 9, 7.5, 1.4);
});

const mushrooms = still(14, 14, (grid) => {
  grid.rect(5, 7, 3, 5, (x) => plaster[x - 5]!).rect(10, 9, 2, 3, plaster[1]!);
  grid.ellipse(6, 5, 4.5, 3, (x, y) => rose[x + y < 9 ? 0 : y > 5 ? 2 : 1]!).ellipse(10.5, 8, 2.4, 1.6, rose[1]!);
  grid.set(5, 4, white).set(8, 5, white).set(4, 6, white).set(10, 7, white);
  grid.outline().shadow(7, 12, 6, 1.3);
});

const grassGreen = ramp("#bfe07c #a5d06b #90c05f #76a854 #5b8f4a");

export const liebe: BiomeArt = {
  sprites: { cherryTree, youngCherry, leafTree, cottage, heartPond, heartBush, mailbox, lantern, bench, picnic, roseBush, flowerBed, fence, stones, mushrooms },
  ground: {
    tones: grassGreen,
    motifs: [
      { weight: 9, rows: ["a..a", ".bab", ".bb."], colors: { a: grassGreen[0]!, b: grassGreen[4]! } },
      { weight: 7, rows: ["b.b", ".b."], colors: { b: grassGreen[3]! } },
      { weight: 4, rows: ["ab", ".b"], colors: { a: pink[0]!, b: pink[1]! } },
      { weight: 3, rows: [".a.", "aga", ".a.", ".b."], colors: { a: white, g: gold, b: grassGreen[4]! } },
      { weight: 2, rows: [".a.", "aga", ".a.", ".b."], colors: { a: pink[2]!, g: gold, b: grassGreen[4]! } },
      { weight: 1, rows: [".ab.", "abbc", ".cc."], colors: { a: stone[0]!, b: stone[1]!, c: stone[2]! } },
    ],
    /** Drifts of fallen blossoms. */
    drift: [pink[0]!, pink[1]!, pink[2]!],
  },
  petals: true,
  landmark: {
    props: [
      { sprite: "cottage", x: 0, y: 0 },
      { sprite: "cherryTree", x: 38, y: -5 },
      { sprite: "leafTree", x: -40, y: -10, optional: true },
      { sprite: "mailbox", x: 26, y: 12, optional: true },
      { sprite: "fence", x: -34, y: 7, optional: true },
      { sprite: "fence", x: 56, y: 9, optional: true },
      { sprite: "cat", x: -14, y: 14, optional: true },
      { sprite: "flowerBed", x: 46, y: 18, optional: true },
      { sprite: "roseBush", x: -36, y: 20, optional: true },
      { sprite: "lantern", x: -54, y: 14, optional: true },
      { sprite: "youngCherry", x: 72, y: 2, optional: true },
    ],
  },
  clusters: [
    {
      once: true,
      props: [
        { sprite: "heartPond", x: 0, y: 0 },
        { sprite: "youngCherry", x: -36, y: -8, optional: true },
        { sprite: "lantern", x: 33, y: -4, optional: true },
        { sprite: "bench", x: 4, y: 28, optional: true },
        { sprite: "stones", x: -26, y: 8, optional: true },
        { sprite: "flowerBed", x: 32, y: 14, optional: true },
        { sprite: "leafTree", x: 54, y: -14, optional: true },
      ],
    },
    {
      props: [
        { sprite: "cherryTree", x: 0, y: 0 },
        { sprite: "picnic", x: 10, y: 24, optional: true },
        { sprite: "youngCherry", x: 32, y: -6, optional: true },
        { sprite: "roseBush", x: -28, y: 8, optional: true },
        { sprite: "mushrooms", x: -14, y: 14, optional: true },
      ],
    },
    {
      props: [
        { sprite: "heartBush", x: 0, y: 0 },
        { sprite: "bench", x: 34, y: 2, optional: true },
        { sprite: "heartBush", x: 68, y: 0, optional: true },
        { sprite: "lantern", x: -20, y: 3, optional: true },
        { sprite: "flowerBed", x: 14, y: 14, optional: true },
      ],
    },
    {
      props: [
        { sprite: "leafTree", x: 0, y: 0 },
        { sprite: "youngCherry", x: 24, y: 7, optional: true },
        { sprite: "leafTree", x: -28, y: 6, optional: true },
        { sprite: "roseBush", x: 2, y: 14, optional: true },
        { sprite: "mushrooms", x: -18, y: 17, optional: true },
        { sprite: "stones", x: 40, y: 12, optional: true },
      ],
    },
    {
      props: [
        { sprite: "roseBush", x: 0, y: 0 },
        { sprite: "flowerBed", x: 22, y: 5, optional: true },
        { sprite: "fence", x: 4, y: -8, optional: true },
        { sprite: "stones", x: -16, y: 5, optional: true },
      ],
    },
    {
      props: [
        { sprite: "cherryTree", x: 0, y: 0 },
        { sprite: "cherryTree", x: 36, y: 10 },
        { sprite: "leafTree", x: -30, y: 6, optional: true },
        { sprite: "youngCherry", x: 64, y: 2, optional: true },
        { sprite: "leafTree", x: 20, y: -16, optional: true },
        { sprite: "roseBush", x: 8, y: 17, optional: true },
        { sprite: "flowerBed", x: -14, y: 15, optional: true },
        { sprite: "mushrooms", x: 58, y: 15, optional: true },
      ],
    },
  ],
  fillers: [
    { props: [{ sprite: "flowerBed", x: 0, y: 0 }, { sprite: "stones", x: 17, y: 4, optional: true }] },
    { props: [{ sprite: "youngCherry", x: 0, y: 0 }, { sprite: "mushrooms", x: 14, y: 5, optional: true }] },
    { props: [{ sprite: "lantern", x: 0, y: 0 }, { sprite: "flowerBed", x: 12, y: 6, optional: true }] },
    { props: [{ sprite: "mushrooms", x: 0, y: 0 }, { sprite: "stones", x: 12, y: 3, optional: true }] },
  ],
};
