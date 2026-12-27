import type { CharacterId } from "@/data/speakers";
import { Grid, color, ramp, type Color } from "./grid";
import { cloth, plaster, rose, sun, teal, white } from "./palette";
import { animated, type Sheet } from "./sheet";

const skin = ramp("#e9b483 #c98a5b #a56a44");
const black = ramp("#5a4540 #392a2b #241b1f");
const grey = ramp("#f1ece6 #cfc7c4 #a39a9b");
const cheek = color("#d9785c");
const eye = color("#241b1f");
const rims = color("#8a5a3c");
const lips = color("#b4504a");
const ink = color("#2b211e");

const head = [
  "..hHHhhhhd..",
  ".hHHhhhhhhd.",
  "hHHhhhhhhhhd",
  "hhhhshhhshhd",
  "hhsssssssshd",
  "hssssssssssd",
  ".seesssseeS.",
  ".seesssseeS.",
  ".rssslLsssr.",
  "..ssssssSS..",
  "...ssssSS...",
];

interface Person {
  hair?: Color[];
  /** Main colours of the clothes, light to dark. */
  top: Color[];
  bottom: Color[];
  wear: "shirt" | "tunic" | "coat";
  style?: "short" | "bun" | "long" | "cap" | "ponytail" | "bob" | "braid" | "curly";
  /** A hairband. */
  band?: Color[];
  /** "full" is a big, bushy one with a broad smile. */
  beard?: boolean | "full";
  moustache?: boolean;
  glasses?: boolean;
  child?: boolean;
  /** What the arms do. */
  does: "wave" | "talk" | "tray" | "stand";
}

/** Raised hand while waving, frame by frame; null is an arm that hangs down. */
const waving: ([number, number] | null)[] = [[19, 9], [21, 11], [19, 9], [21, 11], [19, 9], [21, 11], null, null];

function person(description: Person): Sheet {
  const { hair = black, top, bottom, wear, style = "short", band, beard, moustache, glasses, child, does } = description;
  const paint = (grid: Grid, frame: number) => {
    const small = child ? 5 : 0;
    const bob = (does === "talk" || does === "stand") && frame % 4 === 1 ? 1 : 0;
    const y = 3 + small + bob;
    const feet = 28;
    const shoulder = 14 + small;
    const hip = child ? 24 : wear === "coat" ? 24 : wear === "tunic" ? 23 : 21;

    // Hair behind the head
    if (style === "long") grid.rect(5, y + 3, 12, 11, hair[2]!);
    if (style === "bun") grid.ellipse(11, y - 1, 3, 2.6, hair[1]!).set(10, y - 2, hair[0]!).rect(13, y - 1, 1, 1, rose[0]!);
    if (style === "ponytail") grid.ellipse(4, y + 6, 2.2, 4, hair[1]!).rect(5, y + 3, 1, 2, rose[1]!);

    if (style === "bob") grid.rect(4, y + 3, 14, 8, hair[2]!).rect(5, y + 11, 3, 1, hair[2]!).rect(14, y + 11, 3, 1, hair[2]!);
    if (style === "curly") for (const [px, py] of [[5, 3], [6, 0], [9, -1], [13, -1], [16, 1], [17, 4]] as const) grid.ellipse(px, y + py, 2, 2, hair[1]!).set(px - 1, y + py - 1, hair[0]!);

    grid.rect(7, hip - 1, 4, feet - hip, (px) => bottom[px < 9 ? 0 : 1]!).rect(12, hip - 1, 3, feet - hip, (px) => bottom[px < 13 ? 1 : 2]!);
    grid.rect(6, feet - 1, 4, 2, ink).rect(12, feet - 1, 4, 2, ink);
    grid.rect(6, shoulder, 10, hip - shoulder, (px) => top[px < 9 ? 0 : px < 14 ? 1 : 2]!);
    grid.rect(7, shoulder - 1, 8, 1, top[1]!);
    // A longer top with a round neck and side slits
    if (wear === "tunic") grid.rect(10, shoulder - 1, 3, 1, skin[1]!).rect(11, shoulder, 1, 1, skin[1]!).rect(5, hip - 2, 12, 1, top[1]!).rect(5, hip - 1, 12, 1, top[2]!);
    if (wear === "coat") grid.rect(10, shoulder - 1, 3, 3, teal[1]!).rect(11, shoulder + 2, 1, hip - shoulder - 2, top[2]!).rect(7, shoulder + 3, 2, 1, rose[1]!).rect(7, shoulder + 2, 1, 3, rose[1]!);
    if (wear === "shirt") grid.rect(10, shoulder - 1, 3, 1, skin[1]!).rect(6, hip - 1, 10, 1, bottom[2]!);

    // Arms
    const reach = child ? 4 : 6;
    if (does === "tray") {
      grid.line(5, shoulder + 1, 4, shoulder + 5, top[0]!, 2).line(16, shoulder + 1, 18, shoulder + 4, top[2]!, 2);
      grid.rect(3, shoulder + 6, 18, 2, (_px, py) => plaster[py === shoulder + 6 ? 2 : 3]!);
      for (const px of [6, 11, 16]) grid.rect(px, shoulder + 3, 3, 3, (qx, py) => (py === shoulder + 3 ? white : qx === px ? sun[2]! : sun[3]!));
      grid.rect(2, shoulder + 5, 2, 2, skin[0]!).rect(20, shoulder + 5, 2, 2, skin[1]!);
    } else {
      grid.rect(4, shoulder + 1, 2, reach, top[0]!).rect(4, shoulder + 1 + reach, 2, 2, skin[0]!);
      const hand = does === "wave" ? waving[frame]! : does === "talk" && frame % 4 >= 2 ? ([19, shoulder + 3] as const) : null;
      if (hand) {
        const lift = does === "wave" ? small : 0;
        grid.line(16, shoulder + 1, hand[0] - 1, hand[1] + lift + 2, top[1]!, 2);
        grid.rect(hand[0], hand[1] + lift - 1, 3, 3, skin[0]!).set(hand[0] + 2, hand[1] + lift + 1, skin[1]!);
      } else grid.rect(16, shoulder + 1, 2, reach, top[2]!).rect(16, shoulder + 1 + reach, 2, 2, skin[1]!);
    }

    const blink = frame === 7;
    const talks = does === "talk" && frame % 2 === 0;
    grid.rows(5, y, head, {
      h: hair[1]!, H: hair[0]!, d: hair[2]!, s: skin[0]!, S: skin[1]!, r: cheek,
      e: blink ? skin[1]! : eye, l: talks ? ink : lips, L: lips,
    });
    if (blink) grid.rect(7, y + 7, 2, 1, eye).rect(13, y + 7, 2, 1, eye);
    if (beard === "full") {
      const tone = (px: number, py: number) => hair[(px * 3 + py * 5) % 7 === 0 ? 0 : px < 8 ? 0 : px < 14 ? 1 : 2]!;
      grid.rect(5, y + 6, 1, 3, tone).rect(16, y + 6, 1, 3, tone).rect(5, y + 8, 12, 3, tone).rect(6, y + 11, 10, 1, tone).rect(7, y + 12, 8, 1, tone).rect(9, y + 13, 4, 1, hair[2]!);
      grid.rect(8, y + 8, 6, 1, hair[0]!).rect(9, y + 9, 4, 1, white).rect(10, y + 10, 2, 1, lips);
    } else if (beard) grid.rect(6, y + 8, 10, 2, (px) => hair[px < 9 ? 0 : 1]!).rect(7, y + 10, 8, 1, hair[1]!).rect(9, y + 8, 4, 1, lips).rect(9, y + 11, 4, 1, hair[2]!);
    if (moustache) grid.rect(9, y + 8, 5, 1, hair[1]!);
    if (band) grid.rect(6, y + 2, 10, 1, (px) => band[px < 10 ? 0 : 1]!);
    if (style === "braid") {
      for (let i = 0; i < 9; i++) grid.rect(i % 3 === 2 ? 5 : 4, y + 8 + i, i % 3 === 2 ? 1 : 3, 1, hair[i % 3]!);
      grid.rect(4, y + 17, 3, 1, rose[1]!).rect(5, y + 18, 1, 1, hair[1]!);
    }
    if (glasses) for (const px of [6, 12]) grid.rect(px, y + 5, 4, 1, rims).rect(px, y + 8, 4, 1, rims).rect(px, y + 6, 1, 2, rims).rect(px + 3, y + 6, 1, 2, rims).rect(10, y + 6, 2, 1, rims);
    if (style === "cap") grid.rect(6, y - 1, 10, 1, white).rect(5, y, 12, 3, (px) => (px < 9 ? white : px < 14 ? plaster[0]! : plaster[1]!)).rect(5, y + 2, 12, 1, plaster[2]!);
    grid.outline().shadow(11, 28.6, 8, 1.8);
  };
  return animated(24, 31, 8, (grid, _night, frame) => paint(grid, frame), { motion: does === "wave" ? "wave" : "talk" });
}

const jeans = ramp("#8fb0de #5f82b8 #42608f");
const khaki = ramp("#e6d3a3 #c4a873 #96794c");
const cream = ramp("#ffffff #f3ead8 #cfc0a5");
const violet = ramp("#c9b0f0 #9276cc #654f9c");
const leaf = ramp("#a8e0a0 #5bb070 #3a8054");

/** Friendly people for the map, in everyday clothes. All of them are made up, not portraits. */
export const people: Record<string, Sheet> = {
  aunty: person({ top: rose, bottom: jeans, wear: "tunic", style: "bun", does: "wave" }),
  father: person({ hair: grey, top: cream, bottom: khaki, wear: "shirt", beard: true, glasses: true, does: "wave" }),
  sister: person({ top: sun, bottom: jeans, wear: "tunic", style: "long", does: "wave" }),
  child: person({ top: sun, bottom: jeans, wear: "shirt", child: true, does: "wave" }),
  teaMan: person({ top: leaf, bottom: khaki, wear: "shirt", style: "cap", beard: true, does: "tray" }),
  cook: person({ top: cream, bottom: jeans, wear: "shirt", style: "cap", does: "wave" }),
  neighbour: person({ top: violet, bottom: khaki, wear: "shirt", does: "talk" }),
  friend: person({ top: leaf, bottom: jeans, wear: "shirt", style: "ponytail", does: "talk" }),
  traveller: person({ top: sun, bottom: jeans, wear: "shirt", glasses: true, does: "wave" }),
  doctor: person({ top: cream, bottom: jeans, wear: "coat", style: "ponytail", does: "wave" }),
  guard: person({ top: jeans, bottom: ramp("#5f6a94 #454e74 #2f3654"), wear: "shirt", does: "wave" }),
};

const ginger = ramp("#ffb257 #f2832b #c2591a");
const companion: Omit<Person, "does"> = { hair: ginger, top: teal, bottom: khaki, wear: "shirt", beard: "full" };

/** The companion with the orange beard. He stands along the trail in every chapter, and waves when he says something. */
export const orangeBeard = { idle: person({ ...companion, does: "stand" }), waving: person({ ...companion, does: "wave" }) };

const brown = ramp("#8a5f49 #5e3d30 #3f2822");
const navy = ramp("#7f8fd0 #4d5ca6 #333f7a");

/** Everyone who talks in the lessons. Made up as well, and each one easy to recognise. */
export const cast: Record<CharacterId, Sheet> = {
  tante: people.aunty!,
  nachbarin: person({ hair: grey, top: violet, bottom: khaki, wear: "tunic", style: "bun", glasses: true, does: "talk" }),
  gast: person({ hair: grey, top: teal, bottom: khaki, wear: "shirt", moustache: true, does: "talk" }),
  teeverkaeufer: people.teaMan!,
  haendler: person({ top: cream, bottom: jeans, wear: "shirt", style: "cap", moustache: true, does: "talk" }),
  rikschafahrer: person({ top: rose, bottom: khaki, wear: "shirt", style: "cap", does: "talk" }),
  passant: person({ hair: grey, top: jeans, bottom: khaki, wear: "shirt", glasses: true, moustache: true, does: "talk" }),
  schaffner: person({ top: teal, bottom: navy, wear: "shirt", beard: true, does: "talk" }),
  aerztin: person({ top: cream, bottom: navy, wear: "shirt", style: "bob", glasses: true, does: "talk" }),
  apotheker: person({ hair: brown, top: cream, bottom: khaki, wear: "shirt", moustache: true, does: "talk" }),
  fahim: person({ top: navy, bottom: khaki, wear: "shirt", does: "talk" }),
  sadman: person({ top: cloth, bottom: jeans, wear: "shirt", glasses: true, does: "talk" }),
  alvi: person({ hair: brown, top: sun, bottom: jeans, wear: "shirt", style: "curly", does: "talk" }),
  tanvir: person({ top: leaf, bottom: khaki, wear: "shirt", beard: true, does: "talk" }),
  shefa: person({ top: rose, bottom: jeans, wear: "shirt", style: "long", does: "talk" }),
  subah: person({ top: sun, bottom: jeans, wear: "tunic", style: "ponytail", does: "talk" }),
  shaira: person({ hair: brown, top: violet, bottom: navy, wear: "shirt", style: "bun", glasses: true, does: "talk" }),
  meem: person({ top: leaf, bottom: navy, wear: "tunic", style: "bob", band: cloth, does: "talk" }),
  afra: person({ hair: brown, top: teal, bottom: jeans, wear: "shirt", style: "long", band: sun, does: "talk" }),
  anika: person({ top: cloth, bottom: navy, wear: "tunic", style: "braid", does: "talk" }),
};

/** For drivers, who are drawn with their vehicles. */
export const driver = { skin, trousers: jeans, hair: black, eye };
