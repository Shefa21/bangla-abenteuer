import { speakers } from "@/data/speakers";
import type { Dialogue, DialogueLine } from "@/data/types";
import { AudioButton } from "../AudioButton";
import { Phonetic } from "../Phonetic";

/** Speech bubbles that appear one after the other. The learner talks on the right. */
export function DialogueView({ dialogue, shown, showBangla }: { dialogue: Dialogue; shown: number; showBangla: boolean }) {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-pixel text-base leading-relaxed">Im Gespräch</h1>
      <p className="text-lg">{dialogue.scene}</p>
      <ol aria-live="polite" className="flex flex-col gap-4">
        {dialogue.lines.slice(0, shown).map((line) => (
          <li key={line.id} className={line.speaker === "learner" ? "pl-8" : "pr-8"}>
            <Bubble line={line} showBangla={showBangla} audio translated />
          </li>
        ))}
      </ol>
    </section>
  );
}

interface BubbleProps {
  line: DialogueLine;
  showBangla?: boolean;
  audio?: boolean;
  translated?: boolean;
}

export function Bubble({ line, showBangla = false, audio = false, translated = false }: BubbleProps) {
  const own = line.speaker === "learner";
  return (
    <div className={`pixel-box flex items-start gap-3 px-3 py-3 ${own ? "bg-[#d9ecd2]" : "bg-paper"}`}>
      <div className="min-w-0 grow">
        <p className="text-sm font-bold text-muted">{speakers[line.speaker]}</p>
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
      {audio && <AudioButton item={line} compact />}
    </div>
  );
}
