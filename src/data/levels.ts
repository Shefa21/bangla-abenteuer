import { chapter01 } from "./levels/chapter-01.ts";
import type { Level } from "./types.ts";

/**
 * Only levels with real content belong here; the others show "Neue Level kommen bald".
 * To add a chapter, write src/data/levels/chapter-02.ts and add it to this list.
 * Run "npm run content:check" after editing.
 */
export const levels: Level[] = [...chapter01];
