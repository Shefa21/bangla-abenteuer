import { ROUNDS_PER_LEVEL, TOTAL_LEVELS, XP_PER_QUEST, XP_PER_STAR, isBossLevel } from "../data/course.ts";
import { levels } from "../data/levels.ts";
import type { Level } from "../data/types.ts";

/** Level number -> the local date of every star, in the order of the rounds. */
export type Stars = Readonly<Record<number, readonly string[]>>;

/**
 * open: can be played now · replay: already done · locked: something else comes first
 * placeholder: no content yet
 */
export type Access = "open" | "replay" | "locked" | "placeholder";

const levelByNumber = new Map(levels.map((level) => [level.number, level]));

/** The written level, or null for placeholders. */
export function getLevel(number: number): Level | null {
  return levelByNumber.get(number) ?? null;
}

/** Stars of one level, 0-3. Also the index of its next round. */
export function starCount(number: number, stars: Stars): number {
  return stars[number]?.length ?? 0;
}

export function totalStars(stars: Stars): number {
  return Object.values(stars).reduce((sum, dates) => sum + dates.length, 0);
}

/** Every star and every voice message brings some. */
export function totalXp({ stars, quests }: { stars: Stars; quests: readonly number[] }): number {
  return totalStars(stars) * XP_PER_STAR + quests.length * XP_PER_QUEST;
}

export function isCompleted(number: number, stars: Stars): boolean {
  return starCount(number, stars) >= ROUNDS_PER_LEVEL;
}

/** The first level without all its stars; TOTAL_LEVELS + 1 when everything is done. */
export function currentLevel(stars: Stars): number {
  let number = 1;
  while (number <= TOTAL_LEVELS && isCompleted(number, stars)) number++;
  return number;
}

/** Levels are done in order, but any number of them in one day. */
export function getAccess(number: number, stars: Stars): Access {
  const current = currentLevel(stars);
  if (!Number.isInteger(number) || number < 1 || number > TOTAL_LEVELS || number > current) return "locked";
  if (!levelByNumber.has(number)) return "placeholder";
  return number === current ? "open" : "replay";
}

/** `round` counts from 0. */
export function getRoundAccess(number: number, round: number, stars: Stars): Access {
  const access = getAccess(number, stars);
  if (access !== "open" && access !== "replay") return access;
  if (!Number.isInteger(round) || round < 0 || round >= ROUNDS_PER_LEVEL) return "locked";
  const done = starCount(number, stars);
  return round < done ? "replay" : round === done ? "open" : "locked";
}

export interface RoundInfo {
  title: string;
  text: string;
}

const teachingRounds = (words: number): RoundInfo[] => [
  { title: "Wörter", text: `${words} neue Wörter` },
  { title: "Phrasen", text: "4 kurze Phrasen" },
  { title: "Im Gespräch", text: "3 Sätze und ein Gespräch" },
];

const bossRounds: RoundInfo[] = [
  { title: "Wörter-Mix", text: "Alle Wörter aus dem Kapitel" },
  { title: "Phrasen-Mix", text: "Phrasen und Sätze gemischt" },
  { title: "Das große Gespräch", text: "Alles, was du jetzt kannst" },
];

export function getRounds(number: number): RoundInfo[] {
  const level = getLevel(number);
  return level?.kind === "teach" ? teachingRounds(level.words.length) : bossRounds;
}
