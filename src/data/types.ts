import type { SpeakerId } from "./speakers.ts";

export type Register = "tumi" | "apni" | "neutral";

/** Anything the learner can read and hear. "{name}" stands for the learner's own name. */
export interface Spoken {
  /** Also the name of the audio file. Never change it once there is a recording. */
  id: string;
  /** "**Ah**-mi", with the stressed syllable between ** */
  germanPhonetic: string;
  bangla: string;
  german: string;
  /** A question for a native speaker, in English. Remove it once it is answered. */
  needsReview?: string;
}

/** A word ("l01-w1"), phrase ("l01-p1") or sentence ("l01-s1"). */
export interface Item extends Spoken {
  register: Register;
  literal?: string;
  /** Short, warm or funny, in German. */
  tip?: string;
  /** IDs of items that mean nearly the same. They are never offered as wrong answers for each other. */
  similar?: string[];
  /** Other natural word orders, in Bangla. The order exercise accepts them too. */
  alsoCorrect?: string[];
}

/** "l01-d1" */
export interface DialogueLine extends Spoken {
  speaker: SpeakerId;
  /**
   * IDs of two items that clearly do not fit as an answer here.
   * Lines that have them become "choose the right reply" exercises.
   */
  wrongReplies?: [string, string];
}

export interface Dialogue {
  /** German: where we are. */
  scene: string;
  /** 4-6, on boss levels 8-14 */
  lines: DialogueLine[];
}

interface LevelBase {
  /** Position on the path, 1-60. */
  number: number;
  /** German */
  title: string;
  /** German: the everyday situation, in one or two sentences. */
  situation: string;
  dialogue: Dialogue;
}

export interface TeachingLevel extends LevelBase {
  kind: "teach";
  /** 6 */
  words: Item[];
  /** 4 */
  phrases: Item[];
  /** 3 */
  sentences: Item[];
}

/** The last level of a chapter. Teaches nothing new and reviews the chapter. */
export interface BossLevel extends LevelBase {
  kind: "boss";
}

export type Level = TeachingLevel | BossLevel;
