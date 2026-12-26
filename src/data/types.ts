export type Register = "tumi" | "apni" | "neutral";

export interface Item {
  /** "l01-w1", "l01-p1", "l01-s1". Never change once used. */
  id: string;
  /** "**Ah**-mi", with the stressed syllable between ** */
  germanPhonetic: string;
  bangla: string;
  german: string;
  literal?: string;
  /** Short, warm or funny, in German. */
  tip?: string;
  register: Register;
  needsReview?: boolean;
}

export interface Level {
  /** Position on the path, 1-365. */
  number: number;
  /** German */
  title: string;
  /** 2-3 */
  words: Item[];
  /** 1-2 */
  phrases: Item[];
  sentence: Item;
}
