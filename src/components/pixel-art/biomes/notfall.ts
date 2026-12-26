import { color, glow, type Color, type Grid } from "../grid";
import { awning, cloth, cross, evergreen, gold, grass, green, iron, isHeart, letters, lilac, meadow, pane, pavement, pink, plaster, red, rose, steel, stone, sun, teal, tiles, wall, water, wheel, white, windowPane, wood } from "../palette";
import { animated, still } from "../sheet";
import { bench, bubble, flowerBed, lantern, leafTree, pottedFlowers, roseBush } from "./common";
import type { BiomeArt } from "./types";

function heart(grid: Grid, cx: number, cy: number, size: number, tones: Color[]) {
  for (let y = -size * 1.3; y <= size * 1.3; y++) {
    for (let x = -size * 1.3; x <= size * 1.3; x++) {
      if (isHeart(x / size, -y / size + 0.1)) grid.set(cx + x, cy + y, tones[x + y < -size * 0.7 ? 0 : x + y < size * 0.5 ? 1 : 2]!);
    }
  }
}

/** The help post: a small open house with a counter and a big heart. */
const helpPost = still(
  68,
  62,
  (grid, night) => {
    wall(grid, 8, 24, 52, 34, [white, color("#f2f4f6"), color("#cbd5dc"), color("#8f9fae")]);
    tiles(grid, [[14, 8], [54, 8], [65, 25], [3, 25]]);
    grid.rect(13, 7, 42, 2, (_x, y) => cloth[y === 7 ? 0 : 2]!);
    // Gable sign with a heart
    grid.ellipse(34, 17, 9.5, 9.5, white).ellipse(34, 17, 8.4, 8.4, teal[2]!);
    heart(grid, 34, 17, 5, [white, white, plaster[1]!]);
    // Counter window with a lamp
    const glass = pane(night);
    grid.rect(12, 31, 24, 14, teal[3]!).rect(13, 32, 22, 13, (x, y) => (night ? glass[y < 37 ? 0 : 1]! : x + y < 58 ? color("#a9d5d8") : color("#7fb6bf")));
    grid.rect(17, 36, 5, 9, plaster[1]!).rect(17, 34, 5, 2, rose[1]!).rect(25, 39, 8, 6, (x, y) => (x === 28 || x === 29 || y === 41 ? white : rose[1]!));
    grid.rect(10, 45, 28, 3, (_x, y) => wood[y === 45 ? 0 : 2]!);
    awning(grid, 10, 26, 28, 6, teal);
    // Door
    grid.rect(43, 34, 12, 24, teal[3]!).rect(44, 35, 10, 23, (x) => teal[x < 48 ? 0 : 1]!).rect(46, 38, 6, 7, glass[1]!).set(52, 48, gold);
    grid.rect(41, 58, 16, 2, stone[0]!);
    grid.rect(14, 51, 20, 4, (x) => (x % 6 < 3 ? cloth[1]! : white));
    grid.outline().shadow(34, 58.5, 31, 2.8);
  },
  { lights: [[24, 38, 15], [49, 41, 11]] },
);

/** A flag that waves in the wind. */
const flag = animated(
  36,
  56,
  4,
  (grid, _night, frame) => {
    grid.rect(5, 4, 2, 47, (x) => steel[x === 5 ? 0 : 2]!).ellipse(6, 3, 2, 2, gold);
    for (let x = 0; x < 26; x++) {
      const wave = Math.round(Math.sin((x / 26) * 2 * Math.PI * 1.1 - (frame / 4) * 2 * Math.PI) * 1.9 * (x / 26));
      const light = Math.sin((x / 26) * 2 * Math.PI * 1.1 - (frame / 4) * 2 * Math.PI + 1);
      for (let y = 0; y < 18; y++) {
        const inHeart = isHeart((x - 13) / 5.4, -(y - 9) / 5.4 + 0.1);
        grid.set(7 + x, 6 + y + wave, inHeart ? white : teal[light > 0.5 ? 0 : light > -0.5 ? 1 : 2]!);
      }
    }
    grid.rect(2, 50, 8, 3, (_x, y) => stone[y === 50 ? 0 : 2]!);
    grid.outline().shadow(7, 52.5, 7, 1.6);
  },
  { motion: "ripple" },
);

/** Pharmacy with a green cross. */
const pharmacy = still(
  66,
  60,
  (grid, night) => {
    const glass = pane(night);
    wall(grid, 6, 14, 54, 42);
    grid.rect(4, 11, 58, 4, (_x, y) => (y === 11 ? white : y === 14 ? plaster[3]! : plaster[1]!));
    grid.rect(6, 15, 54, 11, (_x, y) => (y === 15 ? evergreen[0]! : y === 25 ? evergreen[3]! : evergreen[2]!));
    const lit = night ? glow("#b6ffb0") : white;
    cross(grid, 33, 20, 4, 3, lit);
    for (const x of [14, 46]) grid.rect(x, 19, 8, 1, lit).rect(x + 1, 21, 6, 1, lit);
    // Shop window with bottles
    grid.rect(10, 31, 28, 19, white).rect(11, 32, 26, 17, (x, y) => glass[x + y < 58 ? 0 : 1]!).rect(11, 40, 26, 1, wood[1]!);
    const bottles = [rose, teal, sun, water, rose, teal, sun];
    bottles.forEach((tones, i) => grid.rect(12 + i * 3.6, 36, 2, 4, tones[1]!).set(12 + i * 3.6, 35, white).rect(13 + i * 3.4, 44, 2, 5, bottles[(i + 3) % 7]![2]!).set(13 + i * 3.4, 43, white));
    grid.rect(43, 32, 12, 24, evergreen[3]!).rect(44, 33, 10, 23, (x) => (x < 49 ? evergreen[1]! : evergreen[2]!)).rect(46, 36, 6, 10, glass[1]!).set(52, 48, gold).rect(41, 56, 16, 2, stone[0]!);
    grid.puff(9, 55, 3.6, evergreen, 2).puff(16, 56, 3, evergreen, 5).set(9, 53, pink[1]!);
    grid.outline().shadow(33, 57, 30, 2.6);
  },
  { lights: [[33, 20, 13], [24, 40, 16]] },
);

/** Fire station with an open gate. */
const fireStation = still(
  72,
  64,
  (grid, night) => {
    const brick = (x: number, y: number): Color => (y % 4 === 3 || (x + (y >> 2) * 4) % 8 === 0 ? red[3]! : red[x < 30 ? 1 : 2]!);
    grid.rect(6, 22, 60, 38, brick).rect(4, 19, 64, 4, (_x, y) => (y === 19 ? white : y === 22 ? plaster[3]! : plaster[1]!));
    // Tower with a lamp
    grid.rect(47, 8, 15, 12, brick).rect(45, 6, 19, 3, (_x, y) => plaster[y === 6 ? 0 : 2]!);
    grid.rect(51, 1, 7, 5, (x) => (x < 54 ? glow("#8fd0ff") : glow("#4f92e8")));
    windowPane(grid, 51, 11, 7, 6, night);
    windowPane(grid, 10, 26, 9, 7, night);
    windowPane(grid, 24, 26, 9, 7, night);
    // Gate with the engine inside
    grid.rect(8, 37, 36, 23, plaster[1]!).rect(10, 39, 32, 21, color("#3a2c34"));
    grid.rect(13, 43, 26, 13, (x, y) => (y === 43 ? rose[0]! : y > 53 ? rose[2]! : x > 35 ? rose[2]! : rose[1]!)).rect(15, 45, 9, 5, pane(night)[0]!).rect(28, 45, 8, 5, pane(night)[1]!).rect(13, 51, 26, 2, white).rect(14, 40, 24, 1, wood[0]!).rect(14, 42, 24, 1, wood[0]!);
    for (let x = 15; x < 38; x += 4) grid.rect(x, 40, 1, 3, wood[1]!);
    for (const x of [15, 36]) grid.rect(x, 53, 2, 2, night ? glow("#fff2b0") : sun[0]!);
    for (const x of [18, 32]) grid.ellipse(x, 57, 3.4, 3.4, iron[3]!).rect(x, 57, 1, 1, steel[0]!);
    grid.rect(50, 42, 11, 18, wood[3]!).rect(51, 43, 9, 17, (x) => steel[x < 55 ? 1 : 2]!).rect(53, 46, 5, 5, pane(night)[1]!).set(58, 53, gold);
    grid.rect(47, 28, 15, 8, white).rect(47, 28, 15, 1, stone[1]!);
    letters(grid, 49, 30, "999", rose[2]!);
    grid.outline().shadow(36, 60.5, 33, 2.6);
  },
  { lights: [[54, 3, 12], [14, 29, 10], [28, 29, 10], [26, 48, 15]], upright: true },
);

const ambulance = animated(
  56,
  40,
  4,
  (grid, night, frame) => {
    const glass = pane(night);
    grid.polygon([[4, 8], [36, 8], [38, 13], [46, 14], [52, 22], [52, 32], [4, 32]], (_x, y) => (y < 10 ? white : y > 29 ? steel[2]! : y > 24 ? steel[1]! : steel[0]!));
    grid.rect(4, 22, 48, 3, (_x, y) => red[y === 22 ? 0 : 1]!);
    grid.polygon([[39, 15], [45, 16], [49, 21], [39, 21]], (x) => glass[x < 43 ? 0 : 1]!).rect(29, 13, 6, 7, glass[1]!);
    heart(grid, 16, 16, 5, rose);
    // Flashing light
    const on = frame % 2 === 0;
    grid.rect(24, 4, 4, 4, on ? glow("#6fb6ff") : water[3]!).rect(28, 4, 4, 4, on ? water[3]! : glow("#6fb6ff"));
    grid.rect(50, 25, 3, 3, night ? glow("#fff2b0") : sun[0]!).rect(3, 26, 2, 3, rose[2]!).rect(37, 24, 1, 6, steel[2]!);
    wheel(grid, 14, 32, 5, frame, 5);
    wheel(grid, 42, 32, 5, frame, 5);
    grid.outline().shadow(28, 37.4, 25, 1.8);
  },
  { motion: "roll" },
);

const sosHeart = still(
  30,
  42,
  (grid, night) => {
    grid.rect(14, 24, 3, 14, (x) => steel[x - 13]!);
    heart(grid, 15, 14, 11.5, rose);
    letters(grid, 10, 11, "SOS", night ? glow("#fff6d8") : white);
    grid.rect(9, 36, 13, 3, (_x, y) => stone[y === 36 ? 0 : 2]!);
    grid.outline().shadow(15, 38, 10, 1.8);
  },
  { lights: [[15, 14, 14]], upright: true },
);

const shield = still(28, 40, (grid) => {
  grid.rect(13, 26, 3, 10, (x) => wood[x - 12]!);
  for (let y = 0; y < 27; y++) {
    const half = y < 13 ? 11 : 11 * Math.sqrt(Math.max(0, 1 - ((y - 13) / 14) ** 2));
    for (let x = Math.ceil(-half); x <= half; x++) {
      const edge = y < 2 || Math.abs(x) > half - 2;
      grid.set(14 + x, 2 + y, edge ? gold : x < 0 ? water[y < 12 ? 1 : 2]! : water[y < 12 ? 2 : 3]!);
    }
  }
  // Tick: all is well
  grid.line(9, 14, 12, 18, white, 2).line(12, 18, 19, 9, white, 2);
  grid.puff(8, 35, 3.6, green, 3).puff(20, 35, 3.8, green, 5).set(8, 33, pink[1]!).set(20, 34, pink[2]!);
  grid.outline().shadow(14, 36.5, 11, 1.8);
}, { upright: true });

const megaphone = animated(
  36,
  36,
  4,
  (grid, _night, frame) => {
    grid.rect(13, 20, 2, 12, wood[2]!).line(14, 24, 8, 32, wood[1]!, 2).line(14, 24, 20, 32, wood[3]!, 2);
    grid.polygon([[8, 12], [14, 11], [25, 4], [25, 24], [14, 18], [8, 17]], (_x, y) => (y < 10 ? red[0]! : y < 17 ? red[1]! : red[2]!));
    grid.rect(24, 3, 3, 22, (_x, y) => (y < 14 ? white : plaster[1]!)).rect(5, 12, 4, 6, (_x, y) => steel[y < 14 ? 0 : 2]!).rect(12, 18, 3, 5, iron[2]!);
    // Sound waves come and go
    if (frame > 0) grid.rect(29, 10, 1, 8, sun[1]!).set(28, 9, sun[1]!).set(28, 18, sun[1]!);
    if (frame > 1) grid.rect(32, 7, 1, 14, sun[2]!).set(31, 6, sun[2]!).set(31, 21, sun[2]!);
    grid.outline().shadow(14, 32.5, 10, 1.8);
  },
  { motion: "ripple" },
);

/** Telephone box with the emergency number of Bangladesh. */
const phoneBox = still(
  26,
  50,
  (grid, night) => {
    const glass = pane(night);
    grid.rect(4, 6, 18, 40, (x) => rose[x < 7 ? 0 : x < 19 ? 1 : 2]!).ellipse(12.5, 6, 9, 3.4, (_x, y) => rose[y < 5 ? 0 : 1]!);
    grid.rect(5, 8, 16, 7, white);
    letters(grid, 7, 9, "999", rose[2]!);
    grid.rect(6, 17, 14, 24, rose[3]!);
    for (let row = 0; row < 4; row++) for (let i = 0; i < 2; i++) grid.rect(7 + i * 6.5, 18 + row * 6, 5, 5, (x, y) => glass[x + y < 26 + row * 6 + i * 6 ? 0 : 1]!);
    grid.rect(11, 25, 4, 6, iron[3]!).rect(12, 26, 2, 2, steel[1]!);
    grid.rect(3, 45, 20, 2, (_x, y) => stone[y === 45 ? 0 : 2]!);
    grid.outline().shadow(13, 47, 11, 1.8);
  },
  { lights: [[13, 28, 14]], upright: true },
);

const firstAid = still(28, 22, (grid) => {
  grid.rect(9, 3, 10, 2, iron[2]!).rect(9, 5, 2, 2, iron[2]!).rect(17, 5, 2, 2, iron[2]!);
  grid.rect(3, 7, 22, 12, (x, y) => (y === 7 ? evergreen[0]! : y > 16 ? evergreen[3]! : x < 14 ? evergreen[1]! : evergreen[2]!)).ellipse(14, 13, 5.4, 5.4, white);
  cross(grid, 14, 13, 3, 3, evergreen[2]!);
  grid.outline().shadow(14, 19, 12, 1.8);
});

const cones = still(34, 22, (grid) => {
  for (const x of [8, 25]) {
    grid.polygon([[x - 1, 2], [x + 2, 2], [x + 6, 17], [x - 5, 17]], (px, y) => (y % 6 > 3 ? white : px < x ? clayLight : clayDark));
    grid.rect(x - 7, 17, 15, 2, (_x, y) => sun[y === 17 ? 2 : 3]!);
  }
  grid.rect(12, 7, 9, 2, (px) => (px % 4 < 2 ? rose[1]! : white));
  grid.outline().shadow(17, 19, 15, 1.6);
});
const clayLight = color("#ff9a4a");
const clayDark = color("#e2702e");

/** Lifebuoy on a stand. */
const lifebuoy = still(30, 38, (grid) => {
  for (const x of [5, 23]) grid.rect(x, 4, 2, 30, (px) => wood[px === x ? 1 : 3]!);
  grid.rect(3, 3, 24, 2, wood[0]!);
  for (let y = 5; y < 27; y++) {
    for (let x = 4; x < 26; x++) {
      const [dx, dy] = [x - 14.5, y - 15.5];
      const r = Math.hypot(dx, dy);
      if (r > 9.6 || r < 4.6) continue;
      const part = Math.floor(((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI)) * 8);
      grid.set(x, y, part % 2 ? (dx + dy < 0 ? white : plaster[1]!) : red[dx + dy < 0 ? 1 : 2]!);
    }
  }
  grid.outline().shadow(15, 34, 12, 1.8);
});

export const notfall: BiomeArt = {
  sprites: {
    helpPost, flag, pharmacy, fireStation, ambulance, sosHeart, shield, megaphone, phoneBox, firstAid, cones, lifebuoy, bench, lantern, leafTree, flowerBed, roseBush, pottedFlowers,
    help: bubble("wow"), better: bubble("heart"),
  },
  ground: { tones: grass, motifs: meadow, floor: pavement(lilac, 16, 11, 0.55, 101) },
  landmarks: [
    {
      props: [
        { sprite: "helpPost", x: 0, y: 0 },
        { sprite: "flag", x: 52, y: 0, optional: true },
        { sprite: "doctor", x: -26, y: 28, optional: true },
        { sprite: "better", x: -16, y: -2, optional: true, attached: true },
        { sprite: "firstAid", x: 4, y: 20, optional: true },
        { sprite: "sosHeart", x: 36, y: 34, optional: true },
        { sprite: "shield", x: -54, y: 4, optional: true },
        { sprite: "leafTree", x: 84, y: -2, optional: true },
        { sprite: "leafTree", x: -86, y: -4, optional: true },
      ],
    },
    {
      props: [
        { sprite: "pharmacy", x: 0, y: 0 },
        { sprite: "ambulance", x: 2, y: 46, drive: 34, optional: true },
        { sprite: "doctor", x: 48, y: 2, optional: true },
        { sprite: "better", x: 58, y: -28, optional: true, attached: true },
        { sprite: "bench", x: -56, y: 4, optional: true },
        { sprite: "phoneBox", x: 72, y: 4, optional: true },
        { sprite: "leafTree", x: -86, y: -2, optional: true },
        { sprite: "flag", x: 96, y: 0, optional: true },
      ],
    },
    {
      props: [
        { sprite: "fireStation", x: 0, y: 0 },
        { sprite: "guard", x: 18, y: 32, optional: true },
        { sprite: "help", x: 28, y: 2, optional: true, attached: true },
        { sprite: "cones", x: -18, y: 20, optional: true },
        { sprite: "megaphone", x: -56, y: 6, optional: true },
        { sprite: "phoneBox", x: 54, y: 2, optional: true },
        { sprite: "flag", x: 80, y: 0, optional: true },
        { sprite: "cat", x: 58, y: 28, optional: true },
      ],
    },
  ],
  clusters: [
    {
      once: true,
      props: [
        { sprite: "ambulance", x: 0, y: 0, drive: 36 },
        { sprite: "cones", x: -66, y: 2, optional: true },
        { sprite: "phoneBox", x: 66, y: 2, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "megaphone", x: 0, y: 0 },
        { sprite: "guard", x: -30, y: 3, optional: true },
        { sprite: "help", x: -20, y: -27, optional: true, attached: true },
        { sprite: "shield", x: 34, y: 0, optional: true },
      ],
    },
    {
      props: [
        { sprite: "bench", x: 0, y: 0 },
        { sprite: "pottedFlowers", x: 30, y: 2, optional: true },
        { sprite: "roseBush", x: -34, y: 4, optional: true },
        { sprite: "leafTree", x: 72, y: -2, optional: true },
      ],
    },
    {
      props: [
        { sprite: "leafTree", x: 0, y: 0 },
        { sprite: "leafTree", x: -34, y: 6, optional: true },
        { sprite: "shield", x: 34, y: 4, optional: true },
        { sprite: "flowerBed", x: 4, y: 17, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "lifebuoy", x: 0, y: 0 },
        { sprite: "firstAid", x: 32, y: 3, optional: true },
        { sprite: "flag", x: -30, y: -4, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "sosHeart", x: 0, y: 0 },
        { sprite: "flowerBed", x: 28, y: 4, optional: true },
        { sprite: "lantern", x: -24, y: 0, optional: true },
      ],
    },
  ],
  fillers: [
    { props: [{ sprite: "firstAid", x: 0, y: 0 }] },
    { props: [{ sprite: "cones", x: 0, y: 0 }] },
    { props: [{ sprite: "lantern", x: 0, y: 0 }, { sprite: "pottedFlowers", x: 17, y: 4, optional: true }] },
    { props: [{ sprite: "roseBush", x: 0, y: 0 }, { sprite: "flowerBed", x: 28, y: 4, optional: true }] },
    { props: [{ sprite: "pottedFlowers", x: 0, y: 0 }] },
  ],
};
