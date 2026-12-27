import { LEVELS_PER_CHAPTER } from "../data/course.ts";
import { messages } from "../data/messages.ts";
import type { VoiceMessage } from "../data/types.ts";
import manifest from "../generated/audio-manifest.json" with { type: "json" };
import { isCompleted, type Stars } from "./path.ts";

/** The Hör-Challenge: a voice message at natural speed at the end of every chapter. It is extra, the next level never waits for it. */
export type QuestAccess = "open" | "replay" | "locked";

const recordings: Record<string, string> = manifest;

/** The voice message of a chapter. Without a recording there is none, and the app does not mention it. */
export function getMessage(chapter: number): VoiceMessage | null {
  return messages.find((message) => message.chapter === chapter && message.id in recordings) ?? null;
}

export function hasMessages(): boolean {
  return messages.some(({ chapter }) => getMessage(chapter));
}

/** It opens with the last star of the chapter. */
export function getQuestAccess(chapter: number, stars: Stars, quests: readonly number[]): QuestAccess {
  if (!getMessage(chapter)) return "locked";
  if (quests.includes(chapter)) return "replay";
  return isCompleted(chapter * LEVELS_PER_CHAPTER, stars) ? "open" : "locked";
}
