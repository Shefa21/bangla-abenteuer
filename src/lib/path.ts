import { TOTAL_LEVELS, isReviewLevel } from "@/data/course";
import { levels } from "@/data/levels";
import type { Item, Level } from "@/data/types";
import { seededRandom, shuffle } from "./random";

export const XP_PER_LEVEL = 10;

export type Completed = Readonly<Record<number, string>>;

/**
 * open: can be played now · replay: already completed · locked: earlier levels first
 * placeholder: no content yet
 */
export type Access = "open" | "replay" | "locked" | "placeholder";

const levelByNumber = new Map(levels.map((level) => [level.number, level]));

export function hasContent(number: number): boolean {
  return levelByNumber.has(number) || isReviewLevel(number);
}

export function countCompleted(completed: Completed): number {
  return Object.keys(completed).length;
}

/** The first level that is not completed yet; TOTAL_LEVELS + 1 when all are done. */
export function currentLevel(completed: Completed): number {
  let number = 1;
  while (number <= TOTAL_LEVELS && completed[number]) number++;
  return number;
}

/** Any number of levels can be done in one day, as long as they are done in order. */
export function getAccess(number: number, completed: Completed): Access {
  if (completed[number]) return hasContent(number) ? "replay" : "placeholder";
  if (number !== currentLevel(completed)) return "locked";
  return hasContent(number) ? "open" : "placeholder";
}

/** Levels Marvin has completed before the given one. */
export function learnedLevels(completed: Completed, before = Infinity): Level[] {
  return levels.filter((level) => level.number < before && completed[level.number]);
}

/** The written level, or a generated review level. Null for placeholders. */
export function getLevel(number: number, completed: Completed): Level | null {
  const written = levelByNumber.get(number);
  if (written) return written;
  if (!isReviewLevel(number)) return null;

  const learned = learnedLevels(completed, number);
  const random = seededRandom(number);
  const pick = (items: Item[], count: number) => shuffle(items, random).slice(0, count);
  const words = pick(learned.flatMap((level) => level.words), 3);
  const phrases = pick(learned.flatMap((level) => level.phrases), 2);
  const [sentence] = pick(learned.map((level) => level.sentence), 1);
  return sentence ? { number, title: "Weißt du noch?", words, phrases, sentence } : null;
}

export function levelTitle(number: number): string | null {
  return levelByNumber.get(number)?.title ?? (isReviewLevel(number) ? "Weißt du noch?" : null);
}
