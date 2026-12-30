"use client";

import { Mic, Play, RotateCcw, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Spoken } from "@/data/types";
import { playItem, stopAudio } from "@/lib/audio";
import type { SpeakExercise } from "@/lib/exercises";
import { canRecord, startRecording, type Recorder } from "@/lib/microphone";
import { AudioButton } from "../AudioButton";
import { Phonetic } from "../Phonetic";

interface Props {
  exercise: SpeakExercise;
  answered: boolean;
  onAnswer: (missed: Spoken | null) => void;
  onCannotSpeak: () => void;
}

type State = "ready" | "starting" | "recording" | "recorded" | "comparing" | "no-microphone";

/** Long enough for slow beginners, short enough that nobody waits for the stop. */
const longest = (item: Spoken) => Math.min(12000, 3000 + 120 * item.bangla.length);

const card = "pixel-box flex flex-col items-center gap-4 bg-paper px-4 py-6 text-center";
const button = "pixel-button flex items-center justify-center gap-2";

/** Listen, record yourself, then hear both one after the other. The learner decides whether it sounded alike. */
export function Speak({ exercise, answered, onAnswer, onCannotSpeak }: Props) {
  const { item } = exercise;
  const [state, setState] = useState<State>(() => (canRecord() ? "ready" : "no-microphone"));
  const recorder = useRef<Recorder | null>(null);
  const own = useRef<HTMLAudioElement | null>(null);
  const [clip, setClip] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  /** Bumped when something new starts, so an older playback or recording does not carry on. */
  const turn = useRef(0);

  useEffect(
    () => () => {
      turn.current++;
      window.clearTimeout(timer.current);
      recorder.current?.cancel();
      own.current?.pause();
      stopAudio();
    },
    [],
  );
  useEffect(() => () => void (clip && URL.revokeObjectURL(clip)), [clip]);

  function quiet() {
    turn.current++;
    window.clearTimeout(timer.current);
    own.current?.pause();
    stopAudio();
  }

  async function record() {
    quiet();
    const mine = turn.current;
    setState("starting");
    try {
      const started = await startRecording();
      if (mine !== turn.current) return started.cancel();
      recorder.current = started;
      setState("recording");
      timer.current = window.setTimeout(stop, longest(item));
    } catch {
      if (mine === turn.current) setState("no-microphone");
    }
  }

  async function stop() {
    window.clearTimeout(timer.current);
    const active = recorder.current;
    recorder.current = null;
    if (!active) return;
    setClip(await active.stop());
    setState("recorded");
  }

  function playOwn(url: string, onEnd?: () => void) {
    own.current?.pause();
    const audio = new Audio(url);
    own.current = audio;
    audio.onended = () => onEnd?.();
    audio.play().catch(() => onEnd?.());
  }

  /** First the recording of the app, then the learner's own. */
  async function compare() {
    if (!clip) return;
    quiet();
    const mine = turn.current;
    setState("comparing");
    const done = () => mine === turn.current && setState("recorded");
    const yours = () => {
      if (mine !== turn.current) return;
      timer.current = window.setTimeout(() => mine === turn.current && playOwn(clip, done), 400);
    };
    const heard = await playItem(item, yours);
    if (!heard) yours();
  }

  if (answered) {
    return (
      <div className={card}>
        <p className="text-3xl leading-tight font-semibold">
          <Phonetic text={item.germanPhonetic} />
        </p>
        <p className="text-xl font-extrabold">{item.german}</p>
      </div>
    );
  }

  return (
    <>
      <div className={card}>
        <p className="text-3xl leading-tight font-semibold">
          <Phonetic text={item.germanPhonetic} />
        </p>
        <p className="text-xl font-extrabold">{item.german}</p>
        <AudioButton item={item} />
      </div>

      {state === "no-microphone" ? (
        <div className="flex flex-col gap-4">
          <p className="border-[3px] border-dashed border-ink bg-parchment px-3 py-2 text-base">
            Aufnehmen klappt hier gerade nicht, zum Beispiel ohne Erlaubnis fürs Mikrofon. Sprich es einfach laut nach, die Lautschrift hilft dir dabei!
          </p>
          <button type="button" onClick={() => onAnswer(null)} className={`${button} bg-emerald text-white`}>
            Laut nachgesprochen
          </button>
        </div>
      ) : state === "recorded" || state === "comparing" ? (
        <div className="flex flex-col gap-4">
          <button type="button" onClick={compare} aria-busy={state === "comparing"} className={`${button} bg-marigold`}>
            <Play size={22} strokeWidth={2.5} aria-hidden />
            Vergleichen
          </button>
          <p className="text-center text-base">Erst die App, dann du.</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                quiet();
                if (clip) playOwn(clip);
              }}
              className={`${button} bg-paper px-2`}
            >
              Nur ich
            </button>
            <button type="button" onClick={record} className={`${button} bg-paper px-2`}>
              <RotateCcw size={20} strokeWidth={2.5} aria-hidden />
              Nochmal
            </button>
          </div>
          <p className="text-center text-lg font-bold">Klingt es ähnlich?</p>
          <button
            type="button"
            onClick={() => {
              quiet();
              onAnswer(null);
            }}
            className={`${button} bg-emerald text-white`}
          >
            Ja, klingt ähnlich
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <p className="text-center text-lg">Hör es dir an und sprich es dann nach.</p>
          {state === "recording" ? (
            <button type="button" onClick={stop} className={`${button} w-full bg-rose`}>
              <Square size={20} strokeWidth={2.5} aria-hidden />
              Fertig
            </button>
          ) : (
            <button type="button" onClick={record} disabled={state === "starting"} aria-busy={state === "starting"} className={`${button} w-full bg-emerald text-white`}>
              <Mic size={22} strokeWidth={2.5} aria-hidden />
              Aufnehmen
            </button>
          )}
          <p role="status" className="min-h-7 text-center text-base font-bold">
            {state === "recording" && "Ich höre zu …"}
          </p>
        </div>
      )}

      <button type="button" onClick={onCannotSpeak} className="min-h-11 self-center px-2 text-base font-bold underline underline-offset-4">
        Ich kann gerade nicht sprechen
      </button>
      <p className="text-center text-sm text-muted">Deine Aufnahme bleibt auf deinem Gerät und wird nicht gespeichert.</p>
    </>
  );
}
