import assert from "node:assert/strict";
import { test } from "node:test";
import { createExercises, type Exercise } from "../src/lib/exercises.ts";
import { answerRun, skipListening, startRun, type Run } from "../src/lib/round.ts";
import { check, checkNeighbours, forEveryRound } from "./exercise-checks.ts";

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
