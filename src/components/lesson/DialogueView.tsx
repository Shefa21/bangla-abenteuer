import { speakers } from "@/data/speakers";
import type { Dialogue, DialogueLine } from "@/data/types";
import { speakerOf } from "@/lib/characters";
import { AudioButton } from "../AudioButton";
import { Phonetic } from "../Phonetic";
import { Bust } from "./Character";

/** Speech bubbles that appear one after the other. The learner talks on the right. */
export function DialogueView({ dialogue, shown, showBangla }: { dialogue: Dialogue; shown: number; showBangla: boolean }) {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-pixel text-base leading-relaxed">Im Gespräch</h1>
      <p className="text-lg">{dialogue.scene}</p>
      <ol aria-live="polite" className="flex flex-col gap-4">
        {dialogue.lines.slice(0, shown).map((line) => (
          <li key={line.id} className={line.speaker === "learner" ? "pl-8" : "pr-8"}>
            <Bubble line={line} showBangla={showBangla} portrait translated />
          </li>
        ))}
      </ol>
    </section>
  );
}

interface BubbleProps {
  line: DialogueLine;
  showBangla?: boolean;
  /** Shows who is talking. */
  portrait?: boolean;
  translated?: boolean;
}

export function Bubble({ line, showBangla = false, portrait = false, translated = false }: BubbleProps) {
  const own = line.speaker === "learner";
  const speaker = portrait ? speakerOf(line) : null;
  return (
    <div className={`pixel-box min-w-0 px-3 py-3 ${own ? "bg-[#d9ecd2]" : "bg-paper"}`}>
      <div className="mb-1 flex items-center gap-2">
        {speaker && <Bust id={speaker} />}
        <p className="min-w-0 grow text-base font-bold text-muted">{speakers[line.speaker]}</p>
        <AudioButton item={line} compact />
      </div>
      <p className="text-xl leading-snug font-semibold">
        <Phonetic text={line.germanPhonetic} />
      </p>
      {showBangla && (
        <p lang="bn" className="font-bangla text-base text-muted">
          {line.bangla}
        </p>
      )}
      {translated && <p className="mt-1 text-lg">{line.german}</p>}
    </div>
  );
}
