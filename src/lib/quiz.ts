import { levels } from "@/data/levels";
import type { Item, Level } from "@/data/types";
import { shuffle } from "./random";

export interface QuizOption {
  text: string;
  correct: boolean;
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-zäöüß ]/g, "").trim();
}

/**
 * "What does this mean?" with three German answers. Wrong answers come from
 * other phrases and sentences, those already learned first. Anything with the
 * same German or Bangla text is skipped, so exactly one answer is correct.
 */
export function createQuiz(level: Level, learned: Level[], random: () => number): QuizOption[] {
  const answer = level.sentence;
  const longItems = (list: Level[]) => list.flatMap((entry) => [entry.sentence, ...entry.phrases]);
  const candidates: Item[] = [
    ...shuffle(longItems([level, ...learned]), random),
    ...shuffle(longItems(levels), random),
  ];

  const used = new Set([normalize(answer.german)]);
  const wrong: string[] = [];
  for (const item of candidates) {
    if (wrong.length === 2) break;
    const key = normalize(item.german);
    if (used.has(key) || item.bangla === answer.bangla) continue;
    used.add(key);
    wrong.push(item.german);
  }

  return shuffle(
    [{ text: answer.german, correct: true }, ...wrong.map((text) => ({ text, correct: false }))],
    random,
  );
}
