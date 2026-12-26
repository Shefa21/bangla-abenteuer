import type { Biome } from "@/data/chapters";
import { Grid, color, darker } from "../grid";
import { flyingBird, sittingCat } from "../shared";
import { still, type Sheet } from "../sheet";
import { liebe } from "./liebe";
import type { BiomeArt } from "./types";

const finished: Record<string, BiomeArt> = { liebe };

const bush = [
  "...oooo...",
  "..oaaaao..",
  ".oawaaaao.",
  "oaaaaawaao",
  "oawaaaaaao",
  "oaaaaaaaao",
  ".oooooooo.",
];
const flower = ["..ooo..", ".oaaao.", "oaawaao", ".oaaao.", "..ogo..", "ogogogo", ".ogggo.", "..ooo.."];
const tree = [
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
];

/** Simple stand-in for biomes that are not drawn yet, in their own colours. */
function standIn(biome: Biome): BiomeArt {
  const ground = color(biome.ground);
  const palette = {
    o: color("#2b211e"),
    w: color("#fff4d8"),
    g: color("#4f9a63"),
    b: color("#8a5a3a"),
    a: color(biome.plant),
  };
  const sprite = (rows: string[]): Sheet => {
    const small = Grid.fromRows(rows, palette);
    return still(small.w * 2, small.h * 2, (grid) => grid.rect(0, 0, grid.w, grid.h, (x, y) => small.get(x >> 1, y >> 1)));
  };
  const tones = [ground, darker(ground, 0.03), darker(ground, 0.06), darker(ground, 0.12), darker(ground, 0.2)];
  return {
    sprites: { bush: sprite(bush), flower: sprite(flower), tree: sprite(tree) },
    ground: { tones, motifs: [{ weight: 1, rows: ["b.b", ".b."], colors: { b: tones[3]! } }] },
    clusters: [
      { props: [{ sprite: "tree", x: 0, y: 0 }, { sprite: "bush", x: 22, y: 6, optional: true }, { sprite: "flower", x: -20, y: 8, optional: true }] },
      { props: [{ sprite: "bush", x: 0, y: 0 }, { sprite: "flower", x: 22, y: 4, optional: true }] },
    ],
    fillers: [],
  };
}

const cache = new Map<string, BiomeArt>();

export function biomeArt(biome: Biome): BiomeArt {
  let art = cache.get(biome.id);
  if (!art) {
    art = finished[biome.id] ?? standIn(biome);
    cache.set(biome.id, art);
  }
  return art;
}

/** Sprites that can appear in every biome. */
const guests: Record<string, Sheet> = { cat: sittingCat, bird: flyingBird };

export function findSheet(art: BiomeArt, name: string): Sheet {
  const sheet = art.sprites[name] ?? guests[name];
  if (!sheet) throw new Error(`Unknown sprite: ${name}`);
  return sheet;
}
