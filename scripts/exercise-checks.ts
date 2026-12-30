import assert from "node:assert/strict";
import { levels as rawLevels } from "../src/data/levels.ts";
import type { Level, Spoken } from "../src/data/types.ts";
import { isAmbiguous, materialFor, type Exercise, type Material } from "../src/lib/exercises.ts";
import { withName } from "../src/lib/personal.ts";
import { seededRandom } from "../src/lib/random.ts";
import { cleanText, wordsOf } from "../src/lib/text.ts";
import { itemsOf } from "./lib.ts";

/** Shared by the tests of the exercises. They are in several files, so that they run side by side. */
const SEEDS = 150;
/** Two words, because that is the hardest kind of name for the exercises. */
export const levels = withName(rawLevels, "Anna Lena");
export const everything = new Map<string, Spoken>(levels.flatMap(itemsOf).map((item) => [item.id, item]));

/** What the learner has seen, worked out once for every material. */
const seenIn = new WeakMap<Material, Set<string>>();

function seenOf(material: Material): Set<string> {
  let seen = seenIn.get(material);
  if (!seen) seenIn.set(material, (seen = new Set([...material.known, ...material.dialogue].map((item) => item.id))));
  return seen;
}

/** Everything that must be true for a single exercise. */
export function check(exercise: Exercise, material: Material, name: string) {
  const seen = seenOf(material);
  assert.ok(seen.has(exercise.item.id), `${name}: asks about something new`);
  if (exercise.type === "pairs") {
    assert.ok(exercise.items.length >= 3, `${name}: too few pairs`);
    assert.deepEqual(exercise.items.map((item) => item.id).sort(), exercise.german.map((item) => item.id).sort());
    exercise.items.forEach((a, i) => {
      assert.ok(seen.has(a.id), `${name}: ${a.id} is new`);
      exercise.items.slice(i + 1).forEach((b) => assert.ok(!isAmbiguous(a, b), `${name}: ${a.id} and ${b.id} can be confused`));
    });
    return;
  }
  if (exercise.type === "order") {
    const [answer] = exercise.answers;
    assert.ok(exercise.tiles.length >= 4, `${name}: too easy`);
    for (const order of exercise.answers) {
      assert.equal(order.length, answer!.length);
      const tiles: string[] = [...exercise.tiles];
      for (const tile of order) {
        assert.ok(tiles.includes(tile), `${name}: "${tile}" is missing`);
        tiles.splice(tiles.indexOf(tile), 1);
      }
      assert.notDeepEqual(exercise.tiles.slice(0, order.length), order, `${name}: already solved`);
    }
    return;
  }
  if (exercise.type === "speak") return;

  assert.ok(exercise.options.length >= 3, `${name}: too few answers`);
  assert.equal(exercise.options.filter((option) => option.correct).length, 1, `${name}: not exactly one right answer`);
  const texts = exercise.options.map((option) => cleanText(option.text).toLowerCase());
  assert.equal(new Set(texts).size, texts.length, `${name}: the same answer twice`);
  const right = everything.get(exercise.options.find((option) => option.correct)!.id)!;
  for (const option of exercise.options) {
    assert.ok(seen.has(option.id), `${name}: answer ${option.id} is new`);
    if (!option.correct) assert.ok(!isAmbiguous(right, everything.get(option.id)!), `${name}: ${option.id} could be right too`);
  }
  if (exercise.type === "gap") {
    assert.equal(wordsOf(right.bangla)[0], wordsOf(exercise.item.bangla)[exercise.gap], `${name}: wrong word for the gap`);
  } else {
    assert.equal(right.id, exercise.item.id);
  }
  if (exercise.type === "reply") {
    assert.notEqual(exercise.prompt.speaker, exercise.item.speaker);
    assert.ok(exercise.options.every((option) => !/[.!]$/.test(option.text)), `${name}: the punctuation gives the answer away`);
  }
}

export function forEveryRound(audible: boolean, run: (level: Level, round: number, material: Material, name: string) => void) {
  for (const level of levels) {
    for (const round of [0, 1, 2]) {
      for (let seed = 0; seed < SEEDS; seed++) {
        const material = materialFor(level, round, levels, () => audible, seededRandom(seed * 97 + level.number));
        run(level, round, material, `level ${level.number}, round ${round + 1}, seed ${seed}`);
      }
    }
  }
}

export function checkNeighbours(exercises: Exercise[], name: string) {
  exercises.slice(1).forEach((exercise, i) => assert.notEqual(exercise.type, exercises[i]!.type, `${name}: ${exercise.type} twice in a row`));
}
