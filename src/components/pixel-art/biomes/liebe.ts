import { color, darker, hash } from "../grid";
import { bark, flower, gold, grass, green, isHeart, lampString, pane, pink, plaster, roof, rose, smallHeart, sparkle, stone, sun, tiles, trunk, water, white, wood } from "../palette";
import { animated, still, swaying } from "../sheet";
import { bench, fence, flowerBed, lantern, leafTree, roseBush, stones } from "./common";
import type { BiomeArt } from "./types";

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

const mushrooms = still(14, 14, (grid) => {
  grid.rect(5, 7, 3, 5, (x) => plaster[x - 5]!).rect(10, 9, 2, 3, plaster[1]!);
  grid.ellipse(6, 5, 4.5, 3, (x, y) => rose[x + y < 9 ? 0 : y > 5 ? 2 : 1]!).ellipse(10.5, 8, 2.4, 1.6, rose[1]!);
  grid.set(5, 4, white).set(8, 5, white).set(4, 6, white).set(10, 7, white);
  grid.outline().shadow(7, 12, 6, 1.3);
});

/** An old cherry tree full of love letters, with a swing. */
const letterTree = still(
  66,
  62,
  (grid, night) => {
    trunk(grid, 30, 32, 58, 11);
    grid.line(29, 38, 13, 26, bark[1]!, 4).line(33, 37, 52, 25, bark[2]!, 4);
    const balls: [number, number, number][] = [
      [33, 33, 9], [17, 32, 9], [48, 31, 9], [9, 24, 8.5], [57, 24, 8.5], [22, 24, 11], [44, 23, 11],
      [14, 15, 9], [52, 15, 9], [33, 20, 12], [24, 9, 8.5], [42, 9, 8.5], [33, 8, 8],
    ];
    balls.forEach(([x, y, r], i) => grid.puff(x, y, r, pink, i + 90, 0.84));
    sparkle(grid, pink, white, 13);
    // Swing
    grid.line(46, 38, 46, 53, wood[0]!).line(57, 34, 57, 53, wood[0]!).rect(44, 53, 16, 3, (_x, y) => wood[y === 53 ? 0 : 2]!);
    grid.rect(48, 49, 6, 4, (x) => rose[x < 51 ? 0 : 1]!);
    // Letters and small lamps on strings
    for (const [x, y] of [[8, 36], [18, 43], [38, 45]] as const) {
      grid.line(x + 3, y - 6, x + 3, y, wood[1]!).rect(x, y, 8, 6, (px, py) => (px - x === py - y || x + 7 - px === py - y ? plaster[2]! : white)).rect(x + 3, y + 2, 2, 2, rose[1]!);
    }
    lampString(grid, 5, 28, 60, 27, 5, night, 8);
    // Heart carved into the bark
    smallHeart(grid, 27, 48, [rose[0]!, rose[1]!, rose[2]!]);
    grid.outline().shadow(32, 58, 27, 3.4);
    for (let i = 0; i < 22; i++) grid.set(6 + hash(i, 1) * 52, 55 + hash(i, 2) * 6, pink[1 + (i % 2)]!);
  },
  { lights: [[17, 32, 11], [33, 34, 12], [50, 31, 11]] },
);

/** A garden pavilion for two. */
const pavilion = still(
  62,
  60,
  (grid, night) => {
    grid.rect(7, 50, 48, 6, (x, y) => stone[y === 50 ? 0 : (x + (y > 52 ? 4 : 0)) % 8 === 0 ? 3 : y === 55 ? 2 : 1]!);
    grid.rect(24, 54, 14, 3, (_x, y) => stone[y === 54 ? 0 : 2]!);
    // Bench with two cushions
    grid.rect(17, 40, 28, 3, (_x, y) => wood[y === 40 ? 0 : 2]!).rect(19, 43, 2, 7, wood[2]!).rect(41, 43, 2, 7, wood[3]!).rect(17, 34, 28, 2, wood[1]!).rect(17, 37, 28, 1, wood[2]!);
    grid.rect(21, 35, 8, 6, (x, y) => rose[x + y < 60 ? 0 : 1]!).rect(33, 35, 8, 6, (x, y) => sun[x + y < 72 ? 0 : 1]!);
    for (const x of [9, 50]) grid.rect(x, 24, 4, 26, (px) => (px === x ? white : plaster[px === x + 3 ? 2 : 1]!)).rect(x - 1, 48, 6, 2, plaster[2]!);
    grid.rect(9, 44, 8, 1, white).rect(45, 44, 8, 1, white);
    for (const x of [14, 47]) grid.rect(x, 44, 1, 6, white);
    // Round roof with a heart on top
    tiles(grid, [[28, 8], [34, 8], [47, 15], [58, 26], [4, 26], [15, 15]], roof, 9);
    for (let x = 4; x < 58; x++) grid.set(x, 26, plaster[1]!).set(x, 27, x % 6 < 3 ? plaster[1]! : 0).set(x, 28, x % 6 === 1 ? plaster[2]! : 0);
    smallHeart(grid, 29, 3, rose);
    lampString(grid, 11, 29, 51, 29, 4, night, 6);
    for (const [x, y, r] of [[8, 47, 4], [11, 40, 3.5], [8, 33, 3], [54, 47, 4], [51, 41, 3], [54, 35, 3]] as const) grid.puff(x, y, r, green, x + y);
    for (const [x, y] of [[7, 46], [11, 39], [8, 33], [54, 46], [51, 40], [55, 35]] as const) grid.rect(x, y, 2, 2, (px) => rose[px === x ? 0 : 1]!);
    grid.outline().shadow(31, 56, 28, 3.2);
  },
  { lights: [[18, 33, 11], [31, 35, 13], [44, 33, 11]] },
);

export const liebe: BiomeArt = {
  sprites: { cherryTree, youngCherry, leafTree, cottage, heartPond, heartBush, mailbox, letterTree, pavilion, lantern, bench, picnic, roseBush, flowerBed, fence, stones, mushrooms },
  ground: {
    tones: grass,
    motifs: [
      { weight: 9, rows: ["a..a", ".bab", ".bb."], colors: { a: grass[0]!, b: grass[4]! } },
      { weight: 7, rows: ["b.b", ".b."], colors: { b: grass[3]! } },
      { weight: 4, rows: ["ab", ".b"], colors: { a: pink[0]!, b: pink[1]! } },
      { weight: 3, rows: [".a.", "aga", ".a.", ".b."], colors: { a: white, g: gold, b: grass[4]! } },
      { weight: 2, rows: [".a.", "aga", ".a.", ".b."], colors: { a: pink[2]!, g: gold, b: grass[4]! } },
      { weight: 1, rows: [".ab.", "abbc", ".cc."], colors: { a: stone[0]!, b: stone[1]!, c: stone[2]! } },
    ],
    /** Drifts of fallen blossoms. */
    drift: [pink[0]!, pink[1]!, pink[2]!],
  },
  petals: true,
  landmarks: [
    {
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
    {
      props: [
        { sprite: "letterTree", x: 0, y: 0 },
        { sprite: "mailbox", x: 42, y: 4, optional: true },
        { sprite: "cat", x: -34, y: 10, optional: true },
        { sprite: "picnic", x: 2, y: 34, optional: true },
        { sprite: "youngCherry", x: -56, y: 2, optional: true },
        { sprite: "roseBush", x: 40, y: 24, optional: true },
        { sprite: "leafTree", x: 68, y: -4, optional: true },
        { sprite: "lantern", x: -40, y: 32, optional: true },
      ],
    },
    {
      props: [
        { sprite: "pavilion", x: 0, y: 0 },
        { sprite: "heartBush", x: -46, y: 4, optional: true },
        { sprite: "heartBush", x: 46, y: 4, optional: true },
        { sprite: "lantern", x: -26, y: 18, optional: true },
        { sprite: "lantern", x: 26, y: 18, optional: true },
        { sprite: "cat", x: 0, y: 24, optional: true },
        { sprite: "flowerBed", x: -46, y: 22, optional: true },
        { sprite: "flowerBed", x: 46, y: 22, optional: true },
        { sprite: "cherryTree", x: 74, y: -6, optional: true },
        { sprite: "cherryTree", x: -74, y: -6, optional: true },
      ],
    },
  ],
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
