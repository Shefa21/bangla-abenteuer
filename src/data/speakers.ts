/** Everyone who talks in the dialogues. The name is what Marvin sees. */
export const speakers = {
  marvin: "Marvin",
  shefa: "Shefa",
  amma: "Amma (Shefas Mama)",
  nachbarin: "Nachbarin",
  gast: "Ein Gast",
};

export type SpeakerId = keyof typeof speakers;
