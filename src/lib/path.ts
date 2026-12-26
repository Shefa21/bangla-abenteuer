import { TOTAL_LEVELS, isReviewDay } from "@/data/course";
import { levels } from "@/data/levels";
import type { Item, Level } from "@/data/types";
import { seededRandom, shuffle } from "./random";

export const XP_PER_LEVEL = 10;

export type Completed = Readonly<Record<number, string>>;

/**
 * open: can be played now · replay: already completed · locked: earlier levels first
 * limit: today's new levels are used up · placeholder: no content yet
 */
export type Access = "open" | "replay" | "locked" | "limit" | "placeholder";

const levelByDay = new Map(levels.map((level) => [level.day, level]));

export function hasContent(day: number): boolean {
  return levelByDay.has(day) || isReviewDay(day);
}

export function countCompleted(completed: Completed): number {
  return Object.keys(completed).length;
}

/** The first level that is not completed yet; TOTAL_LEVELS + 1 when all are done. */
export function currentDay(completed: Completed): number {
  let day = 1;
  while (day <= TOTAL_LEVELS && completed[day]) day++;
  return day;
}

/** `limit` is the number of new levels per day; 0 means no limit. */
export function getAccess(day: number, completed: Completed, today: string, limit: number): Access {
  if (completed[day]) return hasContent(day) ? "replay" : "placeholder";
  if (day !== currentDay(completed)) return "locked";
  if (!hasContent(day)) return "placeholder";
  const doneToday = Object.values(completed).filter((date) => date === today).length;
  return limit > 0 && doneToday >= limit ? "limit" : "open";
}

/** Levels Marvin has completed before the given day. */
export function learnedLevels(completed: Completed, beforeDay = Infinity): Level[] {
  return levels.filter((level) => level.day < beforeDay && completed[level.day]);
}

/** The written level, or a generated review level. Null for placeholders. */
export function getLevel(day: number, completed: Completed): Level | null {
  const written = levelByDay.get(day);
  if (written) return written;
  if (!isReviewDay(day)) return null;

  const learned = learnedLevels(completed, day);
  const random = seededRandom(day);
  const pick = (items: Item[], count: number) => shuffle(items, random).slice(0, count);
  const words = pick(learned.flatMap((level) => level.words), 3);
  const phrases = pick(learned.flatMap((level) => level.phrases), 2);
  const [sentence] = pick(learned.map((level) => level.sentence), 1);
  return sentence ? { day, title: "Weißt du noch?", words, phrases, sentence } : null;
}

export function levelTitle(day: number): string | null {
  return levelByDay.get(day)?.title ?? (isReviewDay(day) ? "Weißt du noch?" : null);
}
