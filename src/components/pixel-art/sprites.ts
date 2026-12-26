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

/** On the button of the current level. */
export const star: Sprite = {
  rows: [
    ".....oo.....",
    "....oaao....",
    "....oaao....",
    "oooowaaboooo",
    "owwwaaaabbbo",
    ".owaaaaaabo.",
    "..oaaaaabo..",
    "..oaaaaabo..",
    ".oaaaooaabo.",
    ".oaao..oabo.",
    ".ooo....ooo.",
  ],
  palette: { o: ink, a: "#ffd85c", w: "#fff3b8", b: "#e79c2d" },
};

/** The streak. */
export const flame: Sprite = {
  rows: [
    ".....o.....",
    "....oao....",
    "....oaao...",
    "..o.oaaao..",
    ".oaooaaao..",
    ".oaaaabaao.",
    "oaaabbbaao.",
    "oaabbbbbaao",
    "oaabbwbbaao",
    "oaabwwwbaao",
    ".oabwwwbao.",
    "..oobwboo..",
    "....ooo....",
  ],
  palette: { o: ink, a: "#e2562f", b: "#f7a531", w: "#ffe38a" },
};
