/** The shape of the course. Kept free of imports so scripts can use it too. */
export const TOTAL_LEVELS = 365;
export const LEVELS_PER_CHAPTER = 5;

/** From day 31, every 7th day (35, 42, ...) reviews items already learned. */
export function isReviewDay(day: number): boolean {
  return day > 30 && day % 7 === 0;
}
