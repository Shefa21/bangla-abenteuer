import { TOTAL_LEVELS, isBossLevel } from "../src/data/course.ts";
import { chapters } from "../src/data/chapters.ts";
import { messages } from "../src/data/messages.ts";
import { levels } from "../src/data/levels.ts";
import { speakers } from "../src/data/speakers.ts";
import type { Item, Level, Spoken } from "../src/data/types.ts";
import { isAmbiguous } from "../src/lib/exercises.ts";
import { NAME } from "../src/lib/personal.ts";
import { wordsOf } from "../src/lib/text.ts";

/** How much of each part must be made of words that were taught before it. */
const KNOWN_SHARE = { sentences: 0.5, dialogue: 0.75, bossDialogue: 0.9 };

const errors: string[] = [];
const numbers = new Set<number>();
const ids = new Set<string>();
/** Words, phrases and sentences taught up to the current point. */
const taught = new Map<string, Item>();
/** Every Bangla word that was on a card. */
const vocabulary = new Set<string>();

/** Words from West Bengal, and what people say in Bangladesh instead. See section 2 of SPEC.md. */
const notBangladeshi: Record<string, string> = {
  জল: "পানি",
  জলখাবার: "নাস্তা",
  স্নান: "গোসল",
  নুন: "লবণ",
  লঙ্কা: "মরিচ",
  নেমন্তন্ন: "দাওয়াত",
  নমস্কার: "আসসালামু আলাইকুম",
  মাসি: "খালা",
  পিসি: "ফুপু",
  দিদি: "আপু",
};

function checkBangla(item: Spoken) {
  for (const word of item.bangla.split(/[^\u0980-\u09ff]+/)) {
    const better = notBangladeshi[word];
    if (better) errors.push(`${item.id}: "${word}" is not Bangladeshi Bangla, use "${better}"`);
  }
}

function checkPhonetic(item: Spoken) {
  const text = item.germanPhonetic;
  const plain = text.replaceAll("**", "");
  if (!/\*\*[^*\s]+\*\*/.test(text)) errors.push(`${item.id}: phonetics have no stressed syllable`);
  if (/\*/.test(text.replace(/\*\*[^*\s]+\*\*/g, ""))) errors.push(`${item.id}: unbalanced ** in phonetics`);
  // The spelling rules from section 3 of SPEC.md.
  // "Germany" is the one word that keeps its English spelling: German speakers know it by sight.
  const wrong = plain.replaceAll("Germany", "").match(/[zvwyqx]|ph|ei|ie|eu|(?<![a-zäöü])s[tp]/i);
  if (wrong) errors.push(`${item.id}: "${wrong[0]}" is not allowed in the phonetics "${plain}"`);
}

function checkSpoken(item: Spoken, expectedId: string) {
  if (item.id !== expectedId) errors.push(`${item.id}: expected the ID "${expectedId}"`);
  if (ids.has(item.id)) errors.push(`${item.id}: duplicate ID`);
  ids.add(item.id);
  for (const field of ["germanPhonetic", "bangla", "german"] as const) {
    if (!item[field]?.trim()) errors.push(`${item.id}: "${field}" is missing`);
  }
  checkPhonetic(item);
  checkBangla(item);
  const named = [item.germanPhonetic, item.bangla, item.german].filter((text) => text.includes(NAME)).length;
  if (named !== 0 && named !== 3) errors.push(`${item.id}: "${NAME}" has to be in the phonetics, the Bangla and the German`);
  if (/[{}]/.test(JSON.stringify(Object.values(item)).replaceAll(NAME, ""))) errors.push(`${item.id}: unknown placeholder, only "${NAME}" is filled in`);
  if (wordsOf(item.germanPhonetic).length !== wordsOf(item.bangla).length) {
    errors.push(`${item.id}: phonetics and Bangla need the same number of words`);
  }
}

function checkItem(item: Item, expectedId: string) {
  checkSpoken(item, expectedId);
  if (!["tumi", "apni", "neutral"].includes(item.register)) errors.push(`${item.id}: "register" is missing`);
  const text = wordsOf(item.bangla).join(" ");
  for (const other of taught.values()) {
    if (wordsOf(other.bangla).join(" ") === text) errors.push(`${item.id}: "${text}" was already taught as ${other.id}`);
  }
  const sorted = (words: readonly string[]) => [...words].sort().join(" ");
  for (const order of item.alsoCorrect ?? []) {
    if (sorted(wordsOf(order)) !== sorted(wordsOf(item.bangla))) errors.push(`${item.id}: "${order}" in alsoCorrect has other words`);
    if (wordsOf(order).join(" ") === text) errors.push(`${item.id}: "${order}" in alsoCorrect is the normal order`);
  }
}

function learn(item: Item) {
  taught.set(item.id, item);
  wordsOf(item.bangla).forEach((word) => vocabulary.add(word));
}

/** Known words also count with an ending, as in "আমিও" (me too) or "সবাইকে" (to everyone). */
function isKnown(word: string): boolean {
  return vocabulary.has(word) || [...vocabulary].some((known) => known.length >= 3 && word.startsWith(known));
}

function checkKnown(name: string, items: Spoken[], share: number) {
  const words = items.flatMap((item) => wordsOf(item.bangla));
  const unknown = words.filter((word) => !isKnown(word));
  if (words.length - unknown.length < words.length * share) {
    errors.push(`${name}: too many words that were not taught yet (${[...new Set(unknown)].join(", ")})`);
  }
}

function checkCount(name: string, list: unknown[], min: number, max = min) {
  if (list.length < min || list.length > max) errors.push(`${name}: needs ${min === max ? min : `${min}-${max}`}, has ${list.length}`);
}

function checkDialogue(level: Level, prefix: string) {
  const name = `Level ${level.number}, dialogue`;
  const { scene, lines } = level.dialogue;
  const boss = level.kind === "boss";
  if (!scene?.trim()) errors.push(`${name}: "scene" is missing`);
  checkCount(name, lines, boss ? 8 : 4, boss ? 14 : 6);
  checkKnown(name, lines, boss ? KNOWN_SHARE.bossDialogue : KNOWN_SHARE.dialogue);
  lines.forEach((line, i) => {
    checkSpoken(line, `${prefix}-d${i + 1}`);
    if (!Object.hasOwn(speakers, line.speaker)) errors.push(`${line.id}: unknown speaker "${line.speaker}"`);
    if (!line.wrongReplies) return;
    if (line.speaker !== "learner") errors.push(`${line.id}: only the learner's lines can be reply exercises`);
    if (!lines[i - 1] || lines[i - 1]!.speaker === line.speaker) errors.push(`${line.id}: a reply needs someone else to speak before it`);
    if (new Set(line.wrongReplies).size !== 2) errors.push(`${line.id}: needs two different wrong replies`);
    for (const id of line.wrongReplies) {
      const wrong = taught.get(id);
      if (!wrong) errors.push(`${line.id}: wrong reply "${id}" was not taught yet`);
      else if (isAmbiguous(line, wrong)) errors.push(`${line.id}: wrong reply "${id}" is too close to the right one`);
    }
  });
  const replies = lines.filter((line) => line.wrongReplies).length;
  if (replies < (boss ? 3 : 2)) errors.push(`${name}: needs at least ${boss ? 3 : 2} lines with wrongReplies`);
}

levels.forEach((level, index) => {
  const name = `Level ${level.number}`;
  if (level.number !== index + 1) errors.push(`${name}: levels must be in order and without gaps`);
  if (!Number.isInteger(level.number) || level.number < 1 || level.number > TOTAL_LEVELS) {
    errors.push(`${name}: number must be between 1 and ${TOTAL_LEVELS}`);
  }
  if (numbers.has(level.number)) errors.push(`${name}: this number exists twice`);
  numbers.add(level.number);
  if (!level.title?.trim()) errors.push(`${name}: "title" is missing`);
  if (level.title.includes(NAME)) errors.push(`${name}: the map shows the title, so it cannot use "${NAME}"`);
  if (!level.situation?.trim()) errors.push(`${name}: "situation" is missing`);
  if ((level.kind === "boss") !== isBossLevel(level.number)) errors.push(`${name}: the last level of a chapter, and only that, is a boss level`);

  const prefix = `l${String(level.number).padStart(2, "0")}`;
  if (level.kind === "teach") {
    const { words, phrases, sentences } = level;
    // 6 words, and in most levels one more: a number or a colour.
    checkCount(`${name}, words`, words, 6, 7);
    checkCount(`${name}, phrases`, phrases, 4);
    checkCount(`${name}, sentences`, sentences, 3);
    words.forEach((item, i) => {
      checkItem(item, `${prefix}-w${i + 1}`);
      if (wordsOf(item.bangla).length !== 1) errors.push(`${item.id}: a word must be a single word`);
      else if (vocabulary.has(wordsOf(item.bangla)[0]!)) errors.push(`${item.id}: "${item.bangla}" is not new, it was already used`);
      learn(item);
    });
    phrases.forEach((item, i) => {
      checkItem(item, `${prefix}-p${i + 1}`);
      if (!wordsOf(item.bangla).some((word) => [...vocabulary].some((known) => word.includes(known)))) {
        errors.push(`${item.id}: uses no word that was taught`);
      }
      learn(item);
    });
    sentences.forEach((item, i) => {
      checkItem(item, `${prefix}-s${i + 1}`);
      checkKnown(item.id, [item], KNOWN_SHARE.sentences);
      learn(item);
    });
  }
  checkDialogue(level, prefix);
});

for (const item of taught.values()) {
  for (const id of item.similar ?? []) if (!taught.has(id)) errors.push(`${item.id}: unknown ID "${id}" in similar`);
}

/** Rough length of a voice message: 10-20 seconds at a natural pace. */
const MESSAGE_WORDS = [25, 45] as const;

for (const chapter of chapters.filter(({ lastLevel }) => numbers.has(lastLevel))) {
  if (messages.filter((message) => message.chapter === chapter.number).length !== 1) errors.push(`Chapter ${chapter.number}: needs one voice message`);
}
for (const message of messages) {
  checkSpoken({ id: message.id, germanPhonetic: message.germanPhonetic, bangla: message.bangla, german: message.german }, `hoer-${String(message.chapter).padStart(2, "0")}`);
  const { id, title, scene, hint, direction, keep, words, questions } = message;
  if (JSON.stringify(message).includes(NAME)) errors.push(`${id}: a recording cannot say "${NAME}"`);
  if (![title, scene, hint, direction, keep].every((text) => text?.trim())) errors.push(`${id}: a text is missing`);
  checkCount(`${id}, Bangla words`, [...wordsOf(message.bangla)], ...MESSAGE_WORDS);
  checkCount(`${id}, words`, words, 2, 4);
  for (const word of words) {
    checkPhonetic({ ...word, id });
    if (!wordsOf(word.bangla).every((part) => wordsOf(message.bangla).includes(part))) errors.push(`${id}: "${word.bangla}" is not in the message`);
  }
  for (const part of keep.split("·").flatMap(wordsOf)) {
    if (!wordsOf(message.bangla).includes(part)) errors.push(`${id}: "${part}" must stay, but is not in the message`);
  }
  checkCount(`${id}, questions`, questions, 1, 2);
  for (const { question, answer, wrong } of questions) {
    if (!question.trim() || new Set([answer, ...wrong].map((text) => text.trim())).size !== 3) errors.push(`${id}: a question needs three different answers`);
  }
}

if (errors.length > 0) {
  console.error(`Content check failed:\n${errors.map((error) => `  - ${error}`).join("\n")}`);
  process.exit(1);
}
console.log(`Content check passed: ${levels.length} levels, ${taught.size} items, ${ids.size - taught.size - messages.length} dialogue lines, ${messages.length} voice messages.`);
