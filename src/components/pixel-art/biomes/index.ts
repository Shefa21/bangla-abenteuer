import type { Biome } from "@/data/chapters";
import { people } from "../people";
import { flyingBird, sittingCat } from "../shared";
import type { Sheet } from "../sheet";
import { alltag } from "./alltag";
import { dhaka } from "./dhaka";
import { essen } from "./essen";
import { familie } from "./familie";
import { freunde } from "./freunde";
import { hochzeit } from "./hochzeit";
import { meer } from "./meer";
import { notfall } from "./notfall";
import type { BiomeArt } from "./types";

/** Compliments, complaints and the chapters after the two rounds happen in places the learner already knows, in another season. */
const biomes: Record<string, BiomeArt> = { familie, freunde, essen, alltag, dhaka, notfall, meer, hochzeit, komplimente: freunde, meckern: dhaka, feste: hochzeit, zuhause: familie, einkaufen: essen, traeume: freunde, damals: alltag };

export function biomeArt(biome: Biome): BiomeArt {
  const art = biomes[biome.id];
  if (!art) throw new Error(`No scenery for the biome: ${biome.id}`);
  return art;
}

/** Sprites that can appear in every biome. */
const guests: Record<string, Sheet> = { ...people, cat: sittingCat, bird: flyingBird };

/** Nobody is in two places at once: people and the cat appear once per chapter. */
export function isUnique(name: string): boolean {
  return name in guests;
}

export function findSheet(art: BiomeArt, name: string): Sheet {
  const sheet = art.sprites[name] ?? guests[name];
  if (!sheet) throw new Error(`Unknown sprite: ${name}`);
  return sheet;
}
