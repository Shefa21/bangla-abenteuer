import { allItems, findAudio, hasName } from "./lib.ts";

const audio = findAudio();
const recordable = allItems.filter((item) => !hasName(item));
const missing = recordable.filter((item) => !audio[item.id]);
for (const item of missing) console.log(`${item.id}\t${item.bangla}\t${item.german}`);
console.log(`\n${missing.length} of ${recordable.length} items have no recording yet.`);
