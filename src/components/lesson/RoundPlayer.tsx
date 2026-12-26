"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Item, Level, Spoken } from "@/data/types";
import { isAudible, prepareVoices } from "@/lib/audio";
import { createExercises, materialFor, type Exercise } from "@/lib/exercises";
import { getRounds } from "@/lib/path";
import { finishRound, type Progress } from "@/lib/progress";
import { answerRun, skipListening, startRun, type Run } from "@/lib/round";
import { DialogueView } from "./DialogueView";
import { ExerciseView } from "./ExerciseView";
import { Feedback } from "./Feedback";
import { ItemCard } from "./ItemCard";
import { RoundResult } from "./RoundResult";

type Step = { kind: "start" } | { kind: "item"; heading: string; item: Item } | { kind: "dialogue" };

function introFor(level: Level, round: number): Step[] {
  if (level.kind === "boss") return [round === 2 ? { kind: "dialogue" } : { kind: "start" }];
  const items = [level.words, level.phrases, level.sentences][round] ?? [];
  const heading = ["Neues Wort", "Neue Phrase", "Neuer Satz"][round] ?? "";
  const cards: Step[] = items.map((item) => ({ kind: "item", heading, item }));
  return round === 2 ? [...cards, { kind: "dialogue" }] : cards;
}

interface Props {
  level: Level;
  /** All levels, for words from earlier ones. */
  levels: readonly Level[];
  round: number;
  progress: Progress;
}

export function RoundPlayer({ level, levels, round, progress }: Props) {
  const steps = useMemo(() => introFor(level, round), [level, round]);
  const material = useMemo(() => materialFor(level, round, levels, isAudible, Math.random), [level, levels, round]);
  const [step, setStep] = useState(0);
  const [lines, setLines] = useState(1);
  const [run, setRun] = useState<Run | null>(null);
  /** How many exercises were shown; also remounts the exercise when one comes back. */
  const [shown, setShown] = useState(0);
  const [lastType, setLastType] = useState<Exercise["type"]>();
  const [answer, setAnswer] = useState<{ missed: Spoken | null } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [result, setResult] = useState<{ earned: boolean } | null>(null);

  useEffect(prepareVoices, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step, shown, result]);
  useEffect(() => {
    // The newest line and the answer panel appear at the bottom.
    if (lines > 1 || answer) window.scrollTo(0, document.documentElement.scrollHeight);
  }, [lines, answer]);

  if (result) return <RoundResult level={level} round={round} earned={result.earned} progress={progress} />;

  const current = steps[step];
  const dialogueLength = level.dialogue.lines.length;

  function next() {
    if (current?.kind === "dialogue" && lines < dialogueLength) {
      setLines(lines + 1);
    } else if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setRun(startRun(createExercises(round, level.kind === "boss", material)));
      setShown(1);
    }
  }

  function solve(missed: Spoken | null) {
    setAnswer({ missed });
    if (missed) setMistakes(mistakes + 1);
  }

  function nextExercise() {
    if (!run || !answer) return;
    const after = answerRun(run, answer.missed, material);
    setLastType(run.current?.type);
    setAnswer(null);
    setRun(after);
    if (after.current) setShown(shown + 1);
    else setResult({ earned: finishRound(level.number, round) });
  }

  const total = steps.length + (run?.total ?? (level.kind === "boss" ? 8 : 5));
  const done = run ? steps.length + run.solved : step;

  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col gap-5 px-4 pt-[calc(1rem+env(safe-area-inset-top))]">
      <header className="flex items-center gap-3">
        <Link
          href={`/lektion?level=${level.number}`}
          aria-label="Runde verlassen"
          className="grid size-11 shrink-0 place-items-center border-[3px] border-ink bg-paper"
        >
          <X size={22} strokeWidth={3} aria-hidden />
        </Link>
        <div
          role="progressbar"
          aria-label="Fortschritt der Runde"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          className="flex h-5 grow gap-0.5 border-[3px] border-ink bg-paper p-0.5"
        >
          {Array.from({ length: total }, (_, index) => (
            <span key={index} className={`grow ${index < done ? "bg-emerald" : "bg-stone"}`} />
          ))}
        </div>
      </header>

      <p className="text-base font-bold text-muted">{`Level ${level.number} · ${getRounds(level.number)[round]?.title}`}</p>

      <div className="grow">
        <motion.div
          key={run ? `exercise-${shown}` : `step-${step}`}
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {run?.current ? (
            <ExerciseView
              exercise={run.current}
              answered={answer !== null}
              onAnswer={solve}
              onCannotListen={() => {
                setRun(skipListening(run, lastType, material));
                setShown(shown + 1);
              }}
            />
          ) : current?.kind === "item" ? (
            <section className="flex flex-col gap-4">
              <h1 className="font-pixel text-base leading-relaxed">{current.heading}</h1>
              <ItemCard item={current.item} showBangla={progress.showBangla} />
            </section>
          ) : current?.kind === "dialogue" ? (
            <DialogueView dialogue={level.dialogue} shown={lines} showBangla={progress.showBangla} />
          ) : (
            <section className="pixel-box flex flex-col gap-4 bg-paper px-5 py-8 text-center">
              <h1 className="font-pixel text-base leading-relaxed">{getRounds(level.number)[round]?.title}</h1>
              <p className="text-lg">Nichts Neues, nur Bekanntes. Mal sehen, wie viel schon sitzt!</p>
            </section>
          )}
        </motion.div>
      </div>

      <footer className="sticky bottom-0 -mx-4 bg-parchment px-4 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        {run?.current ? (
          answer && <Feedback exercise={run.current} missed={answer.missed} count={answer.missed ? mistakes : run.solved} onNext={nextExercise} />
        ) : (
          <div className="flex gap-4">
            {step > 0 && (
              <button type="button" onClick={() => setStep(step - 1)} className="pixel-button bg-paper">
                Zurück
              </button>
            )}
            <button type="button" onClick={next} className="pixel-button grow bg-emerald text-white">
              {step < steps.length - 1 || (current?.kind === "dialogue" && lines < dialogueLength) ? "Weiter" : "Zu den Übungen"}
            </button>
          </div>
        )}
      </footer>
    </main>
  );
}
