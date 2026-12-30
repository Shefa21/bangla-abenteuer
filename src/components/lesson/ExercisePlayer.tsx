"use client";

import { useEffect, useState } from "react";
import type { Spoken } from "@/data/types";
import type { Exercise, Material } from "@/lib/exercises";
import { answerRun, skipListening, skipSpeaking, startRun } from "@/lib/round";
import { ExerciseView } from "./ExerciseView";
import { Feedback } from "./Feedback";
import { RoundFrame } from "./RoundFrame";

interface Props {
  exercises: Exercise[];
  material: Material;
  label: string;
  closeHref: string;
  closeLabel: string;
  /** Pages that came before the exercises, for the progress bar. */
  pagesBefore?: number;
  /** Gets the IDs of everything that was wrong at least once. */
  onDone: (missed: ReadonlySet<string>) => void;
}

/** Once the learner cannot speak, the next rounds leave speaking out too, until the app is opened again. */
let speakingOff = false;

/** Goes through exercises until every one of them was right. */
export function ExercisePlayer({ exercises, material, label, closeHref, closeLabel, pagesBefore = 0, onDone }: Props) {
  const [run, setRun] = useState(() => (speakingOff ? skipSpeaking(startRun(exercises), undefined, material) : startRun(exercises)));
  /** How many exercises were shown; also remounts the exercise when one comes back. */
  const [shown, setShown] = useState(1);
  const [lastType, setLastType] = useState<Exercise["type"]>();
  const [answer, setAnswer] = useState<{ missed: Spoken | null } | null>(null);
  const [missed, setMissed] = useState<readonly string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [shown]);
  useEffect(() => {
    // The answer panel appears at the bottom.
    if (answer) window.scrollTo(0, document.documentElement.scrollHeight);
  }, [answer]);

  if (!run.current) return null;

  function next() {
    if (!answer) return;
    const after = answerRun(run, answer.missed, material);
    if (!after.current) return onDone(new Set(missed));
    setLastType(run.current?.type);
    setAnswer(null);
    setRun(after);
    setShown(shown + 1);
  }

  return (
    <RoundFrame
      closeHref={closeHref}
      closeLabel={closeLabel}
      label={label}
      done={pagesBefore + run.solved}
      total={pagesBefore + run.total}
      pageKey={`exercise-${shown}`}
      footer={answer && <Feedback exercise={run.current} missed={answer.missed} count={answer.missed ? missed.length : run.solved} onNext={next} />}
    >
      <ExerciseView
        exercise={run.current}
        answered={answer !== null}
        onAnswer={(wrong) => {
          setAnswer({ missed: wrong });
          if (wrong) setMissed([...missed, wrong.id]);
        }}
        onCannotListen={() => {
          setRun(skipListening(run, lastType, material));
          setShown(shown + 1);
        }}
        onCannotSpeak={() => {
          speakingOff = true;
          setRun(skipSpeaking(run, lastType, material));
          setShown(shown + 1);
        }}
      />
    </RoundFrame>
  );
}
