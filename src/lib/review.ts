import { addDays, isDateKey } from "./date.ts";
import { shuffle } from "./random.ts";

/** Days until a word comes back. Every right answer moves it one step further, a wrong one back to the start. */
const INTERVALS = [1, 3, 7, 14, 30];
const MASTERED_STEP = 3;

export interface Review {
  /** Position in INTERVALS. */
  step: number;
  /** Local date (YYYY-MM-DD) from which on the word should be practised again. */
  due: string;
}

export type Reviews = Readonly<Record<string, Review>>;

export function isReview(value: unknown): value is Review {
  if (typeof value !== "object" || value === null || !("step" in value) || !("due" in value)) return false;
  return Number.isInteger(value.step) && INTERVALS[value.step as number] !== undefined && isDateKey(value.due);
}

export function reviewed(before: Review | undefined, right: boolean, today: string): Review {
  // Practising more than needed is fine, but does not make a word older than it is.
  if (right && before && before.due > today) return before;
  const step = right ? Math.min((before?.step ?? 0) + 1, INTERVALS.length - 1) : 0;
  return { step, due: addDays(today, INTERVALS[step]!) };
}

/** Of two devices, the review that was practised last counts, and on the same day the more careful one. */
export function laterReview(a: Review, b: Review): Review {
  const practised = ({ step, due }: Review) => addDays(due, -INTERVALS[step]!);
  if (practised(a) !== practised(b)) return practised(a) > practised(b) ? a : b;
  return a.step <= b.step ? a : b;
}

export type WordStatus = "new" | "learning" | "mastered";

export function statusOf(review: Review | undefined): WordStatus {
  if (!review) return "new";
  return review.step >= MASTERED_STEP ? "mastered" : "learning";
}

/** Never practised, or its day has come. */
export function isDue(review: Review | undefined, today: string): boolean {
  return !review || review.due <= today;
}

/** What to practise next: first what is due, the longest waiting first, then new words, then the rest. */
export function pickForPractice<T extends { id: string }>(items: readonly T[], reviews: Reviews, today: string, count: number, random: () => number): T[] {
  const rank = ({ id }: T) => (!reviews[id] ? 1 : isDue(reviews[id], today) ? 0 : 2);
  const due = ({ id }: T) => reviews[id]?.due ?? "";
  return shuffle(items, random)
    .sort((a, b) => rank(a) - rank(b) || due(a).localeCompare(due(b)))
    .slice(0, count);
}
