import assert from "node:assert/strict";
import { test } from "node:test";
import { isBossLevel } from "../src/data/course.ts";
import { levels } from "../src/data/levels.ts";
import type { Level, Spoken } from "../src/data/types.ts";
import { createExercises, isAmbiguous, materialFor, type Exercise, type Material } from "../src/lib/exercises.ts";
import { seededRandom } from "../src/lib/random.ts";
import { answerRun, skipListening, startRun, type Run } from "../src/lib/round.ts";
import { cleanText, wordsOf } from "../src/lib/text.ts";
import { itemsOf } from "./lib.ts";

const SEEDS = 150;
const everything = new Map<string, Spoken>(levels.flatMap(itemsOf).map((item) => [item.id, item]));

/** Everything that must be true for a single exercise. */
function check(exercise: Exercise, material: Material, name: string) {
  const seen = new Set([...material.known, ...material.dialogue].map((item) => item.id));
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

function forEveryRound(audible: boolean, run: (level: Level, round: number, material: Material, name: string) => void) {
  for (const level of levels) {
    for (const round of [0, 1, 2]) {
      for (let seed = 0; seed < SEEDS; seed++) {
        const material = materialFor(level, round, levels, () => audible, seededRandom(seed * 97 + level.number));
        run(level, round, material, `level ${level.number}, round ${round + 1}, seed ${seed}`);
      }
    }
  }
}

function checkNeighbours(exercises: Exercise[], name: string) {
  exercises.slice(1).forEach((exercise, i) => assert.notEqual(exercise.type, exercises[i]!.type, `${name}: ${exercise.type} twice in a row`));
}

for (const audible of [true, false]) {
  test(`every exercise is fair and mixed, ${audible ? "with" : "without"} audio`, () => {
    forEveryRound(audible, (level, round, material, name) => {
      const exercises = createExercises(round, level.kind === "boss", material);
      const count = isBossLevel(level.number) ? 8 : 5;
      assert.equal(exercises.length, count, `${name}: ${exercises.length} exercises`);
      assert.ok(new Set(exercises.map((exercise) => exercise.type)).size >= 3, `${name}: too few types`);
      checkNeighbours(exercises, name);
      for (const exercise of exercises) check(exercise, material, `${name}, ${exercise.type} ${exercise.item.id}`);
      if (!audible) assert.ok(exercises.every((exercise) => exercise.type !== "listen"));
      if (round === 2) assert.ok(exercises.filter((exercise) => exercise.type === "reply").length >= 2, `${name}: too few replies`);
      if (round === 0 && level.kind === "teach") {
        const covered = new Set(exercises.flatMap((exercise) => (exercise.type === "pairs" ? exercise.items : [exercise.item])).map((item) => item.id));
        assert.equal(covered.size, 6, `${name}: not every word was practised`);
      }
    });
  });
}

test("listening comes up when there is audio", () => {
  const types = new Set<string>();
  forEveryRound(true, (level, round, material) => createExercises(round, level.kind === "boss", material).forEach((exercise) => types.add(exercise.type)));
  assert.deepEqual([...types].sort(), ["gap", "listen", "meaning", "order", "pairs", "phonetic", "reply"]);
});

test("wrong answers come back at the end until everything is right", () => {
  forEveryRound(true, (level, round, material, name) => {
    const exercises = createExercises(round, level.kind === "boss", material);
    let run: Run = startRun(exercises);
    const shown: Exercise[] = [];
    let mistakes = 0;
    while (run.current) {
      const { current } = run;
      check(current, material, `${name}, shown ${current.type}`);
      shown.push(current);
      assert.ok(shown.length < 60, `${name}: never ends`);
      // Wrong the first six times, whatever comes.
      const wrong = shown.length <= 6;
      if (wrong) mistakes++;
      run = answerRun(run, wrong ? (current.type === "pairs" ? current.items[1]! : current.item) : null, material);
    }
    checkNeighbours(shown, name);
    assert.equal(shown.length, exercises.length + mistakes, name);
    assert.equal(run.solved, run.total, name);
  });
});

test("listening can be swapped at any point", () => {
  forEveryRound(true, (level, round, material, name) => {
    let run = startRun(createExercises(round, level.kind === "boss", material));
    const shown: Exercise[] = [];
    let skipped = false;
    while (run.current) {
      if (run.current.type === "listen" && !skipped) {
        run = skipListening(run, shown.at(-1)?.type, material);
        skipped = true;
      }
      const { current }: Run = run;
      if (skipped) assert.notEqual(current!.type, "listen", name);
      check(current!, material, name);
      shown.push(current!);
      run = answerRun(run, null, material);
    }
    checkNeighbours(shown, name);
    assert.equal(run.solved, run.total);
  });
});
