"use client";

import { useEffect, useMemo, useState } from "react";
import type { Item, Level } from "@/data/types";
import { isAudible, prepareVoices } from "@/lib/audio";
import { createExercises, materialFor, type Exercise } from "@/lib/exercises";
import { getRounds } from "@/lib/path";
import { finishRound, type Progress } from "@/lib/progress";
import { DialogueView } from "./DialogueView";
import { ExercisePlayer } from "./ExercisePlayer";
import { ItemCard } from "./ItemCard";
import { RoundFrame } from "./RoundFrame";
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
  const [exercises, setExercises] = useState<Exercise[] | null>(null);
  const [result, setResult] = useState<{ earned: boolean } | null>(null);

  useEffect(prepareVoices, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step, result]);
  useEffect(() => {
    // The newest line appears at the bottom.
    if (lines > 1) window.scrollTo(0, document.documentElement.scrollHeight);
  }, [lines]);

  if (result) return <RoundResult level={level} round={round} earned={result.earned} progress={progress} />;

  const title = getRounds(level.number)[round]?.title;
  const frame = { label: `Level ${level.number} · ${title}`, closeHref: `/lektion?level=${level.number}`, closeLabel: "Runde verlassen" };

  if (exercises) {
    return (
      <ExercisePlayer
        {...frame}
        exercises={exercises}
        material={material}
        pagesBefore={steps.length}
        onDone={() => setResult({ earned: finishRound(level.number, round) })}
      />
    );
  }

  const current = steps[step];
  const moreLines = current?.kind === "dialogue" && lines < level.dialogue.lines.length;

  function next() {
    if (moreLines) setLines(lines + 1);
    else if (step < steps.length - 1) setStep(step + 1);
    else setExercises(createExercises(round, level.kind === "boss", material));
  }

  return (
    <RoundFrame
      {...frame}
      done={step}
      total={steps.length + (level.kind === "boss" ? 8 : 5)}
      pageKey={`step-${step}`}
      footer={
        <div className="flex gap-4">
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="pixel-button bg-paper">
              Zurück
            </button>
          )}
          <button type="button" onClick={next} className="pixel-button grow bg-emerald text-white">
            {step < steps.length - 1 || moreLines ? "Weiter" : "Zu den Übungen"}
          </button>
        </div>
      }
    >
      {current?.kind === "item" ? (
        <section className="flex flex-col gap-4">
          <h1 className="font-pixel text-base leading-relaxed">{current.heading}</h1>
          <ItemCard item={current.item} progress={progress} />
        </section>
      ) : current?.kind === "dialogue" ? (
        <DialogueView dialogue={level.dialogue} shown={lines} showBangla={progress.showBangla} />
      ) : (
        <section className="pixel-box flex flex-col gap-4 bg-paper px-5 py-8 text-center">
          <h1 className="font-pixel text-base leading-relaxed">{title}</h1>
          <p className="text-lg">Nichts Neues, nur Bekanntes. Mal sehen, wie viel schon sitzt!</p>
        </section>
      )}
    </RoundFrame>
  );
}
