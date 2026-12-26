import { color, darker, glow, hash, type Color, type Grid } from "../grid";
import { awning, bark, clay, cloth, evergreen, grass, iron, lampString, meadow, pavement, paving, plaster, rose, sparkle, steel, sun, teal, trunk, wheel, white, wood } from "../palette";
import { animated, still, swaying } from "../sheet";
import { bananaPlant, bubble, flowerBed, lantern, leafTree, pottedFlowers, roseBush } from "./common";
import type { BiomeArt } from "./types";

const mango = [color("#ffe27a"), color("#ffb53a"), color("#e8803a")];

function fruit(grid: Grid, x: number, y: number, tones: Color[]) {
  grid.rows(x, y, ["ab", "bc"], { a: tones[0]!, b: tones[1]!, c: tones[2]! });
}

/** A glass of milky tea. */
function glass(grid: Grid, x: number, y: number) {
  grid.rect(x, y, 3, 4, (px, py) => (py === y ? white : px === x ? sun[2]! : sun[3]!));
}

const shingara = [".a.", "aab", "bbc"];
const shingaraTones = { a: sun[1]!, b: sun[2]!, c: sun[3]! };

function kettle(grid: Grid, x: number, y: number) {
  grid.ellipse(x + 6, y + 7, 6.4, 5, (px, py) => steel[px + py < x + y + 9 ? 0 : px > x + 9 ? 3 : px > x + 6 ? 2 : 1]!);
  grid.rect(x + 3, y + 2, 6, 2, steel[1]!).rect(x + 5, y, 2, 2, iron[3]!).line(x + 12, y + 6, x + 15, y + 2, steel[1]!, 2).line(x, y + 5, x + 2, y - 1, iron[2]!).line(x + 2, y - 1, x + 9, y - 1, iron[2]!).line(x + 9, y - 1, x + 11, y + 4, iron[2]!);
}

/** The cha stall: kettle on the stove, glasses, biscuit jars and bananas. */
export const chaStall = still(
  70,
  62,
  (grid, night) => {
    for (const x of [6, 61]) grid.rect(x, 14, 3, 44, (px) => wood[px === x ? 1 : 3]!);
    // Back wall with shelves
    grid.rect(9, 18, 52, 22, (x, y) => (y % 5 === 0 ? wood[3]! : hash(x >> 3, y, 4) > 0.8 ? wood[3]! : bark[1]!));
    grid.rect(11, 29, 48, 2, (_x, y) => wood[y === 29 ? 0 : 2]!);
    const jars: [Color[], number][] = [[sun, 13], [rose, 20], [clay, 27], [teal, 41], [sun, 48]];
    for (const [tones, x] of jars) grid.rect(x, 22, 6, 7, (px, y) => (y < 23 ? iron[2]! : px === x ? white : y < 25 ? steel[1]! : tones[(px + y) % 2 ? 1 : 2]!));
    // Bananas and packets hang from the roof
    grid.rows(34, 17, ["..g...", ".yyy..", "yyyyy.", "yYyYy.", "y.Yy.y", "..Y..."], { g: evergreen[3]!, y: sun[1]!, Y: sun[2]! });
    for (let i = 0; i < 4; i++) grid.rect(55, 18 + i * 3, 4, 2, [rose[1]!, teal[1]!, sun[1]!, rose[1]!][i]!);
    // Counter
    grid.rect(3, 40, 64, 4, (_x, y) => wood[y === 40 ? 0 : y === 43 ? 3 : 1]!);
    grid.rect(5, 44, 60, 14, (x, y) => (x % 10 === 5 ? wood[3]! : y > 55 ? teal[3]! : teal[hash(x >> 2, y, 5) > 0.85 ? 2 : 1]!));
    grid.rect(24, 47, 22, 9, (x, y) => (x === 24 || x === 45 || y === 47 || y === 55 ? wood[3]! : white));
    // The sign: a steaming glass
    grid.rect(32, 50, 6, 4, sun[2]!).rect(32, 49, 6, 1, bark[1]!).set(38, 51, sun[3]!).set(30, 50, rose[1]!).set(40, 50, rose[1]!).set(28, 51, rose[1]!).set(42, 51, rose[1]!);
    // Stove with kettle
    const fire = [glow("#ffe27a"), glow("#ff9a3c")];
    grid.rect(9, 36, 14, 5, (x, y) => (y > 37 && x > 11 && x < 20 ? fire[(x + y) % 2]! : iron[y === 36 ? 1 : 3]!));
    kettle(grid, 9, 25);
    for (const x of [28, 33, 38, 43]) glass(grid, x, 36);
    // Shingaras on a plate
    grid.rect(48, 39, 14, 1, white);
    for (const [x, y] of [[49, 36], [53, 36], [57, 36], [51, 33], [55, 33]] as const) grid.rows(x, y, shingara, shingaraTones);
    awning(grid, 2, 7, 66, 9, cloth);
    grid.rect(3, 5, 64, 2, (_x, y) => wood[y === 5 ? 0 : 2]!);
    lampString(grid, 4, 17, 65, 17, 2, night, 8);
    grid.outline().shadow(35, 58, 33, 3);
  },
  { lights: [[16, 35, 13], [36, 24, 15], [56, 26, 11]], steam: [18, 24] },
);

/** Market stall with fruit in sloping crates. */
const fruitMarket = still(
  72,
  58,
  (grid, night) => {
    for (const x of [5, 64]) grid.rect(x, 12, 3, 42, (px) => wood[px === x ? 1 : 3]!);
    grid.rect(8, 16, 56, 18, (x, y) => (x % 9 === 0 ? bark[2]! : y < 20 ? bark[3]! : bark[2]!));
    // Fruit in three rows
    const crates: Color[][] = [mango, rose, [evergreen[0]!, evergreen[1]!, evergreen[2]!], sun, mango, [cloth[0]!, cloth[1]!, cloth[2]!]];
    for (let row = 0; row < 3; row++) {
      const y = 22 + row * 9;
      for (let i = 0; i < 4; i++) {
        const x = 6 + i * 15 - row;
        const w = 15 + (i === 3 ? row * 2 : 0);
        const tones = crates[(i + row * 2) % crates.length]!;
        for (let k = 0; k < 6; k++) fruit(grid, x + 1 + k * 2 + (k % 2), y + 1 + (k % 2), tones);
        for (let k = 0; k < 5; k++) fruit(grid, x + 2 + k * 2, y - 1 + (k % 2), tones);
        grid.rect(x, y + 4, w, 5, (px, py) => (px === x || px === x + w - 1 ? wood[3]! : py === y + 4 ? wood[0]! : py === y + 6 ? wood[3]! : wood[1]!));
      }
    }
    // Scale and price tags
    for (const [x, y] of [[12, 30], [42, 39], [27, 48]] as const) grid.rect(x, y, 6, 4, white).rect(x + 1, y + 1, 4, 1, rose[2]!).rect(x + 1, y + 2, 3, 1, iron[2]!);
    // A string of garlic and chillies
    for (let i = 0; i < 5; i++) grid.rect(14, 16 + i * 2, 2, 2, i % 2 ? white : plaster[1]!).rect(56, 16 + i * 2, 2, 2, i % 2 ? cloth[1]! : cloth[2]!);
    awning(grid, 1, 5, 70, 9, [sun[0]!, sun[1]!, sun[2]!, sun[3]!]);
    grid.rect(2, 3, 68, 2, (_x, y) => wood[y === 3 ? 0 : 2]!);
    lampString(grid, 4, 15, 67, 15, 2, night, 8);
    grid.outline().shadow(36, 54, 34, 3);
  },
  { lights: [[20, 20, 13], [36, 22, 13], [52, 20, 13]] },
);

/** Open-air kitchen: big pots of biryani and curry on a clay stove. */
const kitchen = animated(
  68,
  58,
  4,
  (grid, night, frame) => {
    for (const x of [5, 60]) grid.rect(x, 10, 3, 43, (px) => wood[px === x ? 1 : 3]!);
    // Shelf with plates and ladles
    grid.rect(8, 22, 52, 1, wood[1]!);
    for (let i = 0; i < 4; i++) grid.ellipse(16 + i * 7, 19, 2.6, 2.6, i % 2 ? teal[0]! : white).ellipse(16 + i * 7, 19, 1.2, 1.2, i % 2 ? teal[1]! : plaster[1]!);
    for (const x of [46, 50, 54]) grid.rect(x, 23, 1, 7, steel[2]!).rect(x - 1, 30, 3, 2, steel[1]!);
    // Clay stove with two fires
    grid.rect(6, 41, 56, 13, (x, y) => (y === 41 ? clay[0]! : hash(x >> 1, y, 4) > 0.85 ? clay[3]! : clay[y > 50 ? 2 : 1]!));
    const flame = [glow("#fff0a0"), glow("#ffc04a"), glow("#f07a30")];
    for (const cx of [19, 48]) {
      grid.ellipse(cx, 50, 7, 5.5, bark[3]!).rect(cx - 7, 52, 15, 2, bark[2]!);
      for (let i = -4; i <= 4; i++) {
        const tall = 2 + Math.floor(hash(i, frame, cx) * 4) - Math.floor(Math.abs(i) / 2);
        for (let t = 0; t < tall; t++) grid.set(cx + i, 52 - t, flame[t === 0 ? 0 : t < tall - 1 ? 1 : 2]!);
      }
    }
    // Pots: rice on the left, curry on the right
    for (const [cx, food, bits] of [[19, plaster[0]!, sun[2]!], [48, sun[2]!, rose[2]!]] as const) {
      grid.rect(cx - 11, 31, 23, 11, (x, y) => steel[x < cx - 7 ? 0 : x < cx + 3 ? (y > 38 ? 2 : 1) : x < cx + 8 ? 2 : 3]!).rect(cx - 9, 42, 19, 1, steel[3]!);
      grid.ellipse(cx, 31, 12.5, 3.4, steel[1]!).ellipse(cx, 31, 10.5, 2.4, food).rect(cx - 13, 34, 2, 3, iron[2]!).rect(cx + 12, 34, 2, 3, iron[2]!);
      for (let i = 0; i < 9; i++) grid.set(cx - 7 + hash(i, cx) * 15, 30 + hash(i, cx + 1) * 3, i % 3 ? bits : evergreen[1]!);
    }
    grid.line(54, 20, 51, 30, wood[0]!, 2);
    awning(grid, 1, 4, 66, 8, [clay[0]!, clay[1]!, clay[2]!, clay[3]!]);
    lampString(grid, 4, 13, 63, 13, 2, night, 9);
    grid.outline().shadow(34, 54, 32, 2.8);
  },
  { motion: "ripple", lights: [[19, 48, 13], [48, 48, 13], [34, 16, 12]], steam: [20, 29] },
);

/** Cart with crispy fuchka balls and an umbrella. */
const fuchkaCart = still(
  50,
  54,
  (grid) => {
    grid.rect(24, 8, 2, 24, wood[2]!);
    grid.polygon([[25, 2], [46, 14], [4, 14]], (x, y) => ((Math.floor((x - 25) / Math.max(1, (y - 1) * 0.48)) & 1) === 0 ? cloth[y < 6 ? 0 : 1]! : white));
    for (let x = 4; x < 46; x++) if (x % 6 < 3) grid.rect(x, 14, 1, 2, cloth[2]!);
    // Glass box full of fuchka
    grid.rect(7, 19, 25, 14, (x, y) => (x === 7 || x === 31 || y === 19 ? wood[2]! : x + y < 34 ? color("#eafcff") : color("#c9ecf2")));
    for (let i = 0; i < 15; i++) grid.ellipse(10 + (i % 5) * 4.6 + (Math.floor(i / 5) % 2) * 1.5, 31 - Math.floor(i / 5) * 3, 2, 2, (x, y) => (hash(x, y, i) > 0.6 ? sun[2]! : sun[1]!));
    // Bowls with tamarind water and toppings
    grid.rect(34, 27, 9, 6, (x, y) => (y === 27 ? bark[2]! : x < 37 ? steel[0]! : steel[2]!)).rect(35, 24, 7, 2, evergreen[1]!).set(37, 23, rose[1]!).set(40, 24, rose[1]!);
    grid.rect(3, 33, 43, 9, (x, y) => (y === 33 ? sun[0]! : y > 39 ? rose[2]! : (x >> 2) % 2 ? sun[1]! : rose[1]!));
    grid.line(45, 34, 49, 31, wood[1]!, 2);
    wheel(grid, 13, 44, 6, 0);
    wheel(grid, 35, 44, 6, 0);
    grid.outline().shadow(24, 50, 21, 2.4);
  },
  { lights: [[19, 25, 13]] },
);

const mangoTree = swaying(46, 48, 32, (grid) => {
  trunk(grid, 23, 27, 44, 6);
  grid.line(22, 32, 14, 25, bark[1]!, 2).line(25, 31, 32, 24, bark[2]!, 2);
  const balls: [number, number, number][] = [[23, 27, 8], [11, 26, 7.5], [35, 26, 7.5], [8, 18, 7], [38, 18, 7], [16, 19, 9], [31, 19, 9], [23, 14, 10], [15, 10, 7], [31, 10, 7]];
  balls.forEach(([x, y, r], i) => grid.puff(x, y, r, [evergreen[1]!, evergreen[2]!, evergreen[3]!, darker(evergreen[3]!, 0.25)], i + 110, 0.86));
  sparkle(grid, evergreen, evergreen[0]!, 15);
  for (const [x, y] of [[9, 26], [15, 30], [22, 22], [28, 31], [33, 24], [38, 29], [18, 15], [31, 14], [10, 18], [39, 18]] as const) {
    grid.rows(x, y, [".g.", "aab", "abb", ".c."], { g: evergreen[3]!, a: mango[0]!, b: mango[1]!, c: mango[2]! });
  }
  grid.outline().shadow(23, 44, 17, 3);
  grid.rows(35, 43, ["aab", "abc"], { a: mango[0]!, b: mango[1]!, c: mango[2]! });
});

const mangoCrate = still(28, 22, (grid) => {
  for (let i = 0; i < 6; i++) grid.rows(3 + i * 4 - (i > 4 ? 1 : 0), 6 + (i % 2), ["aab", "abb", "bbc"], { a: mango[0]!, b: mango[1]!, c: mango[2]! });
  for (let i = 0; i < 4; i++) grid.rows(6 + i * 4, 3 + (i % 2), ["aab", "abb", "bbc"], { a: mango[0]!, b: mango[1]!, c: mango[2]! });
  grid.rect(9, 2, 3, 2, evergreen[1]!).rect(17, 2, 3, 2, evergreen[2]!);
  grid.rect(2, 9, 24, 10, (x, y) => (x < 4 || x > 23 ? wood[3]! : (y - 9) % 4 === 3 ? bark[2]! : wood[(y - 9) % 4 === 0 ? 0 : 1]!));
  grid.outline().shadow(14, 19, 13, 2);
});

/** Open sacks of turmeric, chilli and coriander. */
const spices = still(40, 24, (grid) => {
  [sun, cloth, evergreen].forEach((tones, i) => {
    const x = 8 + i * 12;
    grid.polygon([[x - 5, 11], [x, 3], [x + 1, 3], [x + 6, 11]], (px, py) => tones[px < x ? (py < 7 ? 0 : 1) : 2]!);
    grid.rect(x - 6, 11, 12, 9, (px, py) => (py < 13 ? plaster[px % 3 ? 1 : 2]! : px < x - 2 ? plaster[2]! : (px + py) % 5 === 0 ? wood[2]! : plaster[3]!));
    grid.line(x + 3, 6, x + 6, 2, wood[1]!);
  });
  grid.outline().shadow(20, 20, 18, 2);
});

/** A low table with tea, shingaras and stools. */
const snackTable = still(
  46,
  30,
  (grid) => {
    for (const x of [2, 36]) grid.rect(x, 14, 8, 3, (_x, y) => cloth[y === 14 ? 0 : 1]!).rect(x + 1, 17, 1, 9, iron[1]!).rect(x + 6, 17, 1, 9, iron[2]!);
    grid.rect(14, 15, 2, 12, wood[2]!).rect(30, 15, 2, 12, wood[3]!);
    grid.rect(11, 11, 24, 5, (_x, y) => wood[y < 13 ? 0 : y === 15 ? 3 : 1]!);
    glass(grid, 13, 8);
    glass(grid, 30, 8);
    grid.rect(18, 11, 11, 1, white);
    for (const [x, y] of [[18, 8], [22, 8], [26, 8], [20, 5], [24, 5]] as const) grid.rows(x, y, shingara, shingaraTones);
    grid.outline().shadow(23, 26.5, 20, 2.2);
  },
  { steam: [14, 7] },
);

/** Bright paper flags between two poles. */
const bunting = still(
  58,
  36,
  (grid, night) => {
    for (const x of [3, 53]) grid.rect(x, 4, 2, 28, (px) => wood[px === x ? 1 : 3]!);
    const at = (x: number) => Math.round(6 + 6 * (1 - ((x - 29) / 25) ** 2));
    for (let i = 0; i < 6; i++) {
      const x = 6 + i * 8;
      const tones = [cloth, sun, teal, rose][i % 4]!;
      for (let k = 0; k < 7; k++) grid.rect(x + Math.ceil(k / 2), at(x + 3) + 1 + k, 7 - 2 * Math.ceil(k / 2), 1, tones[k < 2 ? 0 : k < 5 ? 1 : 2]!);
    }
    lampString(grid, 5, 5, 53, 5, 6, night, 8);
    grid.outline().shadow(4, 32, 4, 1.4).shadow(54, 32, 4, 1.4);
  },
  { lights: [[17, 11, 10], [41, 11, 10]] },
);

export const essen: BiomeArt = {
  sprites: { chaStall, fruitMarket, kitchen, fuchkaCart, mangoTree, mangoCrate, spices, snackTable, bunting, bananaPlant, leafTree, lantern, pottedFlowers, flowerBed, roseBush, yum: bubble("yum") },
  ground: { tones: grass, motifs: meadow, floor: pavement(paving, 12, 8, 0.6, 71) },
  landmarks: [
    {
      props: [
        { sprite: "chaStall", x: 0, y: 0 },
        { sprite: "teaMan", x: -28, y: 26, optional: true },
        { sprite: "snackTable", x: 16, y: 26, optional: true },
        { sprite: "neighbour", x: 50, y: 22, optional: true },
        { sprite: "yum", x: 60, y: -8, optional: true, attached: true },
        { sprite: "mangoTree", x: -58, y: -2, optional: true },
        { sprite: "bananaPlant", x: 52, y: -8, optional: true },
        { sprite: "cat", x: -52, y: 24, optional: true },
        { sprite: "bunting", x: 86, y: 4, optional: true },
      ],
    },
    {
      props: [
        { sprite: "fruitMarket", x: 0, y: 0 },
        { sprite: "mangoCrate", x: -22, y: 18, optional: true },
        { sprite: "mangoCrate", x: 8, y: 22, optional: true },
        { sprite: "sister", x: 38, y: 24, optional: true },
        { sprite: "spices", x: -56, y: 14, optional: true },
        { sprite: "mangoTree", x: 60, y: -4, optional: true },
        { sprite: "mangoTree", x: -62, y: -8, optional: true },
        { sprite: "cat", x: 62, y: 20, optional: true },
      ],
    },
    {
      props: [
        { sprite: "kitchen", x: 0, y: 0 },
        { sprite: "cook", x: -46, y: 6, optional: true },
        { sprite: "yum", x: -36, y: -24, optional: true, attached: true },
        { sprite: "spices", x: 2, y: 22, optional: true },
        { sprite: "snackTable", x: 60, y: 6, optional: true },
        { sprite: "aunty", x: 40, y: 32, optional: true },
        { sprite: "bananaPlant", x: -68, y: 0, optional: true },
        { sprite: "bunting", x: 0, y: -64, optional: true },
      ],
    },
  ],
  clusters: [
    {
      once: true,
      props: [
        { sprite: "fuchkaCart", x: 0, y: 0 },
        { sprite: "friend", x: 36, y: 6, optional: true },
        { sprite: "yum", x: 46, y: -24, optional: true, attached: true },
        { sprite: "mangoCrate", x: -38, y: 4, optional: true },
        { sprite: "lantern", x: -58, y: 0, optional: true },
      ],
    },
    {
      props: [
        { sprite: "mangoTree", x: 0, y: 0 },
        { sprite: "mangoCrate", x: 30, y: 4, optional: true },
        { sprite: "bananaPlant", x: -34, y: -2, optional: true },
        { sprite: "pottedFlowers", x: 4, y: 18, optional: true },
      ],
    },
    {
      props: [
        { sprite: "snackTable", x: 0, y: 0 },
        { sprite: "bunting", x: 0, y: -36, optional: true },
        { sprite: "lantern", x: -34, y: 2, optional: true },
        { sprite: "pottedFlowers", x: 34, y: 2, optional: true },
      ],
    },
    {
      props: [
        { sprite: "spices", x: 0, y: 0 },
        { sprite: "mangoCrate", x: 34, y: 3, optional: true },
        { sprite: "bananaPlant", x: -32, y: -3, optional: true },
      ],
    },
    {
      props: [
        { sprite: "leafTree", x: 0, y: 0 },
        { sprite: "mangoTree", x: 38, y: 6, optional: true },
        { sprite: "roseBush", x: -26, y: 6, optional: true },
        { sprite: "flowerBed", x: 14, y: 18, optional: true },
      ],
    },
  ],
  fillers: [
    { props: [{ sprite: "mangoCrate", x: 0, y: 0 }] },
    { props: [{ sprite: "bananaPlant", x: 0, y: 0 }, { sprite: "pottedFlowers", x: 22, y: 4, optional: true }] },
    { props: [{ sprite: "spices", x: 0, y: 0 }] },
    { props: [{ sprite: "lantern", x: 0, y: 0 }, { sprite: "pottedFlowers", x: 16, y: 5, optional: true }] },
    { props: [{ sprite: "flowerBed", x: 0, y: 0 }] },
  ],
};
