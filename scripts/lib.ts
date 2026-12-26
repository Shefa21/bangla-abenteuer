import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { levels } from "../src/data/levels.ts";
import type { Level, Spoken } from "../src/data/types.ts";
import { NAME } from "../src/lib/personal.ts";

export const audioDir = fileURLToPath(new URL("../public/audio/", import.meta.url));
export const generatedDir = fileURLToPath(new URL("../src/generated/", import.meta.url));

/** Everything in a level that can be heard. */
export function itemsOf(level: Level): Spoken[] {
  const items = level.kind === "teach" ? [...level.words, ...level.phrases, ...level.sentences] : [];
  return [...items, ...level.dialogue.lines];
}

export const allItems: Spoken[] = levels.flatMap(itemsOf);

/** A recording cannot say the name of every learner, so these are always spoken by the device. */
export const hasName = (item: Spoken) => item.bangla.includes(NAME);

/** Item ID -> public URL. An .mp3 wins over an .m4a with the same name. */
export function findAudio(): Record<string, string> {
  const files = existsSync(audioDir) ? readdirSync(audioDir).sort() : [];
  const audio: Record<string, string> = {};
  for (const extension of [".m4a", ".mp3"]) {
    for (const file of files) {
      if (file.endsWith(extension)) audio[file.slice(0, -extension.length)] = `/audio/${file}`;
    }
  }
  for (const item of allItems.filter(hasName)) delete audio[item.id];
  return audio;
}
