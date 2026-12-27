import { color, glow, ramp } from "./grid";
import { pink } from "./palette";
import type { Player } from "@/lib/progress";
import { animated, still, type Sheet } from "./sheet";

const cloudTones = ramp("#ffffff #f7f4fb #dcdcf0 #b9bfe0");

export const cloud: Sheet = still(46, 20, (grid) => {
  grid.puff(11, 13, 7, cloudTones, 1, 0.8);
  grid.puff(35, 13, 7, cloudTones, 2, 0.75);
  grid.puff(28, 9, 8.5, cloudTones, 3, 0.9);
  grid.puff(18, 9, 8, cloudTones, 4, 0.9);
  grid.puff(24, 13, 8, cloudTones, 5, 0.7);
  grid.rect(7, 16, 32, 2, cloudTones[2]!);
  grid.rect(10, 18, 26, 1, cloudTones[3]!);
});

const bird = { o: color("#2f3c5c"), b: color("#5f86c4"), l: color("#8fb4e6"), w: color("#fff4e0"), y: color("#f2a634"), e: color("#1d2233") };
const birdBody = [
  "..........ooo...",
  ".........oblbo..",
  "oo......obbebyy.",
  "obbooooobbbwbo..",
  ".obbblbbbbwwo...",
  "..oobbbwwwwo....",
  "....ooooooo.....",
];
const birdWings: [number, string[]][] = [
  [0, ["...oo......", "...olo.....", "...ollo....", "....obllo..", "....obbllo.", ".....obbbo.", "......obbo."]],
  [5, ["..ooooo....", "...obllloo.", "....obbbbo."]],
  [8, ["....obbbbo.", "...obbbbo..", "..obbllo...", "..ollo.....", "..oo......."]],
  [5, ["..ooooo....", "...obllloo.", "....obbbbo."]],
];

export const flyingBird: Sheet = animated(
  16,
  15,
  4,
  (grid, _night, frame) => {
    const [y, wing] = birdWings[frame]!;
    grid.rows(0, 5, birdBody, bird).rows(1, y, wing, bird);
  },
  { motion: "flap" },
);

const butterfly = { o: color("#5a3350"), a: color("#ffd166"), b: color("#f59e3f") };

export const flyingButterfly: Sheet = animated(
  9,
  7,
  2,
  (grid, _night, frame) => {
    if (frame === 0) grid.rows(0, 0, ["aa.o.o.aa", "aba.o.aba", "aabaoabaa", ".aabobaa.", "..aaoaa..", ".abaoaba.", ".aa...aa."], butterfly);
    else grid.rows(2, 0, ["a.o.o", "aa.oa", "abaoa", ".aboa", ".aaoa", ".abo.", ".a..."], butterfly);
  },
  { motion: "flap" },
);

const cat = {
  o: color("#4a2618"),
  l: color("#ffc27a"),
  a: color("#f29b4b"),
  b: color("#cf7430"),
  w: color("#fff1dc"),
  p: color("#ef8d92"),
  e: color("#2f5d3a"),
};
const catBody = [
  "..o......o..........",
  ".olo....olo.........",
  ".opao..oapo.........",
  ".olaaooaaao.........",
  "olabaabaaaao........",
  "olaaaaaaaaao........",
  "oleeaaaeeaao........",
  "olaeappaeaao........",
  "owwwwpwwwwao........",
  ".owwwwwwwwo.........",
  "..ooaaaaaoooo.......",
  "...olwwwaaaaabo.....",
  "...olwwwaabaaabo....",
  "...olwwaaabaaaabo...",
  "...olwwaaaabaaabo...",
  "...olaoaaaaaaaabo...",
  "...olaolaoaaaaabo...",
  "..owwowwoowwwabo....",
  "..oooooooooooooo....",
];
const catTails: [number, number, string[]][] = [
  [14, 9, ["...oo.", "..olao", "...oao", "...oao", "...oao", "..obo.", "ooabo.", "aabo..", "ooo..."]],
  [14, 7, ["..oo..", ".olao.", ".olao.", "..oao.", "..oao.", "...oao", "...oao", "..obo.", "ooabo.", "aabo..", "ooo..."]],
  [14, 11, ["......", "...ooo", "..olao", "..obo.", "ooabo.", "aabo..", "ooo..."]],
];

/** Frames: resting, blinking, tail up, tail down. */
export const sittingCat: Sheet = animated(
  21,
  21,
  4,
  (grid, _night, frame) => {
    const [x, y, tail] = catTails[frame === 2 ? 1 : frame === 3 ? 2 : 0]!;
    grid.rows(x, y, tail, cat).rows(0, 1, catBody, cat);
    if (frame === 1) grid.rows(2, 7, ["aa...aa", "oo...oo"], cat).rows(1, 7, ["la", "lo"], cat);
    grid.shadow(9, 19, 9, 1.8);
  },
  { motion: "cat" },
);

/** Short dark hair with faded sides, strong eyebrows, stubble, and a black T-shirt with a white mark on the chest. */
const learnerColors = {
  o: color("#241815"),
  H: color("#6b5143"),
  h: color("#453128"),
  d: color("#2f211c"),
  f: color("#94694f"),
  s: color("#f0bb92"),
  S: color("#cf9470"),
  n: color("#b57f60"),
  m: color("#a85f50"),
  e: color("#2b1b16"),
  w: color("#ffffff"),
  W: color("#c4c1d0"),
  T: color("#4d4957"),
  t: color("#2f2c37"),
  u: color("#211e28"),
  B: color("#6f8bc9"),
  b: color("#4a639f"),
  k: color("#6b3f2a"),
};
const learnerHead = [
  "....oooooooo....",
  "..oohHHHHhhhoo..",
  ".ohHHHHhHhhhhdo.",
  ".ohHHhhhhhhhhdo.",
  ".ohhhhhhhhhhddo.",
  ".offsshssssssfo.",
  ".ofsdddssdddsfo.",
  ".ofssssssssssfo.",
  "oSfswesssswesfSo",
  "oSsseesssseessSo",
  ".oSnssSSSSssnSo.",
  "..onnnmmmmnnno..",
  "...oonnnnnnoo...",
];
const learnerBody = [
  "...ooSSSSSSoo...",
  "..oTTTtSSttuuo..",
  ".oTTTTttttttuuo.",
  ".oTottttwWwWouo.",
  ".osottttttttoso.",
  ".oSouttttttuoSo.",
  "..oobbbbbbbboo..",
  "...oBbbbbbbbo...",
  "...oBbbooBbbo...",
  "...okkko.okkko..",
  "...ooooo.ooooo..",
];
/** Seen from the right, walking to the right. */
const learnerSideHead = [
  "....oooooooo....",
  "..oohHHHHHhhoo..",
  ".ohhHHHHhhhhhho.",
  ".ohhhHHhhhhhhho.",
  ".odhhhhhhhhhhho.",
  ".offfhhhhhsssso.",
  ".offfffffsssddo.",
  ".offffsssssssso.",
  ".oSffSSsssssweso",
  "..offSSssssseeso",
  "..oSSssnnnnssso.",
  "...oSsnnnnmmmso.",
  "....oonnnnnnoo..",
];
const learnerSideBody = [
  "....ooSSSSooo...",
  "...oTTttttttuo..",
  "...oTTttttwWuo..",
];
const learnerSteps: string[][] = [
  ["...oTtoTtttttuo.", "..osottttttotso.", "..oSoutttttuoSo.", "...obbbbbbbbo...", "..oBbbbbobbbbo..", ".oBbbbo..obbbbo.", "okkko.....okkko.", ".oooo.....ooooo."],
  ["...oTtTtttttuo..", "...ottTttttuuo..", "...ouossttuuo...", "...obooobbbbo...", "....oBbbbbbo....", "....oBbbbbbo....", "....okkkokko....", "....oooooooo...."],
  ["...oTttttTtttuo.", "..osotttttottso.", "..oSouttttuoSo..", "...oBbbbbbbbo...", "..obbbbobBbbbo..", ".obbbbo..oBbbbo.", "okkko.....okkko.", ".oooo.....ooooo."],
  ["...oTttttTttuo..", "...ottttttTuuo..", "...outtttossuo..", "...obbbbbooobo..", "....obbbbBbo....", "....obbbbBbo....", "....okkokkko....", "....oooooooo...."],
];

/** Frames: standing, breathing in, blinking. */
export const learnerIdle: Sheet = animated(
  16,
  26,
  3,
  (grid, _night, frame) => {
    const lift = frame === 1 ? 0 : 1;
    grid.rows(0, 13, [learnerBody[0]!, ...learnerBody], learnerColors).rows(0, lift, learnerHead, learnerColors);
    if (frame === 2) grid.rows(4, lift + 8, ["ss....ss", "oo....oo"], learnerColors);
    grid.shadow(8, 24.4, 8, 1.6);
  },
  { motion: "learner" },
);

export const learnerWalk: Sheet = animated(
  16,
  26,
  4,
  (grid, _night, frame) => {
    const lift = frame % 2 ? 0 : 1;
    grid.rows(0, 17, learnerSteps[frame]!, learnerColors).rows(0, 13, [learnerSideBody[0]!, ...learnerSideBody], learnerColors).rows(0, lift, learnerSideHead, learnerColors);
    grid.shadow(8, 24.4, 8, 1.6);
  },
  { motion: "walk" },
);

/** Long dark hair, big brown eyes, and a simple lavender dress with a belt. */
const dressColors = {
  o: color("#241815"),
  H: color("#6a4436"),
  h: color("#3f2822"),
  d: color("#2a1915"),
  s: color("#f0bb92"),
  S: color("#cf9470"),
  r: color("#f4a3a3"),
  m: color("#c25a6a"),
  e: color("#1e1420"),
  i: color("#5a3426"),
  j: color("#8a5a40"),
  w: color("#ffffff"),
  L: color("#e2d3fa"),
  l: color("#c4aef0"),
  D: color("#9a82cf"),
  b: color("#7f67b5"),
  k: color("#8a4a5e"),
  K: color("#5e2f3f"),
};
const dressHead = [
  "....oooooooo....",
  "..oohHHHHhhhoo..",
  ".ohHHHHHhhhhhdo.",
  "ohHHhhhhhhhhhhdo",
  "ohHhhhhhhhhhhhdo",
  "ohhhsssshsssshdo",
  "ohhssssssssssddo",
  "ohseeesssseeesdo",
  "ohswiesssswiesdo",
  "ohsejessssejesdo",
  "ohhrsssSSsssrhdo",
  "ohhosssmmsssohdo",
  "ohhoooossooooddo",
];
const dressBody = [
  "ohhhoossssoohhdo",
  "ohhoLLLllllDohdo",
  "ohoLLLLlllllDodo",
  "oosoLLLllllDosoo",
  ".oSoLLllllllDoS.",
  ".oSobbbbbbbbboSo",
  ".osoLLLlllllDoso",
  "..oLLLllllllDDo.",
  ".oLLLllllllllDDo",
  ".oooooooooooooo.",
  "....oso..oso....",
  "...okKo..okKo...",
];
/** Seen from the right, walking to the right. */
const dressSideHead = [
  "....oooooooo....",
  "..oohHHHHHhhoo..",
  ".ohhHHHHHhhhhho.",
  "ohhhhHHhhhhhhho.",
  "ohhhhhhhhhhhhho.",
  "ohhhhhhhhhssssso",
  "ohhhhhhhhsssseeo",
  "ohhhhhhhSssswieo",
  "ohhhhhhhSsssejeo",
  "ohhhhhhhSssrssso",
  "ohhhhhhoSssssmso",
  "ohhhhhho.oossoo.",
  "ohhhhho..osso...",
];
const dressSideBody = ["ohhhho..osso....", ".ohhoLLLllDDo...", "..ohLLLsSlDDo...", "...oLLLsSlDDo..."];
const dressSteps: string[][] = [
  ["...oLLLllllDo...", "...obbbbbbbbo...", "...oLLLllllDo...", "..oLLLllllllDo..", "..oooooooooooo..", "...oso....oso...", "..oso......oso..", ".okKo......okKo."],
  ["...oLLLllllDo...", "...obbbbbbbbo...", "...oLLLllllDo...", "...oLLLlllllDo..", "...ooooooooooo..", "......osoos.....", "......osoos.....", ".....okKokKo...."],
  ["...oLLLllllDo...", "...obbbbbbbbo...", "...oLLLllllDo...", "..oLLLllllllDo..", "..oooooooooooo..", "....oso..oso....", "...oso....oso...", "..okKo....okKo.."],
  ["...oLLLllllDo...", "...obbbbbbbbo...", "...oLLLllllDo...", "...oLLLlllllDo..", "...ooooooooooo..", "......osoos.....", "......osoos.....", ".....okKokKo...."],
];

const dressIdle: Sheet = animated(
  16,
  26,
  3,
  (grid, _night, frame) => {
    const lift = frame === 1 ? 0 : 1;
    grid.rows(0, 13, dressBody, dressColors).rows(0, lift, dressHead, dressColors);
    if (frame === 2) grid.rows(3, lift + 7, ["sss....sss", "eee....eee", "sss....sss"], dressColors);
    grid.shadow(8, 24.4, 8, 1.6);
  },
  { motion: "learner" },
);

const dressWalk: Sheet = animated(
  16,
  26,
  4,
  (grid, _night, frame) => {
    const lift = frame % 2 ? 0 : 1;
    grid.rows(0, 17, dressSteps[frame]!, dressColors).rows(0, 13, dressSideBody, dressColors).rows(0, lift, dressSideHead, dressColors);
    grid.shadow(8, 24.4, 8, 1.6);
  },
  { motion: "walk" },
);

/** The two players the learner can choose from, standing and walking. */
export const players: Record<Player, { idle: Sheet; walk: Sheet }> = {
  shirt: { idle: learnerIdle, walk: learnerWalk },
  dress: { idle: dressIdle, walk: dressWalk },
};

export const smoke: Sheet = still(9, 9, (grid) => {
  grid.ellipse(4, 4, 4, 4, color("#ffffff", 9)).ellipse(5, 5, 2.6, 2.6, color("#e4e0ee", 9)).ellipse(3, 3, 2, 2, color("#ffffff", 13));
});

export const petals: Sheet[] = [
  still(4, 4, (grid) => grid.rows(0, 0, [".aa.", "aabb", "abbc", ".bc."], { a: pink[0]!, b: pink[1]!, c: pink[2]! })),
  still(3, 3, (grid) => grid.rows(0, 0, ["ab.", "bbc", ".c."], { a: pink[0]!, b: pink[1]!, c: pink[2]! })),
];

const starRows = [["..a..", "..b..", "abbba", "..b..", "..a.."], [".a.", "aba", ".a."], ["b"]];
export const stars: Sheet[] = starRows.map((rows) =>
  still(rows[0]!.length, rows.length, (grid) => grid.rows(0, 0, rows, { a: glow("#fff1b8", 9), b: glow("#fffbe6") })),
);

export const firefly: Sheet = still(9, 9, (grid) => {
  grid.ellipse(4, 4, 4, 4, glow("#d8f06a", 3)).ellipse(4, 4, 2.3, 2.3, glow("#e8f77c", 6)).rect(4, 4, 1, 1, glow("#ffffd0")).set(3, 4, glow("#f6ff9a")).set(4, 3, glow("#f6ff9a"));
});

/** Light around a lamp or window: rings instead of a soft gradient. */
export function lightHalo(r: number): Sheet {
  return still(r * 2 + 1, r * 2 + 1, (grid) => {
    [1, 0.72, 0.45].forEach((part, i) => {
      grid.ellipse(r, r, r * part, r * part, (x, y) => ((x + y) % 2 && Math.hypot(x - r, y - r) > r * (part - 0.12) ? 0 : glow("#ffd36b", 2 + i)));
    });
  });
}

/** The shadow of a cloud that passes over the ground. */
export const cloudShadow: Sheet = still(64, 26, (grid) => {
  const tone = color("#25304a", 2);
  grid.ellipse(20, 15, 19, 8, tone).ellipse(42, 14, 20, 9, tone).ellipse(31, 9, 15, 8, tone);
});

export const moon: Sheet = still(20, 20, (grid) => {
  grid.ellipse(10, 10, 9, 9, (x, y) => (x + y > 24 ? glow("#e6d29a") : glow("#fff3c4")));
  grid.ellipse(7, 8, 1.5, 1.5, glow("#e6d29a")).ellipse(12, 13, 2, 1.5, glow("#d6bd85")).ellipse(13, 6, 1, 1, glow("#e6d29a"));
});
