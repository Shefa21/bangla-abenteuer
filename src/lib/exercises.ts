import { LEVELS_PER_CHAPTER } from "../data/course.ts";
import type { BossLevel, DialogueLine, Item, Level, Spoken, TeachingLevel } from "../data/types.ts";
import { shuffle } from "./random.ts";
import { plainPhonetic, sensesOf, syllablesOf, wordsOf } from "./text.ts";

export type ExerciseType = "meaning" | "phonetic" | "pairs" | "order" | "gap" | "listen" | "reply" | "speak";

export interface Option {
  id: string;
  text: string;
  correct: boolean;
}

interface Base {
  /** What the exercise is about; its audio and translation are shown with the answer. */
  item: Spoken;
}

export interface ChoiceExercise extends Base {
  type: "meaning" | "phonetic" | "listen";
  options: Option[];
}

export interface GapExercise extends Base {
  type: "gap";
  /** The phonetic words of the phrase; the one at `gap` is hidden. */
  words: readonly string[];
  gap: number;
  options: Option[];
}

export interface ReplyExercise extends Base {
  type: "reply";
  item: DialogueLine;
  prompt: DialogueLine;
  options: Option[];
}

export interface PairsExercise extends Base {
  type: "pairs";
  items: Spoken[];
  /** The same items, in the order of the German column. */
  german: Spoken[];
}

export interface OrderExercise extends Base {
  type: "order";
  unit: "syllable" | "word";
  /** For short items there are more tiles than places. */
  tiles: string[];
  /** Every accepted order; all have the same length. */
  answers: string[][];
}

/** Listen, record yourself, and compare. The learner judges it, so it can never be wrong. */
export interface SpeakExercise extends Base {
  type: "speak";
}

export type Exercise = ChoiceExercise | GapExercise | ReplyExercise | PairsExercise | OrderExercise | SpeakExercise;

/** Everything exercises are made from: only what the learner has already seen. */
export interface Material {
  words: Item[];
  phrases: Item[];
  sentences: Item[];
  dialogue: DialogueLine[];
  /** Everything learned so far, for wrong answers. */
  known: Item[];
  isAudible: (item: Spoken) => boolean;
  random: () => number;
}

const MAX_ORDER_WORDS = 5;

function idsSimilar(a: Spoken): readonly string[] {
  return (a as Partial<Item>).similar ?? [];
}

/** Whether one could be mistaken for a right answer to the other. */
export function isAmbiguous(a: Spoken, b: Spoken): boolean {
  if (a.id === b.id || idsSimilar(a).includes(b.id) || idsSimilar(b).includes(a.id)) return true;
  // "Mir geht es gut" and "Mir geht es gut, und dir?" share too much to be told apart fairly.
  const [first, second] = [wordsOf(a.bangla), wordsOf(b.bangla)];
  const shared = new Set(first.filter((word) => second.includes(word))).size;
  if (shared * 2 > Math.min(new Set(first).size, new Set(second).size)) return true;
  if (plainPhonetic(a.germanPhonetic) === plainPhonetic(b.germanPhonetic)) return true;
  const senses = sensesOf(b.german);
  return sensesOf(a.german).some((sense) => senses.includes(sense));
}

/** Takes items in order, as long as none can be confused with the ones already taken. */
function pickDistinct<T extends Spoken>(start: T[], candidates: readonly T[], count: number): T[] {
  const picked = [...start];
  for (const candidate of candidates) {
    if (picked.length === count) break;
    if (!picked.some((other) => isAmbiguous(candidate, other))) picked.push(candidate);
  }
  return picked;
}

const lengthOf = (item: Spoken) => wordsOf(item.bangla).length;

/** Items to choose from as wrong answers: of similar length, so the answer does not stand out. */
function rivals(item: Spoken, material: Material): Spoken[] {
  const length = lengthOf(item);
  const pool: Spoken[] = material.known.filter((other) => (lengthOf(other) === 1) === (length === 1));
  if (material.dialogue.some((line) => line.id === item.id)) pool.push(...material.dialogue);
  const byDifference: Spoken[][] = [];
  for (const other of shuffle(pool, material.random)) (byDifference[Math.floor(Math.abs(lengthOf(other) - length) / 2)] ??= []).push(other);
  return byDifference.flat();
}

function options(item: Spoken, others: Spoken[], text: (item: Spoken) => string, random: () => number): Option[] {
  return shuffle(
    [item, ...others].map((entry) => ({ id: entry.id, text: text(entry), correct: entry === item })),
    random,
  );
}

function choice(type: ChoiceExercise["type"], item: Spoken, material: Material): ChoiceExercise | null {
  const count = lengthOf(item) === 1 ? 4 : 3;
  const [, ...others] = pickDistinct([item], rivals(item, material), count);
  if (others.length < 2) return null;
  return {
    type,
    item,
    options: options(item, others, (entry) => (type === "meaning" ? entry.german : entry.germanPhonetic), material.random),
  };
}

function gap(item: Spoken, material: Material): GapExercise | null {
  const bangla = wordsOf(item.bangla);
  const words = wordsOf(item.germanPhonetic);
  if (words.length < 2 || words.length !== bangla.length) return null;
  const vocabulary = material.known.filter((entry) => lengthOf(entry) === 1);
  const places = shuffle([...bangla.keys()], material.random);
  for (const place of places) {
    const word = vocabulary.find((entry) => wordsOf(entry.bangla)[0] === bangla[place]);
    if (!word) continue;
    // Words that are already in the phrase would be confusing answers.
    const candidates = shuffle(vocabulary, material.random).filter((entry) => !bangla.includes(wordsOf(entry.bangla)[0]!));
    const [, ...others] = pickDistinct([word], candidates, 3);
    if (others.length < 2) continue;
    return { type: "gap", item, words, gap: place, options: options(word, others, (entry) => entry.germanPhonetic, material.random) };
  }
  return null;
}

/** Shuffles until the tiles do not already show an answer. */
function mix(tiles: string[], answers: string[][], random: () => number): string[] {
  for (let attempt = 0; attempt < 20; attempt++) {
    const mixed = shuffle(tiles, random);
    if (!answers.some((answer) => answer.every((tile, index) => tile === mixed[index]))) return mixed;
  }
  return [...tiles].reverse();
}

function order(item: Spoken, material: Material): OrderExercise | null {
  const bangla = wordsOf(item.bangla);
  const words = wordsOf(item.germanPhonetic);
  const unit = words.length === 1 ? "syllable" : "word";
  const parts = unit === "syllable" ? syllablesOf(item.germanPhonetic) : words;
  if (parts.length < 2 || parts.length > MAX_ORDER_WORDS) return null;

  const answers = [parts];
  if (unit === "word") {
    if (words.length !== bangla.length) return null;
    const phoneticOf = new Map(bangla.map((word, index) => [word, words[index]!]));
    for (const other of (item as Partial<Item>).alsoCorrect ?? []) answers.push(wordsOf(other).map((word) => phoneticOf.get(word)!));
  }

  const extras: string[] = [];
  if (parts.length <= 3) {
    // So few tiles would be too easy, and in short phrases many orders are right. Extra ones force a choice.
    const single = material.known.filter((entry) => lengthOf(entry) === 1);
    const used = new Set(parts.map(plainPhonetic));
    for (const entry of shuffle(single, material.random)) {
      if (extras.length === 2) break;
      const [candidate] = shuffle(unit === "syllable" ? syllablesOf(entry.germanPhonetic) : wordsOf(entry.germanPhonetic), material.random);
      if (!candidate || used.has(plainPhonetic(candidate)) || isAmbiguous(entry, item)) continue;
      used.add(plainPhonetic(candidate));
      extras.push(candidate);
    }
  }
  // The stress marks would give away which syllable comes first.
  const tidy = (text: string) => (unit === "syllable" ? text.replaceAll("**", "") : text);
  const tidyAnswers = answers.map((answer) => answer.map(tidy));
  return { type: "order", item, unit, tiles: mix([...parts, ...extras].map(tidy), tidyAnswers, material.random), answers: tidyAnswers };
}

/** Takes the partners from the front of the pool. */
function pairs(item: Spoken, pool: Spoken[], material: Material): PairsExercise | null {
  const items = pickDistinct([item], pool, lengthOf(item) === 1 ? 4 : 3);
  if (items.length < 3) return null;
  return { type: "pairs", item, items: shuffle(items, material.random), german: shuffle(items, material.random) };
}

/** Items have no full stop, dialogue lines do. That must not give the answer away. */
const replyText = (entry: Spoken) => entry.germanPhonetic.replace(/[.!]$/, "");

function reply(item: Spoken, material: Material): ReplyExercise | null {
  const index = material.dialogue.findIndex((line) => line.id === item.id);
  const line = material.dialogue[index];
  const prompt = material.dialogue[index - 1];
  if (!line?.wrongReplies || !prompt) return null;
  const others = line.wrongReplies.map((id) => material.known.find((entry) => entry.id === id));
  if (others.some((entry) => !entry)) return null;
  return { type: "reply", item: line, prompt, options: options(line, others as Item[], replyText, material.random) };
}

/** What a round is about. Every pool is used for the types that make sense for it. */
interface Plan {
  count: number;
  /** These come in every round, if they are possible. */
  always: ExerciseType[];
  /** The rest is filled up with these. */
  fill: ExerciseType[];
  pools: Partial<Record<ExerciseType, Spoken[]>>;
}

function planFor(round: number, boss: boolean, material: Material): Plan {
  const { words, phrases, sentences, dialogue } = material;
  // A seventh word, a number or a colour, gets one more exercise, so every word comes up.
  const count = boss ? 8 : round === 0 ? Math.max(5, words.length - 1) : 5;
  const all = (pool: Spoken[]) => ({ meaning: pool, phonetic: pool, listen: pool, pairs: pool, order: pool, gap: pool });
  if (round === 0) {
    return { count, always: ["pairs", "meaning", "phonetic", "order", "speak"], fill: ["listen", "meaning", "phonetic", "pairs", "order"], pools: { ...all(words), speak: words } };
  }
  if (round === 1) {
    const pool = boss ? [...phrases, ...sentences] : phrases;
    return { count, always: ["gap", "order", "meaning", "pairs", "speak"], fill: ["listen", "phonetic", "gap", "order", "meaning"], pools: { ...all(pool), pairs: phrases, speak: pool } };
  }
  const talk = boss ? dialogue : sentences;
  const replies = dialogue.filter((line) => line.wrongReplies);
  return {
    count,
    always: boss ? ["reply", "reply", "reply", "gap", "order", "meaning", "speak"] : ["reply", "reply", "gap", "order", "speak"],
    fill: ["listen", "meaning", "phonetic", "gap", "order"],
    // Taking apart lines of several sentences makes no sense, so order stays with the sentences.
    pools: { ...all(talk), pairs: [], order: sentences, gap: [...sentences], reply: replies, speak: sentences },
  };
}

/** Puts the types in an order where the same one never comes twice in a row. */
function arrange(types: ExerciseType[], random: () => number): ExerciseType[] {
  const left = new Map<ExerciseType, number>();
  for (const type of types) left.set(type, (left.get(type) ?? 0) + 1);
  const result: ExerciseType[] = [];
  while (result.length < types.length) {
    const open = shuffle([...left].filter(([type, count]) => count > 0 && type !== result.at(-1)), random).sort((a, b) => b[1] - a[1]);
    // The most frequent type must not pile up at the end; otherwise any type may come next.
    const remaining = types.length - result.length;
    const urgent = open.find(([, count]) => count * 2 > remaining);
    const next = (urgent ?? open[Math.floor(random() * open.length)])?.[0];
    if (!next) break;
    left.set(next, left.get(next)! - 1);
    result.push(next);
  }
  return result;
}

export function buildExercise(type: ExerciseType, item: Spoken, material: Material, partners: Spoken[] = []): Exercise | null {
  switch (type) {
    case "meaning":
    case "phonetic":
      return choice(type, item, material);
    case "listen":
      return material.isAudible(item) ? choice(type, item, material) : null;
    case "gap":
      return gap(item, material);
    case "order":
      return order(item, material);
    case "pairs":
      return pairs(item, partners, material);
    case "reply":
      return reply(item, material);
    case "speak":
      // Without something to listen to there is nothing to compare with.
      return material.isAudible(item) ? { type: "speak", item } : null;
  }
}

export function createExercises(round: number, boss: boolean, material: Material): Exercise[] {
  const { random } = material;
  const plan = planFor(round, boss, material);
  const seen = new Map<string, number>();
  const made: Exercise[] = [];

  const add = (type: ExerciseType): boolean => {
    const pool = plan.pools[type] ?? [];
    // First what has not come up yet, and never the same item twice for one type.
    const candidates = shuffle(pool, random)
      .filter((item) => !made.some((exercise) => exercise.type === type && exercise.item.id === item.id))
      .sort((a, b) => (seen.get(a.id) ?? 0) - (seen.get(b.id) ?? 0));
    for (const item of candidates) {
      const exercise = buildExercise(type, item, material, candidates);
      if (!exercise) continue;
      made.push(exercise);
      for (const used of exercise.type === "pairs" ? exercise.items : [exercise.item]) seen.set(used.id, (seen.get(used.id) ?? 0) + 1);
      return true;
    }
    return false;
  };

  for (const type of plan.always) if (made.length < plan.count) add(type);
  const fill = [...plan.fill];
  const limit = Math.ceil(plan.count / 2);
  while (made.length < plan.count && fill.length > 0) {
    const type = fill.shift()!;
    if (made.filter((exercise) => exercise.type === type).length < limit && add(type)) fill.push(type);
  }

  const queues = new Map<ExerciseType, Exercise[]>();
  for (const exercise of made) queues.set(exercise.type, [...(queues.get(exercise.type) ?? []), exercise]);
  return arrange(made.map((exercise) => exercise.type), random).map((type) => queues.get(type)!.shift()!);
}

/** A different exercise about the same item, for retries and when there is no sound. */
export function replaceExercise(exercise: Exercise, avoid: readonly (ExerciseType | undefined)[], material: Material): Exercise {
  const single = lengthOf(exercise.item) === 1;
  const partners = shuffle(material.known, material.random).filter((other) => (lengthOf(other) === 1) === single);
  for (const type of ["meaning", "phonetic", "order", "gap", "pairs"] as const) {
    if (avoid.includes(type)) continue;
    // Lines of a dialogue can hold several sentences, so they are not taken apart.
    if ((type === "order" || type === "gap") && !("register" in exercise.item)) continue;
    const other = buildExercise(type, exercise.item, material, partners);
    if (other) return other;
  }
  return exercise;
}

function itemsOf(level: Level): Item[] {
  return level.kind === "teach" ? [...level.words, ...level.phrases, ...level.sentences] : [];
}

/** Collects what the learner knows in this round. `round` counts from 0. */
export function materialFor(
  level: Level,
  round: number,
  levels: readonly Level[],
  isAudible: Material["isAudible"],
  random: () => number,
): Material {
  const earlier = levels.filter((other) => other.number < level.number);
  const known = earlier.flatMap(itemsOf);
  if (level.kind === "boss") return bossMaterial(level, earlier, known, isAudible, random);
  const { words } = level;
  const phrases = round >= 1 ? level.phrases : [];
  const sentences = round >= 2 ? level.sentences : [];
  const dialogue = round >= 2 ? level.dialogue.lines : [];
  // The new things come first in the lists, so they are picked first as wrong answers.
  return { words, phrases, sentences, dialogue, known: [...words, ...phrases, ...sentences, ...known], isAudible, random };
}

function bossMaterial(level: BossLevel, earlier: Level[], known: Item[], isAudible: Material["isAudible"], random: () => number): Material {
  const chapter = earlier.filter((other): other is TeachingLevel => other.kind === "teach" && other.number > level.number - LEVELS_PER_CHAPTER);
  return {
    words: chapter.flatMap((other) => other.words),
    phrases: chapter.flatMap((other) => other.phrases),
    sentences: chapter.flatMap((other) => other.sentences),
    dialogue: level.dialogue.lines,
    known,
    isAudible,
    random,
  };
}
