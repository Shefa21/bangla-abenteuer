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

/** A voice message for the Hör-Challenge, "hoer-01". Its Bangla, phonetics and German have the same sentences in the same order. */
export interface VoiceMessage extends Spoken {
  /** It opens when this chapter is done. */
  chapter: number;
  /** German. Must not give the answers away. */
  title: string;
  /** German: what the learner notices before listening. */
  scene: string;
  /** German: what to listen for. */
  hint: string;
  /** Shown with the hint: words that were not taught, or are hard to catch. */
  words: { germanPhonetic: string; bangla: string; german: string }[];
  /** 1-2, all in German */
  questions: { question: string; answer: string; wrong: [string, string] }[];
  /** English, only for the recording script: how to speak it. */
  direction: string;
  /** Bangla, only for the recording script: what the questions ask about. */
  keep: string;
}

interface LevelBase {
  /** Position on the path, 1-125. */
  number: number;
  /** German */
  title: string;
  /** German: the everyday situation, in one or two sentences. */
  situation: string;
  dialogue: Dialogue;
}

export interface TeachingLevel extends LevelBase {
  kind: "teach";
  /** 6, and in most levels one more: a number from 1 to 30 or a colour */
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
