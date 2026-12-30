import { LEVELS_PER_CHAPTER, TOTAL_LEVELS } from "./course.ts";

export interface Biome {
  id: string;
  title: string;
  subtitle: string;
  /** Header card colour; has to stay readable with dark text. */
  accent: string;
  /** The round it starts with, for places that look like an earlier one. The 4 seasons and the scenes of a place take turns: 11 is rain and the bus in Dhaka. */
  season?: number;
}

export interface Chapter {
  number: number;
  /** The biome title; the second time around with "II". */
  title: string;
  firstLevel: number;
  lastLevel: number;
  biome: Biome;
  /** Scenes and colours change with it. It goes up every time the biomes start again. */
  round: number;
}

/** The biomes repeat in this order, one per chapter. Greetings come first. */
export const biomes: Biome[] = [
  { id: "familie", title: "Hallo & Familie", subtitle: "Willkommen bei uns", accent: "#f2bd62" },
  { id: "freunde", title: "Menschen & Gefühle", subtitle: "Worte, die verbinden", accent: "#f4a3b5" },
  { id: "essen", title: "Essen & Cha", subtitle: "Bitte noch ein Shingara", accent: "#eb9d6c" },
  { id: "alltag", title: "Alltag & Reaktionen", subtitle: "Kleine Worte, große Wirkung", accent: "#9fd1a0" },
  { id: "dhaka", title: "In Dhaka unterwegs", subtitle: "Rikscha, rechts, links, los", accent: "#7fcabb" },
  { id: "notfall", title: "Notfall-Sätze", subtitle: "Gut, wenn man sie kennt", accent: "#bcaede" },
  { id: "meer", title: "Am Strand von Cox’s Bazar", subtitle: "Sand, Wellen und Kokosnuss", accent: "#8fd3e0" },
  { id: "hochzeit", title: "Auf der Hochzeit", subtitle: "Henna, Biryani und Tanz", accent: "#f0a08e" },
  { id: "komplimente", title: "Schöne Worte", subtitle: "Komplimente machen und annehmen", accent: "#f7c96a", season: 1 },
  { id: "meckern", title: "Dampf ablassen", subtitle: "Schimpfen verbindet", accent: "#b9c4d6", season: 11 },
];

/** After two rounds through the biomes come chapters of their own, in a place the learner already knows. */
export const extraBiomes: Biome[] = [
  { id: "feste", title: "Feste & Feiertage", subtitle: "Shubho Noboborsho!", accent: "#f5b0c8", season: 2 },
  { id: "zuhause", title: "Meine Familie", subtitle: "Vorstellen, planen, plaudern", accent: "#f2bd62", season: 3 },
  { id: "einkaufen", title: "Einkaufen mit Köpfchen", subtitle: "Preise, Marken und Rabatte", accent: "#eb9d6c", season: 2 },
  { id: "traeume", title: "Wünsche & Träume", subtitle: "Was möchtest du erleben?", accent: "#bcaede", season: 4 },
  { id: "damals", title: "Damals & nebenan", subtitle: "Neue Leute, alte Geschichten", accent: "#9fd1a0", season: 3 },
];

/** How many chapters go through the biomes before the extra chapters start. */
const ROUND_CHAPTERS = biomes.length * 2;

export const chapters: Chapter[] = Array.from(
  { length: Math.ceil(TOTAL_LEVELS / LEVELS_PER_CHAPTER) },
  (_, index) => {
    const extra = index >= ROUND_CHAPTERS ? extraBiomes[index - ROUND_CHAPTERS] : undefined;
    const biome = extra ?? biomes[index % biomes.length]!;
    return {
      number: index + 1,
      title: biome.title + (extra || index < biomes.length ? "" : " II"),
      firstLevel: index * LEVELS_PER_CHAPTER + 1,
      lastLevel: Math.min((index + 1) * LEVELS_PER_CHAPTER, TOTAL_LEVELS),
      biome,
      round: extra ? (extra.season ?? 0) : Math.floor(index / biomes.length) + (biome.season ?? 0),
    };
  },
);
