import assert from "node:assert/strict";
import { test } from "node:test";
import { createExercises, type Exercise } from "../src/lib/exercises.ts";
import { answerRun, skipListening, skipSpeaking, startRun, type Run } from "../src/lib/round.ts";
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

test("speaking can be skipped at any point, also right at the start", () => {
  forEveryRound(true, (level, round, material, name) => {
    for (const early of [true, false]) {
      let run = startRun(createExercises(round, level.kind === "boss", material));
      if (early) run = skipSpeaking(run, undefined, material);
      const shown: Exercise[] = [];
      let skipped = early;
      while (run.current) {
        if (run.current.type === "speak" && !skipped) {
          run = skipSpeaking(run, shown.at(-1)?.type, material);
          skipped = true;
        }
        if (skipped) assert.notEqual(run.current!.type, "speak", name);
        check(run.current!, material, name);
        shown.push(run.current!);
        run = answerRun(run, null, material);
      }
      checkNeighbours(shown, name);
      assert.equal(run.solved, run.total);
    }
  });
});
