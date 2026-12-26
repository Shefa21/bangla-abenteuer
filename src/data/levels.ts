import { chapter01 } from "./levels/chapter-01.ts";
import { chapter02 } from "./levels/chapter-02.ts";
import { chapter03 } from "./levels/chapter-03.ts";
import { chapter04 } from "./levels/chapter-04.ts";
import { chapter05 } from "./levels/chapter-05.ts";
import { chapter06 } from "./levels/chapter-06.ts";
import type { Level } from "./types.ts";

/**
 * Only levels with real content belong here; the others show "Neue Level kommen bald".
 * To add a chapter, write a file such as src/data/levels/chapter-07.ts and add it to this list.
 * Run "npm run content:check" after editing.
 */
export const levels: Level[] = [...chapter01, ...chapter02, ...chapter03, ...chapter04, ...chapter05, ...chapter06];
