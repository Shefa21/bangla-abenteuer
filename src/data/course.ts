/** The shape of the course. Kept free of imports so scripts can use it too. */
export const TOTAL_LEVELS = 100;
export const LEVELS_PER_CHAPTER = 5;
export const ROUNDS_PER_LEVEL = 3;
export const XP_PER_STAR = 10;
export const XP_PER_QUEST = 20;

/** The last level of every chapter. */
export function isBossLevel(number: number): boolean {
  return number % LEVELS_PER_CHAPTER === 0;
}
