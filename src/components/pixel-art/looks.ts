import type { Chapter } from "@/data/chapters";
import { darker, ramp, type Color } from "./grid";
import { cloth, grass, green, lilac, paving, pink, planks, roof, slabs } from "./palette";

/** A season: which colours are replaced by which. */
export interface Look {
  id: string;
  swap: ReadonlyMap<Color, Color>;
}

function look(id: string, ...changes: [from: Color[], to: string][]): Look {
  const swap = new Map<Color, Color>();
  for (const [from, to] of changes) {
    ramp(to).forEach((tone, i) => {
      swap.set(from[i]!, tone);
      // Outlines are a darker shade of what they surround.
      swap.set(darker(from[i]!, 0.62), darker(tone, 0.62));
    });
  }
  return { id, swap };
}

/** After all biomes have been through once, the next season begins. */
const looks: Look[] = [
  look("spring"),
  look(
    "summer",
    [green, "#d8ea6c #93c648 #55983f #316b3a"],
    [grass, "#d3df72 #bbd061 #a4bd55 #87a449 #67833c"],
    [pink, "#ffe0ae #ffad62 #ee7646 #b54536"],
    [roof, "#aed0f2 #729fd8 #4b73b3 #324d86"],
    [cloth, "#8fe0d0 #3fae9f #2a8079 #1d5659"],
    [planks, "#d79a68 #c88858 #b7754b #96583a #703d2b"],
    [paving, "#e8c789 #dcb876 #cca464 #ac8450 #87643d"],
    [slabs, "#d9d0bf #cbc0ae #b9ad9b #998c7c #776a5e"],
    [lilac, "#c5d3ea #b2c3df #9fb1d0 #7f91b4 #617094"],
  ),
  look(
    "autumn",
    [green, "#ffe07e #f0ab49 #cc7434 #8b4a2c"],
    [grass, "#dccf7a #cabb68 #b7a65a #9b874b #78673e"],
    [pink, "#fff0bd #ffd366 #e8a23b #b06f2b"],
    [roof, "#b4dfa4 #74b57c #4b8b62 #30624b"],
    [cloth, "#ffd98a #eda63c #c27a2c #87502a"],
    [planks, "#c69a78 #b58766 #a37457 #855941 #633f30"],
    [paving, "#dba89a #cd9486 #bb7f73 #9b625a #774845"],
    [slabs, "#d6c5bd #c7b3ab #b59f98 #967e79 #745f5d"],
    [lilac, "#dcc6d8 #cdb2c9 #ba9cb6 #997a97 #775c78"],
  ),
  look(
    "rainy",
    [green, "#a6ecbd #58c394 #33957c #226864"],
    [grass, "#a4dda8 #88cb94 #70b685 #589a75 #417c61"],
    [pink, "#f2e6ff #d2b4f4 #a882da #7656ab"],
    [roof, "#e2c4f0 #b78cd4 #8a60ae #5f4182"],
    [cloth, "#ffb3cf #ea6a9c #b8437a #7c2c59"],
    [planks, "#cdb48e #bda27c #aa8f6b #8b7153 #67523e"],
    [paving, "#cfb7b0 #bfa49d #ab8f89 #8b706d #6a5353"],
    [slabs, "#b9cdd0 #a7bec2 #94acb2 #758e97 #586e79"],
    [lilac, "#bfd6d4 #abc6c5 #97b3b4 #789599 #5b757c"],
  ),
];

export function lookOf(chapter: Chapter): Look {
  return looks[chapter.round % looks.length]!;
}
