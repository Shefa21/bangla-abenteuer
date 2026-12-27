import { Grid, color, ramp } from "./grid";
import { animated, type Sheet } from "./sheet";

const skin = ramp("#d99361 #b87246 #8f4f30");
const ginger = ramp("#ff8d3a #e35c1b #b03c10");
const cap = ramp("#fbf6ea #ddd3bf #b9ad99");
const kurta = ramp("#6bb298 #4a927b #35706a");
const thread = color("#a3dcc2");
const trousers = ramp("#f8f2e2 #ddd2c0");
const sandal = ramp("#7a4a33 #54301f");
const clay = ramp("#d57a4b #b45a34 #8a3f24");
const tea = color("#f3bd6c");
const dark = color("#2d2027");
const lips = color("#93372f");
const white = color("#ffffff");
const steam = color("#ffffff", 8);

/** Cap, face and beard; the same size as the heads of the other people. */
const head = [
  "...WWWWWW...",
  "..WwWwWwWwq.",
  ".WwWwWwWwWwq",
  ".WWWWWWWWWqq",
  ".OssssssssSo",
  ".OsBBssBBsSo",
  ".OsEEssEEsSo",
  ".OsEEssEEsSo",
  ".OrssSSssrSo",
  ".OOOOOOOOOoo",
  ".OHTTTTTTOoo",
  ".OOOLLLLOOoo",
  "..OHOOHOOoo.",
  "...OHOOoo...",
  "....OOoo....",
];

/** Raised hand while waving, frame by frame, as with the other people. */
const waving: [number, number][] = [[19, 8], [21, 10], [19, 8], [21, 10], [19, 8], [21, 10], [19, 8], [21, 10]];

function paint(grid: Grid, frame: number, waves: boolean) {
  const bob = frame % 4 === 1 ? 1 : 0;
  const y = 1 + bob;
  const blink = frame === 7;
  const cloth = (px: number) => kurta[px < 10 ? 0 : px < 14 ? 1 : 2]!;

  // Sandals and white trousers
  grid.rect(7, 28, 4, 1, (px) => (px % 2 ? sandal[0]! : skin[0]!)).rect(13, 28, 4, 1, (px) => (px % 2 ? sandal[0]! : skin[0]!));
  grid.rect(7, 29, 4, 1, sandal[1]!).rect(13, 29, 4, 1, sandal[1]!);
  grid.rect(8, 25, 3, 3, trousers[0]!).rect(13, 25, 3, 3, (px) => trousers[px < 14 ? 0 : 1]!);

  // A long panjabi with an embroidered front
  grid.polygon([[7, 15 + bob], [17, 15 + bob], [17, 22], [18, 26], [6, 26], [7, 22]], cloth);
  grid.rect(6, 25, 12, 1, kurta[2]!).rect(15, 23, 1, 3, trousers[1]!);
  grid.rect(12, 16 + bob, 1, 4, kurta[2]!);
  for (const [px, py] of [[10, 16], [11, 17], [14, 16], [13, 17], [11, 19], [13, 19], [12, 20]] as const) grid.set(px, py + bob, thread);

  // The arm with the cup of tea
  grid.rect(5, 16 + bob, 2, 4, kurta[0]!).rect(4, 19 + bob, 2, 2, kurta[1]!);
  grid.rows(1, 17 + bob, ["tttt.", "CccdS", "CccdS", ".cd.."], { t: tea, C: clay[0]!, c: clay[1]!, d: clay[2]!, S: skin[0]! });
  grid.rect(2, 21 + bob, 3, 1, skin[1]!);

  // The other arm hangs down, or waves
  if (waves) {
    const [hx, hy] = waving[frame]!;
    grid.line(17, 16 + bob, hx - 1, hy + 3, kurta[1]!, 2);
    grid.rect(hx, hy - 1, 3, 3, skin[0]!).set(hx + 2, hy + 1, skin[1]!).set(hx, hy - 2, skin[0]!).set(hx + 2, hy - 2, skin[0]!);
  } else grid.rect(17, 16 + bob, 2, 6, kurta[2]!).rect(17, 22 + bob, 2, 2, skin[1]!);

  grid.rows(6, y, head, {
    W: cap[0]!, w: cap[1]!, q: cap[2]!, s: skin[0]!, S: skin[1]!, r: color("#c9704a"), B: ginger[2]!,
    E: blink ? skin[1]! : dark, H: ginger[0]!, O: ginger[1]!, o: ginger[2]!,
    T: waves && frame % 2 ? lips : white, L: lips,
  });
  if (blink) grid.rect(8, y + 7, 2, 1, dark).rect(13, y + 7, 2, 1, dark);

  grid.outline().shadow(12, 29.6, 8, 1.8);
  // The tea is hot.
  for (let i = 0; i < 4; i++) if ((i + frame) % 4 < 3) grid.set(2 + ((i + frame) % 2), 15 + bob - i, steam);
}

const sheet = (waves: boolean): Sheet =>
  animated(24, 31, 8, (grid, _night, frame) => paint(grid, frame, waves), { motion: waves ? "wave" : "talk" });

/** The companion with the orange beard, a cap and a cup of tea. He stands along the trail in every chapter, and waves when he says something. */
export const orangeBeard = { idle: sheet(false), waving: sheet(true) };
