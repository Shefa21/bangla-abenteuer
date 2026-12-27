import { glow, hash, ramp, type Color, type Grid } from "../grid";
import { bark, cloth, gold, grass, green, iron, lampString, meadow, pavement, pink, plaster, rose, smallHeart, steel, sun, teal, white, wood } from "../palette";
import { animated, still } from "../sheet";
import { bubble, flowerBed, lantern, leafTree, pottedFlowers, pottedPalm, roseBush } from "./common";
import { fairyLights } from "./dhaka";
import { alpona } from "./familie";
import type { BiomeArt } from "./types";

/** A wedding: marigolds everywhere, a stage, presents and a very large pot of biryani. */

const festive = ramp("#f6cfbf #eebcab #e0a596 #bd817c #8f5c61");
const lampTones = (night: boolean): Color[] => (night ? [glow("#fff2b0"), glow("#ffcf5c")] : [sun[0]!, sun[1]!]);

/** Marigolds on a string, hanging straight down. */
function strand(grid: Grid, x: number, top: number, length: number, first = 0) {
  for (let i = 0; i < length; i += 2) {
    const tones = (i / 2 + first) % 4 === 3 ? pink : sun;
    grid.rect(x, top + i, 2, 2, (px, y) => tones[px === x && y === top + i ? 1 : 2]!);
  }
}

/** Marigolds on a string that sags between two points. */
function garland(grid: Grid, x0: number, x1: number, y: number, sag: number) {
  for (let x = x0; x <= x1; x += 2) {
    const t = (x - x0) / (x1 - x0);
    const at = Math.round(y + sag * 4 * t * (1 - t));
    grid.rect(x, at, 2, 2, (px, py) => (((x - x0) / 2) % 4 === 3 ? pink : sun)[px === x && py === at ? 1 : 2]!);
  }
}

/** The stage for bride and groom, with a sofa that waits for them. */
const stage = still(
  92,
  72,
  (grid, night) => {
    // Curtain with folds
    grid.rect(9, 9, 74, 45, (x, y) => (y < 11 ? rose[3]! : rose[(x + (hash(x >> 2, 1) > 0.5 ? 1 : 0)) % 7 < 2 ? 2 : x % 7 < 5 ? 1 : 0]!));
    for (const x of [5, 83]) grid.rect(x, 5, 5, 52, (px, y) => (y % 9 === 0 ? sun[3]! : px === x ? sun[0]! : px < x + 3 ? sun[1]! : sun[2]!));
    grid.rect(3, 4, 87, 4, (_x, y) => sun[y === 4 ? 0 : y === 7 ? 3 : 1]!);
    for (let x = 13; x < 80; x += 6) strand(grid, x, 8, x % 12 === 1 ? 16 : 24 - Math.round(Math.sin((x / 92) * Math.PI) * 10), x);
    for (const [from, to] of [[9, 33], [33, 58], [58, 82]] as const) garland(grid, from, to, 9, 7);
    // A large heart of flowers
    for (let y = 0; y < 13; y++) for (let x = 0; x < 15; x++) {
      const [a, b] = [(x - 7) / 6, (7 - y) / 6];
      if ((a * a + b * b - 1) ** 3 - a * a * b * b * b < 0) grid.set(39 + x, 17 + y, hash(x >> 1, y >> 1, 3) > 0.4 ? white : pink[1]!);
    }
    // Sofa
    grid.rect(27, 35, 38, 13, (x, y) => (y === 35 || x === 27 || x === 64 ? gold : cloth[y < 38 ? 0 : x < 50 ? 1 : 2]!));
    grid.rect(24, 41, 6, 13, (x) => cloth[x < 27 ? 1 : 2]!).rect(62, 41, 6, 13, (x) => cloth[x < 65 ? 1 : 2]!).rect(24, 40, 6, 2, gold).rect(62, 40, 6, 2, gold);
    grid.rect(30, 47, 32, 7, (x, y) => (x === 46 ? cloth[3]! : cloth[y === 47 ? 0 : 1]!));
    grid.rect(33, 41, 6, 6, (x) => sun[x < 36 ? 0 : 1]!).rect(53, 41, 6, 6, (x) => sun[x < 56 ? 0 : 1]!);
    // Two steps with a carpet
    grid.rect(3, 54, 87, 6, (_x, y) => wood[y === 54 ? 0 : y > 57 ? 3 : 1]!).rect(16, 60, 61, 6, (_x, y) => wood[y === 60 ? 0 : y > 63 ? 3 : 1]!);
    grid.rect(37, 54, 19, 12, (x, y) => (x === 37 || x === 55 ? gold : rose[y === 54 || y === 60 ? 0 : 2]!));
    for (const x of [12, 78]) grid.puff(x, 50, 5, green, x).rect(x - 2, 47, 2, 2, pink[1]!).rect(x + 1, 49, 2, 2, sun[1]!).rect(x - 3, 51, 2, 2, white);
    lampString(grid, 6, 1, 87, 1, 3, night, 6);
    grid.outline().shadow(46, 67, 42, 3.4);
  },
  { lights: [[20, 12, 13], [46, 14, 17], [72, 12, 13]], litByDay: true },
);

/** The gate every guest walks through. */
const flowerGate = still(
  66,
  62,
  (grid, night) => {
    for (let i = 0; i <= 90; i++) {
      const angle = Math.PI * (i / 90);
      for (let r = 23; r < 30; r++) grid.set(33 + Math.cos(angle) * r, 32 - Math.sin(angle) * r * 0.98, green[r === 23 ? 3 : r > 27 ? 0 : 1]!);
    }
    for (const x of [3, 56]) grid.rect(x, 32, 7, 26, (px, y) => green[hash(px >> 1, y >> 1, 9) > 0.7 ? 2 : px < x + 3 ? 0 : 1]!);
    const blossom = (x: number, y: number, i: number) => {
      const tones = [sun, pink, sun, rose][i % 4]!;
      grid.rows(Math.round(x) - 1, Math.round(y) - 1, [".a.", "abb", ".bc"], { a: tones[0]!, b: tones[1]!, c: tones[2]! });
    };
    for (let i = 0; i <= 15; i++) blossom(33 + Math.cos((Math.PI * i) / 15) * 26.5, 32 - Math.sin((Math.PI * i) / 15) * 26, i);
    for (let y = 37; y < 57; y += 5) for (const x of [6, 59]) blossom(x + (y % 2), y, y + x);
    for (let x = 14; x <= 52; x += 5) strand(grid, x, Math.round(33 - Math.sqrt(Math.max(0, 1 - ((x + 1 - 33) / 23.5) ** 2)) * 23), 8 + ((x * 3) % 7), x);
    const lamp = lampTones(night);
    for (let i = 1; i < 12; i++) grid.rect(33 + Math.cos((Math.PI * i) / 12) * 31, 32 - Math.sin((Math.PI * i) / 12) * 30.5, 2, 2, lamp[i % 2]!);
    grid.outline().shadow(7, 58, 6, 1.8).shadow(59, 58, 6, 1.8);
  },
  { lights: [[12, 15, 12], [33, 6, 13], [54, 15, 12]], litByDay: true },
);

function present(grid: Grid, x: number, y: number, w: number, h: number, paper: Color[], ribbon: Color[]) {
  grid.rect(x, y, w, h, (px, py) => (py === y ? paper[0]! : paper[px < x + w * 0.6 ? 1 : 2]!));
  const middle = x + (w >> 1) - 1;
  grid.rect(middle, y, 2, h, (px) => ribbon[px === middle ? 0 : 1]!);
  grid.rows(middle - 2, y - 3, ["aa.aa.", "ab.ab.", ".aabb."], { a: ribbon[0]!, b: ribbon[1]! });
}

const presents = still(40, 34, (grid) => {
  present(grid, 4, 16, 16, 13, teal, [gold, sun[2]!]);
  present(grid, 21, 19, 14, 10, rose, [white, plaster[2]!]);
  present(grid, 11, 6, 13, 10, sun, [cloth[1]!, cloth[2]!]);
  grid.outline().shadow(20, 29.5, 18, 2.2);
});

/** A drum with cords, and its two sticks. */
const drum = still(32, 26, (grid) => {
  grid.rect(6, 6, 20, 14, (x, y) => ((x + y) % 7 === 0 || (x - y + 40) % 7 === 0 ? plaster[0]! : cloth[y < 9 ? 0 : y < 15 ? 1 : 2]!));
  for (const x of [5, 26]) grid.ellipse(x, 13, 2.6, 7.6, x === 5 ? plaster[1]! : wood[2]!);
  grid.ellipse(5, 13, 1.4, 4, plaster[3]!);
  grid.line(10, 3, 22, 5, wood[0]!, 2).line(12, 1, 24, 2, wood[1]!, 2);
  grid.outline().shadow(16, 21.6, 12, 2);
});

/** Biryani for everybody. */
const bigPot = animated(
  42,
  40,
  4,
  (grid, _night, frame) => {
    for (const x of [8, 18, 28]) grid.line(x, 35, x + 6, 32, bark[1]!, 3);
    for (let x = 9; x < 34; x += 4) {
      const tall = 3 + ((x + frame * 3) % 4);
      grid.rect(x, 33 - tall, 3, tall, (_px, y) => (y < 31 ? glow("#ffcf5c") : glow("#f2793c")));
    }
    grid.ellipse(20.5, 20, 16, 11, (x, y) => (y < 13 ? 0 : steel[x < 11 ? 0 : x < 24 ? 1 : 2]!));
    grid.rect(3, 11, 36, 3, (_x, y) => steel[y === 11 ? 0 : 2]!).ellipse(20.5, 10.5, 14, 3.6, (x, y) => (hash(x, y, 4) > 0.75 ? cloth[1]! : hash(x, y, 5) > 0.7 ? green[1]! : sun[(x + y) % 3 === 0 ? 0 : 1]!));
    grid.line(28, 9, 38, 1, wood[1]!, 2);
    grid.outline().shadow(20, 35.5, 17, 2.4);
  },
  { motion: "ripple", steam: [18, 6], lights: [[20, 31, 14]] },
);

const feast = still(66, 38, (grid) => {
  grid.rect(3, 15, 60, 5, (_x, y) => (y === 15 ? white : plaster[0]!)).rect(3, 20, 60, 12, (x, y) => (y > 28 ? gold : x % 10 < 5 ? rose[1]! : rose[2]!));
  for (let x = 3; x < 63; x += 10) garland(grid, x, x + 9, 20, 3);
  // Platters, a cake and drinks
  for (const x of [9, 47]) grid.ellipse(x + 4, 14, 7, 2.4, steel[1]!).ellipse(x + 4, 11.6, 5, 3, (px, y) => (hash(px, y, 6) > 0.7 ? cloth[1]! : sun[1]!));
  grid.rect(26, 9, 14, 6, (x) => (x < 34 ? white : plaster[1]!)).rect(29, 4, 8, 5, (x) => (x < 34 ? white : plaster[1]!)).rect(26, 9, 14, 1, pink[1]!).rect(29, 4, 8, 1, pink[1]!);
  smallHeart(grid, 31, 0, rose);
  for (const x of [22, 42]) grid.rect(x, 10, 2, 5, teal[0]!).rect(x, 9, 2, 1, white);
  for (const x of [5, 58]) grid.rect(x, 32, 3, 3, wood[2]!);
  grid.outline().shadow(33, 34.4, 29, 2.4);
});

const marigolds = still(60, 44, (grid) => {
  for (const x of [3, 54]) grid.rect(x, 4, 3, 36, (px) => wood[px === x ? 0 : 2]!).rect(x - 1, 3, 5, 2, gold).rect(x - 1, 38, 5, 2, iron[1]!);
  garland(grid, 5, 54, 5, 5);
  garland(grid, 5, 54, 12, 6);
  for (let x = 11; x < 52; x += 7) strand(grid, x, 13 + Math.round(6 * 4 * ((x - 5) / 49) * (1 - (x - 5) / 49)), 8 + (x % 3) * 2, x);
  grid.outline().shadow(4.5, 40, 5, 1.4).shadow(55.5, 40, 5, 1.4);
});

export const hochzeit: BiomeArt = {
  sprites: { stage, flowerGate, presents, drum, bigPot, feast, marigolds, fairyLights, alpona, lantern, pottedFlowers, pottedPalm, flowerBed, roseBush, leafTree, love: bubble("heart"), yum: bubble("yum"), laugh: bubble("laugh") },
  ground: { tones: grass, motifs: meadow, floor: pavement(festive, 14, 10, 0.56, 131) },
  petals: true,
  landmarks: [
    {
      props: [
        { sprite: "stage", x: 0, y: 0 },
        { sprite: "alpona", x: 0, y: 30, optional: true },
        { sprite: "presents", x: 62, y: 4, optional: true },
        { sprite: "sister", x: -40, y: 28, optional: true },
        { sprite: "love", x: -30, y: -2, optional: true, attached: true },
        { sprite: "father", x: 42, y: 30, optional: true },
        { sprite: "pottedFlowers", x: -60, y: 4, optional: true },
        { sprite: "marigolds", x: -86, y: 0, optional: true },
        { sprite: "marigolds", x: 104, y: 0, optional: true },
      ],
    },
    {
      props: [
        { sprite: "flowerGate", x: 0, y: 0 },
        { sprite: "alpona", x: 0, y: 22, optional: true },
        { sprite: "sister", x: -46, y: 4, optional: true },
        { sprite: "love", x: -36, y: -26, optional: true, attached: true },
        { sprite: "father", x: 46, y: 4, optional: true },
        { sprite: "presents", x: 74, y: 6, optional: true },
      ],
    },
  ],
  clusters: [
    {
      once: true,
      props: [
        { sprite: "flowerGate", x: 0, y: 0 },
        { sprite: "pottedPalm", x: -50, y: 2, optional: true },
        { sprite: "pottedPalm", x: 50, y: 2, optional: true },
        { sprite: "aunty", x: 0, y: 26, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "feast", x: 0, y: 0 },
        { sprite: "bigPot", x: 58, y: 4, optional: true },
        { sprite: "cook", x: 90, y: 4, optional: true },
        { sprite: "yum", x: 100, y: -26, optional: true, attached: true },
        { sprite: "pottedFlowers", x: -46, y: 2, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "drum", x: 0, y: 0 },
        { sprite: "friend", x: 28, y: 2, optional: true },
        { sprite: "laugh", x: 38, y: -28, optional: true, attached: true },
        { sprite: "neighbour", x: -28, y: 2, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "bigPot", x: 0, y: 0 },
        { sprite: "pottedFlowers", x: 34, y: 2, optional: true },
      ],
    },
    {
      props: [
        { sprite: "marigolds", x: 0, y: 0 },
        { sprite: "flowerBed", x: 0, y: 14, optional: true },
        { sprite: "leafTree", x: 52, y: 0, optional: true },
      ],
    },
    {
      props: [
        { sprite: "fairyLights", x: 0, y: 0 },
        { sprite: "roseBush", x: 2, y: 14, optional: true },
        { sprite: "leafTree", x: -52, y: 2, optional: true },
      ],
    },
    {
      props: [
        { sprite: "leafTree", x: 0, y: 0 },
        { sprite: "roseBush", x: 30, y: 6, optional: true },
        { sprite: "leafTree", x: -34, y: 8, optional: true },
      ],
    },
    { once: true, props: [{ sprite: "alpona", x: 0, y: 0 }, { sprite: "presents", x: 46, y: 2, optional: true }] },
  ],
  fillers: [
    { props: [{ sprite: "pottedFlowers", x: 0, y: 0 }, { sprite: "flowerBed", x: 26, y: 2, optional: true }] },
    { props: [{ sprite: "roseBush", x: 0, y: 0 }] },
    { props: [{ sprite: "lantern", x: 0, y: 0 }, { sprite: "flowerBed", x: 18, y: 4, optional: true }] },
    { props: [{ sprite: "presents", x: 0, y: 0 }] },
    { props: [{ sprite: "pottedPalm", x: 0, y: 0 }] },
  ],
};
