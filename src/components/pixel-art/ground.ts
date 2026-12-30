import { chapters } from "@/data/chapters";
import { TOTAL_LEVELS } from "@/data/course";
import { CHAPTER_HEIGHT, nodeY, trailHalf, trailSlope, trailX, type MapSize } from "@/lib/map-layout";
import { biomeArt } from "./biomes";
import type { GroundStyle, Motif } from "./biomes/types";
import { lookOf } from "./looks";
import { Grid, color, hash, ramp, smoothNoise, toRgba, type Color } from "./grid";
import { planks } from "./palette";

/** Size of one ground tile; every tile holds at most one motif. */
const TILE = 8;

const dirt = ramp("#d9b27c #c79a64 #a97b4c #7d5637");
const cobbles = [ramp("#f7ead0 #e4cda4 #c3a679"), ramp("#efe2d3 #d3c1b0 #ad9a8c"), ramp("#fbe0c8 #e9c0a0 #c6967a")];
const trailEdge = color("#5f4330");
/** Rails and posts of the bridges where the trail crosses water. */
const rail = color("#5c3a22");

/** The ground of a chapter and the colours of its season. */
interface Surface {
  style: GroundStyle;
  swap: ReadonlyMap<Color, Color>;
}

function surfaceOf(chapter: number): Surface | null {
  const data = chapters[chapter];
  return data ? { style: biomeArt(data.biome).ground, swap: lookOf(data).swap } : null;
}

/** The main colour of a chapter's ground as CSS, for the moment before the ground itself is painted. */
export function groundColor(chapter: number, night: boolean): string {
  const { style, swap } = surfaceOf(chapter)!;
  const [r, g, b] = toRgba(new Grid(1, 1).set(0, 0, style.tones[1]!), night, swap);
  return `rgb(${r} ${g} ${b})`;
}

/** How far the border above a chapter is pushed up or down at this spot, so biomes interlock. */
function borderShift(x: number, y: number, border: number): number {
  return (smoothNoise(x, border, 23, 11) - 0.5) * 34 + (smoothNoise(x, y, 6, 12) - 0.5) * 14 + (hash(x, y, 13) - 0.5) * 9;
}

/** Floor, or soft patches of light and dark ground, with drifts of petals where the biome has them. */
export function groundTone(x: number, y: number, { tones, drift, floor }: GroundStyle): Color {
  const paved = floor?.(x, y);
  if (paved) return paved;
  if (drift) {
    const amount = smoothNoise(x, y, 30, 4) * 0.7 + smoothNoise(x, y, 8, 5) * 0.3;
    if (hash(x, y, 6) < (amount - 0.56) * 0.9) return drift[Math.floor(hash(x, y, 7) * drift.length)]!;
  }
  const patch = smoothNoise(x, y, 26, 1) * 0.65 + smoothNoise(x, y, 9, 2) * 0.35 + (hash(x, y, 3) - 0.5) * 0.08;
  return tones[patch > 0.62 ? 0 : patch > 0.36 ? 1 : 2]!;
}

function pickMotif(motifs: Motif[], value: number): Motif {
  let left = value * motifs.reduce((sum, motif) => sum + motif.weight, 0);
  return motifs.find((motif) => (left -= motif.weight) < 0) ?? motifs[0]!;
}

/**
 * The ground of one chapter with its piece of trail. All patterns depend on the
 * position in the whole map, so neighbouring chapters fit together exactly.
 */
export function drawGround(chapter: number, size: MapSize): Grid {
  const { scale } = size;
  const w = Math.ceil(size.width / scale);
  const h = CHAPTER_HEIGHT / scale;
  const top = chapter * h;
  const middle = Math.floor(w / 2);
  const grid = new Grid(w, h);
  const [above, own, below] = [surfaceOf(chapter - 1), surfaceOf(chapter)!, surfaceOf(chapter + 1)];

  const surfaceAt = (x: number, y: number): Surface => {
    if (above && y < h / 2 && y < borderShift(x, top + y, chapter)) return above;
    if (below && y > h / 2 && y - h >= borderShift(x, top + y, chapter + 1)) return below;
    return own;
  };

  for (let y = 0; y < h; y++) {
    for (let px = 0; px < w; px++) {
      const x = px - middle;
      const { style, swap } = surfaceAt(x, y);
      const tone = groundTone(x, top + y, style);
      grid.set(px, y, swap.get(tone) ?? tone);
    }
  }

  // One motif per tile, moved around inside it
  for (let ty = Math.floor(top / TILE) - 1; ty <= (top + h) / TILE; ty++) {
    for (let tx = Math.floor(-middle / TILE) - 1; tx <= (w - middle) / TILE; tx++) {
      if (hash(tx, ty, 20) > 0.5) continue;
      const x = tx * TILE + Math.floor(hash(tx, ty, 21) * 5);
      const y = ty * TILE + Math.floor(hash(tx, ty, 22) * 5) - top;
      const { style, swap } = surfaceAt(x, y);
      const motif = pickMotif(style.motifs, hash(tx, ty, 23));
      const [right, bottom] = [x + motif.rows[0]!.length - 1, y + top + motif.rows.length - 1];
      if (style.floor && [style.floor(x, y + top), style.floor(right, y + top), style.floor(x, bottom), style.floor(right, bottom)].some(Boolean)) continue;
      grid.rows(x + middle, y, motif.rows, Object.fromEntries(Object.entries(motif.colors).map(([key, tone]) => [key, swap.get(tone) ?? tone])));
    }
  }

  const wet = (px: number, y: number) => {
    const x = px - middle;
    return surfaceAt(x, y).style.water?.(x, top + y) ?? false;
  };
  drawTrail(grid, chapter, size, top, middle, wet);
  return grid;
}

/** `wet` says whether there is water at a pixel of this chapter; the trail crosses it on a wooden bridge. */
function drawTrail(grid: Grid, chapter: number, size: MapSize, top: number, middle: number, wet: (px: number, y: number) => boolean) {
  const { scale } = size;
  const half = trailHalf(size) / scale;
  const first = nodeY(1) / scale;
  const last = nodeY(TOTAL_LEVELS) / scale;
  /** A round paved place under every level. */
  const place = 47 / scale;
  const places: [number, number][] = [];
  for (let number = chapter * 5; number <= chapter * 5 + 6; number++) {
    if (number >= 1 && number <= TOTAL_LEVELS) places.push([trailX(nodeY(number), size) / scale, nodeY(number) / scale]);
  }

  // A row of the trail becomes a bridge if any of it is over water, and a little before and after, so it starts on land.
  const overWater = Array.from({ length: grid.h }, (_, y) => {
    const gy = top + y;
    if (gy < first || gy > last) return false;
    const centre = trailX(gy * scale, size) / scale;
    for (let dx = -half - 2; dx <= half + 2; dx += 2) if (wet(Math.round(centre + dx), y)) return true;
    return false;
  });
  const bridged = overWater.map((_, y) => overWater.slice(Math.max(0, y - 3), y + 4).some(Boolean));

  for (let y = 0; y < grid.h; y++) {
    const gy = top + y;
    const centre = trailX(gy * scale, size) / scale;
    const stretch = Math.hypot(1, trailSlope(gy * scale, size));
    for (let px = 0; px < grid.w; px++) {
      let distance = gy < first || gy > last ? Infinity : Math.abs(px - centre) / stretch;
      for (const [nx, ny] of places) distance = Math.min(distance, Math.hypot(px - nx, (gy - ny) * 1.12) - place + half);
      if (distance > half + 4) continue;

      const x = px - middle;
      // A bridge, or a wooden deck where a level stands in the water
      if ((bridged[y] || wet(px, y)) && distance <= half + 1) {
        grid.set(px, y, plank(x, gy, half - distance));
        continue;
      }
      const fromEdge = half - distance + (smoothNoise(x, gy, 5, 30) - 0.5) * 2.6;
      if (fromEdge < -1.2) continue;
      if (fromEdge < 0) {
        // Grass hangs over the edge here and there
        if (hash(x >> 1, gy >> 1, 31) > 0.12) grid.set(px, y, trailEdge);
        continue;
      }
      grid.set(px, y, cobble(x, gy, fromEdge));
    }
  }
}

/** Boards across the trail with dark gaps, and a rail with posts along both edges. */
function plank(x: number, y: number, fromEdge: number): Color {
  if (fromEdge < 2) return fromEdge < 1 || y % 9 < 2 ? rail : planks[4]!;
  const row = Math.floor(y / 4);
  if (y % 4 === 3) return planks[4]!;
  // Boards are as long as the bridge is wide, with a joint here and there
  if ((x + Math.floor(hash(row, 0, 61) * 30)) % 31 === 0) return planks[4]!;
  const tone = Math.floor(hash(row, Math.floor((x + hash(row, 1, 62) * 30) / 31), 63) * 3) + 1;
  return y % 4 === 0 ? planks[tone - 1]! : planks[tone]!;
}

/** Rounded stones of different sizes, set in dirt. */
function cobble(x: number, y: number, fromEdge: number): Color {
  const [cellW, cellH] = [7, 6];
  const column = Math.floor(x / cellW);
  const line = Math.floor(y / cellH);
  let nearest = Infinity;
  let second = Infinity;
  let stone = { id: 0, dx: 0, dy: 0 };
  for (let cy = line - 1; cy <= line + 1; cy++) {
    for (let cx = column - 2; cx <= column + 1; cx++) {
      const dx = x - (cx + 0.5 + (cy & 1) * 0.5 + (hash(cx, cy, 40) - 0.5) * 0.45) * cellW;
      const dy = (y - (cy + 0.5 + (hash(cx, cy, 41) - 0.5) * 0.4) * cellH) * 1.2;
      const distance = Math.hypot(dx, dy);
      if (distance < nearest) {
        second = nearest;
        nearest = distance;
        stone = { id: hash(cx, cy, 42), dx, dy };
      } else if (distance < second) second = distance;
    }
  }
  const missing = stone.id > (fromEdge < 3 ? 0.35 : 0.93);
  if (fromEdge < 1.3) return dirt[2]!;
  if (missing || second - nearest < 1.25) return dirt[second - nearest < 1.25 && !missing ? 2 : hash(x, y, 43) > 0.85 ? 0 : 1]!;
  const tones = cobbles[Math.floor(stone.id * 31) % cobbles.length]!;
  const light = -stone.dx - stone.dy;
  return tones[light > 2.4 ? 0 : light > -2.6 ? 1 : 2]!;
}
