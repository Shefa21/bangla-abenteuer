import { chapter01 } from "./levels/chapter-01.ts";
import { chapter02 } from "./levels/chapter-02.ts";
import { chapter03 } from "./levels/chapter-03.ts";
import { chapter04 } from "./levels/chapter-04.ts";
import { chapter05 } from "./levels/chapter-05.ts";
import { chapter06 } from "./levels/chapter-06.ts";
import { chapter07 } from "./levels/chapter-07.ts";
import { chapter08 } from "./levels/chapter-08.ts";
import { chapter09 } from "./levels/chapter-09.ts";
import { chapter10 } from "./levels/chapter-10.ts";
import { chapter11 } from "./levels/chapter-11.ts";
import { chapter12 } from "./levels/chapter-12.ts";
import { chapter13 } from "./levels/chapter-13.ts";
import { chapter14 } from "./levels/chapter-14.ts";
import { chapter15 } from "./levels/chapter-15.ts";
import { chapter16 } from "./levels/chapter-16.ts";
import { chapter17 } from "./levels/chapter-17.ts";
import { chapter18 } from "./levels/chapter-18.ts";
import { chapter19 } from "./levels/chapter-19.ts";
import { chapter20 } from "./levels/chapter-20.ts";
import { chapter21 } from "./levels/chapter-21.ts";
import { chapter22 } from "./levels/chapter-22.ts";
import { chapter23 } from "./levels/chapter-23.ts";
import { chapter24 } from "./levels/chapter-24.ts";
import { chapter25 } from "./levels/chapter-25.ts";
import type { Level } from "./types.ts";

/**
 * Only levels with real content belong here; the others show "Neue Level kommen bald".
 * To add a chapter, write a file such as src/data/levels/chapter-11.ts and add it to this list.
 * Run "npm run content:check" after editing.
 */
export const levels: Level[] = [
  ...chapter01,
  ...chapter02,
  ...chapter03,
  ...chapter04,
  ...chapter05,
  ...chapter06,
  ...chapter07,
  ...chapter08,
  ...chapter09,
  ...chapter10,
  ...chapter11,
  ...chapter12,
  ...chapter13,
  ...chapter14,
  ...chapter15,
  ...chapter16,
  ...chapter17,
  ...chapter18,
  ...chapter19,
  ...chapter20,
  ...chapter21,
  ...chapter22,
  ...chapter23,
  ...chapter24,
  ...chapter25,
];
