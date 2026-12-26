import { mkdirSync, writeFileSync } from "node:fs";
import { allItems, findAudio, generatedDir } from "./lib.ts";

const audio = findAudio();
const known = new Set(allItems.map((item) => item.id));
for (const id of Object.keys(audio)) {
  if (!known.has(id)) console.warn(`Warning: public/audio has "${id}", but no item uses this ID.`);
}

mkdirSync(generatedDir, { recursive: true });
writeFileSync(`${generatedDir}audio-manifest.json`, `${JSON.stringify(audio, null, 2)}\n`);
console.log(`Audio manifest: ${Object.keys(audio).length} recording(s).`);
