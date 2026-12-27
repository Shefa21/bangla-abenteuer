import type { Sprite } from "./PixelSprite";

/**
 * The logo: the Bangla letter ব and the German ü, joined by a heart, on emerald and terracotta.
 * The app shows it with <AppLogo>, and "npm run icons" makes the icon files from it.
 */
const palette = {
  o: "#141019",
  e: "#1f6b4c", E: "#2f8a63", f: "#154c37",
  t: "#a9472f", T: "#c9623f", v: "#7c3122",
  g: "#f4b942", G: "#ffdc8a",
  c: "#f5ebd6", C: "#ffffff",
  h: "#ff6b8b", H: "#ffc2cf",
};

const letters = [
  "................................",
  "................................",
  "................................",
  "................................",
  ".............hho.hho............",
  ".............hHhhhho............",
  ".............hhhhhho............",
  ".............ohhhhoo............",
  ".............oohhoo.............",
  "..............oooo..............",
  "...............oo.CCCo...CCCo...",
  "....GGGGGGGGGGGGo.ccco...ccco...",
  "....ggggggggggggo.ccco...ccco...",
  "....ggggggggggggo.oooo...oooo...",
  "....oooooooggggoo.ooo....ooo....",
  "....ooooooGggggo..CCCo...CCCo...",
  "........GGgggggo..ccco...ccco...",
  ".......Ggggggggo..ccco...ccco...",
  "......Ggggoogggo..ccco...ccco...",
  ".....Ggggooogggo..ccco...ccco...",
  ".....ggggo..gggo..ccco...ccco...",
  ".....ogggGo.gggo..ccco...ccco...",
  ".....oogggGogggo..ccco...ccco...",
  "......oogggGgggo..ccco...ccco...",
  ".......ooggggggo..ccco...ccco...",
  "........oogggggo..cccCCCCccco...",
  ".........ooggggo..cccccccccco...",
  "..........oogggo..occccccccco...",
  "...........ooooo..ooooooooooo...",
  "............ooo....ooooooooo....",
  "................................",
  "................................",
];

/** Set by hand for browser tabs: every line is a whole pixel wide at 16 x 16. */
const smallLetters = [
  "................",
  "................",
  "......h.h.......",
  "......hhh.......",
  ".......h........",
  "..gggggg.cc.cc..",
  ".....gg.........",
  "....ggg..cc.cc..",
  "...gg.g..cc.cc..",
  "..gg..g..cc.cc..",
  "...gg.g..cc.cc..",
  "....ggg..cc.cc..",
  ".....gg..ccccc..",
  "......g...cccc..",
  "................",
  "................",
];

/** How far the rounded corners reach into the first rows. */
const corner = [5, 3, 2, 1, 1];
const smallCorner = [2, 1];

/** The letters on a badge with a dark outline. */
function badge(front: string[], cut: number[]): Sprite {
  const size = front.length;
  const inside = (x: number, y: number) => {
    const row = Math.min(y, size - 1 - y);
    const column = Math.min(x, size - 1 - x);
    return row >= 0 && column >= (cut[row] ?? 0);
  };
  const pixel = (x: number, y: number) => {
    if (!inside(x, y)) return ".";
    if (!inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)) return "o";
    const drawn = front[y]![x]!;
    if (drawn !== ".") return drawn;
    const left = x < size / 2;
    // Light from above, but only where there is room for it
    if (size >= 32 && !inside(x, y - 2)) return left ? "E" : "T";
    if (size >= 32 && y >= size - 3) return left ? "f" : "v";
    return left ? "e" : "t";
  };
  return { palette, rows: Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => pixel(x, y)).join("")) };
}

export const logo = badge(letters, corner);
export const smallLogo = badge(smallLetters, smallCorner);

/** The letters on a plain square with extra space around them, for phones that cut out their own shape. */
export function squareLogo(room: number): Sprite {
  const size = letters.length + 2 * room;
  const pixel = (x: number, y: number) => {
    const drawn = letters[y - room]?.[x - room] ?? ".";
    return drawn !== "." ? drawn : x < size / 2 ? "e" : "t";
  };
  return { palette, rows: Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => pixel(x, y)).join("")) };
}
