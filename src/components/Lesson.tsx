"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TOTAL_LEVELS } from "@/data/course";
import type { Level } from "@/data/types";
import { useToday } from "@/lib/date";
import { XP_PER_LEVEL, countCompleted, getAccess, getLevel, learnedLevels } from "@/lib/path";
import { finishLevel, useProgress, type Progress } from "@/lib/progress";
import { createQuiz } from "@/lib/quiz";
import { getStreak } from "@/lib/streak";
import { accessMessage } from "./access-message";
import { ItemCard } from "./ItemCard";
import { Loading } from "./Loading";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { heart } from "./pixel-art/sprites";
import { Quiz } from "./Quiz";
import { Flame, StreakWeek, dayCount } from "./Streak";

export function Lesson() {
  const number = Number(useSearchParams().get("level"));
  const progress = useProgress();
  if (!progress) return <Loading />;

  const access = getAccess(number, progress.completed);
  const level = getLevel(number, progress.completed);
  if (!level || (access !== "open" && access !== "replay")) {
    const message = accessMessage(access, progress.completed);
    return (
      <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5">
        <div className="pixel-box flex flex-col gap-5 bg-paper p-6 text-center">
          <h1 className="font-pixel text-sm leading-relaxed">{message.title}</h1>
          <p className="text-lg">{message.text}</p>
          <Link href="/" className="pixel-button bg-emerald text-white">
            Zum Pfad
          </Link>
        </div>
      </main>
    );
  }
  return <LessonSteps key={number} level={level} progress={progress} />;
}

function LessonSteps({ level, progress }: { level: Level; progress: Progress }) {
  const [step, setStep] = useState(0);
  const [options] = useState(() =>
    createQuiz(level, learnedLevels(progress.completed, level.number), Math.random),
  );
  const [result, setResult] = useState<{ earnedXp: boolean } | null>(null);

  const cards = [
    ...level.words.map((item) => ({ heading: "Wörter", item })),
    ...level.phrases.map((item) => ({ heading: "Phrasen", item })),
    { heading: "Einfacher Satz", item: level.sentence },
  ];
  const card = cards[step];
  const stepCount = cards.length + 1;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step, result]);

  if (result) {
    return <Celebration level={level} earnedXp={result.earnedXp} progress={progress} />;
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col gap-5 px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <header className="flex items-center gap-3">
        <Link href="/" aria-label="Lektion verlassen" className="grid size-11 shrink-0 place-items-center border-[3px] border-ink bg-paper">
          <X size={22} strokeWidth={3} aria-hidden />
        </Link>
        <div
          role="progressbar"
          aria-label="Fortschritt der Lektion"
          aria-valuemin={1}
          aria-valuemax={stepCount}
          aria-valuenow={step + 1}
          className="flex h-5 grow gap-1 border-[3px] border-ink bg-paper p-0.5"
        >
          {Array.from({ length: stepCount }, (_, index) => (
            <span key={index} className={`grow ${index <= step ? "bg-emerald" : "bg-stone"}`} />
          ))}
        </div>
      </header>

      <div>
        <p className="text-base font-bold text-muted">{`Level ${level.number} · ${level.title}`}</p>
        <h1 className="mt-1 font-pixel text-base leading-relaxed">{card?.heading ?? "Mini-Quiz"}</h1>
      </div>

      <div className="grow">
        <motion.div key={step} initial={{ x: 24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.2 }}>
          {card ? (
            <ItemCard item={card.item} showBangla={progress.showBangla} />
          ) : (
            <Quiz
              item={level.sentence}
              options={options}
              onSolved={() => setResult({ earnedXp: finishLevel(level.number) })}
            />
          )}
        </motion.div>
      </div>

      <footer className="flex gap-4">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="pixel-button bg-paper">
            Zurück
          </button>
        )}
        {card && (
          <button type="button" onClick={() => setStep(step + 1)} className="pixel-button grow bg-emerald text-white">
            {step === cards.length - 1 ? "Zum Quiz" : "Weiter"}
          </button>
        )}
      </footer>
    </main>
  );
}

function Celebration({ level, earnedXp, progress }: { level: Level; earnedXp: boolean; progress: Progress }) {
  const today = useToday();
  const done = countCompleted(progress.completed);
  const next = level.number + 1;
  const access = getAccess(next, progress.completed);
  const hasNext = access === "open" || access === "replay";
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5 py-8">
      <section className="pixel-box flex flex-col items-center gap-5 bg-paper px-5 py-8 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.6 }}>
          <PixelSprite sprite={heart} size={88} />
        </motion.div>
        <h1 className="font-pixel text-lg leading-relaxed">Geschafft!</h1>
        <p className="text-lg">{`Richtig: „${level.sentence.german}“`}</p>
        {earnedXp ? (
          <motion.p
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="border-[3px] border-ink bg-marigold px-3 py-2 font-pixel text-sm"
          >
            {`+${XP_PER_LEVEL} XP`}
          </motion.p>
        ) : (
          <p className="text-lg">Schön, dass du das noch einmal geübt hast.</p>
        )}
        <p className="font-pixel text-xs">{`${done}/${TOTAL_LEVELS} Level`}</p>
        <div className="flex w-full flex-col items-center gap-3 border-y-[3px] border-dashed border-stone py-4">
          <p className="flex items-center gap-2 text-lg font-bold">
            <Flame lit size={22} />
            {`${dayCount(getStreak(progress.activeDays, today).current)} in Folge`}
          </p>
          <StreakWeek activeDays={progress.activeDays} today={today} />
        </div>
        {hasNext && (
          <Link href={`/lektion?level=${next}`} className="pixel-button w-full bg-emerald text-white">
            Nächstes Level
          </Link>
        )}
        <Link href="/" className={`pixel-button w-full ${hasNext ? "bg-paper" : "bg-emerald text-white"}`}>
          Zum Pfad
        </Link>
      </section>
    </main>
  );
}
