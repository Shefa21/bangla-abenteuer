import { companionLines } from "../data/companion.ts";
import type { Streak } from "./streak.ts";

/** Something about the learner's own days. */
function greeting({ current, doneToday }: Pick<Streak, "current" | "doneToday">): string {
  if (!doneToday) return current > 0 ? `Schon ${days(current)}! Eine Runde, und es geht weiter.` : "Schön, dich zu sehen! Lust auf eine kleine Runde?";
  return current > 1 ? `${days(current)} in Folge! Das kann sich sehen lassen.` : "Heute hast du schon geübt. Stark!";
}

const days = (count: number) => (count === 1 ? "1 Tag" : `${count} Tage`);

/**
 * The line for a tap. The first one is about the learner, then the others take turns.
 * `day` makes them start somewhere else every day.
 */
export function companionLine(tap: number, day: number, streak: Pick<Streak, "current" | "doneToday">): string {
  const round = companionLines.length + 1;
  const turn = tap % round;
  return turn === 0 ? greeting(streak) : companionLines[(turn - 1 + day * 5) % companionLines.length]!;
}
