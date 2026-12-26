import type { Item, Level } from "../data/types.ts";
import { buildExercise, type Exercise, type ExerciseType, type Material } from "./exercises.ts";
import { starCount, type Stars } from "./path.ts";
import { shuffle } from "./random.ts";
import { cleanText, plainPhonetic } from "./text.ts";

export interface Entry {
  item: Item;
  /** Number of the level that teaches it. */
  level: number;
  kind: "word" | "phrase";
}

/** Everything the learner has seen so far. Each finished round of a level adds its part. */
export function learnedEntries(levels: readonly Level[], stars: Stars): Entry[] {
  return levels.flatMap((level) => {
    if (level.kind !== "teach") return [];
    const rounds = [level.words, level.phrases, level.sentences].slice(0, starCount(level.number, stars));
    return rounds.flatMap((items, round) => items.map((item): Entry => ({ item, level: level.number, kind: round === 0 ? "word" : "phrase" })));
  });
}

/** Only letters, so "dhonnobad" finds "dhon-no-bad". */
const letters = (text: string) => cleanText(text).toLowerCase().replace(/[-\s\u00a0]/g, "");

/** Finds entries by phonetics, Bangla script or German. */
export function searchEntries(entries: readonly Entry[], query: string): Entry[] {
  const wanted = letters(query);
  if (!wanted) return [...entries];
  return entries.filter(({ item }) => [plainPhonetic(item.germanPhonetic), item.bangla, item.german].some((text) => letters(text).includes(wanted)));
}

const types: ExerciseType[] = ["meaning", "phonetic", "listen", "order"];

/** One exercise for every word, never the same type twice in a row if it can be avoided. */
export function createPractice(items: readonly Item[], material: Material): Exercise[] {
  const exercises: Exercise[] = [];
  for (const item of items) {
    const last = exercises.at(-1)?.type;
    const order = shuffle(types, material.random).sort((a, b) => Number(a === last) - Number(b === last));
    for (const type of order) {
      const exercise = buildExercise(type, item, material);
      if (!exercise) continue;
      exercises.push(exercise);
      break;
    }
  }
  return exercises;
}

export function practiceMaterial(words: Item[], known: Item[], isAudible: Material["isAudible"], random: () => number): Material {
  return { words, phrases: [], sentences: [], dialogue: [], known, isAudible, random };
}
