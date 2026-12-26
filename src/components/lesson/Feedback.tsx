"use client";

import { useEffect, useRef } from "react";
import type { Spoken } from "@/data/types";
import type { Exercise } from "@/lib/exercises";
import { Phonetic } from "../Phonetic";

const praise = ["Richtig!", "Super!", "Genau so!", "Klasse!", "Stark!"];
const comfort = ["Fast! Richtig ist:", "Knapp daneben, macht nichts. So geht’s:", "Noch nicht ganz. Schau mal:", "Das ist auch wirklich knifflig. Richtig ist:"];

interface Props {
  exercise: Exercise;
  missed: Spoken | null;
  /** Picks the wording, so it changes from time to time. */
  count: number;
  onNext: () => void;
}

export function Feedback({ exercise, missed, count, onNext }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => button.current?.focus({ preventScroll: true }), []);

  const pairs = exercise.type === "pairs";
  const solution = missed ?? (pairs ? null : exercise.item);
  const title = missed ? (pairs ? "Geschafft! Eins üben wir gleich nochmal:" : comfort[count % comfort.length]) : praise[count % praise.length];
  return (
    <div className="flex flex-col gap-4">
      <div role="status" className={`border-[3px] border-ink px-4 py-3 ${missed ? "bg-[#f9d3dc]" : "bg-[#d9ecd2]"}`}>
        <p className="text-lg font-extrabold">{title}</p>
        {solution && (
          <p className="text-lg">
            <Phonetic text={solution.germanPhonetic} />
            {` = ${solution.german}`}
          </p>
        )}
        {missed && !pairs && <p className="mt-1 text-base">Am Ende kommt es noch einmal, dann klappt es.</p>}
      </div>
      <button ref={button} type="button" onClick={onNext} className="pixel-button w-full bg-emerald text-white">
        Weiter
      </button>
    </div>
  );
}
