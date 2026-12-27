import assert from "node:assert/strict";
import { test } from "node:test";
import { isBossLevel } from "../src/data/course.ts";
import { createExercises } from "../src/lib/exercises.ts";
import { check, checkNeighbours, forEveryRound } from "./exercise-checks.ts";

for (const audible of [true, false]) {
  test(`every exercise is fair and mixed, ${audible ? "with" : "without"} audio`, () => {
    forEveryRound(audible, (level, round, material, name) => {
      const exercises = createExercises(round, level.kind === "boss", material);
      const count = isBossLevel(level.number) ? 8 : round === 0 && level.kind === "teach" ? level.words.length - 1 : 5;
      assert.equal(exercises.length, count, `${name}: ${exercises.length} exercises`);
      assert.ok(new Set(exercises.map((exercise) => exercise.type)).size >= 3, `${name}: too few types`);
      checkNeighbours(exercises, name);
      for (const exercise of exercises) check(exercise, material, `${name}, ${exercise.type} ${exercise.item.id}`);
      if (!audible) assert.ok(exercises.every((exercise) => exercise.type !== "listen"));
      if (round === 2) assert.ok(exercises.filter((exercise) => exercise.type === "reply").length >= 2, `${name}: too few replies`);
      if (round === 0 && level.kind === "teach") {
        const covered = new Set(exercises.flatMap((exercise) => (exercise.type === "pairs" ? exercise.items : [exercise.item])).map((item) => item.id));
        assert.equal(covered.size, level.words.length, `${name}: not every word was practised`);
      }
    });
  });
}
