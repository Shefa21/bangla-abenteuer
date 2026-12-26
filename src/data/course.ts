/** The shape of the course. Kept free of imports so scripts can use it too. */
export const TOTAL_LEVELS = 365;
export const LEVELS_PER_CHAPTER = 5;

/** From level 31, every 7th level (35, 42, ...) reviews items already learned. */
export function isReviewLevel(number: number): boolean {
  return number > 30 && number % 7 === 0;
}
