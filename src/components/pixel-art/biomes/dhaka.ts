import { darker, glow, hash, ramp, smoothNoise, type Color, type Grid } from "../grid";
import { bark, cloth, evergreen, gold, grass, green, iron, lampString, meadow, pane, pink, plaster, red, rose, steel, stone, sun, teal, water, wheel, white, wood } from "../palette";
import { driver } from "../people";
import { animated, still, swaying } from "../sheet";
import { bananaPlant, bubble, flowerBed, lantern, leafTree, stones } from "./common";
import { chaStall } from "./essen";
import type { BiomeArt } from "./types";

const head = ["..hhhh..", ".hHHhhh.", ".hhhhhhh", ".hhsssss", ".hsssess", ".Sssssss", "..SSsss."];

/** Driver seen from the side, head at (x, y). */
function rider(grid: Grid, x: number, y: number) {
  grid.rows(x, y, head, { h: driver.hair[1]!, H: driver.hair[0]!, s: driver.skin[0]!, S: driver.skin[1]!, e: driver.eye });
}

/** A Dhaka rickshaw with painted hood, tassels and its driver. */
const rickshaw = animated(
  58,
  48,
  4,
  (grid, _night, frame) => {
    // Passenger seat with folding hood
    for (let i = 0; i <= 30; i++) {
      const angle = Math.PI * (1.02 - (i / 30) * 0.78);
      for (let r = 9; r < 15; r++) grid.set(17 + Math.cos(angle) * r, 21 - Math.sin(angle) * r * 1.15, i % 6 === 0 ? gold : [rose[1]!, teal[1]!, sun[1]!, cloth[1]!, teal[0]!][Math.floor(i / 6) % 5]!);
    }
    grid.rect(4, 20, 4, 9, (x) => rose[x < 6 ? 1 : 2]!).rect(7, 24, 15, 5, (x, y) => (y === 24 ? cloth[0]! : cloth[x < 14 ? 1 : 2]!)).rect(8, 16, 4, 8, cloth[2]!);
    grid.rect(3, 29, 21, 6, (x, y) => (y === 29 || y === 34 ? gold : (x >> 1) % 3 === 0 ? sun[1]! : (x >> 1) % 3 === 1 ? teal[1]! : rose[1]!));
    // A painted flower on the side
    grid.rows(11, 30, [".a.a.", "aabaa", ".aaa."], { a: white, b: rose[2]! });
    grid.rect(22, 32, 7, 2, wood[1]!);
    for (let x = 3; x < 24; x += 3) grid.set(x, 35, sun[2]!).set(x, 36, rose[1]!);
    // Bicycle
    wheel(grid, 13, 38, 8, frame, 8);
    wheel(grid, 48, 39, 7, frame, 8);
    grid.line(28, 33, 37, 36, iron[2]!, 2).line(37, 36, 44, 26, iron[2]!, 2).line(33, 28, 37, 36, iron[2]!, 2).line(33, 27, 44, 26, iron[1]!, 2).line(45, 23, 48, 38, iron[2]!, 2);
    grid.rect(30, 26, 6, 2, bark[2]!).rect(44, 22, 4, 2, iron[2]!).ellipse(45, 20, 1.6, 1.6, sun[1]!);
    // Pedals go round
    const [px, py] = [[2, 0], [0, 2], [-2, 0], [0, -2]][frame]!;
    grid.rect(36 + px!, 37 + py!, 3, 1, iron[3]!);
    // Driver: shirt and trousers
    grid.polygon([[31, 14], [38, 14], [39, 25], [30, 26]], (x) => steel[x < 34 ? 0 : x < 37 ? 1 : 2]!);
    grid.rect(30, 24, 8, 4, (x) => driver.trousers[x < 34 ? 0 : 1]!);
    grid.line(36, 27, 37 + px!, 35 + py!, driver.trousers[1]!, 3).rect(37 + px!, 36 + py!, 3, 1, bark[3]!);
    grid.line(37, 16, 44, 21, steel[1]!, 2).rect(44, 20, 2, 2, driver.skin[0]!);
    rider(grid, 31, 6);
    grid.rect(31, 6, 7, 2, cloth[1]!);
    grid.outline().shadow(28, 46, 26, 1.8);
  },
  { motion: "roll" },
);

/** A green CNG, the three-wheeled taxi. */
const cng = animated(
  48,
  38,
  4,
  (grid, night, frame) => {
    const body = ramp("#8fe08a #3fae5c #28824a #1c5a3a");
    const glass = pane(night);
    grid.polygon([[6, 4], [30, 4], [36, 9], [43, 20], [44, 29], [3, 29], [3, 8]], (x, y) => (y < 6 ? body[0]! : y > 25 ? body[3]! : body[x < 12 ? 1 : 1 + (y > 20 ? 1 : 0)]!));
    // Openings with the driver in front
    grid.rect(8, 9, 11, 10, bark[3]!).polygon([[22, 9], [32, 9], [38, 19], [22, 19]], (x, y) => (x > 32 ? glass[1]! : darker(bark[2]!, y > 14 ? 0.3 : 0.1)));
    grid.rect(9, 14, 9, 5, (x, y) => (y === 14 ? cloth[0]! : cloth[x < 13 ? 1 : 2]!));
    rider(grid, 23, 9);
    grid.rect(24, 16, 7, 4, teal[0]!);
    // Grille lines, yellow stripe, lamp
    for (const x of [11, 15]) grid.rect(x, 9, 1, 10, body[2]!);
    grid.rect(3, 21, 40, 2, (_x, y) => sun[y === 21 ? 1 : 2]!).rect(42, 22, 3, 3, night ? glow("#fff2b0") : sun[0]!).rect(2, 25, 2, 2, rose[1]!);
    wheel(grid, 12, 30, 5, frame, 5);
    wheel(grid, 38, 30, 5, frame, 5);
    grid.outline().shadow(24, 35.4, 21, 1.8);
  },
  { motion: "roll" },
);

/** Red double-decker at the bus stop. */
const bus = still(
  76,
  56,
  (grid, night) => {
    const glass = pane(night);
    grid.rect(3, 4, 62, 44, (x, y) => (y < 6 ? red[0]! : x > 61 ? red[2]! : y > 44 ? red[3]! : red[1]!));
    grid.set(3, 4, 0).rect(3, 25, 62, 2, white).rect(3, 27, 62, 1, red[2]!);
    for (let x = 6; x < 60; x += 9) {
      grid.rect(x, 10, 7, 10, white).rect(x + 1, 11, 5, 8, (px, y) => glass[px - x + y < 15 ? 0 : 1]!);
      if (x < 46) grid.rect(x, 30, 7, 9, white).rect(x + 1, 31, 5, 7, (px, y) => glass[px - x + y < 35 ? 0 : 1]!);
    }
    // Passengers
    for (const [x, y] of [[9, 15], [27, 15], [45, 15], [18, 34], [36, 34]] as const) grid.rect(x - 1, y - 1, 4, 2, driver.hair[1]!).rect(x - 1, y + 1, 4, 3, driver.skin[0]!);
    grid.rect(52, 30, 10, 17, iron[3]!).rect(53, 31, 4, 15, glass[1]!).rect(58, 31, 3, 15, glass[1]!);
    grid.rect(62, 9, 3, 13, glass[0]!).rect(62, 30, 3, 10, glass[0]!).rect(63, 42, 3, 3, night ? glow("#fff2b0") : sun[0]!);
    for (const cx of [15, 45]) grid.ellipse(cx, 47, 6.5, 6, iron[3]!).ellipse(cx, 47, 3, 3, steel[2]!).rect(cx, 47, 1, 1, steel[0]!);
    // Stop sign
    grid.rect(71, 14, 2, 38, (x) => iron[x === 71 ? 1 : 3]!).rect(67, 6, 9, 10, (x, y) => (x === 67 || x === 75 || y === 6 || y === 15 ? white : teal[2]!)).rect(69, 8, 5, 4, white).set(70, 13, white).set(73, 13, white).rect(70, 9, 3, 1, teal[2]!);
    grid.outline().shadow(37, 52, 35, 2.4);
  },
  { lights: [[17, 15, 13], [40, 15, 13], [24, 34, 12], [57, 38, 11]] },
);

/** An old brick gate with domes, as in the forts of Dhaka. */
const fortGate = still(
  72,
  64,
  (grid, night) => {
    const brick = ramp("#f2b9a0 #d98d78 #b56a60 #834a4c");
    const face = (x: number, y: number): Color => (hash(x >> 2, y >> 1, 6) > 0.9 ? brick[2]! : y % 6 === 5 ? brick[2]! : brick[x < 24 ? 0 : 1]!);
    grid.rect(6, 27, 60, 32, face);
    grid.rect(4, 24, 64, 4, (_x, y) => (y === 24 ? white : y === 27 ? brick[3]! : plaster[1]!));
    for (let x = 5; x < 66; x += 5) grid.rect(x, 21, 3, 3, plaster[1]!).set(x + 1, 20, plaster[0]!);
    // Domes
    for (const [cx, r, base] of [[36, 9, 20], [12, 5, 20], [60, 5, 20]] as const) {
      grid.rect(cx - r + 1, base - 1, r * 2 - 1, 4, (_x, y) => plaster[y < base + 1 ? 1 : 2]!);
      for (let y = 0; y <= r * 1.3; y++) {
        const half = Math.sqrt(1 - (y / (r * 1.32)) ** 2) * r;
        for (let x = -half; x <= half; x++) grid.set(cx + x, base - 1 - y, teal[x < -half * 0.3 ? 0 : x < half * 0.5 ? 1 : 2]!);
      }
      grid.rect(cx, base - r * 1.3 - 4, 1, 4, gold);
    }
    // Tall arch in the middle, blind arches beside it
    const arch = (cx: number, half: number, top: number, bottom: number, fill: (x: number, y: number) => Color) => {
      for (let y = top; y <= bottom; y++) {
        const reach = y < top + half * 1.3 ? half * Math.sin((Math.PI / 2) * Math.min(1, (y - top + 0.6) / (half * 1.3))) : half;
        for (let x = Math.ceil(cx - reach); x <= cx + reach; x++) grid.set(x, y, fill(x, y));
      }
    };
    const inside = night ? [glow("#ffe08a"), glow("#e8a04a")] : [bark[2]!, bark[3]!];
    arch(36, 12, 29, 58, () => plaster[1]!);
    arch(36, 10, 32, 58, (x, y) => inside[x + y < 78 ? 1 : 0]!);
    for (const cx of [15, 57]) {
      arch(cx, 6, 33, 54, () => plaster[1]!);
      arch(cx, 4, 36, 54, (_x, y) => brick[y < 42 ? 3 : 2]!);
    }
    grid.rect(3, 58, 66, 3, (x, y) => stone[y === 58 ? 0 : x % 8 === 0 ? 3 : 1]!);
    lampString(grid, 5, 29, 67, 29, 3, night, 7);
    grid.outline().shadow(36, 61, 34, 2.4);
  },
  { lights: [[36, 46, 17], [14, 32, 10], [58, 32, 10]] },
);

function lily(grid: Grid, x: number, y: number, open: boolean) {
  const tones = { a: evergreen[0]!, b: evergreen[1]!, c: evergreen[2]!, p: pink[0]!, q: pink[1]!, r: pink[2]!, s: sun[1]!, w: white };
  if (open) grid.rows(x, y, ["....q....", "..p.q.p..", ".qpqqqpq.", "rqqpspqqr", ".rqqqqqr.", "abbrrrbbc", ".bbbbbcc."], tones);
  else grid.rows(x, y, [".abbb..", "abbbbb.", "bb.bbbc", "bbbbbcc", ".bccc.."], tones);
}

const lotusPond = animated(
  66,
  46,
  4,
  (grid, _night, frame) => {
    const reach = (x: number, y: number) => Math.hypot((x - 32.5) / 26.5, (y - 23) / 17) + (smoothNoise(x, y, 11, 21) - 0.5) * 0.28;
    for (let y = 0; y < 46; y++) {
      for (let x = 0; x < 66; x++) {
        const r = reach(x, y);
        if (r < 0.9) {
          const wave = hash(Math.floor((x + (y % 4) * 5) / 8), y, 9);
          const crest = y % 3 === 0 && wave > 0.5 && (Math.floor(wave * 40) + frame) % 4 < 2 && (x + (y % 4) * 5 + frame) % 8 < 4;
          grid.set(x, y, reach(x, y - 3) > 0.9 ? water[3]! : crest ? water[frame % 2]! : water[hash(x >> 3, y >> 2, 3) > 0.7 ? 1 : 2]!);
        } else if (r < 1.06) grid.set(x, y, hash(x >> 2, y >> 1, 4) > 0.72 ? stone[1]! : r < 0.96 ? sun[3]! : wood[hash(x >> 1, y, 2) > 0.5 ? 0 : 1]!);
      }
    }
    const bob = frame > 1 ? 1 : 0;
    lily(grid, 12, 15, true);
    lily(grid, 40, 25 + bob, true);
    lily(grid, 24, 27, false);
    lily(grid, 34, 11, false);
    lily(grid, 47, 17 + bob, false);
    lily(grid, 15, 24 + bob, false);
    // Reeds at the edge
    for (const [x, y] of [[6, 22], [9, 26], [57, 14], [60, 18], [54, 35]] as const) grid.line(x, y, x + 1, y - 9, evergreen[2]!).line(x + 2, y, x + 4, y - 7, evergreen[1]!).rect(x + 1, y - 12, 2, 4, bark[1]!);
    grid.outline(0.4);
  },
  { motion: "ripple" },
);

export const palm = swaying(46, 62, 46, (grid) => {
  for (let y = 22; y < 58; y++) {
    const bend = Math.round(Math.sin((y - 22) / 24) * 3);
    grid.rect(20 + bend, y, 5, 1, (x) => (y % 4 === 0 ? bark[3]! : bark[x < 22 + bend ? 0 : x < 24 + bend ? 1 : 2]!));
  }
  const fronds: [number, number][] = [[-0.35, 19], [3.5, 19], [0.3, 21], [2.85, 21], [0.95, 19], [2.2, 19], [1.57, 16]];
  for (const [angle, length] of fronds) {
    for (let t = 0; t <= 1; t += 0.02) {
      const x = 22 + Math.cos(angle) * length * t;
      const y = 19 - Math.sin(angle) * length * 0.8 * t + t * t * 13;
      const leaf = Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.12)) * 5;
      grid.rect(x, y, 1, 2, evergreen[1]!);
      if (Math.floor(t * 50) % 3 < 2) for (let d = 1; d < leaf; d++) grid.set(x + (Math.cos(angle) > 0 ? -d * 0.4 : d * 0.4), y + d, evergreen[d < 2 ? 0 : d < 4 ? 2 : 3]!);
    }
  }
  for (const [x, y] of [[19, 21], [24, 21], [21, 24]] as const) grid.ellipse(x, y, 2.4, 2.4, (px, py) => (px + py < x + y ? bark[0]! : bark[2]!));
  grid.outline().shadow(23, 58, 12, 2.4);
});

/** Rechts, links, los! */
const signpost = still(32, 40, (grid) => {
  grid.rect(14, 3, 3, 33, (x) => wood[x - 13]!);
  grid.polygon([[4, 6], [25, 6], [29, 10], [25, 14], [4, 14]], (_x, y) => (y === 6 ? teal[0]! : y > 12 ? teal[2]! : teal[1]!));
  grid.polygon([[7, 16], [28, 16], [28, 24], [7, 24], [3, 20]], (_x, y) => (y === 16 ? sun[0]! : y > 22 ? sun[2]! : sun[1]!));
  grid.rect(8, 9, 10, 2, white).rect(18, 8, 1, 4, white).rect(19, 9, 1, 2, white).rect(13, 19, 11, 2, bark[2]!).rect(12, 18, 1, 4, bark[2]!).rect(11, 19, 1, 2, bark[2]!);
  grid.puff(10, 35, 3.6, green, 3).puff(21, 35, 4, green, 5).set(10, 33, pink[1]!).set(21, 34, sun[1]!);
  grid.outline().shadow(16, 36.5, 11, 2);
});

export const fairyLights = still(
  58,
  42,
  (grid, night) => {
    for (const x of [3, 52]) grid.rect(x, 4, 3, 34, (px) => wood[px === x ? 1 : 3]!).rect(x - 1, 3, 5, 2, cloth[1]!).rect(x - 1, 36, 5, 2, stone[2]!);
    lampString(grid, 5, 6, 53, 6, 7, night, 5);
    lampString(grid, 5, 13, 53, 13, 8, night, 5);
    grid.outline().shadow(4, 38, 4, 1.4).shadow(53, 38, 4, 1.4);
  },
  { lights: [[14, 13, 12], [29, 17, 13], [44, 13, 12]], litByDay: true },
);

/** A wooden river boat that rocks on the water. */
const boat = animated(
  56,
  32,
  4,
  (grid, _night, frame) => {
    const y = [0, 1, 1, 0][frame]!;
    for (let x = 0; x < 52; x++) {
      const t = (x - 25.5) / 25.5;
      const top = 20 - Math.round(t ** 4 * 9 + t * t * 2) + y;
      const bottom = 26 - Math.round(t * t * 8) + y;
      for (let py = top; py <= bottom; py++) grid.set(x + 2, py, py === top ? wood[0]! : py > bottom - 2 ? bark[3]! : wood[py < top + 3 ? 1 : 2]!);
    }
    // Woven roof
    for (let x = -11; x <= 11; x++) {
      const tall = Math.sqrt(1 - (x / 11.5) ** 2) * 11;
      for (let h = 0; h < tall; h++) grid.set(25 + x, 19 + y - h, (x + h) % 3 === 0 ? sun[3]! : x < -3 ? plaster[1]! : x < 5 ? plaster[2]! : plaster[3]!);
    }
    grid.rect(24, 13 + y, 3, 6, bark[3]!);
    // Boatman with a pole
    grid.rect(40, 9 + y, 5, 6, cloth[1]!).rect(40, 15 + y, 5, 3, driver.trousers[1]!);
    rider(grid, 39, 2 + y);
    grid.line(49, 1 + y, 46, 25, wood[1]!).rect(45, 11 + y, 3, 2, driver.skin[0]!);
    grid.outline();
    for (let x = 4; x < 52; x++) if ((x + frame * 2) % 7 < 4) grid.set(x, 27 + ((x >> 3) % 2), water[(x >> 2) % 2]!);
  },
  { motion: "ripple" },
);

const lotus = animated(22, 14, 4, (grid, _night, frame) => {
  const y = frame > 1 ? 1 : 0;
  lily(grid, 1, 1 + y, true);
  lily(grid, 13, 6 - y, false);
  grid.outline(0.5);
}, { motion: "ripple" });

/** Rivers and rice paddies: large, calm shapes. */
function isWater(x: number, y: number): boolean {
  return smoothNoise(x, y, 58, 91) * 0.8 + smoothNoise(x, y, 17, 92) * 0.2 > 0.63;
}

function riverside(x: number, y: number): Color {
  if (isWater(x, y)) {
    if (!isWater(x, y - 4)) return isWater(x, y - 2) ? water[3]! : bark[1]!;
    if (!isWater(x, y + 2) || !isWater(x - 2, y) || !isWater(x + 2, y)) return water[1]!;
    const wave = hash(Math.floor((x + (y % 4) * 5) / 9), y, 93);
    if (y % 4 === 0 && wave > 0.6 && (x + (y % 4) * 5) % 9 < 5) return water[wave > 0.85 ? 0 : 1]!;
    return water[hash(x >> 3, y >> 2, 94) > 0.82 ? 1 : 2]!;
  }
  // A wet, reedy edge
  if (isWater(x, y + 2) || isWater(x + 2, y) || isWater(x - 2, y) || isWater(x, y - 2)) return hash(x >> 1, y >> 1, 95) > 0.6 ? grass[4]! : sun[3]!;
  return 0;
}

export const dhaka: BiomeArt = {
  sprites: { rickshaw, cng, bus, chaStall, fortGate, lotusPond, palm, signpost, fairyLights, boat, lotus, bananaPlant, leafTree, lantern, flowerBed, stones, go: bubble("wow"), where: bubble("what") },
  ground: { tones: grass, motifs: meadow, floor: riverside, water: isWater },
  landmarks: [
    {
      props: [
        { sprite: "lotusPond", x: 0, y: 0 },
        { sprite: "rickshaw", x: 6, y: 50, drive: 34 },
        { sprite: "palm", x: -52, y: -6, optional: true },
        { sprite: "palm", x: 54, y: -4, optional: true },
        { sprite: "fairyLights", x: 0, y: -46, optional: true },
        { sprite: "signpost", x: -54, y: 26, optional: true },
        { sprite: "traveller", x: 70, y: 30, optional: true },
        { sprite: "where", x: 80, y: 0, optional: true, attached: true },
        { sprite: "flowerBed", x: 84, y: 4, optional: true },
      ],
    },
    {
      props: [
        { sprite: "fortGate", x: 0, y: 0 },
        { sprite: "rickshaw", x: 4, y: 54, drive: 40, optional: true },
        { sprite: "traveller", x: -50, y: 4, optional: true },
        { sprite: "go", x: -40, y: -26, optional: true, attached: true },
        { sprite: "palm", x: 60, y: -2, optional: true },
        { sprite: "palm", x: -76, y: -6, optional: true },
        { sprite: "signpost", x: 58, y: 40, optional: true },
        { sprite: "flowerBed", x: -30, y: 18, optional: true },
      ],
    },
    {
      props: [
        { sprite: "bus", x: 0, y: 0 },
        { sprite: "cng", x: 0, y: 44, drive: 46, optional: true },
        { sprite: "traveller", x: 52, y: 4, optional: true },
        { sprite: "where", x: 62, y: -26, optional: true, attached: true },
        { sprite: "signpost", x: -56, y: 2, optional: true },
        { sprite: "palm", x: -80, y: 0, optional: true },
        { sprite: "fairyLights", x: -4, y: -56, optional: true },
        { sprite: "leafTree", x: 82, y: -4, optional: true },
      ],
    },
  ],
  clusters: [
    {
      props: [
        { sprite: "boat", x: 0, y: 0, water: true },
        { sprite: "lotus", x: 40, y: 8, water: true, optional: true },
        { sprite: "lotus", x: -40, y: 6, water: true, optional: true },
      ],
    },
    {
      props: [
        { sprite: "lotus", x: 0, y: 0, water: true },
        { sprite: "lotus", x: 26, y: 9, water: true, optional: true },
        { sprite: "lotus", x: -24, y: 10, water: true, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "cng", x: 0, y: 0, drive: 40 },
        { sprite: "signpost", x: -62, y: 0, optional: true },
        { sprite: "palm", x: 66, y: 0, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "chaStall", x: 0, y: 0 },
        { sprite: "teaMan", x: -24, y: 24, optional: true },
        { sprite: "palm", x: 52, y: -4, optional: true },
        { sprite: "neighbour", x: 20, y: 26, optional: true },
        { sprite: "bananaPlant", x: -50, y: 0, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "rickshaw", x: 0, y: 0, drive: 44 },
        { sprite: "palm", x: 72, y: 2, optional: true },
        { sprite: "flowerBed", x: -66, y: 2, optional: true },
      ],
    },
    {
      props: [
        { sprite: "leafTree", x: 0, y: 0 },
        { sprite: "palm", x: 32, y: 6, optional: true },
        { sprite: "bananaPlant", x: -30, y: 6, optional: true },
        { sprite: "leafTree", x: 62, y: 0, optional: true },
        { sprite: "flowerBed", x: 6, y: 18, optional: true },
      ],
    },
    {
      props: [
        { sprite: "palm", x: 0, y: 0 },
        { sprite: "palm", x: 34, y: 8, optional: true },
        { sprite: "bananaPlant", x: -34, y: 4, optional: true },
        { sprite: "stones", x: 14, y: 14, optional: true },
      ],
    },
    {
      props: [
        { sprite: "fairyLights", x: 0, y: 0 },
        { sprite: "bananaPlant", x: -44, y: 2, optional: true },
        { sprite: "flowerBed", x: 0, y: 14, optional: true },
        { sprite: "palm", x: 50, y: 4, optional: true },
      ],
    },
    {
      once: true,
      props: [
        { sprite: "signpost", x: 0, y: 0 },
        { sprite: "leafTree", x: 34, y: 0, optional: true },
        { sprite: "flowerBed", x: -26, y: 4, optional: true },
      ],
    },
  ],
  fillers: [
    { props: [{ sprite: "bananaPlant", x: 0, y: 0 }] },
    { props: [{ sprite: "stones", x: 0, y: 0 }, { sprite: "flowerBed", x: 24, y: 3, optional: true }] },
    { props: [{ sprite: "lantern", x: 0, y: 0 }, { sprite: "stones", x: 16, y: 4, optional: true }] },
    { props: [{ sprite: "lotus", x: 0, y: 0, water: true }] },
    { props: [{ sprite: "lotus", x: 0, y: 0, water: true }] },
    { props: [{ sprite: "palm", x: 0, y: 0 }] },
  ],
};
