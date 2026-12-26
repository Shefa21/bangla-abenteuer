import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chapters } from "../src/data/chapters.ts";
import { levels } from "../src/data/levels.ts";
import { speakers } from "../src/data/speakers.ts";
import type { DialogueLine, Item, Spoken } from "../src/data/types.ts";
import { allItems } from "./lib.ts";

/** Writes all Bangla into one file that a native speaker can read from top to bottom. */
const file = fileURLToPath(new URL("../BANGLA-REVIEW.md", import.meta.url));

/** What was already written into the last column, by item ID. It is never lost. */
const corrections = new Map<string, string>();
if (existsSync(file)) {
  for (const row of readFileSync(file, "utf8").split(/\r?\n/)) {
    const cells = row.split("|").map((cell) => cell.trim());
    const id = cells[1] ?? "";
    const text = cells.slice(cells.length - 2, -1)[0] ?? "";
    if (/^l\d\d-[wpsd]\d+$/.test(id) && text) corrections.set(id, text);
  }
}

const plain = (item: Spoken) => item.germanPhonetic.replaceAll("**", "");
const row = (cells: string[]) => `| ${cells.map((cell) => cell.replaceAll("|", "/")).join(" | ")} |`;
const table = (head: string[], rows: string[][]) => [row(head), row(head.map(() => "---")), ...rows.map(row), ""];
const mark = (item: Spoken) => (item.needsReview ? "❓ " : "") + item.bangla;
const correction = (item: Spoken) => corrections.get(item.id) ?? "";

const itemTable = (title: string, items: Item[]) => [
  `**${title}**`,
  "",
  ...table(["ID", "Bangla", "How Germans read it", "German", "Tip in the app", "Correction"], items.map((item) => [item.id, mark(item), plain(item), item.german, item.tip ?? "", correction(item)])),
];
const dialogueTable = (scene: string, lines: DialogueLine[]) => [
  `**Dialogue** (${scene})`,
  "",
  ...table(
    ["ID", "Who", "Bangla", "How Germans read it", "German", "Correction"],
    lines.map((line) => [line.id, line.speaker === "learner" ? "**Learner**" : speakers[line.speaker], mark(line), plain(line), line.german, correction(line)]),
  ),
];

const open = allItems.filter((item) => item.needsReview);
const written = chapters.filter((chapter) => levels.some((level) => level.number === chapter.firstLevel));
const output = [
  "# All Bangla in the app",
  "",
  `${levels.length} levels, ${allItems.length} entries. Written by \`npm run content:review\` from the lessons.`,
  "",
  "How to check: read the **Bangla** column. If something sounds wrong or bookish, write the better version into the last column, **Correction**. Leave it empty if the line is fine. Only that column is kept when this file is written again.",
  "",
  "`{name}` stands for the learner's own name.",
  "",
  `## Please look at these first (${open.length})`,
  "",
  "Answer in the Correction column of the same ID further down, where the line has a ❓.",
  "",
  ...table(["Entry", "Bangla", "Question"], open.map((item) => [`${item.id} `.trim(), item.bangla, item.needsReview!]).map(([id, ...rest]) => [`\`${id}\``, ...rest])),
  ...written.flatMap((chapter) => [
    `## Chapter ${chapter.number}: ${chapter.title}`,
    "",
    ...levels
      .filter((level) => level.number >= chapter.firstLevel && level.number <= chapter.lastLevel)
      .flatMap((level) => [
        `### Level ${level.number}: ${level.title}`,
        "",
        level.situation,
        "",
        ...(level.kind === "teach" ? [...itemTable("Words", level.words), ...itemTable("Phrases", level.phrases), ...itemTable("Sentences", level.sentences)] : []),
        ...dialogueTable(level.dialogue.scene, level.dialogue.lines),
      ]),
  ]),
];
writeFileSync(file, output.join("\n"));
console.log(`BANGLA-REVIEW.md: ${allItems.length} entries, ${open.length} open questions, ${corrections.size} corrections kept.`);
for (const [id, text] of corrections) console.log(`  ${id}: ${text}`);
