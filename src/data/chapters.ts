import { LEVELS_PER_CHAPTER, TOTAL_LEVELS } from "./course";

export interface Biome {
  id: string;
  title: string;
  subtitle: string;
  /** Ground colour of the map section. */
  ground: string;
  /** Header card colour; has to stay readable with dark text. */
  accent: string;
  /** Main colour of the scenery. */
  plant: string;
}

export interface Chapter {
  number: number;
  firstDay: number;
  lastDay: number;
  biome: Biome;
}

/** The biomes repeat in this order, one per chapter. */
export const biomes: Biome[] = [
  { id: "liebe", title: "Süße Sachen & Liebe", subtitle: "Worte fürs Herz", ground: "#f9dfdc", accent: "#f4a3b5", plant: "#e0708c" },
  { id: "familie", title: "Hallo & Familie", subtitle: "Willkommen bei uns", ground: "#f8e6c4", accent: "#f2bd62", plant: "#cf7a45" },
  { id: "essen", title: "Essen & Chai", subtitle: "Bitte noch ein Samosa", ground: "#f6dcc0", accent: "#eb9d6c", plant: "#d9982b" },
  { id: "alltag", title: "Alltag & Reaktionen", subtitle: "Kleine Worte, große Wirkung", ground: "#dfeeda", accent: "#9fd1a0", plant: "#4f9a63" },
  { id: "dhaka", title: "In Dhaka unterwegs", subtitle: "Rikscha, rechts, links, los", ground: "#d3ebe5", accent: "#7fcabb", plant: "#2f8f7d" },
  { id: "notfall", title: "Notfall-Sätze", subtitle: "Gut, wenn man sie kennt", ground: "#e5e0ee", accent: "#bcaede", plant: "#7f6bb0" },
];

export const chapters: Chapter[] = Array.from(
  { length: Math.ceil(TOTAL_LEVELS / LEVELS_PER_CHAPTER) },
  (_, index) => ({
    number: index + 1,
    firstDay: index * LEVELS_PER_CHAPTER + 1,
    lastDay: Math.min((index + 1) * LEVELS_PER_CHAPTER, TOTAL_LEVELS),
    biome: biomes[index % biomes.length]!,
  }),
);
