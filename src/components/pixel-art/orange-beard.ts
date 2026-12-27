import { Grid, color, ramp } from "./grid";
import { white } from "./palette";
import { animated, type Sheet } from "./sheet";

const skin = ramp("#d99361 #b87246 #8f4f30");
const ginger = ramp("#ff8d3a #e35c1b #b03c10");
const cap = ramp("#fbf6ea #ddd3bf #b9ad99");
const kurta = ramp("#6bb298 #4a927b #35706a");
const thread = color("#a3dcc2");
const trousers = ramp("#f8f2e2 #ddd2c0 #b5a999");
const sandal = ramp("#7a4a33 #54301f");
const clay = ramp("#d57a4b #b45a34 #8a3f24");
const tea = color("#f3bd6c");
const dark = color("#2d2027");
const lips = color("#93372f");
const steam = [color("#ffffff", 12), color("#ffffff", 7)];

const head = [
  ".....WWWWWW.....",
  "...WwWwWwWwpp...",
  "..WwWwWwWwWwpp..",
  ".WwWwWwWwWwWwpp.",
  ".WWWWWWWWWWpppq.",
  ".OsssssssssssSo.",
  ".OssBBssssBBsSo.",
  ".OsBssssssssBSo.",
  "SOssGEssssGEsSoS",
  "SOssEEssssEEsSoS",
  "SOrrsssSSsssrroS",
  ".OOOOOOOOOOOOoo.",
  ".HOOLTTTTTTLOoo.",
  ".OHOOLLLLLLOOoo.",
  "..OOHOssssOHoo..",
  "..OHOOHOOHOOoo..",
  "...OOHOOHOooo...",
  ".....Oooooo.....",
];

const hand = [
  "....s.s..",
  "..s.s.s.s",
  "..s.s.s.s",
  "..sssssss",
  "s.ssssss.",
  "ssssssS..",
  ".ssssS...",
  "..sss....",
];
/** Rows of the hand that tilt to and fro. */
const FINGERS = 4;
const tilt = [-1, 0, 1, 0];

const cup = [
  "..tttttt.",
  "ssCccccd.",
  "SSCccccds",
  "ssCccccdS",
  ".SSCccdS.",
  "..ssssS..",
  "...sSS...",
];

function paint(grid: Grid, frame: number, talks: boolean) {
  const bob = frame % 4 === 1 ? 1 : 0;
  const y = 1 + bob;
  const blink = frame === 7;
  const cloth = (px: number) => kurta[px < 13 ? 0 : px < 23 ? 1 : 2]!;

  // Legs and sandals
  grid.rect(14, 37, 4, 4, (px) => trousers[px < 17 ? 0 : 1]!).rect(21, 37, 4, 4, (px) => trousers[px < 23 ? 0 : 1]!);
  grid.rect(14, 40, 4, 1, trousers[2]!).rect(21, 40, 4, 1, trousers[2]!);
  for (const x of [12, 21]) grid.rect(x + 1, 41, 4, 1, skin[1]!).rect(x, 42, 6, 1, (px) => (px % 2 ? sandal[0]! : skin[0]!)).rect(x, 43, 6, 1, sandal[1]!);

  // Kurta with an embroidered front and a slit at the side
  grid.polygon([[14, 18], [25, 18], [27, 21], [27, 31], [28, 38], [11, 38], [12, 31], [12, 21]], cloth);
  grid.rect(11, 37, 17, 1, kurta[2]!).rect(25, 34, 1, 4, trousers[1]!);
  grid.line(15, 32, 18, 35, kurta[2]!).line(24, 30, 22, 32, kurta[2]!).rect(13, 23, 1, 4, kurta[2]!).rect(26, 23, 1, 8, kurta[2]!);
  for (let i = 0; i < 4; i++) grid.set(17 - (i % 2), 20 + i, thread).set(21 + (i % 2), 20 + i, thread);
  grid.set(17, 24, thread).set(21, 24, thread).set(18, 25, thread).set(20, 25, thread).set(19, 26, thread).rect(19, 19, 1, 5, kurta[2]!).set(19, 21, thread);

  // The arm with the cup
  grid.polygon([[14, 19 + bob], [13, 25 + bob], [10, 28 + bob], [6, 28 + bob], [6, 25 + bob], [9, 24 + bob], [11, 20 + bob]], (px, py) => kurta[py > 26 + bob ? 2 : px < 11 ? 0 : 1]!);
  grid.rect(6, 24 + bob, 3, 1, skin[1]!);
  grid.rows(1, 17 + bob, cup, { t: tea, C: clay[0]!, c: clay[1]!, d: clay[2]!, s: skin[0]!, S: skin[1]! });

  // The raised arm
  grid.polygon([[25, 19 + bob], [28, 21 + bob], [30, 23 + bob], [31, 19 + bob], [35, 20 + bob], [34, 26 + bob], [31, 28 + bob], [28, 27 + bob], [25, 24 + bob]], (px, py) => kurta[py > 25 + bob ? 2 : px > 30 && px < 33 ? 0 : 1]!);
  hand.forEach((row, i) => grid.rows(28 + (talks && i < FINGERS ? tilt[frame % 4]! : 0), 11 + bob + i, [row], { s: skin[0]!, S: skin[1]! }));

  grid.rows(11, y, head, {
    W: cap[0]!, w: cap[1]!, p: cap[1]!, q: cap[2]!, s: skin[0]!, S: skin[1]!, r: color("#c9704a"), B: dark,
    E: blink ? skin[1]! : dark, G: blink ? skin[1]! : white, H: ginger[0]!, O: ginger[1]!, o: ginger[2]!,
    T: talks && frame % 2 ? lips : white, L: lips,
  });
  if (blink) grid.rect(15, y + 9, 2, 1, dark).rect(21, y + 9, 2, 1, dark);

  grid.outline().shadow(19.5, 43.6, 11, 1.8);
  // The tea is hot.
  for (let i = 0; i < 7; i++) {
    const sway = [0, 1, 1, 0][(i + frame) % 4]!;
    if ((i + frame) % 8 < 5) grid.set(4 + sway, 15 + bob - i, steam[i > 3 ? 1 : 0]!);
    if ((i + frame + 3) % 8 < 4) grid.set(7 - sway, 14 + bob - i, steam[i > 2 ? 1 : 0]!);
  }
}

const sheet = (talks: boolean): Sheet =>
  animated(39, 46, 8, (grid, _night, frame) => paint(grid, frame, talks), { motion: talks ? "wave" : "talk" });

/** The companion with the orange beard, a cap and a cup of tea. He stands along the trail in every chapter, and waves when he says something. */
export const orangeBeard = { idle: sheet(false), waving: sheet(true) };
