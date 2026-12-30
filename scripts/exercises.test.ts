import assert from "node:assert/strict";
import { test } from "node:test";
import { levels as rawLevels } from "../src/data/levels.ts";
import type { Spoken } from "../src/data/types.ts";
import { characterOf } from "../src/lib/characters.ts";
import { createExercises } from "../src/lib/exercises.ts";
import { cleanName } from "../src/lib/personal.ts";
import { wordsOf } from "../src/lib/text.ts";
import { everything, forEveryRound, levels } from "./exercise-checks.ts";

test("listening comes up when there is audio", () => {
  const types = new Set<string>();
  forEveryRound(true, (level, round, material) => createExercises(round, level.kind === "boss", material).forEach((exercise) => types.add(exercise.type)));
  assert.deepEqual([...types].sort(), ["gap", "listen", "meaning", "order", "pairs", "phonetic", "reply", "speak"]);
});

test("every round has one speaking exercise when there is audio, and none without", () => {
  forEveryRound(true, (level, round, material) => {
    const speaking = createExercises(round, level.kind === "boss", material).filter((exercise) => exercise.type === "speak");
    assert.equal(speaking.length, 1, `level ${level.number}, round ${round + 1}`);
  });
  forEveryRound(false, (level, round, material) => {
    assert.ok(!createExercises(round, level.kind === "boss", material).some((exercise) => exercise.type === "speak"));
  });
});

test("the name is filled in everywhere and stays in one piece", () => {
  assert.ok(JSON.stringify(rawLevels).includes("{name}"));
  assert.ok(!JSON.stringify(levels).includes("{name}"));
  const word = "Anna\u00a0Lena";
  const introduction = everything.get("l03-p1")!;
  assert.equal(introduction.german, `Ich heiße ${word}.`);
  assert.deepEqual(wordsOf(introduction.germanPhonetic).slice(2), [word]);
  let built = 0;
  forEveryRound(false, (level, round, material) => {
    for (const exercise of createExercises(round, level.kind === "boss", material)) {
      if (exercise.type !== "order" || exercise.item.id !== "l03-p1") continue;
      built++;
      assert.ok(exercise.tiles.includes(word));
    }
  });
  assert.ok(built > 0);
});

test("names are cleaned before they are used", () => {
  const cases = { "  Jörg ": "Jörg", "Hans-Peter": "Hans-Peter", "Anna   Lena": "Anna Lena", "O’Neil": "O’Neil", "{name}": "name", "**Tom**/(x)": "Tomx", "$& 7 🙂": "" };
  for (const [typed, clean] of Object.entries(cases)) assert.equal(cleanName(typed), clean);
  assert.equal(cleanName("a".repeat(50)).length, 20);
});

test("cards and questions show the person who talks or is named", () => {
  const spoken = (bangla: string, speaker?: string) => ({ id: "x", germanPhonetic: "", bangla, german: "", speaker }) as Spoken;
  assert.equal(characterOf(spoken("শেফার বাড়ি কোথায়?")), "shefa", "with an ending");
  assert.equal(characterOf(spoken("ফাহিম, সাহায্য লাগবে?", "learner")), "fahim", "talked to by the learner");
  assert.equal(characterOf(spoken("ও আনিকা।", "shefa")), "shefa", "the speaker comes first");
  assert.equal(characterOf(spoken("আমার নাম Anika", "learner")), null, "a learner with the same name");
  assert.equal(characterOf(spoken("আমি ভালো আছি")), null);
});
