import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { messages } from "../src/data/messages.ts";
import { wordsOf } from "../src/lib/text.ts";
import { findAudio } from "./lib.ts";

/** Writes what to say, message by message, for the person who records the Hör-Challenge. */
const file = fileURLToPath(new URL("../RECORDING-SCRIPT.md", import.meta.url));

/** Words per second at a natural pace. */
const PACE = 2.3;
const audio = findAudio();
/** One sentence per line is easier to read out. */
const sentences = (text: string) => text.match(/[^।!?]+[।!?]+/g)!.map((sentence) => sentence.trim());

const output = [
  "# Recording script: Hör-Challenge",
  "",
  `${messages.length} short voice messages, one after every chapter. Written by \`npm run recording:script\` from \`src/data/messages.ts\`, so change the texts there and not here.`,
  "",
  "## How to record",
  "",
  "1. Read the message once in your head, then **say it the way you would send it to someone on WhatsApp**. Normal Dhaka speed, not slow, not like a teacher. The app has its own button for slower.",
  "2. Every message should take about 10 to 20 seconds.",
  "3. The normal voice recorder of your phone is good enough. Hold the phone a hand’s width from your mouth, in a room with curtains or a bed. Street noise is welcome where the note says so.",
  "4. Small changes are fine if something sounds more natural to you (“আরে”, “মানে”, a laugh). Only the parts under **Must stay** have to be in there, because the questions ask about them. If you change more than that, say so, so the text in the app matches your recording.",
  "5. Save each one as **mp3** (m4a from an iPhone works too) with exactly the file name given, and put it into the folder `public/audio`.",
  "",
  "Until a recording is there, the app lets the device’s own voice read the message.",
  "",
  ...messages.flatMap((message) => [
    `## ${message.chapter}. \`${message.id}.mp3\`${audio[message.id] ? " (recorded)" : ""}`,
    "",
    `**After chapter ${message.chapter}** · about ${Math.round(wordsOf(message.bangla).length / PACE)} seconds · ${message.direction}`,
    "",
    ...sentences(message.bangla).flatMap((sentence) => [`> ${sentence}`, ">"]).slice(0, -1),
    "",
    `**Must stay:** ${message.keep}`,
    "",
    `German meaning: ${message.german}`,
    "",
  ]),
];
writeFileSync(file, output.join("\n"));
console.log(`RECORDING-SCRIPT.md: ${messages.length} messages, ${messages.filter(({ id }) => audio[id]).length} recorded.`);
