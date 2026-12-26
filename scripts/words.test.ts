import assert from "node:assert/strict";
import { test } from "node:test";
import { levels } from "../src/data/levels.ts";
import { addDays } from "../src/lib/date.ts";
import { createPractice, learnedEntries, practiceMaterial, searchEntries } from "../src/lib/dictionary.ts";
import { seededRandom } from "../src/lib/random.ts";
import { isDue, pickForPractice, reviewed, statusOf, type Review } from "../src/lib/review.ts";

const today = "2026-12-27";

test("right answers move a word to 3, 7, 14 and 30 days, a wrong one brings it back tomorrow", () => {
  let review: Review | undefined;
  let day = today;
  const gaps: number[] = [];
  for (let i = 0; i < 5; i++) {
    const next = reviewed(review, true, day);
    for (let gap = 0; ; gap++) {
      if (addDays(day, gap) !== next.due) continue;
      gaps.push(gap);
      break;
    }
    review = next;
    day = next.due;
  }
  assert.deepEqual(gaps, [3, 7, 14, 30, 30]);
  assert.equal(statusOf(review), "mastered");
  assert.deepEqual(reviewed(review, false, day), { step: 0, due: addDays(day, 1) });
});

test("extra practice on the same day does not move a word on, but a mistake counts", () => {
  const review = reviewed(undefined, true, today);
  assert.deepEqual(reviewed(review, true, today), review);
  assert.equal(reviewed(review, false, today).step, 0);
  assert.equal(isDue(review, today), false);
  assert.equal(isDue(review, review.due), true);
});

test("due words come first, the longest waiting before the others, then new ones", () => {
  const items = ["later", "new", "due", "overdue"].map((id) => ({ id }));
  const reviews = { later: { step: 2, due: "2027-01-03" }, due: { step: 1, due: today }, overdue: { step: 0, due: "2026-12-20" } };
  const ids = (count: number) => pickForPractice(items, reviews, today, count, seededRandom(1)).map((item) => item.id);
  assert.deepEqual(ids(4), ["overdue", "due", "new", "later"]);
  assert.deepEqual(ids(2), ["overdue", "due"]);
});

test("the dictionary grows with every round", () => {
  const count = (stars: Record<number, string[]>) => learnedEntries(levels, stars).length;
  assert.deepEqual([count({}), count({ 1: [today] }), count({ 1: [today, today] }), count({ 1: [today, today, today] })], [0, 6, 10, 13]);
});

test("search finds phonetics without hyphens, German and Bangla", () => {
  const entries = learnedEntries(levels, { 1: [today, today, today], 2: [today, today, today] });
  const find = (query: string) => searchEntries(entries, query).map(({ item }) => item.id);
  assert.ok(find("dhonnobad").includes("l02-w6"));
  assert.ok(find("DANKE").includes("l02-w6"));
  assert.ok(find("ধন্যবাদ").includes("l02-w6"));
  assert.deepEqual(find("xyz"), []);
  assert.equal(find("  ").length, entries.length);
});

test("every learned word gets a fair exercise, from the first round on", () => {
  for (const last of [1, 2, 4, 9, levels.length]) {
    const stars = Object.fromEntries(Array.from({ length: last }, (_, i) => [i + 1, [today]]));
    const known = learnedEntries(levels, stars).map((entry) => entry.item);
    for (let seed = 0; seed < 100; seed++) {
      const random = seededRandom(seed);
      const words = pickForPractice(known, {}, today, 10, random);
      const exercises = createPractice(words, practiceMaterial(words, known, () => seed % 2 === 0, random));
      assert.deepEqual(exercises.map((exercise) => exercise.item.id), words.map((word) => word.id));
      exercises.forEach((exercise, i) => {
        if (exercise.type !== "order") assert.ok("options" in exercise && exercise.options.filter((option) => option.correct).length === 1 && exercise.options.length >= 3);
        if (i > 0) assert.notEqual(exercise.type, exercises[i - 1]!.type, `level ${last}, seed ${seed}`);
      });
    }
  }
});
