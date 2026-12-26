import type { Sprite } from "./PixelSprite";

const ink = "#2b211e";

export const heart: Sprite = {
  rows: [
    "..oo...oo..",
    ".oaao.oaao.",
    "oawaaoaaaao",
    "oaaaaaaaaao",
    "oaaaaaaaaao",
    ".oaaaaaaao.",
    "..oaaaaao..",
    "...oaaao...",
    "....oao....",
    ".....o.....",
  ],
  palette: { o: ink, a: "#d9486b", w: "#ffd3dd" },
};

/** Small stand-in avatar on the current level. */
export const avatar: Sprite = {
  rows: [
    "..oooooo..",
    ".ohhhhhho.",
    ".ohhhhhho.",
    ".ohssssho.",
    ".osossoso.",
    ".osssssso.",
    "..osooso..",
    ".otttttto.",
    ".osttttso.",
    "..obbbbo..",
    "..oo..oo..",
  ],
  palette: { o: ink, h: "#7a4a2b", s: "#f3c39c", t: "#2f7d4f", b: "#3d4f7c" },
};

/** Placeholder scenery for phase 1; "a" takes the colour of the biome. */
export const placeholderScenery: Sprite[] = [
  {
    // bush
    rows: [
      "...oooo...",
      "..oaaaao..",
      ".oawaaaao.",
      "oaaaaawaao",
      "oawaaaaaao",
      "oaaaaaaaao",
      ".oooooooo.",
    ],
    palette: { o: ink, a: "#4f9a63", w: "#fff4d8" },
  },
  {
    // flower
    rows: [
      "..ooo..",
      ".oaaao.",
      "oaawaao",
      ".oaaao.",
      "..ogo..",
      "ogogogo",
      ".ogggo.",
      "..ooo..",
    ],
    palette: { o: ink, a: "#e0708c", w: "#fff4d8", g: "#4f9a63" },
  },
  {
    // little tree
    rows: [
      "....oo....",
      "...oaao...",
      "..oaawao..",
      ".oaaaaaao.",
      ".oawaaaao.",
      "oaaaaaaaao",
      ".oooooooo.",
      "...obbo...",
      "...obbo...",
      "...oooo...",
    ],
    palette: { o: ink, a: "#4f9a63", w: "#fff4d8", b: "#8a5a3a" },
  },
];
