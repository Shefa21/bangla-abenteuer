import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { ROUNDS_PER_LEVEL, TOTAL_LEVELS } from "../src/data/course.ts";
import { levels } from "../src/data/levels.ts";
import { currentLevel, getAccess, getRoundAccess, starCount, totalStars, type Stars } from "../src/lib/path.ts";

const KEY = "bangla-abenteuer";
const day = "2026-12-26";
const full = [day, day, day];
const starsUpTo = (last: number): Stars => Object.fromEntries(Array.from({ length: last }, (_, i) => [i + 1, full]));
const lastWritten = levels.length;
/** What old data gets for the fields it does not have. */
const defaults = { player: "shirt", quests: [], reviews: {}, favorites: [], notes: [], dayTime: "auto", slowSpeech: false, resets: 0 };

/** A small stand-in for the browser's storage. */
let store: Map<string, string>;
beforeEach(() => {
  store = new Map();
  const localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  };
  Object.assign(globalThis, { window: { localStorage } });
});

let copies = 0;
/** A fresh copy of the module, as after closing and opening the app. */
const openApp = (): Promise<typeof import("../src/lib/progress.ts")> => import(`../src/lib/progress.ts?copy=${++copies}`);
const saved = () => JSON.parse(store.get(KEY)!) as { stars: Record<string, string[]>; activeDays: string[] };

test("at the start only round 1 of level 1 is open", () => {
  assert.equal(getAccess(1, {}), "open");
  assert.deepEqual([0, 1, 2].map((round) => getRoundAccess(1, round, {})), ["open", "locked", "locked"]);
  for (let number = 2; number <= TOTAL_LEVELS; number++) assert.equal(getAccess(number, {}), "locked");
});

test("each round opens the next one, and the third star opens the next level", () => {
  assert.deepEqual([0, 1, 2].map((round) => getRoundAccess(1, round, { 1: [day] })), ["replay", "open", "locked"]);
  assert.deepEqual([0, 1, 2].map((round) => getRoundAccess(1, round, { 1: [day, day] })), ["replay", "replay", "open"]);
  assert.equal(getAccess(2, { 1: [day, day] }), "locked");
  assert.equal(getRoundAccess(2, 0, { 1: [day, day] }), "locked");
  assert.equal(getAccess(1, { 1: full }), "replay");
  assert.equal(getAccess(2, { 1: full }), "open");
  assert.equal(getAccess(3, { 1: full }), "locked");
});

test("levels without content are placeholders, and numbers outside the path are locked", () => {
  // Only while the path still has levels without content.
  if (lastWritten + 2 <= TOTAL_LEVELS) {
    const stars = starsUpTo(lastWritten);
    assert.equal(currentLevel(stars), lastWritten + 1);
    assert.equal(getAccess(lastWritten + 1, stars), "placeholder");
    assert.equal(getRoundAccess(lastWritten + 1, 0, stars), "placeholder");
    assert.equal(getAccess(lastWritten + 2, stars), "locked");
  }
  for (const number of [0, -1, 1.5, TOTAL_LEVELS + 1, NaN]) assert.equal(getAccess(number, starsUpTo(TOTAL_LEVELS)), "locked");
  for (const round of [-1, 3, 0.5, NaN]) assert.equal(getRoundAccess(1, round, { 1: full }), "locked");
});

test("every round is saved at once and is still there after a restart", async () => {
  let app = await openApp();
  assert.equal(app.finishRound(1, 0), true);
  assert.equal(saved().stars["1"]!.length, 1);

  app = await openApp();
  assert.equal(app.finishRound(1, 2), false, "round 3 before round 2");
  assert.equal(saved().stars["1"]!.length, 1);
  assert.equal(app.finishRound(1, 1), true);
  assert.equal(app.finishRound(2, 0), false, "level 2 before the third star");

  app = await openApp();
  assert.equal(app.finishRound(1, 2), true);
  assert.equal(app.finishRound(2, 0), true);
  const { stars } = app.parseProgress(store.get(KEY)!).progress;
  assert.deepEqual([starCount(1, stars), starCount(2, stars), totalStars(stars)], [ROUNDS_PER_LEVEL, 1, 4]);
});

test("a repeated round earns no second star but counts for the streak", async () => {
  store.set(KEY, JSON.stringify({ version: 2, stars: { 1: ["2020-01-01"] }, activeDays: ["2020-01-01"], showBangla: true }));
  const app = await openApp();
  assert.equal(app.finishRound(1, 0), false);
  assert.deepEqual(saved().stars["1"], ["2020-01-01"]);
  assert.equal(saved().activeDays.length, 2);
});

test("a level without content cannot be completed", async () => {
  store.set(KEY, JSON.stringify({ version: 2, stars: starsUpTo(lastWritten), activeDays: [day], showBangla: true }));
  const app = await openApp();
  assert.equal(app.finishRound(lastWritten + 1, 0), false);
});

test("old test data starts fresh, and broken data is repaired and kept as a backup", async () => {
  const app = await openApp();
  const old = app.parseProgress(JSON.stringify({ version: 1, completed: { 1: day }, showBangla: true }));
  assert.deepEqual([old.progress.stars, old.damaged], [{}, true]);
  assert.equal(app.parseProgress("not json").damaged, true);

  const mixed = app.parseProgress(
    JSON.stringify({ version: 2, stars: { 1: full, 2: [day, "gestern"], 3: [], 126: full, 4: [day, day, day, day] }, activeDays: [day, 5], showBangla: false }),
  );
  assert.deepEqual(mixed, { progress: { ...defaults, version: 2, name: "", stars: { 1: full }, activeDays: [day], showBangla: false }, damaged: true });

  const good = { version: 2, name: "Lena", stars: { 1: full, 2: [day] }, activeDays: [day], showBangla: true };
  assert.deepEqual(app.parseProgress(JSON.stringify(good)), { progress: { ...defaults, ...good }, damaged: false });
});

test("the name is saved and can be changed without losing stars", async () => {
  let app = await openApp();
  app.setName("  Lena ");
  app.finishRound(1, 0);
  app = await openApp();
  app.setName("Jonas");
  const { progress } = app.parseProgress(store.get(KEY)!);
  assert.deepEqual([progress.name, totalStars(progress.stars)], ["Jonas", 1]);
});

test("progress saved under the old key is taken over", async () => {
  store.set("marvins-bangla-abenteuer", JSON.stringify({ version: 2, stars: { 1: full }, activeDays: [day], showBangla: true }));
  const app = await openApp();
  app.setName("Lena");
  assert.deepEqual(saved().stars, { 1: full });
});

test("a saved file brings everything back, and broken parts of it are noticed", async () => {
  let app = await openApp();
  app.setName("Lena");
  app.finishRound(1, 0);
  app.toggleFavorite("l01-w2");
  app.saveNote(" Tee heißt tscha ");
  app.changeSettings({ dayTime: "night", slowSpeech: true });
  app.finishPractice(new Map([["l01-w1", true], ["l01-w2", false]]));
  const file = app.exportProgress();

  app.resetProgress();
  assert.deepEqual([saved().stars, saved().activeDays], [{}, []]);
  assert.equal(app.parseProgress(store.get(KEY)!).progress.notes.length, 1, "the learner's own notes stay");
  assert.equal(store.get(`${KEY}-backup`), JSON.stringify(JSON.parse(file)));

  app = await openApp();
  const { progress, damaged } = app.parseProgress(file);
  assert.equal(damaged, false);
  app.restoreProgress(progress);
  assert.deepEqual(JSON.parse(store.get(KEY)!), { ...JSON.parse(file), resets: 2 });
  assert.equal(progress.notes[0]!.text, "Tee heißt tscha");

  const broken = { ...JSON.parse(file), reviews: { a: { step: 9, due: day } }, notes: ["x"], favorites: "l01-w1", dayTime: "noon" };
  const repaired = app.parseProgress(JSON.stringify(broken));
  assert.equal(repaired.damaged, true);
  assert.deepEqual([repaired.progress.reviews, repaired.progress.notes, repaired.progress.favorites, repaired.progress.dayTime], [{}, [], [], "auto"]);
});

test("favourites and notes can be added, changed and removed", async () => {
  const app = await openApp();
  const now = () => app.parseProgress(app.exportProgress()).progress;
  app.toggleFavorite("a");
  app.toggleFavorite("b");
  assert.deepEqual(now().favorites, ["b", "a"]);
  app.toggleFavorite("b");
  assert.deepEqual(now().favorites, ["a"]);
  app.saveNote("   ");
  assert.equal(now().notes.length, 0);
  app.saveNote("eins");
  const { id } = now().notes[0]!;
  app.saveNote("zwei", id);
  assert.deepEqual(now().notes, [{ id, text: "zwei" }]);
  app.saveNote("", id);
  assert.deepEqual(now().notes, []);
});
