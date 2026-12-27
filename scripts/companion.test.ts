import assert from "node:assert/strict";
import { test } from "node:test";
import { companionLines } from "../src/data/companion.ts";
import { readFileSync } from "node:fs";
import { mapTalk } from "../src/data/map-talk.ts";
import { companionLine, personLine } from "../src/lib/companion.ts";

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

/** They drive around with somebody at the wheel. */
const vehicles = ["rickshaw", "cng", "ambulance"];

test("everybody on the map has something to say, and says it all before repeating", () => {
  // The drawings only load in the app, so their names are read from the file.
  const drawn = readFileSync(new URL("../src/components/pixel-art/people.ts", import.meta.url), "utf8").split("export const people")[1]!.split("};")[0]!;
  assert.deepEqual(Object.keys(mapTalk).sort(), [...[...drawn.matchAll(/^  (\w+): person\(/gm)].map((match) => match[1]), ...vehicles].sort());
  for (const [person, { label, lines }] of Object.entries(mapTalk)) {
    assert.match(label, /^Mit .+ reden$/);
    assert.ok(lines.length >= 4, person);
    for (const day of [0, 3]) {
      const said = lines.map((_, tap) => personLine(person, day, tap));
      assert.deepEqual([...said].sort(), [...lines].sort(), person);
    }
    for (const line of lines) {
      assert.ok(line.length <= 85, line);
      assert.doesNotMatch(line, /Bruder|Schwester|Schatz|Marvin/);
    }
  }
  assert.equal(personLine("cat", 0, 0), null);
});
