import assert from "node:assert/strict";
import { test } from "node:test";
import { companionLines } from "../src/data/companion.ts";
import { companionLine } from "../src/lib/companion.ts";

test("the companion talks about the learner first, then says everything once before he repeats himself", () => {
  const streak = { current: 3, doneToday: true };
  for (const day of [0, 1, 20_814]) {
    const said = Array.from({ length: companionLines.length + 1 }, (_, tap) => companionLine(tap, day, streak));
    assert.match(said[0]!, /^3 Tage in Folge/);
    assert.deepEqual([...said.slice(1)].sort(), [...companionLines].sort());
    assert.equal(companionLine(said.length, day, streak), said[0]);
  }
  assert.notEqual(companionLine(1, 0, streak), companionLine(1, 1, streak), "every day starts somewhere else");
});

test("his first line fits the streak", () => {
  const line = (current: number, doneToday: boolean) => companionLine(0, 0, { current, doneToday });
  assert.match(line(0, false), /Lust auf eine kleine Runde/);
  assert.match(line(1, false), /^Schon 1 Tag!/);
  assert.match(line(1, true), /^Heute hast du schon geübt/);
  assert.match(line(5, true), /^5 Tage/);
});

test("his lines fit into the bubble and are for everybody", () => {
  for (const line of companionLines) {
    assert.ok(line.length <= 85, line);
    assert.doesNotMatch(line, /Bruder|Schwester|Schatz|Marvin/);
  }
});
