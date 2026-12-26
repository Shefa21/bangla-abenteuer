import type { Motif } from "./biomes/types";
import { Grid, color, glow, hash, ramp, smoothNoise, type Color } from "./grid";

/** Colours and small painting helpers that all biomes share. Ramps go from light to dark. */

export const pink = ramp("#ffe9ee #ffbfd1 #f38fb0 #c95f8b");
export const green = ramp("#cdea86 #8ecb60 #539f51 #337048");
export const rose = ramp("#ffa9b4 #ec5f7c #bf3659 #862543");
export const bark = ramp("#b98058 #925c3f #6d402f #4c2b25");
export const wood = ramp("#e8b67c #c98d54 #a0683c #744629");
export const plaster = ramp("#fff6df #fae3b8 #e3bf8c #bd9164");
export const stone = ramp("#e6e0d6 #c2bab4 #948d92 #696472");
export const roof = ramp("#ffa898 #e56f6d #bd4a57 #873345");
export const water = ramp("#d5f5f4 #8fd9e8 #5ab4d8 #3c86ba");
export const white = color("#fffaf0");
export const gold = color("#f7c548");

/** Windows shine by themselves at night. */
export function pane(night: boolean): Color[] {
  return night ? [glow("#fff2b0"), glow("#ffcf5c"), glow("#f2a03c")] : [color("#e4fbff"), color("#9adbea"), color("#64aecb")];
}

export function isHeart(x: number, y: number): boolean {
  const a = x * x + y * y - 1;
  return a * a * a - x * x * y * y * y < 0;
}

export function smallHeart(grid: Grid, x: number, y: number, tones: Color[]) {
  grid.rows(x, y, ["ab.bc", "abbbc", ".bbc.", "..c.."], { a: tones[0]!, b: tones[1]!, c: tones[2]! });
}

export function flower(grid: Grid, x: number, y: number, petal: Color, middle: Color = gold) {
  grid.set(x, y - 1, petal).set(x - 1, y, petal).set(x + 1, y, petal).set(x, y + 1, petal).set(x, y, middle);
}

export function trunk(grid: Grid, x: number, top: number, bottom: number, width: number) {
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
export function sparkle(grid: Grid, tones: Color[], bright: Color, seed: number) {
  for (let y = 1; y < grid.h - 1; y++) {
    for (let x = 1; x < grid.w - 1; x++) {
      const here = grid.get(x, y);
      if (here === tones[1] && hash(x, y, seed) > 0.94) grid.set(x, y, bright).set(x + 1, y, bright);
      if (here === tones[2] && hash(x, y, seed) > 0.95) grid.set(x, y, tones[0]!);
    }
  }
}

export const grass = ramp("#bfe07c #a5d06b #90c05f #76a854 #5b8f4a");
export const cloth = ramp("#ff9f8a #e2574c #b73a45 #7f2738");
/** Palms, water lilies and shop signs keep their colours in every season. */
export const evergreen = ramp("#cbe985 #8cc95f #529d52 #327147");
export const red = ramp("#fe9e89 #e1564b #b63944 #7e2637");
export const teal = ramp("#b8efe0 #5fc4b4 #35938f #236a6e");
export const sun = ramp("#fff0a0 #ffd24d #e59f2c #b5701f");
export const iron = ramp("#9aa0ba #6f7592 #4f5370 #383a54");
export const steel = ramp("#f4f8fa #cfd8e2 #9aa7ba #6a758c");
export const clay = ramp("#f0b184 #d58658 #aa5f40 #7a4030");
export const planks = ramp("#dcaa72 #cf9a62 #bf8854 #a06c42 #7d5033");
export const paving = ramp("#e6b490 #d9a27e #c98f6d #ab7257 #875544");
export const slabs = ramp("#c9cbd6 #b9bccb #a7abbd #888da4 #6b708a");
export const lilac = ramp("#d3c8e6 #c2b6da #b0a3cb #8f82ae #70658f");

/** Rows of tiles on a roof of any shape. */
export function tiles(grid: Grid, points: [number, number][], tones: Color[] = roof, seed = 6) {
  const top = Math.min(...points.map(([, y]) => y));
  grid.polygon(points, (x, y) => {
    const row = Math.floor((y - top) / 4);
    const step = Math.floor(y - top) % 4;
    const along = x + (row % 2) * 3;
    if (step === 3 || (step === 2 && along % 6 === 0)) return tones[3]!;
    if (along % 6 === 0) return tones[2]!;
    const tone = hash(Math.floor(along / 6), row, seed);
    return tones[step === 0 ? (tone > 0.35 ? 0 : 1) : tone > 0.75 ? 2 : 1]!;
  });
}

/** A plastered wall, lit from the left, with a stone base. */
export function wall(grid: Grid, x: number, y: number, w: number, h: number, tones: Color[] = plaster) {
  grid.rect(x, y, w, h, (px, py) => (py < y + 2 ? tones[2]! : hash(px >> 1, py, 2) > 0.88 ? tones[2]! : tones[px < x + w * 0.45 ? 0 : 1]!));
  grid.rect(x + w - 2, y, 2, h, tones[2]!);
  grid.rect(x, y + h - 3, w, 3, (px, py) => stone[py === y + h - 3 ? 0 : (px + py * 3) % 7 === 0 ? 3 : 2]!);
}

/** A window with a white frame and a cross. */
export function windowPane(grid: Grid, x: number, y: number, w: number, h: number, night: boolean, frame: Color = white) {
  const glass = pane(night);
  grid.rect(x - 1, y - 1, w + 2, h + 2, frame);
  grid.rect(x, y, w, h, (px, py) => glass[px - x + py - y < w * 0.45 ? 0 : py > y + h - 3 ? 2 : 1]!);
  grid.rect(x + (w >> 1), y, 1, h, frame).rect(x, y + (h >> 1), w, 1, frame);
}

/** A striped cloth roof with a scalloped edge. */
export function awning(grid: Grid, x: number, y: number, w: number, h: number, tones: Color[] = cloth) {
  for (let px = 0; px < w; px++) {
    const stripe = Math.floor(px / 5) % 2;
    const drop = px % 5 === 0 || px % 5 === 4 ? 0 : 1;
    for (let py = 0; py < h + drop; py++) {
      const low = py > h - 3;
      grid.set(x + px, y + py, stripe ? (low ? plaster[2]! : py < 2 ? white : plaster[0]!) : tones[low ? 2 : py < 2 ? 0 : 1]!);
    }
  }
}

/** A wheel with spokes that turns from frame to frame. */
export function wheel(grid: Grid, cx: number, cy: number, r: number, frame: number, spokes = 6) {
  for (let i = 0; i < spokes; i++) {
    const angle = ((i + frame / 4) * 2 * Math.PI) / spokes;
    grid.line(cx, cy, cx + Math.cos(angle) * (r - 1), cy + Math.sin(angle) * (r - 1), steel[2]!);
  }
  for (let y = -r - 1; y <= r + 1; y++) {
    for (let x = -r - 1; x <= r + 1; x++) {
      const distance = Math.hypot(x, y);
      if (distance <= r + 0.4 && distance > r - 1.4) grid.set(cx + x, cy + y, iron[x + y < 0 ? 2 : 3]!);
    }
  }
  grid.rect(cx, cy, 1, 1, steel[0]!);
}

/** Coloured lamps on a cord that hangs down between two points. */
export function lampString(grid: Grid, x0: number, y0: number, x1: number, y1: number, sag: number, night: boolean, step = 5) {
  const lamps = [["#ffe27a", "#f2a03c"], ["#ff9db0", "#e0567a"], ["#a5f0c5", "#46b27c"], ["#a9d8ff", "#4f92d8"]] as const;
  const at = (x: number) => {
    const t = (x - x0) / (x1 - x0);
    return Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t));
  };
  for (let x = x0; x <= x1; x++) grid.set(x, at(x), iron[3]!);
  for (let x = x0 + 3, i = 0; x < x1 - 1; x += step, i++) {
    const [light, dark] = lamps[i % lamps.length]!.map((hex) => (night ? glow(hex) : color(hex)));
    grid.rect(x, at(x) + 1, 2, 2, (px) => (px === x ? light! : dark!)).set(x, at(x) + 3, dark!);
  }
}

const digits: Record<string, string[]> = {
  "9": ["###", "#.#", "###", "..#", "###"],
  S: ["###", "#..", "###", "..#", "###"],
  O: ["###", "#.#", "#.#", "#.#", "###"],
};

/** Tiny letters, 3 x 5 pixels each. */
export function letters(grid: Grid, x: number, y: number, text: string, ink: Color) {
  [...text].forEach((letter, i) => grid.rows(x + i * 4, y, digits[letter]!, { "#": ink }));
}

/**
 * Paths and floors are made of blocks. This says whether the block at a spot is
 * there, or whether the plain ground shows, so that floors have crisp edges.
 */
export function blockIsLaid(column: number, row: number, amount: number, cell: number, seed: number): boolean {
  return smoothNoise(column, row, cell, seed) * 0.94 + hash(column, row, seed + 1) * 0.06 < amount;
}

/** A paved place with staggered stones; 0 where grass grows instead. */
export function pavement(tones: Color[], w: number, h: number, amount: number, seed: number) {
  return (x: number, y: number): Color => {
    const row = Math.floor(y / h);
    const shifted = x + (row & 1) * (w >> 1);
    const column = Math.floor(shifted / w);
    const [dx, dy] = [shifted - column * w, y - row * h];
    // Neighbours in the next rows are half a stone to the side.
    const laid = (at: number, r: number) => blockIsLaid(Math.floor((at + (r & 1) * (w >> 1)) / w), r, amount, 7, seed);
    if (!laid(x, row)) return dy < 2 && laid(x, row - 1) ? tones[4]! : 0;
    if (dx === w - 1 || dy === h - 1) return tones[3]!;
    const tone = hash(column, row, seed + 2);
    if (tone > 0.94 && hash(x >> 1, y >> 1, seed + 3) > 0.6) return grass[tone > 0.97 ? 2 : 3]!;
    if (dx === 0 || dy === 0) return tones[tone > 0.4 ? 0 : 1]!;
    return tones[hash(x >> 1, y, seed + 4) > 0.95 ? 3 : tone > 0.5 ? 1 : 2]!;
  };
}

/** Tufts, flowers and pebbles for grassy ground. */
export const meadow: Motif[] = [
  { weight: 9, rows: ["a..a", ".bab", ".bb."], colors: { a: grass[0]!, b: grass[4]! } },
  { weight: 7, rows: ["b.b", ".b."], colors: { b: grass[3]! } },
  { weight: 3, rows: [".a.", "aga", ".a.", ".b."], colors: { a: white, g: gold, b: grass[4]! } },
  { weight: 2, rows: [".a.", "aga", ".a.", ".b."], colors: { a: pink[2]!, g: gold, b: grass[4]! } },
  { weight: 1, rows: [".ab.", "abbc", ".cc."], colors: { a: stone[0]!, b: stone[1]!, c: stone[2]! } },
];

/** A cross, as on a pharmacy. */
export function cross(grid: Grid, cx: number, cy: number, arm: number, thick: number, fill: Color) {
  grid.rect(cx - arm, cy - (thick >> 1), arm * 2 + 1, thick, fill).rect(cx - (thick >> 1), cy - arm, thick, arm * 2 + 1, fill);
}
