import type { Level } from "../data/types.ts";

/** Stands for the learner's own name in the level data. */
export const NAME = "{name}";
export const MAX_NAME_LENGTH = 20;

/** Keeps letters, spaces, hyphens and apostrophes, so a name can never break an exercise. */
export function cleanName(text: string): string {
  return text
    .normalize("NFC")
    .replace(/[^\p{L}\p{M} '’-]/gu, "")
    .replace(/ +/g, " ")
    .trim()
    .slice(0, MAX_NAME_LENGTH)
    .trim();
}

/** The levels with the learner's name filled in. */
export function withName(levels: readonly Level[], name: string): Level[] {
  // "Anna Lena" counts as one word, so exercises never take it apart.
  const word = name.replaceAll(" ", "\u00a0");
  return JSON.parse(JSON.stringify(levels), (_, value: unknown) =>
    typeof value === "string" ? value.replaceAll(NAME, word) : value,
  ) as Level[];
}
