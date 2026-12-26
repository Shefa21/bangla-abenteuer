import { LEVELS_PER_CHAPTER } from "@/data/course";
import { seededRandom } from "./random";

/** All vertical sizes in px, all horizontal positions in % of the map width. */
export const HEADER_HEIGHT = 84;
export const ROW_HEIGHT = 128;
export const CHAPTER_HEIGHT = HEADER_HEIGHT + LEVELS_PER_CHAPTER * ROW_HEIGHT;

const CURVE_WIDTH = 25;
const CURVE_LENGTH = ROW_HEIGHT * 7;
/** Space kept free around the trail, including nodes and speech bubbles. */
const CLEARANCE = 19;
const EDGE = 8;

/** Centre of the trail at a height measured from the top of the map. */
export function trailX(y: number): number {
  return 50 + CURVE_WIDTH * Math.sin((2 * Math.PI * y) / CURVE_LENGTH);
}

/** Height of a node inside its own chapter. */
export function nodeOffset(day: number): number {
  return HEADER_HEIGHT + (((day - 1) % LEVELS_PER_CHAPTER) + 0.5) * ROW_HEIGHT;
}

export function chapterIndex(day: number): number {
  return Math.floor((day - 1) / LEVELS_PER_CHAPTER);
}

/** Height of a node measured from the top of the map. */
export function nodeY(day: number): number {
  return chapterIndex(day) * CHAPTER_HEIGHT + nodeOffset(day);
}

/** The trail inside one chapter, as SVG polyline points. */
export function trailPoints(chapter: number): string {
  const top = chapter * CHAPTER_HEIGHT;
  const points: string[] = [];
  for (let y = 0; y <= CHAPTER_HEIGHT; y += 8) points.push(`${trailX(top + y).toFixed(2)},${y}`);
  return points.join(" ");
}

export interface SceneryItem {
  key: string;
  x: number;
  y: number;
  size: number;
  flip: boolean;
  variant: number;
}

/** Seeded scenery on both sides, always outside the space kept for the trail. */
export function sceneryFor(chapter: number): SceneryItem[] {
  const random = seededRandom(chapter);
  const top = chapter * CHAPTER_HEIGHT;
  const items: SceneryItem[] = [];
  for (let row = 0; row < LEVELS_PER_CHAPTER; row++) {
    const y = HEADER_HEIGHT + (row + 0.2 + random() * 0.6) * ROW_HEIGHT;
    const nearby = [-48, -24, 0, 24, 48].map((offset) => trailX(top + y + offset));
    const sides: [string, number, number][] = [
      ["left", EDGE, Math.min(...nearby) - CLEARANCE],
      ["right", Math.max(...nearby) + CLEARANCE, 100 - EDGE],
    ];
    for (const [side, from, to] of sides) {
      const position = random();
      const size = random() < 0.4 ? 40 : 32;
      const flip = random() < 0.5;
      const variant = Math.floor(random() * 3);
      if (to >= from) items.push({ key: `${row}-${side}`, x: from + position * (to - from), y, size, flip, variant });
    }
  }
  return items;
}
