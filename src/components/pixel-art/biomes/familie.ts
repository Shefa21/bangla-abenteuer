import { color, glow, hash, type Color } from "../grid";
import { bark, blockIsLaid, cloth, gold, grass, green, lampString, meadow, pane, pink, planks, plaster, rose, stone, sun, teal, tiles, wall, white, windowPane, wood } from "../palette";
import { still } from "../sheet";
import { bubble, flowerBed, lantern, leafTree, pottedFlowers, pottedPalm, roseBush } from "./common";
import type { BiomeArt } from "./types";

/** The family's house: flat roof with a terrace, a porch with lanterns, and an open door. */
const home = still(
  68,
  62,
  (grid, night) => {
    const glass = pane(night);
    // Roof terrace with plants and washing
    grid.rect(12, 8, 1, 9, wood[2]!).rect(34, 8, 1, 9, wood[2]!).line(12, 8, 34, 8, wood[0]!);
    grid.rect(15, 9, 5, 6, (x) => teal[x < 17 ? 0 : 1]!).rect(21, 9, 4, 5, white).rect(26, 9, 6, 7, (x) => rose[x < 29 ? 0 : 1]!);
    grid.puff(56, 10, 5, green, 3).puff(48, 12, 4, green, 4);
    for (const [x, y] of [[54, 8], [58, 11], [48, 11]] as const) grid.rect(x, y, 2, 2, pink[2]!);
    grid.rect(45, 14, 15, 3, (x) => cloth[x < 52 ? 1 : 2]!);
    // Upper floor
    wall(grid, 8, 17, 52, 22);
    grid.rect(6, 16, 56, 3, (_x, y) => (y === 16 ? white : y === 17 ? plaster[1]! : plaster[3]!));
    for (const x of [14, 44]) {
      windowPane(grid, x, 23, 10, 9, night);
      grid.rect(x - 4, 22, 3, 11, (px, py) => teal[py % 2 ? 1 : px === x - 4 ? 1 : 2]!).rect(x + 11, 22, 3, 11, (_px, py) => teal[py % 2 ? 1 : 2]!);
    }
    // Balcony door in the middle
    grid.rect(29, 21, 10, 14, wood[2]!).rect(30, 22, 8, 13, (x, y) => glass[x + y < 58 ? 0 : 1]!).rect(34, 22, 1, 13, wood[2]!);
    grid.rect(26, 31, 16, 1, wood[1]!);
    for (let x = 26; x < 42; x += 3) grid.rect(x, 32, 1, 4, wood[2]!);
    // Ground floor
    wall(grid, 8, 39, 52, 18);
    windowPane(grid, 13, 43, 9, 8, night);
    windowPane(grid, 47, 43, 9, 8, night);
    // Open door: warm light falls out
    const warm = night ? [glow("#fff0b0"), glow("#ffc95a")] : [color("#ffe9b0"), color("#f3c06a")];
    grid.rect(27, 41, 14, 16, wood[3]!).rect(28, 42, 12, 15, (x, y) => warm[y < 47 && x > 30 ? 0 : 1]!);
    grid.rect(28, 42, 4, 15, (x) => (x === 31 ? bark[2]! : teal[x === 28 ? 1 : 2]!)).set(30, 50, gold);
    // Porch roof
    tiles(grid, [[8, 34], [60, 34], [65, 41], [3, 41]]);
    for (const x of [6, 23, 44, 61]) grid.rect(x, 41, 2, 16, (px) => wood[px === x ? 0 : 2]!);
    grid.rect(4, 57, 60, 3, (x, y) => (y === 57 ? stone[0]! : x % 9 === 0 ? stone[3]! : stone[1]!)).rect(26, 59, 16, 2, stone[0]!);
    lampString(grid, 8, 42, 61, 42, 2, night, 7);
    grid.outline().shadow(34, 59, 33, 2.8);
  },
  { lights: [[19, 27, 11], [49, 27, 11], [34, 49, 15]] },
);

/** A living room in the open: rug, sofa, floor lamp and a set table. */
const livingRoom = still(
  72,
  56,
  (grid, night) => {
    // Rug
    grid.polygon([[8, 24], [64, 24], [70, 52], [2, 52]], (x, y) => {
      const u = Math.abs(x - 36) / (28 + (y - 24) * 0.21);
      const edge = u > 0.92 || y < 26 || y > 49;
      if (edge) return cloth[(x + y) % 4 < 2 ? 2 : 1]!;
      if (u > 0.84 || y < 28 || y > 47) return gold;
      const [cx, cy] = [Math.abs(((x + 200) % 12) - 6), Math.abs(((y + 3) % 10) - 5)];
      return cx + cy < 2 ? gold : cx + cy < 4 ? cloth[0]! : cloth[1]!;
    });
    for (let x = 3; x < 70; x += 3) grid.rect(x, 52, 1, 2, plaster[1]!);
    // Sofa
    grid.rect(17, 5, 38, 14, (x, y) => (y < 7 ? teal[0]! : x === 36 ? teal[3]! : hash(x >> 2, y >> 1, 3) > 0.85 ? teal[2]! : teal[1]!));
    grid.rect(15, 18, 42, 7, (x, y) => (y === 18 ? teal[0]! : x === 36 || y > 22 ? teal[2]! : teal[1]!));
    for (const x of [11, 55]) grid.rect(x, 12, 6, 14, (px, y) => (y < 14 ? teal[0]! : teal[px === x ? 1 : 2]!));
    grid.rect(13, 26, 3, 3, wood[3]!).rect(56, 26, 3, 3, wood[3]!);
    grid.rect(18, 10, 9, 8, (x, y) => sun[x + y < 32 ? 0 : y > 16 ? 2 : 1]!).rect(45, 10, 9, 8, (x, y) => rose[x + y < 59 ? 0 : y > 16 ? 2 : 1]!);
    // Table with teapot, cups and biscuits
    grid.ellipse(36, 37, 17, 6, wood[1]!).ellipse(36, 36, 17, 6, (x, y) => wood[hash(x >> 2, y, 8) > 0.7 ? 1 : 0]!);
    grid.rect(24, 42, 2, 6, wood[2]!).rect(46, 42, 2, 6, wood[3]!);
    grid.rect(32, 28, 8, 7, (x, y) => (y === 28 ? white : x < 35 ? white : plaster[1]!)).rect(34, 26, 4, 2, plaster[1]!).set(36, 25, gold).rect(40, 30, 3, 1, plaster[1]!).set(42, 29, plaster[1]!).rect(30, 30, 2, 4, plaster[2]!).rect(33, 31, 6, 1, rose[1]!);
    for (const x of [23, 45]) grid.rect(x, 34, 5, 4, (px, y) => (y === 34 ? bark[1]! : px < x + 2 ? white : plaster[1]!)).rect(x - 1, 38, 7, 1, stone[1]!);
    grid.ellipse(36, 39, 5, 2, white).rect(33, 37, 2, 2, sun[2]!).rect(36, 37, 2, 2, sun[3]!).rect(38, 38, 2, 1, sun[2]!);
    // Floor lamp
    grid.rect(65, 12, 1, 26, bark[2]!).rect(62, 38, 7, 2, bark[1]!);
    const shade = night ? [glow("#fff2b0"), glow("#ffcf5c")] : [color("#fff0c0"), color("#f5cf7a")];
    grid.polygon([[62, 3], [69, 3], [71, 12], [60, 12]], (x) => shade[x < 65 ? 0 : 1]!);
    grid.outline().shadow(36, 52, 35, 2.5);
  },
  { lights: [[65, 8, 16]], steam: [36, 25] },
);

/** The gate at the entrance, with flower garlands and a welcoming hand. */
const gate = still(
  66,
  60,
  (grid, night) => {
    for (const x of [6, 50]) {
      grid.rect(x, 20, 10, 35, (px, y) => (y % 5 === 0 ? clay(px + (y % 10), 3) : (px + (y % 10 > 4 ? 3 : 0)) % 6 === 0 ? clay(px, 3) : clay(px, px < x + 4 ? 0 : px < x + 7 ? 1 : 2)));
      grid.rect(x - 1, 18, 12, 3, (_px, y) => plaster[y === 18 ? 0 : 2]!).rect(x - 1, 54, 12, 3, (_px, y) => stone[y === 54 ? 0 : 2]!);
    }
    // Arch
    for (let x = 6; x < 60; x++) {
      const y = 19 - Math.sqrt(Math.max(0, 1 - ((x - 32.5) / 28) ** 2)) * 13;
      grid.rect(x, y, 1, 5, (_px, py) => wood[py < y + 1 ? 0 : py < y + 3 ? 1 : 3]!);
    }
    // Sign with a waving hand
    grid.rect(23, 5, 20, 14, (x, y) => (x === 23 || x === 42 || y === 5 || y === 18 ? wood[3]! : white));
    grid.rows(29, 7, [".s.s.s..", ".s.s.s..", ".s.s.s.s", ".sssssss", "sssssss.", ".ssssS..", "..sssS.."], { s: sun[1]!, S: sun[2]! });
    // Garlands of marigolds
    for (const [x0, x1] of [[16, 33], [33, 50]] as const) {
      for (let x = x0; x < x1; x += 1) {
        const t = (x - x0) / (x1 - x0);
        const y = 22 + 4 * t * (1 - t) * 8;
        grid.rect(x, y, 2, 2, [sun[1]!, sun[2]!, cloth[1]!][Math.floor(x / 2) % 3]!);
      }
    }
    for (const x of [16, 33, 48]) for (let y = 22; y < 38 - (x === 33 ? 7 : 0); y += 2) grid.rect(x, y, 2, 2, [sun[1]!, cloth[1]!, sun[2]!][(y >> 1) % 3]!);
    // Low gate wings, standing open
    for (const x of [16, 43]) for (let i = 0; i < 7; i += 2) grid.rect(x + i, 42 + (x === 16 ? i : 6 - i) / 2, 1, 13, teal[1]!);
    grid.line(16, 45, 22, 48, teal[2]!).line(43, 48, 49, 45, teal[2]!);
    lampString(grid, 8, 16, 58, 16, 6, night, 9);
    for (const [x, y, r] of [[5, 52, 4], [60, 52, 4.5]] as const) grid.puff(x, y, r, green, x);
    grid.rect(4, 50, 2, 2, pink[2]!).rect(60, 49, 2, 2, pink[1]!).rect(62, 53, 2, 2, pink[2]!);
    grid.outline().shadow(33, 56, 31, 2.6);
  },
  { lights: [[14, 20, 9], [33, 24, 12], [52, 20, 9]] },
);

function clay(x: number, tone: number): Color {
  const bricks = [cloth[0]!, cloth[1]!, cloth[2]!, cloth[3]!];
  return bricks[Math.min(3, tone + (hash(x, tone, 3) > 0.9 ? 1 : 0))]!;
}

const teaTable = still(
  36,
  30,
  (grid) => {
    grid.rect(7, 16, 2, 11, wood[2]!).rect(27, 16, 2, 11, wood[3]!);
    grid.rect(3, 11, 30, 6, (x, y) => (y < 13 ? wood[0]! : x % 5 < 3 ? white : rose[1]!)).rect(3, 17, 30, 1, plaster[2]!);
    grid.rect(8, 4, 8, 7, (x, y) => (y < 5 ? teal[0]! : teal[x < 11 ? 0 : x < 14 ? 1 : 2]!)).rect(10, 2, 4, 2, teal[1]!).set(12, 1, gold).rect(16, 6, 3, 1, teal[1]!).set(18, 5, teal[1]!).rect(6, 6, 2, 3, teal[2]!);
    for (const x of [20, 26]) grid.rect(x, 7, 4, 4, (px, y) => (y === 7 ? bark[1]! : px === x ? white : plaster[1]!));
    grid.outline().shadow(18, 27, 15, 2);
  },
  { steam: [22, 6] },
);

/** Paper lanterns between two poles. */
const lanternLine = still(
  56,
  40,
  (grid, night) => {
    for (const x of [3, 51]) grid.rect(x, 5, 2, 31, (px) => wood[px === x ? 1 : 3]!).rect(x - 1, 4, 4, 2, gold);
    const at = (x: number) => Math.round(7 + 5 * (1 - ((x - 28) / 24) ** 2));
    for (let x = 5; x < 51; x++) grid.set(x, at(x), wood[3]!);
    const paper = [["#ffd9a0", "#ff9a5a", "#d9603c"], ["#fff3b8", "#ffd04f", "#d99a2b"], ["#ffd0dc", "#f7819f", "#c44d74"]] as const;
    paper.forEach((tones, i) => {
      const cx = 15 + i * 13;
      const cy = at(cx) + 7;
      const [a, b, c] = tones.map((hex) => (night ? glow(hex) : color(hex)));
      grid.rect(cx - 1, cy - 6, 3, 1, bark[2]!).ellipse(cx, cy, 5, 5.4, (x, y) => (x < cx - 1 && y < cy + 2 ? a! : y > cy + 2 || x > cx + 2 ? c! : b!)).rect(cx - 1, cy + 5, 3, 1, bark[2]!).rect(cx, cy + 6, 1, 3, c!);
      for (const dx of [-2, 2]) grid.line(cx + dx, cy - 4, cx + dx, cy + 4, c!);
    });
    grid.outline().shadow(4, 36, 4, 1.4).shadow(52, 36, 4, 1.4);
  },
  { lights: [[15, 17, 13], [28, 19, 13], [41, 17, 13]], litByDay: true },
);

/** Alpona: a welcome pattern painted on the floor. */
export const alpona = still(44, 24, (grid) => {
  for (let y = 0; y < 24; y++) {
    for (let x = 0; x < 44; x++) {
      const [dx, dy] = [(x - 21.5) / 21, (y - 11.5) / 11];
      const r = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const petal = Math.abs(Math.cos(angle * 4));
      if (r < 0.14) grid.set(x, y, sun[1]!);
      else if (r < 0.2 + petal * 0.3 && r > 0.2) grid.set(x, y, r < 0.14 + petal * 0.22 ? cloth[1]! : white);
      else if (Math.abs(r - 0.66) < 0.05) grid.set(x, y, white);
      else if (r > 0.74 && r < 0.78 + petal * 0.18) grid.set(x, y, Math.floor(angle * 5) % 2 ? white : cloth[0]!);
    }
  }
});

/** Shoes stay outside. */
const shoes = still(34, 13, (grid) => {
  [bark, rose, teal].forEach((tones, i) => {
    for (const side of [0, 4]) {
      const [x, y] = [2 + i * 11 + side, 3 + (i % 2)];
      grid.rows(x, y, [".a.", "aka", "aka", "bbb", "bbc", ".c."], { a: tones[0]!, b: tones[1]!, c: tones[2]!, k: color("#3a2a28") });
    }
  });
  grid.outline().shadow(17, 9, 15, 2);
});

/** A hanging swing seat for two, a "dolna". */
const swingSeat = still(48, 42, (grid) => {
  for (const x of [4, 41]) grid.rect(x, 5, 3, 33, (px) => wood[px === x ? 1 : 3]!);
  grid.rect(2, 3, 44, 3, (_x, y) => wood[y === 3 ? 0 : 2]!);
  for (const x of [11, 35]) for (let y = 6; y < 26; y++) grid.set(x + (y % 2), y, gold);
  grid.rect(9, 17, 30, 8, (x, y) => (y === 17 ? wood[0]! : x % 4 === 1 ? wood[3]! : wood[1]!));
  grid.rect(8, 25, 32, 4, (_x, y) => wood[y === 25 ? 0 : y === 28 ? 3 : 1]!);
  grid.rect(12, 18, 8, 7, (x, y) => rose[x + y < 33 ? 0 : 1]!).rect(28, 18, 8, 7, (x, y) => sun[x + y < 49 ? 0 : 1]!);
  grid.outline().shadow(24, 37.5, 21, 2.2);
});

/** Floor cushions around a tray of sweets. */
const cushions = still(48, 28, (grid) => {
  grid.ellipse(24, 15, 22, 11, (x, y) => (Math.hypot((x - 24) / 22, (y - 15) / 11) > 0.86 ? gold : (x + y) % 7 === 0 ? teal[0]! : teal[1]!));
  for (const [x, y, tones] of [[8, 8, rose], [29, 6, sun], [10, 18, sun], [31, 17, rose]] as const) {
    grid.rect(x, y, 11, 6, (px, py) => tones[py === y ? 0 : py === y + 5 ? 2 : 1]!).rect(x + 5, y + 2, 1, 1, tones[3]!);
  }
  grid.ellipse(24, 15, 5, 3, white).rect(21, 14, 2, 2, bark[1]!).rect(24, 13, 2, 2, sun[2]!).rect(25, 15, 2, 2, bark[1]!);
  grid.outline().shadow(24, 16, 23, 11.5);
});

/** Somebody has just arrived. */
const suitcases = still(28, 24, (grid) => {
  grid.rect(3, 9, 14, 12, (x, y) => (x === 5 || x === 14 ? wood[3]! : y === 9 ? cloth[0]! : cloth[x < 10 ? 1 : 2]!)).rect(7, 6, 6, 1, wood[3]!).rect(7, 7, 1, 2, wood[3]!).rect(12, 7, 1, 2, wood[3]!);
  grid.rect(16, 13, 9, 8, (x, y) => (y === 13 ? teal[0]! : teal[x < 21 ? 1 : 2]!)).rect(18, 11, 5, 1, bark[2]!).set(18, 12, bark[2]!).set(22, 12, bark[2]!).rect(20, 16, 1, 1, gold);
  grid.rect(8, 13, 4, 3, white).rect(9, 14, 2, 1, green[2]!);
  grid.outline().shadow(14, 21, 12, 2);
});

/** A wooden terrace with garden beds in between; the first chapter begins in the garden. */
function terrace(x: number, y: number): Color {
  const row = Math.floor(y / 9);
  const line = y - row * 9;
  const laid = (column: number, r: number) => blockIsLaid(column, r, r < 2 ? 0 : 0.56, 7, 63);
  const column = Math.floor(x / 10);
  if (!laid(column, row)) return laid(column, row - 1) && line < 3 && row > 1 ? (line < 2 ? planks[4]! : grass[4]!) : 0;
  const shifted = x + Math.floor(hash(row, 1, 60) * 46);
  const board = Math.floor(shifted / 46);
  const along = shifted - board * 46;
  if (line === 8 || along === 0) return planks[3]!;
  if ((x - column * 10 === 0 && !laid(column - 1, row)) || (x - column * 10 === 9 && !laid(column + 1, row))) return planks[4]!;
  if ((along === 2 || along === 44) && (line === 2 || line === 5)) return planks[3]!;
  const tone = hash(board, row, 61);
  if (line === 0) return planks[tone > 0.5 ? 0 : 1]!;
  if (hash((shifted + line * 3) >> 3, y, 62) > 0.93) return planks[3]!;
  return planks[tone > 0.5 ? 1 : 2]!;
}

export const familie: BiomeArt = {
  sprites: { home, livingRoom, gate, teaTable, lanternLine, alpona, shoes, swingSeat, cushions, suitcases, leafTree, flowerBed, roseBush, pottedPalm, pottedFlowers, lantern, hello: bubble("hand"), love: bubble("heart") },
  ground: { tones: grass, motifs: meadow, floor: terrace },
  landmarks: [
    {
      props: [
        { sprite: "home", x: 0, y: 0 },
        { sprite: "aunty", x: -24, y: 26, optional: true },
        { sprite: "father", x: 24, y: 26, optional: true },
        { sprite: "alpona", x: 0, y: 18, optional: true },
        { sprite: "pottedPalm", x: 50, y: 2, optional: true },
        { sprite: "pottedPalm", x: -50, y: 2, optional: true },
        { sprite: "shoes", x: 52, y: 18, optional: true },
        { sprite: "lanternLine", x: 82, y: 14, optional: true },
        { sprite: "child", x: -52, y: 34, optional: true },
        { sprite: "hello", x: -42, y: 9, optional: true, attached: true },
        { sprite: "cat", x: 50, y: 34, optional: true },
      ],
    },
    {
      props: [
        { sprite: "livingRoom", x: 0, y: 0 },
        { sprite: "aunty", x: -50, y: 0, optional: true },
        { sprite: "sister", x: 50, y: 0, optional: true },
        { sprite: "love", x: 60, y: -30, optional: true, attached: true },
        { sprite: "cat", x: -14, y: 24, optional: true },
        { sprite: "shoes", x: 18, y: 16, optional: true },
        { sprite: "pottedPalm", x: 72, y: 6, optional: true },
        { sprite: "lanternLine", x: 0, y: -60, optional: true },
        { sprite: "pottedPalm", x: -74, y: 6, optional: true },
      ],
    },
    {
      props: [
        { sprite: "gate", x: 0, y: 0 },
        { sprite: "alpona", x: 0, y: 28, optional: true },
        { sprite: "father", x: -46, y: 4, optional: true },
        { sprite: "sister", x: 46, y: 4, optional: true },
        { sprite: "hello", x: 56, y: -26, optional: true, attached: true },
        { sprite: "child", x: -34, y: 34, optional: true },
        { sprite: "pottedFlowers", x: 34, y: 26, optional: true },
        { sprite: "lantern", x: 66, y: 8, optional: true },
        { sprite: "lantern", x: -66, y: 8, optional: true },
      ],
    },
  ],
  clusters: [
    {
      once: true,
      props: [
        { sprite: "teaTable", x: 0, y: 0 },
        { sprite: "sister", x: -32, y: 3, optional: true },
        { sprite: "child", x: 32, y: 3, optional: true },
        { sprite: "hello", x: 42, y: -22, optional: true, attached: true },
        { sprite: "pottedFlowers", x: -52, y: 4, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "alpona", x: 0, y: 0 },
        { sprite: "traveller", x: -38, y: 4, optional: true },
        { sprite: "hello", x: -28, y: -26, optional: true, attached: true },
        { sprite: "suitcases", x: -62, y: 8, optional: true },
        { sprite: "pottedPalm", x: 38, y: 2, optional: true },
      ],
    },
    {
      props: [
        { sprite: "lanternLine", x: 0, y: 0 },
        { sprite: "pottedFlowers", x: -16, y: 14, optional: true },
        { sprite: "pottedFlowers", x: 14, y: 16, optional: true },
        { sprite: "pottedPalm", x: 46, y: 6, optional: true },
      ],
    },
    {
      props: [
        { sprite: "pottedPalm", x: 0, y: 0 },
        { sprite: "pottedFlowers", x: 22, y: 4, optional: true },
        { sprite: "pottedPalm", x: 42, y: -6, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "swingSeat", x: 0, y: 0 },
        { sprite: "leafTree", x: -42, y: -4, optional: true },
        { sprite: "roseBush", x: 40, y: 4, optional: true },
        { sprite: "cat", x: 6, y: 24, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "cushions", x: 0, y: 0 },
        { sprite: "teaTable", x: 4, y: -34, optional: true },
        { sprite: "pottedFlowers", x: 38, y: -2, optional: true },
        { sprite: "lanternLine", x: -58, y: -4, optional: true },
      ],
    },
    {
      props: [
        { sprite: "leafTree", x: 0, y: 0 },
        { sprite: "flowerBed", x: 28, y: 6, optional: true },
        { sprite: "roseBush", x: -28, y: 6, optional: true },
        { sprite: "leafTree", x: 54, y: -4, optional: true },
      ],
    },
  ],
  fillers: [
    { props: [{ sprite: "flowerBed", x: 0, y: 0 }, { sprite: "roseBush", x: 28, y: 3, optional: true }] },
    { props: [{ sprite: "pottedFlowers", x: 0, y: 0 }, { sprite: "pottedFlowers", x: 18, y: 5, optional: true }] },
    { props: [{ sprite: "pottedPalm", x: 0, y: 0 }, { sprite: "pottedFlowers", x: -20, y: 5, optional: true }] },
    { once: true, props: [{ sprite: "shoes", x: 0, y: 0 }] },
    { props: [{ sprite: "lantern", x: 0, y: 0 }, { sprite: "pottedFlowers", x: 16, y: 5, optional: true }] },
  ],
};
