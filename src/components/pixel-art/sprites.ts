import type { Sprite } from "./PixelSprite";

const ink = "#2b211e";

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

/** On the button of a boss level. */
export const crown: Sprite = {
  rows: [
    ".....oo.....",
    "....oaao....",
    "o...oaao...o",
    "ao.oaaaao.oa",
    "aaooaaaaooaa",
    "awaaaaaaaaba",
    "owaaaaaaaabo",
    "owarrarrarbo",
    "oaaaaaaaaabo",
    ".oooooooooo.",
  ],
  palette: { o: ink, a: "#ffd85c", w: "#fff3b8", b: "#e79c2d", r: "#d9486b" },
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

/** Every finished level lights one, so the path behind the learner is bright. */
export const lantern: Sprite = {
  rows: [
    "....ooo....",
    "...o...o...",
    "..ooooooo..",
    ".ommmmmmmo.",
    "..ogggggo..",
    ".oggwwwggo.",
    ".ogwwfwwgo.",
    ".ogwfffwgo.",
    ".ogwfffwgo.",
    ".oggwfwggo.",
    "..ogggggo..",
    ".ommmmmmmo.",
    "..ooooooo..",
  ],
  palette: { o: ink, m: "#8a4b32", g: "#ffc24a", w: "#fff3b8", f: "#f58a3c" },
};

/** On locked levels, in the colours of the stone. */
export const padlock: Sprite = {
  rows: [
    "..oooo..",
    ".o....o.",
    ".o....o.",
    "oooooooo",
    "oaaaaaao",
    "oaaooaao",
    "oaaooaao",
    "oaaaaaao",
    "oooooooo",
  ],
  palette: { o: "var(--padlock)", a: "var(--tile-dark)" },
};

/** The tip of a speech bubble. It covers the edge of the box above it. */
export const bubbleTip: Sprite = {
  rows: ["oaaao", ".oao.", "..o.."],
  palette: { o: "var(--bar-edge)", a: "var(--bar)" },
};

/** A phone with a voice message on its screen. */
export const phone: Sprite = {
  rows: [
    ".oooooooooooo.",
    "okkkkkkkkkkkKo",
    "okkkkoookkkkKo",
    "okssssssssssKo",
    "okswwwbwwwwsKo",
    "okswwwbwwwwsKo",
    "okswbwbwbwwsKo",
    "okswbwbwbwwsKo",
    "okswbwbwbwwsKo",
    "okswbwbwbwwsKo",
    "okswwwbwwwwsKo",
    "okswwwbwwwwsKo",
    "okswwwwwwwwsKo",
    "okssssssssssKo",
    "okkkkkkkkkkkKo",
    "okkkkkookkkkKo",
    "okkkkkookkkkKo",
    ".oooooooooooo.",
  ],
  palette: { o: ink, k: "#4f5f9e", K: "#38447a", s: "#8fd9e8", w: "#fffaf0", b: "#2f7d4f" },
};
