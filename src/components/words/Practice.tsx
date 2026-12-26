"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isAudible, prepareVoices } from "@/lib/audio";
import { toDateKey, useToday } from "@/lib/date";
import { createPractice, practiceMaterial, type Entry } from "@/lib/dictionary";
import { finishPractice, type Progress } from "@/lib/progress";
import { pickForPractice } from "@/lib/review";
import { useEntries } from "@/lib/use-entries";
import { ExercisePlayer } from "../lesson/ExercisePlayer";
import { Loading } from "../Loading";
import { StreakSummary } from "../Streak";

const WORDS_PER_SESSION = 10;

/** /ueben: ten words that are due, as exercises. */
export function Practice() {
  const { progress, entries } = useEntries();
  const [session, setSession] = useState(1);
  if (!progress) return <Loading />;
  return <Session key={session} entries={entries} progress={progress} onAgain={() => setSession(session + 1)} />;
}

function prepare(entries: Entry[], progress: Progress) {
  const words = entries.filter((entry) => entry.kind === "word").map((entry) => entry.item);
  const chosen = pickForPractice(words, progress.reviews, toDateKey(new Date()), WORDS_PER_SESSION, Math.random);
  const material = practiceMaterial(
    chosen,
    entries.map((entry) => entry.item),
    isAudible,
    Math.random,
  );
  return { material, exercises: createPractice(chosen, material) };
}

function Session({ entries, progress, onAgain }: { entries: Entry[]; progress: Progress; onAgain: () => void }) {
  const today = useToday();
  // Chosen once, so that saving the result does not change the questions.
  const [{ material, exercises }] = useState(() => prepare(entries, progress));
  const [missed, setMissed] = useState<ReadonlySet<string> | null>(null);
  useEffect(prepareVoices, []);

  if (exercises.length > 0 && !missed) {
    return (
      <ExercisePlayer
        exercises={exercises}
        material={material}
        label="Wörter üben"
        closeHref="/woerter"
        closeLabel="Üben beenden"
        onDone={(wrong) => {
          finishPractice(new Map(exercises.map(({ item }) => [item.id, !wrong.has(item.id)])));
          setMissed(wrong);
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  const right = exercises.length - (missed?.size ?? 0);
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5 py-8">
      <section className="pixel-box flex flex-col items-center gap-5 bg-paper px-5 py-8 text-center">
        {missed ? (
          <>
            <h1 className="font-pixel text-lg leading-relaxed">Gut geübt!</h1>
            <p className="text-lg">
              {right === exercises.length ? "Alles gleich beim ersten Mal richtig!" : `${right} von ${exercises.length} gleich beim ersten Mal. Die anderen kommen morgen wieder.`}
            </p>
            <StreakSummary activeDays={progress.activeDays} today={today} />
            <button type="button" onClick={onAgain} className="pixel-button w-full bg-emerald text-white">
              Noch eine Runde
            </button>
            <Link href="/woerter" className="pixel-button w-full bg-paper">
              Zum Wörterbuch
            </Link>
          </>
        ) : (
          <>
            <h1 className="font-pixel text-base leading-relaxed">Noch keine Wörter</h1>
            <p className="text-lg">Mach zuerst die erste Runde auf dem Pfad. Danach kannst du hier üben.</p>
            <Link href="/" className="pixel-button w-full bg-emerald text-white">
              Zum Pfad
            </Link>
          </>
        )}
      </section>
    </main>
  );
}
