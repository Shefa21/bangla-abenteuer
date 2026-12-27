import assert from "node:assert/strict";
import { test } from "node:test";
import { createExercises, type Exercise } from "../src/lib/exercises.ts";
import { answerRun, startRun, type Run } from "../src/lib/round.ts";
import { check, checkNeighbours, forEveryRound } from "./exercise-checks.ts";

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
