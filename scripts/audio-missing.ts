import { allItems, findAudio } from "./lib.ts";

const audio = findAudio();
const missing = allItems.filter((item) => !audio[item.id]);
for (const item of missing) console.log(`${item.id}\t${item.bangla}\t${item.german}`);
console.log(`\n${missing.length} of ${allItems.length} items have no recording yet.`);
