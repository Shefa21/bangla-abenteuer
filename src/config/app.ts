/**
 * All personal text lives here.
 *
 * Anything that still starts with "[PLATZHALTER" is hidden in the app,
 * so Marvin never sees an unfinished text. Replace it to make it appear.
 */
export const appConfig = {
  appName: "Marvins Bangla-Abenteuer",
  learnerName: "Marvin",
  partnerName: "Shefa",

  /** Banner above the map. */
  bannerTitle: "Für Marvin",
  bannerText: "Dein tägliches Stück Bangla",

  /** Short personal note under the banner. */
  welcomeNote: "[PLATZHALTER: persönlicher Willkommensgruß von Shefa]",

  /** Wedding anniversary as YYYY-MM-DD, for example "2025-01-31". */
  anniversaryDate: "[PLATZHALTER: JJJJ-MM-TT]",

  /** Replaces the welcome note every year on the anniversary. */
  anniversaryMessage: "[PLATZHALTER: Nachricht zum Hochzeitstag von Shefa]",

  /** How many new levels can be completed per day. 0 = no limit. */
  maxNewLevelsPerDay: 1,
};

/** Returns the text, or null while it is still a placeholder. */
export function personalText(text: string): string | null {
  return text === "" || text.startsWith("[PLATZHALTER") ? null : text;
}
