import { color, hash, ramp, smoothNoise, type Color, type Grid } from "../grid";
import { bark, cloth, evergreen, gold, iron, plaster, rose, stone, sun, teal, water, white, wood } from "../palette";
import { animated, still } from "../sheet";
import { bananaPlant, bubble, stones } from "./common";
import { palm } from "./dhaka";
import type { BiomeArt } from "./types";

/** Cox's Bazar: sand and surf, coconuts, parasols and the crescent boats of the fishermen. */

const sand = ramp("#fbe9bd #f3dba6 #e9cb8f #d3ae70 #b18c55");
const straw = ramp("#f7dc93 #e2b965 #bd8e45 #8a632f");
const wet = color("#cfae78");

/** A green coconut with its top cut off and a straw. */
function coconut(grid: Grid, x: number, y: number, open = false) {
  grid.ellipse(x, y, 3.6, 3.4, (px, py) => evergreen[px + py < x + y - 2 ? 0 : px + py < x + y + 2 ? 1 : 2]!);
  if (open) grid.rect(x - 1, y - 3, 3, 1, white).line(x + 1, y - 7, x, y - 4, cloth[1]!);
}

const coconutStall = still(66, 56, (grid, night) => {
  // Bamboo posts and the shade behind the counter
  grid.rect(10, 22, 46, 18, (x, y) => (y < 26 ? bark[3]! : x % 6 === 0 ? bark[3]! : bark[2]!));
  for (const x of [7, 56]) grid.rect(x, 18, 3, 34, (px, y) => (y % 7 === 0 ? wood[3]! : wood[px === x ? 0 : px === x + 1 ? 1 : 2]!));
  // Coconuts hanging from the beam
  for (const x of [15, 24, 42, 51]) grid.line(x, 21, x, 25, straw[3]!);
  for (const x of [15, 24, 42, 51]) coconut(grid, x, 28);
  // Counter
  grid.rect(5, 38, 56, 3, (_x, y) => wood[y - 38]!).rect(7, 41, 52, 11, (x, y) => (x % 5 === 0 ? wood[3]! : y === 41 ? wood[2]! : wood[1]!));
  for (const [x, y] of [[13, 35], [20, 35], [27, 35], [16, 31], [23, 31]] as const) coconut(grid, x, y);
  coconut(grid, 40, 35, true);
  coconut(grid, 49, 35, true);
  grid.rect(25, 43, 16, 7, white).rect(25, 49, 16, 1, plaster[2]!);
  coconut(grid, 33, 46);
  // Thatched roof
  for (let y = 4; y < 23; y++) {
    const half = 9 + (y - 4) * 1.35;
    for (let x = Math.round(33 - half); x < 33 + half; x++) {
      const strand = hash(x, y >> 2, 4);
      if (y > 20 && strand > 0.6) continue;
      grid.set(x, y, straw[(y - 4) % 6 === 5 ? 3 : strand > 0.75 ? 0 : strand > 0.25 ? 1 : 2]!);
    }
  }
  grid.rect(24, 3, 18, 2, straw[2]!);
  if (night) grid.rect(32, 24, 3, 4, sun[0]!);
  grid.outline().shadow(33, 52, 29, 3);
}, { lights: [[33, 26, 16]] });

/** A striped parasol with a lounger below. */
const parasol = still(52, 46, (grid) => {
  // Lounger with a rolled towel
  grid.polygon([[4, 27], [8, 25], [20, 34], [46, 34], [46, 38], [18, 38]], (_x, y) => teal[y < 30 ? 0 : y < 35 ? 1 : 2]!);
  grid.line(19, 35, 45, 35, white).line(9, 28, 19, 35, white);
  for (const x of [14, 41]) grid.rect(x, 37, 2, 5, wood[2]!);
  grid.ellipse(10, 25, 3, 2.4, (x) => rose[x < 10 ? 0 : 1]!);
  // Pole and roof
  grid.rect(28, 12, 2, 30, (x) => wood[x === 28 ? 0 : 2]!);
  for (let x = -21; x <= 21; x++) {
    const top = 15 - Math.sqrt(1 - (x / 22) ** 2) * 13;
    const stripe = Math.floor((x + 21) / 6.2) % 2 === 0;
    for (let y = Math.round(top); y <= 15 + (Math.abs(x) % 6 < 3 ? 1 : 0); y++) grid.set(28 + x, y, stripe ? cloth[y < top + 2 ? 0 : x > 8 ? 2 : 1]! : y < top + 2 ? white : plaster[x > 8 ? 2 : 0]!);
  }
  grid.rect(28, 0, 2, 2, gold);
  grid.outline().shadow(27, 42, 21, 2.6);
});

/** The crescent-shaped fishing boats that are pulled onto the sand. */
const moonBoat = still(74, 46, (grid) => {
  grid.rect(36, 6, 2, 24, wood[2]!).polygon([[38, 7], [52, 11], [38, 15]], (_x, y) => (y < 11 ? cloth[1]! : cloth[2]!));
  for (let x = 0; x < 70; x++) {
    const t = (x - 34.5) / 34.5;
    const top = 31 - Math.round(t * t * 23);
    const bottom = 41 - Math.round(Math.abs(t) ** 2.4 * 29);
    for (let y = top; y <= bottom; y++) {
      const depth = y - top;
      grid.set(x + 2, y, depth === 0 ? wood[0]! : depth < 3 ? sun[1]! : depth < 5 ? teal[1]! : (x >> 2) % 5 === 0 && depth === 6 ? white : bark[t < 0 ? 2 : 3]!);
    }
  }
  // Eyes on the bow keep a good lookout
  grid.rect(12, 21, 3, 2, white).set(13, 22, iron[3]!);
  grid.outline().shadow(37, 41, 27, 3);
});

const sandcastle = still(38, 32, (grid) => {
  const wall = (x: number, y: number): Color => sand[hash(x, y, 8) > 0.85 ? 4 : x % 9 < 3 ? 1 : 3]!;
  grid.rect(8, 17, 22, 11, wall).rect(4, 13, 8, 15, wall).rect(26, 13, 8, 15, wall).rect(14, 9, 10, 12, wall);
  for (const [x, y, w] of [[4, 11, 8], [26, 11, 8], [14, 7, 10], [12, 15, 14]] as const) for (let i = 0; i < w; i += 3) grid.rect(x + i, y, 2, 2, sand[1]!);
  grid.rect(17, 21, 4, 7, sand[4]!).rect(18, 20, 2, 1, sand[4]!).set(7, 17, sand[4]!).set(30, 17, sand[4]!);
  grid.rect(19, 1, 1, 7, wood[2]!).rect(20, 1, 5, 3, (_x, y) => rose[y === 1 ? 0 : 1]!);
  grid.rows(6, 23, [".a.", "aba"], { a: rose[0]!, b: white });
  grid.outline().shadow(19, 28, 17, 2.4);
});

const surfboards = still(32, 46, (grid) => {
  for (const [cx, tones, seed] of [[10, sun, 0], [21, teal, 1]] as const) {
    grid.ellipse(cx, 22, 5, 20, (x, y) => (y > 38 ? 0 : x === cx ? white : (y + seed * 5) % 15 < 3 ? cloth[1]! : tones[x < cx - 1 ? 0 : x < cx + 3 ? 1 : 2]!));
  }
  grid.outline();
  grid.ellipse(15.5, 40, 13, 3.4, (x, y) => sand[hash(x >> 1, y, 3) > 0.6 ? 1 : 3]!).shadow(16, 42, 14, 2.4);
});

/** Fish that dry in the sun, as on many beaches of the south. */
const fishRack = still(54, 38, (grid) => {
  for (const x of [4, 47]) grid.rect(x, 4, 3, 30, (px) => wood[px === x ? 0 : 2]!);
  for (const y of [7, 19]) {
    grid.rect(2, y, 50, 2, (_x, py) => wood[py === y ? 1 : 3]!);
    for (let x = 10; x < 46; x += 6) grid.rows(x, y + 2, ["a.a", ".a.", "abb", "abc", "abc", "aec", ".b."], { a: plaster[1]!, b: stone[1]!, c: stone[2]!, e: iron[3]! });
  }
  grid.outline().shadow(27, 34, 24, 2);
});

const crab = animated(22, 15, 4, (grid, _night, frame) => {
  const x = [0, 1, 0, -1][frame]!;
  for (const [side, dir] of [[5, -1], [15, 1]] as const) for (let i = 0; i < 3; i++) grid.line(side + x, 9, side + x + dir * 3, 10 + ((i + frame) % 2) + i, cloth[2]!);
  grid.ellipse(10.5 + x, 8.5, 6, 3.8, (px, y) => cloth[y < 7 ? 0 : px < 12 ? 1 : 2]!);
  grid.rows(2 + x, 2 + (frame % 2), ["a.a", "aab", ".b."], { a: cloth[0]!, b: cloth[1]! }).rows(16 + x, 3 - (frame % 2), ["a.a", "baa", ".b."], { a: cloth[0]!, b: cloth[1]! });
  for (const px of [8, 12]) grid.rect(px + x, 3, 2, 3, white).set(px + x, 4, iron[3]!);
  grid.outline().shadow(10.5, 13, 8, 1.4);
}, { motion: "ripple" });

const shells = still(24, 13, (grid) => {
  grid.rows(2, 3, ["..aaa..", ".abab a", "abababa", ".bababb", "..bcb.."], { a: rose[0]!, b: plaster[0]!, c: rose[1]! });
  // A starfish
  grid.rows(13, 1, ["...a...", "...a...", "aaabaaa", ".aabab.", ".aaaab.", ".b...b."], { a: sun[1]!, b: sun[2]! });
  grid.outline().shadow(12, 10, 10, 1.4);
});

const beachBall = still(18, 18, (grid) => {
  grid.ellipse(8.5, 8, 6.6, 6.6, (x, y) => [cloth[1]!, white, teal[1]!, white, sun[1]!, white][Math.floor(((Math.atan2(y - 6, x - 7) + Math.PI) / (2 * Math.PI)) * 5.99)]!);
  grid.rect(7, 6, 2, 1, white).outline().shadow(9, 15, 7, 1.6);
});

/** Bays of the sea that reach into the sand. */
function isSea(x: number, y: number): boolean {
  return smoothNoise(x, y, 74, 121) * 0.86 + smoothNoise(x, y, 15, 122) * 0.14 > 0.58;
}

function shore(x: number, y: number): Color {
  if (isSea(x, y)) {
    const edge = !isSea(x, y - 3) || !isSea(x, y + 3) || !isSea(x - 3, y) || !isSea(x + 3, y);
    if (edge) return hash(x >> 1, y >> 1, 123) > 0.22 ? white : water[0]!;
    if (!isSea(x, y - 7) || !isSea(x, y + 7) || !isSea(x - 7, y) || !isSea(x + 7, y)) return water[hash(x >> 2, y, 124) > 0.7 ? 0 : 1]!;
    // Long rows of waves
    const crest = (y + Math.round(Math.sin(x / 9) * 2)) % 13;
    const there = hash(Math.floor(x / 13), Math.floor(y / 13), 125) > 0.45;
    if (there && crest === 0) return white;
    if (there && crest === 1) return water[1]!;
    return water[smoothNoise(x, y, 30, 126) > 0.6 ? 3 : 2]!;
  }
  return isSea(x, y + 4) || isSea(x, y - 4) || isSea(x + 4, y) || isSea(x - 4, y) ? wet : 0;
}

export const meer: BiomeArt = {
  sprites: { coconutStall, parasol, moonBoat, sandcastle, surfboards, fishRack, crab, shells, beachBall, palm, bananaPlant, stones, yum: bubble("yum"), wow: bubble("wow") },
  ground: {
    tones: sand,
    motifs: [
      { weight: 9, rows: ["aaaa.", ".bbbb"], colors: { a: sand[0]!, b: sand[3]! } },
      { weight: 6, rows: ["b.b", ".b."], colors: { b: sand[3]! } },
      { weight: 3, rows: [".a.", "aba", ".c."], colors: { a: white, b: rose[0]!, c: sand[4]! } },
      { weight: 2, rows: [".a.", "aaa", "a.a", "c.c"], colors: { a: sun[2]!, c: sand[4]! } },
      { weight: 1, rows: [".ab.", "abbc", ".cc."], colors: { a: stone[0]!, b: stone[1]!, c: stone[2]! } },
    ],
    floor: shore,
    water: isSea,
  },
  landmarks: [
    {
      props: [
        { sprite: "coconutStall", x: 0, y: 0 },
        { sprite: "cook", x: 44, y: 4, optional: true },
        { sprite: "yum", x: 54, y: -26, optional: true, attached: true },
        { sprite: "palm", x: -50, y: 0, optional: true },
        { sprite: "parasol", x: -14, y: 50, optional: true },
        { sprite: "beachBall", x: 28, y: 32, optional: true },
        { sprite: "palm", x: 74, y: -4, optional: true },
        { sprite: "crab", x: -50, y: 26, optional: true },
      ],
    },
  ],
  clusters: [
    {
      props: [
        { sprite: "parasol", x: 0, y: 0 },
        { sprite: "parasol", x: 58, y: 4, optional: true },
        { sprite: "beachBall", x: -34, y: 4, optional: true },
        { sprite: "shells", x: 14, y: 16, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "moonBoat", x: 0, y: 0 },
        { sprite: "fishRack", x: 62, y: 2, optional: true },
        { sprite: "crab", x: -14, y: 16, optional: true },
        { sprite: "palm", x: -56, y: -4, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "sandcastle", x: 0, y: 0 },
        { sprite: "child", x: 32, y: 2, optional: true },
        { sprite: "wow", x: 42, y: -20, optional: true, attached: true },
        { sprite: "beachBall", x: -28, y: 4, optional: true },
        { sprite: "shells", x: 8, y: 14, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "surfboards", x: 0, y: 0 },
        { sprite: "traveller", x: 30, y: 2, optional: true },
        { sprite: "crab", x: -26, y: 5, optional: true },
      ],
    },
    {
      props: [
        { sprite: "palm", x: 0, y: 0 },
        { sprite: "palm", x: 34, y: 9, optional: true },
        { sprite: "shells", x: 12, y: 18, optional: true },
        { sprite: "crab", x: -28, y: 6, optional: true },
      ],
    },
    {
      props: [
        { sprite: "fishRack", x: 0, y: 0 },
        { sprite: "stones", x: 38, y: 3, optional: true },
      ],
    },
  ],
  fillers: [
    { props: [{ sprite: "shells", x: 0, y: 0 }, { sprite: "crab", x: 26, y: 4, optional: true }] },
    { props: [{ sprite: "crab", x: 0, y: 0 }] },
    { props: [{ sprite: "beachBall", x: 0, y: 0 }, { sprite: "shells", x: 24, y: 4, optional: true }] },
    { props: [{ sprite: "sandcastle", x: 0, y: 0 }] },
    { props: [{ sprite: "stones", x: 0, y: 0 }, { sprite: "shells", x: 22, y: 3, optional: true }] },
    { props: [{ sprite: "palm", x: 0, y: 0 }] },
  ],
};
