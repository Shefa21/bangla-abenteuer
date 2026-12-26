/** Everyone who talks in the dialogues, with the name shown above the speech bubble. */
export const speakers = {
  learner: "Du",
  shefa: "Shefa",
  mutter: "Shefas Mutter",
  nachbarin: "Nachbarin",
  gast: "Ein Gast",
  rafi: "Rafi",
  mitu: "Mitu",
};

export type SpeakerId = keyof typeof speakers;
