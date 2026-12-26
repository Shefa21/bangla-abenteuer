import { color, glow, hash, type Color } from "../grid";
import { awning, bark, clay, cloth, gold, grass, green, iron, meadow, pane, pavement, pink, plaster, red, rose, slabs, stone, sun, teal, tiles, wall, water, wheel, white, windowPane, wood } from "../palette";
import { animated, still } from "../sheet";
import { bench, bubble, flowerBed, lantern, leafTree, pottedFlowers, roseBush } from "./common";
import type { BiomeArt } from "./types";

/** The clock in the middle of the street, at ten past ten. */
const clockTower = still(
  34,
  70,
  (grid, night) => {
    const brick = (x: number, y: number): Color => (y % 4 === 3 || (x + (y >> 2) * 3) % 7 === 0 ? clay[3]! : clay[x < 13 ? 0 : x < 21 ? 1 : 2]!);
    grid.rect(8, 24, 18, 40, brick);
    tiles(grid, [[16, 2], [18, 2], [29, 15], [5, 15]]);
    grid.rect(16, 0, 2, 3, gold);
    grid.rect(6, 15, 22, 20, (x, y) => (y < 17 ? white : x > 25 ? plaster[2]! : plaster[x < 14 ? 0 : 1]!)).rect(5, 34, 24, 2, (_x, y) => plaster[y === 34 ? 1 : 3]!);
    const face = night ? glow("#fff2b8") : white;
    grid.ellipse(16.5, 25.5, 8, 8, wood[3]!).ellipse(16.5, 25.5, 6.8, 6.8, face);
    for (const [x, y] of [[16, 20], [16, 31], [11, 25], [22, 25]] as const) grid.set(x, y, iron[3]!);
    grid.line(16, 25, 13, 23, iron[3]!, 2).line(16, 25, 20, 21, iron[3]!, 2).set(16, 25, rose[2]!);
    // Door and a small window
    grid.rect(12, 50, 10, 14, wood[3]!).rect(13, 51, 8, 13, (x) => teal[x % 3 === 0 ? 2 : 1]!).set(19, 57, gold);
    windowPane(grid, 14, 40, 6, 6, night);
    grid.rect(6, 63, 22, 3, (x, y) => stone[y === 63 ? 0 : x % 6 === 0 ? 3 : 1]!);
    grid.outline().shadow(17, 66, 15, 2.6);
  },
  { lights: [[16, 25, 15], [17, 43, 9]] },
);

function house(tones: Color[], shutters: Color[], shop: boolean) {
  return still(
    46,
    62,
    (grid, night) => {
      const glass = pane(night);
      grid.rect(32, 3, 6, 12, (x, y) => (y < 5 ? stone[0]! : clay[x < 35 ? 1 : 2]!));
      wall(grid, 4, 22, 38, 36, tones);
      tiles(grid, [[9, 8], [37, 8], [44, 23], [2, 23]], undefined, tones[0]! & 63);
      grid.rect(8, 7, 30, 2, (_x, y) => clay[y === 7 ? 0 : 2]!);
      for (const x of [9, 29]) {
        windowPane(grid, x, 27, 8, 8, night);
        grid.rect(x - 4, 26, 3, 10, (_px, y) => shutters[y % 2 ? 1 : 2]!).rect(x + 9, 26, 3, 10, (_px, y) => shutters[y % 2 ? 1 : 2]!);
        grid.rect(x - 1, 37, 10, 2, wood[2]!);
        for (let i = 0; i < 10; i++) grid.set(x - 1 + i, 36, i % 3 ? green[1]! : pink[2]!);
      }
      grid.rect(4, 40, 38, 1, tones[3]!);
      if (shop) {
        grid.rect(7, 45, 20, 11, white).rect(8, 46, 18, 9, (x, y) => glass[x + y < 58 ? 0 : 1]!).rect(16, 46, 1, 9, white);
        for (const [x, t] of [[10, rose], [13, sun], [19, teal], [22, rose]] as const) grid.rect(x, 51, 2, 4, t[1]!);
        awning(grid, 5, 40, 24, 5, shutters);
      } else {
        windowPane(grid, 9, 45, 9, 7, night);
        grid.puff(9, 56, 3.5, green, 3).puff(17, 56, 4, green, 5).set(9, 54, pink[1]!).set(17, 55, pink[2]!).set(13, 56, sun[1]!);
      }
      grid.rect(30, 43, 10, 15, wood[3]!).rect(31, 44, 8, 14, (x) => shutters[x < 34 ? 0 : 1]!).rect(33, 46, 4, 4, glass[1]!).set(37, 52, gold).rect(29, 58, 12, 2, stone[0]!);
      grid.outline().shadow(23, 58.5, 21, 2.6);
    },
    { lights: [[13, 31, 10], [33, 31, 10], shop ? [17, 50, 13] : [13, 48, 11]] },
  );
}

const yellowHouse = house([sun[0]!, color("#fbdc86"), color("#e2b45c"), color("#a87a3a")], teal, false);
const blueHouse = house([color("#e2f0fb"), color("#c3dcf0"), color("#94b6d4"), color("#6286a8")], rose, true);

/** Corner café: tables outside and a cup on the sign. */
const cafe = still(
  68,
  60,
  (grid, night) => {
    const glass = pane(night);
    wall(grid, 7, 16, 54, 40);
    grid.rect(5, 12, 58, 5, (_x, y) => (y === 12 ? white : y === 16 ? plaster[3]! : plaster[1]!));
    // Sign with a cup
    grid.rect(23, 2, 22, 13, (x, y) => (x === 23 || x === 44 || y === 2 || y === 14 ? wood[3]! : teal[2]!));
    grid.rect(30, 6, 7, 5, (_x, y) => (y === 6 ? bark[1]! : white)).rect(37, 7, 2, 3, white).rect(29, 12, 10, 1, white).set(32, 4, white).set(34, 4, white);
    for (const x of [11, 44]) {
      grid.rect(x - 1, 30, 15, 20, wood[2]!).rect(x, 31, 13, 18, (px, y) => glass[px - x + y < 42 ? 0 : 1]!).rect(x + 6, 31, 1, 18, wood[2]!);
      grid.rect(x + 1, 43, 5, 5, cloth[1]!).rect(x + 8, 42, 4, 6, sun[2]!);
    }
    grid.rect(28, 30, 12, 26, wood[3]!).rect(29, 31, 10, 25, (px) => teal[px < 33 ? 1 : 2]!).rect(31, 33, 6, 11, glass[1]!).set(37, 47, gold);
    grid.rect(31, 36, 6, 4, white).rect(32, 37, 4, 1, rose[1]!);
    awning(grid, 5, 21, 58, 8, teal);
    // Table and blackboard
    grid.rect(3, 45, 12, 2, (_x, y) => wood[y === 45 ? 0 : 2]!).rect(8, 47, 2, 9, iron[2]!).rect(5, 57, 8, 1, iron[2]!).rect(6, 42, 3, 3, white).rect(10, 42, 3, 3, white);
    grid.polygon([[54, 43], [64, 43], [66, 58], [52, 58]], (x, y) => (y < 45 || y > 55 || x < 54 || x > 63 ? wood[1]! : color("#3b4a48")));
    grid.rect(56, 47, 6, 1, white).rect(56, 49, 4, 1, sun[1]!).rect(56, 51, 5, 1, white).rect(58, 53, 2, 2, rose[1]!);
    grid.outline().shadow(34, 57, 31, 2.6);
  },
  { lights: [[17, 38, 14], [50, 38, 14], [34, 37, 10]], steam: [8, 41] },
);

const fountain = animated(
  56,
  50,
  4,
  (grid, _night, frame) => {
    const basin = (cx: number, cy: number, rx: number, ry: number, deep: number) => {
      grid.ellipse(cx, cy + deep, rx, ry, (x) => stone[x < cx - rx * 0.4 ? 1 : x < cx + rx * 0.5 ? 2 : 3]!);
      grid.rect(cx - rx + 1, cy, rx * 2 - 1, deep, (x, y) => (x % 8 === 0 ? stone[3]! : hash(x >> 3, y, 2) > 0.8 ? stone[1]! : stone[x < cx ? 1 : 2]!));
      grid.ellipse(cx, cy, rx, ry, stone[0]!);
      grid.ellipse(cx, cy, rx - 2.5, ry - 1.8, (x, y) => {
        const ring = Math.floor(Math.hypot((x - cx) / rx, (y - cy) / ry) * 9 - frame + 8) % 4;
        return water[ring === 0 ? 0 : ring === 1 ? 1 : 2]!;
      });
    };
    basin(28, 33, 26, 9, 6);
    grid.rect(25, 18, 6, 15, (x) => stone[x < 27 ? 0 : x < 29 ? 1 : 2]!);
    basin(28, 18, 12, 4, 2);
    grid.rect(26, 9, 4, 9, (x) => stone[x < 28 ? 0 : 2]!).ellipse(28, 8, 3, 2.4, stone[1]!);
    // Drops run down in arcs
    for (const side of [-1, 1]) {
      for (let i = 0; i < 16; i++) {
        const t = i / 15;
        const x = 28 + side * t * 9;
        const y = 5 - Math.sin(t * Math.PI * 0.6) * 4 + t * t * 14;
        if ((i + frame) % 4 < 2) grid.rect(x, y, 1, 2, water[(i + frame) % 2]!);
        const low = 28 + side * (12 + t * 6);
        if ((i + frame) % 4 < 2) grid.rect(low, 19 + t * t * 14, 1, 2, water[(i + frame) % 2]!);
      }
    }
    grid.outline().shadow(28, 43, 27, 5);
  },
  { motion: "ripple" },
);

const bicycle = still(36, 26, (grid) => {
  wheel(grid, 8, 17, 6, 0);
  wheel(grid, 27, 17, 6, 0);
  grid.line(8, 17, 13, 9, rose[1]!, 2).line(13, 9, 23, 9, rose[1]!, 2).line(23, 9, 27, 17, rose[2]!, 2).line(8, 17, 17, 18, rose[2]!, 2).line(17, 18, 23, 10, rose[2]!, 2).line(17, 18, 13, 8, rose[1]!, 2);
  grid.rect(10, 6, 7, 2, bark[2]!).rect(22, 4, 2, 6, iron[1]!).rect(20, 4, 3, 1, iron[2]!);
  grid.rect(24, 5, 8, 6, (x, y) => ((x + y) % 2 ? wood[0]! : wood[2]!)).rect(25, 2, 2, 3, pink[2]!).rect(28, 1, 2, 4, sun[1]!).rect(30, 3, 2, 2, pink[1]!);
  grid.outline().shadow(18, 23.5, 15, 1.8);
});

/** Washing in the sun. */
const laundry = still(58, 36, (grid) => {
  for (const x of [3, 53]) grid.rect(x, 3, 2, 29, (px) => wood[px === x ? 1 : 3]!).rect(x - 1, 5, 4, 1, wood[1]!);
  const at = (x: number) => Math.round(6 + 2.5 * (1 - ((x - 29) / 25) ** 2));
  for (let x = 5; x < 53; x++) grid.set(x, at(x), iron[1]!);
  // Shirt, towel, trousers, socks
  grid.rect(10, 9, 8, 11, (x) => teal[x < 13 ? 0 : 1]!).rect(7, 9, 3, 4, teal[0]!).rect(18, 9, 3, 4, teal[2]!).rect(13, 8, 3, 2, teal[3]!);
  grid.rect(24, 9, 8, 14, (_x, y) => (y % 5 === 0 ? rose[1]! : white));
  grid.rect(35, 9, 8, 4, water[2]!).rect(35, 13, 3, 11, water[2]!).rect(40, 13, 3, 11, water[3]!);
  for (const x of [45, 49]) grid.rect(x, 9, 2, 5, sun[1]!).rect(x, 14, 3, 2, sun[2]!);
  for (const x of [8, 19, 24, 31, 35, 42, 45, 49]) grid.set(x, at(x) - 1, cloth[2]!);
  grid.outline().shadow(4, 32, 4, 1.4).shadow(54, 32, 4, 1.4);
});

const postbox = still(18, 30, (grid) => {
  grid.rect(4, 6, 10, 19, (x, y) => (y === 6 ? red[0]! : red[x < 7 ? 0 : x < 11 ? 1 : 2]!)).ellipse(9, 6, 5.5, 3.4, (x, y) => red[x + y < 13 ? 0 : 1]!);
  grid.rect(5, 10, 8, 2, color("#3a2024")).rect(6, 14, 6, 5, white).rect(7, 15, 4, 1, iron[1]!).rect(7, 17, 3, 1, iron[1]!).rect(3, 24, 12, 3, iron[3]!).rect(7, 9, 5, 2, white);
  grid.outline().shadow(9, 27, 7.5, 1.8);
});

/** Bird house with a small guest. */
const birdHouse = animated(
  26,
  42,
  4,
  (grid, _night, frame) => {
    grid.rect(12, 20, 3, 18, (x) => wood[x - 11]!);
    grid.rect(6, 10, 15, 11, (x, y) => (y % 4 === 3 ? wood[2]! : wood[x < 11 ? 0 : 1]!)).ellipse(13.5, 15, 2.6, 2.6, bark[3]!);
    grid.polygon([[13, 2], [14, 2], [24, 11], [3, 11]], (x, y) => teal[y > 9 ? 3 : x < 13 ? 0 : 1]!);
    grid.rect(4, 21, 19, 2, (_x, y) => wood[y === 21 ? 0 : 3]!);
    const hop = frame === 1 ? 1 : 0;
    grid.rows(16, 15 - hop, ["..bb..", ".bbeb.", "bbbbbyy", "BbwwB.", ".Bww..", "..f..."], { b: water[2]!, B: water[3]!, e: color("#1d2233"), w: white, y: sun[2]!, f: bark[2]! });
    grid.puff(9, 37, 3.4, green, 4).puff(18, 37, 3.8, green, 6).set(9, 35, pink[1]!).set(18, 36, sun[1]!);
    grid.outline().shadow(13, 38.5, 9, 1.8);
  },
  { motion: "ripple" },
);

export const alltag: BiomeArt = {
  sprites: {
    clockTower, yellowHouse, blueHouse, cafe, fountain, bicycle, laundry, postbox, birdHouse, bench, lantern, leafTree, flowerBed, roseBush, pottedFlowers,
    wow: bubble("wow"), what: bubble("what"), laugh: bubble("laugh"), dots: bubble("dots"), love: bubble("heart"),
  },
  ground: { tones: grass, motifs: meadow, floor: pavement(slabs, 14, 9, 0.52, 81) },
  landmarks: [
    {
      props: [
        { sprite: "clockTower", x: 0, y: 0 },
        { sprite: "yellowHouse", x: -42, y: -4, optional: true },
        { sprite: "blueHouse", x: 42, y: -4, optional: true },
        { sprite: "neighbour", x: -20, y: 28, optional: true },
        { sprite: "what", x: -10, y: -2, optional: true, attached: true },
        { sprite: "friend", x: 12, y: 30, optional: true },
        { sprite: "laugh", x: 22, y: 0, optional: true, attached: true },
        { sprite: "bicycle", x: 46, y: 24, optional: true },
        { sprite: "postbox", x: -46, y: 22, optional: true },
        { sprite: "cat", x: 74, y: 8, optional: true },
        { sprite: "leafTree", x: -84, y: 0, optional: true },
      ],
    },
    {
      props: [
        { sprite: "cafe", x: 0, y: 0 },
        { sprite: "friend", x: -28, y: 30, optional: true },
        { sprite: "wow", x: -18, y: 0, optional: true, attached: true },
        { sprite: "neighbour", x: 2, y: 30, optional: true },
        { sprite: "cat", x: 28, y: 22, optional: true },
        { sprite: "yellowHouse", x: 60, y: -6, optional: true },
        { sprite: "bicycle", x: -56, y: 10, optional: true },
        { sprite: "lantern", x: -48, y: -14, optional: true },
        { sprite: "leafTree", x: 98, y: 2, optional: true },
      ],
    },
    {
      props: [
        { sprite: "fountain", x: 0, y: 0 },
        { sprite: "bench", x: -4, y: 32, optional: true },
        { sprite: "cat", x: 34, y: 28, optional: true },
        { sprite: "neighbour", x: -44, y: 6, optional: true },
        { sprite: "dots", x: -34, y: -24, optional: true, attached: true },
        { sprite: "friend", x: 44, y: 4, optional: true },
        { sprite: "laugh", x: 54, y: -26, optional: true, attached: true },
        { sprite: "leafTree", x: -70, y: -8, optional: true },
        { sprite: "blueHouse", x: 78, y: -6, optional: true },
        { sprite: "birdHouse", x: -46, y: 40, optional: true },
      ],
    },
  ],
  clusters: [
    {
      props: [
        { sprite: "yellowHouse", x: 0, y: 0 },
        { sprite: "blueHouse", x: 46, y: 2, optional: true },
        { sprite: "leafTree", x: -40, y: 2, optional: true },
        { sprite: "postbox", x: 24, y: 14, optional: true },
        { sprite: "roseBush", x: -14, y: 18, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "laundry", x: 0, y: 0 },
        { sprite: "mother", x: -40, y: 5, optional: true },
        { sprite: "love", x: -30, y: -25, optional: true, attached: true },
        { sprite: "flowerBed", x: 8, y: 14, optional: true },
      ],
    },
    {
      props: [
        { sprite: "birdHouse", x: 0, y: 0 },
        { sprite: "bench", x: 34, y: 2, optional: true },
        { sprite: "flowerBed", x: -28, y: 3, optional: true },
        { sprite: "leafTree", x: 70, y: -2, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "bicycle", x: 0, y: 0 },
        { sprite: "child", x: 32, y: 3, optional: true },
        { sprite: "wow", x: 42, y: -23, optional: true, attached: true },
        { sprite: "lantern", x: -28, y: 0, optional: true },
      ],
    },
    {
      props: [
        { sprite: "leafTree", x: 0, y: 0 },
        { sprite: "leafTree", x: 34, y: 7, optional: true },
        { sprite: "roseBush", x: -28, y: 5, optional: true },
        { sprite: "birdHouse", x: 62, y: 2, optional: true },
      ],
    },
  ],
  fillers: [
    { props: [{ sprite: "postbox", x: 0, y: 0 }, { sprite: "pottedFlowers", x: 18, y: 2, optional: true }] },
    { props: [{ sprite: "lantern", x: 0, y: 0 }, { sprite: "flowerBed", x: 20, y: 5, optional: true }] },
    { props: [{ sprite: "roseBush", x: 0, y: 0 }] },
    { props: [{ sprite: "pottedFlowers", x: 0, y: 0 }, { sprite: "pottedFlowers", x: 18, y: 4, optional: true }] },
    { once: true, props: [{ sprite: "bicycle", x: 0, y: 0 }] },
  ],
};
