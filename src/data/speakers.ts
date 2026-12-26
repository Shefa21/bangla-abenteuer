/** Everyone in the story, with the name shown in the dialogues. */
export const speakers = {
  learner: "Du",
  tante: "Eine Tante",
  nachbarin: "Nachbarin",
  gast: "Ein Gast",
  teeverkaeufer: "Teeverkäufer",
  haendler: "Obsthändler",
  rikschafahrer: "Rikschafahrer",
  passant: "Passant",
  schaffner: "Schaffner",
  aerztin: "Ärztin",
  apotheker: "Apotheker",
  fahim: "Fahim",
  sadman: "Sadman",
  alvi: "Alvi",
  tanvir: "Tanvir",
  shefa: "Shefa",
  subah: "Subah",
  shaira: "Shaira",
  meem: "Meem",
  afra: "Afra",
  anika: "Anika",
};

export type SpeakerId = keyof typeof speakers;
/** Everyone with a pixel character of their own. */
export type CharacterId = Exclude<SpeakerId, "learner">;

/** How the younger people are written in Bangla. A question that contains one of these names shows the person. */
export const banglaNames = {
  fahim: "ফাহিম",
  sadman: "সাদমান",
  alvi: "আলভী",
  tanvir: "তানভীর",
  shefa: "শেফা",
  subah: "সুবাহ",
  shaira: "শায়রা",
  meem: "মীম",
  afra: "আফরা",
  anika: "আনিকা",
} satisfies Partial<Record<CharacterId, string>>;
