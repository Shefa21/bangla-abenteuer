import { banglaNames, type CharacterId } from "../data/speakers.ts";
import type { DialogueLine, Spoken } from "../data/types.ts";
import { wordsOf } from "./text.ts";

/** Who says this line, if it is not the learner. */
export function speakerOf(item: Spoken): CharacterId | null {
  const { speaker } = item as Partial<DialogueLine>;
  return speaker && speaker !== "learner" ? speaker : null;
}

/**
 * The person a card or question shows: whoever says it, or the first person it names.
 * It looks at the Bangla, so a learner who is called Anika is not mistaken for the Anika of the story.
 */
export function characterOf(item: Spoken): CharacterId | null {
  const speaker = speakerOf(item);
  if (speaker) return speaker;
  const names = Object.entries(banglaNames) as [CharacterId, string][];
  for (const word of wordsOf(item.bangla)) {
    // Names can have an ending, as in "শেফার" (Shefa's).
    const found = names.find(([, name]) => word.startsWith(name));
    if (found) return found[0];
  }
  return null;
}
