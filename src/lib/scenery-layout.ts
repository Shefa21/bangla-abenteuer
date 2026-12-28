import { biomeArt, findSheet, isUnique } from "@/components/pixel-art/biomes";
import type { BiomeArt, Cluster, Prop } from "@/components/pixel-art/biomes/types";
import { orangeBeard } from "@/components/pixel-art/orange-beard";
import type { Chapter } from "@/data/chapters";
import { mapTalk } from "@/data/map-talk";
import { CHAPTER_HEIGHT, HEADER_HEIGHT, nodeOffset, nodeY, trailX, keepClear, overlaps, type Box, type MapSize } from "./map-layout";
import { getMessage } from "./quest";
import { seededRandom, shuffle } from "./random";

export interface PlacedSprite extends Box {
  sprite: string;
  flip: boolean;
  /** CSS pixels to drive; the box covers the whole way. */
  drive: number;
  /** Drawn in front of everything else, such as speech bubbles. */
  front: boolean;
  /** Belongs to the main scene of the chapter. */
  main: boolean;
}

/** The companion with the orange beard. He can be tapped, so <Scenery> leaves him to <OrangeBeardNpc>. */
export const COMPANION = "companion";
/** Whoever talks stands this far below the chapter header, so a speech bubble above them stays clear of it. */
const TALK_TOP = HEADER_HEIGHT + 100;

/** The voice message of the chapter, next to its last level. <Scenery> leaves it to <QuestNode>. */
export const QUEST = "quest";
/** With the label below, in CSS pixels. */
export const QUEST_SIZE = { w: 112, h: 94 };

/** Room between two groups. */
const GROUP_GAP = 10;

/** Seeded scenery for one chapter: one landmark, then smaller groups wherever there is room. */
export function sceneryFor(chapter: Chapter, size: MapSize): PlacedSprite[] {
  const index = chapter.number - 1;
  const art = biomeArt(chapter.biome);
  const random = seededRandom(index);
  const isClear = keepClear(index, size);
  const placed: PlacedSprite[] = [];

  const inside = (box: Box) => {
    // Wide screens may cut off trees at the sides, so the world seems to go on.
    const over = size.wide ? (box.right - box.left) * 0.4 : 0;
    return box.left >= -over && box.right <= size.width + over && box.top >= 0 && box.bottom <= CHAPTER_HEIGHT;
  };
  const { water } = art.ground;
  /** Boats need water below, everything else dry ground. */
  const standsWell = (box: Box, floats: boolean) => {
    if (!water) return !floats;
    const middle = Math.floor(Math.ceil(size.width / size.scale) / 2);
    const y = (index * CHAPTER_HEIGHT + box.bottom) / size.scale;
    const [left, right] = [box.left / size.scale - middle, box.right / size.scale - middle];
    for (let x = left; ; x = Math.min(x + 6, right)) {
      for (const up of floats ? [0, 6, 12] : [0, 5]) if (water(Math.round(x), Math.round(y - up)) !== floats) return false;
      if (x >= right) return true;
    }
  };
  const isFree = (box: Box) => inside(box) && isClear(box) && !placed.some((other) => overlaps(box, other, GROUP_GAP));

  /** The sprites of a group that fit here, or null if a required one does not. */
  const tryAt = (cluster: Cluster, x: number, y: number, mirror: boolean, onlyFirst = false): PlacedSprite[] | null => {
    const group: PlacedSprite[] = [];
    let before = true;
    for (const [i, prop] of cluster.props.entries()) {
      const sprite = toSprite(art, prop, x + (mirror ? -prop.x : prop.x) * size.scale, y + prop.y * size.scale, mirror, size);
      const taken = isUnique(prop.sprite) && [...placed, ...group].some((other) => other.sprite === prop.sprite);
      const lowEnough = !(prop.sprite in mapTalk) || sprite.top >= TALK_TOP;
      const fits: boolean = !taken && lowEnough && (before || !prop.attached) && isFree(sprite) && standsWell(sprite, prop.water ?? false);
      before = fits;
      if (fits) group.push(sprite);
      else if (!prop.optional && !(onlyFirst && i > 0)) return null;
    }
    return group;
  };

  /** The free place for a box of this size where `rate` is highest. */
  function bestSpot(w: number, h: number, rate: (left: number, top: number) => number): Box | null {
    // Very narrow phones may need a closer look.
    for (const step of [6, 3]) {
      let best: { score: number; box: Box } | null = null;
      for (let top = TALK_TOP; top + h <= CHAPTER_HEIGHT; top += step) {
        for (let left = step; left + w <= size.width - step; left += step) {
          const score = rate(left, top);
          if (best && score <= best.score) continue;
          const box = { left, top, right: left + w, bottom: top + h };
          if (isFree(box) && standsWell(box, false)) best = { score, box };
        }
      }
      if (best) return best.box;
    }
    return null;
  }

  const still = { drive: 0, front: false, main: false };

  /** Next to the trail, close to a height that is different in every chapter. */
  function companionSpot(): PlacedSprite | null {
    const own = seededRandom(index + 9000);
    const wanted = CHAPTER_HEIGHT * (0.25 + own() * 0.6);
    const [w, h] = [orangeBeard.idle.w * size.scale, orangeBeard.idle.h * size.scale];
    const trailAt = (bottom: number) => trailX(index * CHAPTER_HEIGHT + bottom, size);
    const box = bestSpot(w, h, (left, top) => -Math.abs(top - wanted) - Math.abs(left + w / 2 - trailAt(top + h)) * 2);
    // He looks towards the trail.
    return box && { ...still, ...box, sprite: COMPANION, flip: box.left + w / 2 > trailAt(box.bottom) };
  }

  /** As close to the last level as possible. */
  function questSpot(): PlacedSprite | null {
    const { w, h } = QUEST_SIZE;
    const [x, y] = [trailX(nodeY(chapter.lastLevel), size), nodeOffset(chapter.lastLevel)];
    const box = bestSpot(w, h, (left, top) => -Math.hypot(left + w / 2 - x, (top + h / 2 - y) * 1.5));
    return box && { ...still, ...box, sprite: QUEST, flip: false };
  }

  // First of all, so it always finds its place.
  const quest = getMessage(chapter.number) && questSpot();
  if (quest) placed.push(quest);

  // The next one stands in if a very narrow phone has no room for it.
  for (let turn = 0; turn < art.landmarks.length; turn++) {
    const landmark = art.landmarks[(chapter.round + turn) % art.landmarks.length]!;
    // Every spot is tried; the best one is near the wanted height and keeps most of the group.
    const wanted = index === 0 ? CHAPTER_HEIGHT * 0.35 : CHAPTER_HEIGHT * (0.3 + random() * 0.5);
    const mirrorFirst = random() < 0.5;
    const step = size.wide ? 24 : 12;
    let best: { score: number; group: PlacedSprite[] } | null = null;
    // On very narrow phones only the main building fits.
    for (const onlyFirst of [false, true]) {
      if (best) break;
      for (const mirror of [mirrorFirst, !mirrorFirst]) {
        for (let y = 0; y < CHAPTER_HEIGHT; y += step) {
          for (let x = 0; x < size.width; x += step) {
            const group = tryAt(landmark, x, y, mirror, onlyFirst);
            if (!group) continue;
            const offCentre = Math.abs(x - size.width / 2) / size.width;
            const score = group.length * 60 - Math.abs(y - wanted) - offCentre * 200;
            if (!best || score > best.score) best = { score, group };
          }
        }
      }
    }
    if (!best) continue;
    placed.push(...best.group.map((sprite) => ({ ...sprite, main: true })));
    break;
  }

  const companion = companionSpot();
  if (companion) placed.push(companion);

  // Large groups first, then small ones in what is left.
  const again = art.clusters.filter((cluster) => !cluster.once);
  const rounds = [art.clusters, ...Array.from({ length: size.wide ? 3 : 1 }, () => again), art.fillers];
  for (const clusters of rounds) {
    for (const cluster of shuffle(clusters, random)) {
      let best: PlacedSprite[] | null = null;
      for (let attempt = 0; attempt < (size.wide ? 30 : 60); attempt++) {
        const group = tryAt(cluster, random() * size.width, random() * CHAPTER_HEIGHT, random() < 0.5);
        if (group && group.length > (best?.length ?? 0)) best = group;
      }
      if (best) placed.push(...best);
    }
  }
  return placed.sort((a, b) => Number(a.front) - Number(b.front) || a.bottom - b.bottom);
}

function toSprite(art: BiomeArt, { sprite, drive = 0, attached = false }: Prop, x: number, bottom: number, flip: boolean, { scale }: MapSize): PlacedSprite {
  const sheet = findSheet(art, sprite);
  const w = (sheet.w + drive) * scale;
  const snap = (value: number) => Math.round(value / scale) * scale;
  const left = snap(x - w / 2);
  const top = snap(bottom - sheet.h * scale);
  return { sprite, flip: flip && !sheet.upright, drive: drive * scale, front: attached, main: false, left, top, right: left + w, bottom: top + sheet.h * scale };
}

export interface AirSpot {
  x: number;
  y: number;
  /** For delays and variants. */
  random: number;
}

/** Free spots for things in the air, such as clouds and stars. */
export function airSpots(chapter: number, size: MapSize, count: number, w: number, h: number, avoid: Box[] = []): AirSpot[] {
  const random = seededRandom(chapter + 5000);
  const isClear = keepClear(chapter, size);
  const spots: AirSpot[] = [];
  for (let attempt = 0; attempt < count * 12 && spots.length < count; attempt++) {
    const x = random() * (size.width - w);
    const y = random() * (CHAPTER_HEIGHT - h);
    const box = { left: x, right: x + w, top: y, bottom: y + h };
    if (isClear(box) && !avoid.some((other) => overlaps(box, other))) spots.push({ x, y, random: random() });
  }
  return spots;
}
