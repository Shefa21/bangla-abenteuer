import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { audioDir, findAudio, generatedDir, recordable } from "./lib.ts";

const audio = findAudio();
const known = new Set(recordable.map((item) => item.id));
for (const id of Object.keys(audio)) {
  if (!known.has(id.replace(/@m$/, ""))) console.warn(`Warning: public/audio has "${id}", but no item uses this ID.`);
}

mkdirSync(generatedDir, { recursive: true });
writeFileSync(`${generatedDir}audio-manifest.json`, `${JSON.stringify(audio, null, 2)}\n`);

// For the service worker, which keeps every recording on the device: a file is loaded again when its version changes.
const versions: Record<string, string> = {};
for (const url of Object.values(audio)) {
  versions[url] = createHash("sha256").update(readFileSync(audioDir + url.slice("/audio/".length))).digest("hex").slice(0, 12);
}
writeFileSync(`${audioDir}../audio-list.json`, `${JSON.stringify(versions)}\n`);
console.log(`Audio manifest: ${Object.keys(audio).length} recording(s).`);
