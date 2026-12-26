import { LEVELS_PER_CHAPTER, TOTAL_LEVELS } from "@/data/course";

/** All sizes are CSS pixels. Heights are multiples of 6, so they fit art pixels of 2 and 3. */
export const HEADER_HEIGHT = 84;
/** Room under the chapter header for the speech bubble of the first level. */
const FIRST_GAP = 48;
export const ROW_HEIGHT = 132;
export const CHAPTER_HEIGHT = HEADER_HEIGHT + FIRST_GAP + LEVELS_PER_CHAPTER * ROW_HEIGHT;

const PHONE_MAX = 480;
const CURVE_LENGTH = ROW_HEIGHT * 7;
/** On wide screens the header card sits at the left edge, next to the trail. */
export const SIDE_HEADER = 320;

export interface MapSize {
  width: number;
  /** Screen pixels per art pixel. */
  scale: 2 | 3;
  /** How far the trail swings to each side. */
  swing: number;
  wide: boolean;
}

export function mapSize(width: number): MapSize {
  const wide = width > PHONE_MAX;
  const swing = wide ? Math.min(width * 0.24, width / 2 - SIDE_HEADER - NODE.half, 460) : width * 0.25;
  return { width, scale: wide ? 3 : 2, swing, wide };
}

/** Space a level takes up around its centre, including bubble and label. */
const NODE = { half: 48, above: 98, below: 54 };
export const AVATAR = { w: 16, h: 26 };
/** Distance between the centre of a level and the middle of the avatar next to it. */
const avatarGap = (size: MapSize) => 42 + (AVATAR.w * size.scale) / 2;

/** Centre of the trail at a height measured from the top of the map. */
export function trailX(y: number, size: MapSize): number {
  return size.width / 2 + size.swing * Math.sin((2 * Math.PI * y) / CURVE_LENGTH);
}

/** Sideways movement of the trail per pixel downwards. */
export function trailSlope(y: number, size: MapSize): number {
  return ((2 * Math.PI * size.swing) / CURVE_LENGTH) * Math.cos((2 * Math.PI * y) / CURVE_LENGTH);
}

export function trailHalf(size: MapSize): number {
  return size.wide ? 27 : 17;
}

/** Height of a node inside its own chapter. */
export function nodeOffset(number: number): number {
  return HEADER_HEIGHT + FIRST_GAP + (((number - 1) % LEVELS_PER_CHAPTER) + 0.5) * ROW_HEIGHT;
}

export function chapterIndex(number: number): number {
  return Math.floor((number - 1) / LEVELS_PER_CHAPTER);
}

/** Height of a node measured from the top of the map. */
export function nodeY(number: number): number {
  return chapterIndex(number) * CHAPTER_HEIGHT + nodeOffset(number);
}

/** Where the avatar's feet are when it stands next to a level. */
export function avatarSpot(number: number, size: MapSize): { x: number; y: number } {
  const x = trailX(nodeY(number), size);
  // Phones: on the outer side, so the scenery keeps the wider one. Desktop: on the inner side.
  const side = x >= size.width / 2 === size.wide ? -1 : 1;
  return { x: x + side * avatarGap(size), y: nodeY(number) + 30 };
}

/** The way from one level to the next: from the avatar's spot onto the trail and to its next spot. */
export function avatarWalk(from: number, to: number, size: MapSize): { x: number; y: number }[] {
  const start = avatarSpot(from, size);
  const end = avatarSpot(to, size);
  const steps = 24;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const y = start.y + (end.y - start.y) * t;
    const onTrail = trailX(y, size);
    // Fades from the start spot to the trail in the first third, and back in the last.
    const leave = Math.max(0, 1 - t * 3);
    const arrive = Math.max(0, t * 3 - 2);
    return {
      x: onTrail + (start.x - trailX(start.y, size)) * leave + (end.x - trailX(end.y, size)) * arrive,
      y,
    };
  });
}

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export function overlaps(a: Box, b: Box, gap = 0): boolean {
  return a.left < b.right + gap && b.left < a.right + gap && a.top < b.bottom + gap && b.top < a.bottom + gap;
}

/** Everything in a chapter that scenery has to stay away from. Heights count from the top of the chapter. */
export function keepClear(chapter: number, size: MapSize): (box: Box) => boolean {
  const top = chapter * CHAPTER_HEIGHT;
  const boxes: Box[] = [];
  const firstLevel = chapter * LEVELS_PER_CHAPTER + 1;
  for (let number = firstLevel; number < firstLevel + LEVELS_PER_CHAPTER && number <= TOTAL_LEVELS; number++) {
    const x = trailX(nodeY(number), size);
    const y = nodeOffset(number);
    boxes.push({ left: x - NODE.half, right: x + NODE.half, top: y - NODE.above, bottom: y + NODE.below });
    const spot = avatarSpot(number, size);
    const half = (AVATAR.w * size.scale) / 2 + 3;
    boxes.push({ left: spot.x - half, right: spot.x + half, top: y + 30 - AVATAR.h * size.scale, bottom: y + 36 });
  }
  // The place where the header card rests
  boxes.push({ left: 0, right: size.wide ? SIDE_HEADER : size.width, top: 0, bottom: size.wide ? HEADER_HEIGHT + 20 : HEADER_HEIGHT });

  return (box) => {
    if (boxes.some((other) => overlaps(box, other))) return false;
    const margin = trailHalf(size) + 7;
    for (let y = box.top; ; y = Math.min(y + 6, box.bottom)) {
      const reach = margin * Math.hypot(1, trailSlope(top + y, size));
      const x = trailX(top + y, size);
      if (top + y > nodeY(1) - 40 && x + reach > box.left && x - reach < box.right) return false;
      if (y >= box.bottom) return true;
    }
  };
}
