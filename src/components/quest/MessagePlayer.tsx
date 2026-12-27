import { Pause, Play } from "lucide-react";
import type { VoiceMessage } from "@/data/types";
import { recordingOf } from "@/lib/audio";
import { seededRandom } from "@/lib/random";
import type { VoicePlayer } from "@/lib/use-voice-message";

const BARS = 30;

/** Every message has a waveform of its own, but always the same one. */
function waveform(chapter: number): number[] {
  const random = seededRandom(chapter * 31);
  return Array.from({ length: BARS }, (_, i) => 0.22 + 0.78 * Math.abs(Math.sin(i * 0.55 + chapter)) * (0.45 + random() * 0.55));
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

/** Looks like a voice message in a chat. */
export function MessagePlayer({ message, player }: { message: VoiceMessage; player: VoicePlayer }) {
  const { state, progress, duration, slow } = player;
  const busy = state === "playing" || state === "loading";
  return (
    <section aria-label="Sprachnachricht" className="pixel-box flex flex-col gap-4 bg-[#d9ecd2] px-4 py-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={player.toggle}
          aria-label={busy ? "Anhalten" : "Nachricht abspielen"}
          aria-busy={state === "loading"}
          className="grid size-14 shrink-0 place-items-center border-[3px] border-ink bg-emerald text-white active:translate-y-0.5"
        >
          {busy ? <Pause size={26} strokeWidth={2.5} fill="currentColor" aria-hidden /> : <Play size={26} strokeWidth={2.5} fill="currentColor" aria-hidden />}
        </button>
        <div aria-hidden className="flex h-12 grow items-center gap-[3px]">
          {waveform(message.chapter).map((height, i) => (
            <span key={i} className={`grow ${i / BARS < progress ? "bg-emerald" : "bg-ink/30"}`} style={{ height: `${Math.round(height * 100)}%` }} />
          ))}
        </div>
        {duration !== null && <span className="shrink-0 text-base font-bold tabular-nums">{clock(duration)}</span>}
      </div>
      <div role="group" aria-label="Tempo" className="grid grid-cols-2 border-[3px] border-ink">
        {[false, true].map((option) => (
          <button
            key={String(option)}
            type="button"
            aria-pressed={slow === option}
            onClick={() => slow !== option && player.setSlow(option)}
            className={`min-h-11 px-2 text-base font-bold ${option ? "border-l-[3px] border-ink" : ""} ${slow === option ? "bg-marigold" : "bg-paper"}`}
          >
            {option ? "Langsamer" : "Echtes Tempo"}
          </button>
        ))}
      </div>
      {!recordingOf(message) && state !== "unavailable" && (
        <p className="text-sm text-muted">Noch liest dein Gerät die Nachricht vor. Die echte Aufnahme kommt bald.</p>
      )}
    </section>
  );
}
