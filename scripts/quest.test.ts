import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { LEVELS_PER_CHAPTER, TOTAL_LEVELS, XP_PER_QUEST, XP_PER_STAR } from "../src/data/course.ts";
import { levels } from "../src/data/levels.ts";
import { messages } from "../src/data/messages.ts";
import { toDateKey } from "../src/lib/date.ts";
import { mergeProgress } from "../src/lib/merge.ts";
import { getAccess, totalXp, type Stars } from "../src/lib/path.ts";
import { parseProgress, type Progress } from "../src/lib/progress.ts";
import manifest from "../src/generated/audio-manifest.json" with { type: "json" };
import { getMessage, getQuestAccess, hasMessages } from "../src/lib/quest.ts";

const KEY = "bangla-abenteuer";
const day = "2026-12-26";
const starsUpTo = (last: number): Stars => Object.fromEntries(Array.from({ length: last }, (_, i) => [i + 1, [day, day, day]]));
const parse = (fields: object) => parseProgress(JSON.stringify({ version: 2, name: "Lena", stars: {}, activeDays: [], ...fields })).progress;

const recordings: Record<string, string> = manifest;

let store: Map<string, string>;
beforeEach(() => {
  for (const { id } of messages) recordings[id] = `/audio/${id}.mp3`;
  store = new Map();
  const localStorage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => void store.set(key, value) };
  Object.assign(globalThis, { window: { localStorage } });
});
let copies = 0;
const openApp = (): Promise<typeof import("../src/lib/progress.ts")> => import(`../src/lib/progress.ts?quest=${++copies}`);
const save = (progress: Progress) => store.set(KEY, JSON.stringify(progress));
const saved = () => parseProgress(store.get(KEY)!).progress;

test("every finished chapter has one voice message, and it opens with the last star of the chapter", () => {
  assert.equal(messages.length, levels.length / LEVELS_PER_CHAPTER);
  for (const { chapter } of messages) {
    const last = chapter * LEVELS_PER_CHAPTER;
    assert.equal(getMessage(chapter)!.chapter, chapter);
    assert.equal(getQuestAccess(chapter, starsUpTo(last - 1), []), "locked");
    assert.equal(getQuestAccess(chapter, { ...starsUpTo(last - 1), [last]: [day, day] }, []), "locked", "two stars are not enough");
    assert.equal(getQuestAccess(chapter, starsUpTo(last), []), "open");
    assert.equal(getQuestAccess(chapter, starsUpTo(last), [chapter]), "replay");
  }
  for (const chapter of [0, -1, 1.5, NaN, messages.length + 1]) assert.equal(getQuestAccess(chapter, starsUpTo(TOTAL_LEVELS), []), "locked");
});

test("a voice message without a recording does not exist for the learner", async () => {
  delete recordings["hoer-01"];
  assert.equal(getMessage(1), null);
  assert.equal(getQuestAccess(1, starsUpTo(5), []), "locked");
  assert.equal(getQuestAccess(1, starsUpTo(5), [1]), "locked");
  assert.equal(getQuestAccess(2, starsUpTo(10), []), "open", "the others do not wait for it");
  save(parse({ stars: starsUpTo(5) }));
  assert.equal((await openApp()).finishQuest(1), false);
  assert.equal(hasMessages(), true);
  for (const { id } of messages) delete recordings[id];
  assert.equal(hasMessages(), false);
});

test("the next level never waits for the voice message", () => {
  assert.equal(getAccess(LEVELS_PER_CHAPTER + 1, starsUpTo(LEVELS_PER_CHAPTER)), "open");
});

test("a voice message counts once, but every time for the streak", async () => {
  save(parse({ stars: starsUpTo(5) }));
  const app = await openApp();
  assert.equal(app.finishQuest(2), false, "chapter 2 is not done yet");
  assert.deepEqual([saved().quests, saved().activeDays], [[], [day]]);
  assert.equal(app.finishQuest(1), true);
  assert.deepEqual(saved().quests, [1]);
  assert.deepEqual(saved().activeDays, [...new Set([day, toDateKey(new Date())])]);
  assert.equal(app.finishQuest(1), false);
  assert.deepEqual(saved().quests, [1]);
  assert.equal(totalXp(saved()), 15 * XP_PER_STAR + XP_PER_QUEST);
  app.resetProgress();
  assert.deepEqual(saved().quests, []);
});

test("progress from before the Hör-Challenge still opens, and nonsense is left out", () => {
  assert.deepEqual(parse({}).quests, []);
  assert.deepEqual(parse({ quests: [3, 1, 3, 0, 999, 1.5, "2", null] }).quests, [1, 3]);
  assert.deepEqual(parse({ quests: "1" }).quests, []);
});

test("two devices keep the messages of both, and starting again clears them", () => {
  const [phone, laptop] = [parse({ quests: [1, 3] }), parse({ quests: [2, 3] })];
  assert.deepEqual(mergeProgress(null, phone, laptop).quests, [1, 2, 3]);
  const base = parse({ quests: [1] });
  assert.deepEqual(mergeProgress(base, base, parse({ quests: [], resets: 1 })).quests, []);
});

test("no title or scene gives an answer away", () => {
  for (const { id, title, scene, questions } of messages) {
    for (const { answer } of questions) assert.ok(!`${title} ${scene}`.toLowerCase().includes(answer.toLowerCase()), `${id}: ${answer}`);
  }
});
