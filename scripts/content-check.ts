import { TOTAL_LEVELS, isReviewDay } from "../src/data/course.ts";
import { levels } from "../src/data/levels.ts";
import type { Item } from "../src/data/types.ts";
import { itemsOf } from "./lib.ts";

const errors: string[] = [];
const days = new Set<number>();
const ids = new Set<string>();

function checkPhonetic(item: Item) {
  const text = item.germanPhonetic;
  const plain = text.replaceAll("**", "");
  if (!/\*\*[^*\s]+\*\*/.test(text)) errors.push(`${item.id}: phonetics have no stressed syllable`);
  if (/\*/.test(text.replace(/\*\*[^*\s]+\*\*/g, ""))) errors.push(`${item.id}: unbalanced ** in phonetics`);
  // The spelling rules from section 3 of SPEC.md.
  const wrong = plain.match(/[zvwyqx]|ph|ei|ie|eu|(?<![a-zäöü])s[tp]/i);
  if (wrong) errors.push(`${item.id}: "${wrong[0]}" is not allowed in the phonetics "${plain}"`);
}

function checkItem(item: Item, expectedId: string) {
  if (item.id !== expectedId) errors.push(`${item.id}: expected the ID "${expectedId}"`);
  if (ids.has(item.id)) errors.push(`${item.id}: duplicate ID`);
  ids.add(item.id);
  for (const field of ["germanPhonetic", "bangla", "german"] as const) {
    if (!item[field]?.trim()) errors.push(`${item.id}: "${field}" is missing`);
  }
  if (!["tumi", "apni", "neutral"].includes(item.register)) errors.push(`${item.id}: "register" is missing`);
  if (item.germanPhonetic) checkPhonetic(item);
}

for (const level of levels) {
  const name = `Level ${level.day}`;
  if (!Number.isInteger(level.day) || level.day < 1 || level.day > TOTAL_LEVELS) {
    errors.push(`${name}: day must be between 1 and ${TOTAL_LEVELS}`);
  }
  if (days.has(level.day)) errors.push(`${name}: this day exists twice`);
  days.add(level.day);
  if (isReviewDay(level.day)) errors.push(`${name}: this is a generated review day and needs no content`);
  if (!level.title?.trim()) errors.push(`${name}: "title" is missing`);
  if (level.words.length < 2 || level.words.length > 3) errors.push(`${name}: needs 2-3 words`);
  if (level.phrases.length < 1 || level.phrases.length > 2) errors.push(`${name}: needs 1-2 phrases`);

  const prefix = `l${String(level.day).padStart(2, "0")}`;
  level.words.forEach((item, i) => checkItem(item, `${prefix}-w${i + 1}`));
  level.phrases.forEach((item, i) => checkItem(item, `${prefix}-p${i + 1}`));
  checkItem(level.sentence, `${prefix}-s1`);
}

if (errors.length > 0) {
  console.error(`Content check failed:\n${errors.map((error) => `  - ${error}`).join("\n")}`);
  process.exit(1);
}
console.log(`Content check passed: ${levels.length} levels, ${levels.flatMap(itemsOf).length} items.`);
