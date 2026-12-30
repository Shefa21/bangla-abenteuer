import { replaceExercise, type Exercise, type Material } from "./exercises.ts";
import type { Spoken } from "../data/types.ts";
import { shuffle } from "./random.ts";

/** One pass through the exercises of a round. Wrong ones come back at the end. */
export interface Run {
  current: Exercise | null;
  upcoming: Exercise[];
  missed: Exercise[];
  solved: number;
  total: number;
}

export function startRun(exercises: Exercise[]): Run {
  const [current = null, ...upcoming] = exercises;
  return { current, upcoming, missed: [], solved: 0, total: exercises.length };
}

/** The same question again, with the answers in a new order. */
function again(exercise: Exercise, material: Material): Exercise {
  if (exercise.type === "pairs" || exercise.type === "order" || exercise.type === "speak") return exercise;
  return { ...exercise, options: shuffle(exercise.options, material.random) };
}

/** `missed` is the item that was wrong, or null if everything was right. */
export function answerRun(run: Run, missed: Spoken | null, material: Material): Run {
  const last = run.current;
  if (!last) return run;
  const waiting = [...run.missed];
  if (missed) {
    // From a set of pairs only the mixed-up one comes back, as a question of its own.
    const retry = last.type === "pairs" ? replaceExercise({ ...last, item: missed }, ["pairs"], material) : again(last, material);
    waiting.push(retry);
  }
  const next = { solved: run.solved + (missed ? 0 : 1), total: run.total };

  const [upcoming, ...rest] = run.upcoming;
  if (upcoming) return { ...next, current: upcoming, upcoming: rest, missed: waiting };
  if (waiting.length === 0) return { ...next, current: null, upcoming: [], missed: [] };

  // Not the same type twice in a row, not even now.
  const index = waiting.findIndex((exercise) => exercise.type !== last.type);
  if (index >= 0) return { ...next, current: waiting[index]!, upcoming: [], missed: waiting.filter((_, i) => i !== index) };
  const [first, ...others] = waiting;
  return { ...next, current: replaceExercise(first!, [last.type], material), upcoming: [], missed: others };
}

/** Listening is not possible right now: every listening exercise becomes another one. */
export function skipListening(run: Run, previous: Exercise["type"] | undefined, material: Material): Run {
  return skipType(run, "listen", previous, material);
}

/** Speaking is not possible right now, on the bus for example: every speaking exercise becomes another one. */
export function skipSpeaking(run: Run, previous: Exercise["type"] | undefined, material: Material): Run {
  return skipType(run, "speak", previous, material);
}

function skipType(run: Run, type: Exercise["type"], previous: Exercise["type"] | undefined, material: Material): Run {
  const queue = run.current ? [run.current, ...run.upcoming] : [];
  const replaced: Exercise[] = [];
  queue.forEach((exercise, index) => {
    const before = replaced.at(-1)?.type ?? previous;
    const keep = exercise.type !== type;
    replaced.push(keep ? exercise : replaceExercise(exercise, [before, queue[index + 1]?.type], material));
  });
  const [current = null, ...upcoming] = replaced;
  return { ...run, current, upcoming, missed: run.missed.map((exercise) => (exercise.type === type ? replaceExercise(exercise, [], material) : exercise)) };
}
