import { allItems } from "./lib.ts";

const open = allItems.filter((item) => item.needsReview);
for (const item of open) {
  console.log(`${item.id}\t${item.bangla}\t${item.germanPhonetic}\t${item.german}`);
}
console.log(`\n${open.length} item(s) marked needsReview.`);
