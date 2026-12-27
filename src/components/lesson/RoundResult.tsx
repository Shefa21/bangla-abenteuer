"use client";

import { motion } from "framer-motion";
import { AudioLines } from "lucide-react";
import Link from "next/link";
import { LEVELS_PER_CHAPTER, ROUNDS_PER_LEVEL, TOTAL_LEVELS, XP_PER_STAR, isBossLevel } from "@/data/course";
import type { Level } from "@/data/types";
import { useAccount } from "@/lib/account";
import { useToday } from "@/lib/date";
import { getAccess, getRounds, starCount } from "@/lib/path";
import type { Progress } from "@/lib/progress";
import { getQuestAccess } from "@/lib/quest";
import { Star } from "../Stars";
import { StreakSummary } from "../Streak";

interface Props {
  level: Level;
  round: number;
  earned: boolean;
  progress: Progress;
}

export function RoundResult({ level, round, earned, progress }: Props) {
  const today = useToday();
  const account = useAccount();
  const stars = starCount(level.number, progress.stars);
  const levelDone = earned && stars === ROUNDS_PER_LEVEL;
  // After the first level, and then once per chapter
  const offerAccount = levelDone && account.status === "off" && (level.number === 1 || isBossLevel(level.number));
  const chapter = level.number / LEVELS_PER_CHAPTER;
  const quest = levelDone && getQuestAccess(chapter, progress.stars, progress.quests) === "open";
  const nextLevel = getAccess(level.number + 1, progress.stars);
  const next =
    round + 1 < ROUNDS_PER_LEVEL
      ? { href: `/lektion?level=${level.number}&runde=${round + 2}`, label: `Weiter: ${getRounds(level.number)[round + 1]!.title}` }
      : nextLevel === "open" || nextLevel === "replay"
        ? { href: `/lektion?level=${level.number + 1}`, label: "Nächstes Level" }
        : null;

  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5 py-8">
      <section className="pixel-box flex flex-col items-center gap-5 bg-paper px-5 py-8 text-center">
        <div role="img" aria-label={`${stars} von ${ROUNDS_PER_LEVEL} Sternen`} className="flex items-end gap-2">
          {Array.from({ length: ROUNDS_PER_LEVEL }, (_, index) => {
            const isNew = earned && index === round;
            return (
              <motion.div
                key={index}
                initial={isNew ? { scale: 0, rotate: -90 } : false}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.6, delay: 0.15 }}
              >
                <Star lit={index < stars} size={index === 1 ? 84 : 60} />
              </motion.div>
            );
          })}
        </div>
        <h1 className="font-pixel text-lg leading-relaxed">{levelDone ? "Level geschafft!" : "Runde geschafft!"}</h1>
        {levelDone && <p className="text-lg">{`„${level.title}“ kannst du jetzt. Das war Level ${level.number} von ${TOTAL_LEVELS}.`}</p>}
        {earned ? (
          <motion.p
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="border-[3px] border-ink bg-marigold px-3 py-2 font-pixel text-sm"
          >
            {`+${XP_PER_STAR} XP`}
          </motion.p>
        ) : (
          <p className="text-lg">Schön, dass du das noch einmal geübt hast.</p>
        )}
        <StreakSummary activeDays={progress.activeDays} today={today} />
        {quest && (
          <Link href={`/hoeren?etappe=${chapter}`} className="pixel-button w-full bg-marigold">
            <AudioLines size={22} strokeWidth={2.5} aria-hidden />
            Neu: Hör-Challenge
          </Link>
        )}
        {next && (
          <Link href={next.href} className="pixel-button w-full bg-emerald text-white">
            {next.label}
          </Link>
        )}
        <Link href="/" className={`pixel-button w-full ${next ? "bg-paper" : "bg-emerald text-white"}`}>
          Zum Pfad
        </Link>
        {offerAccount && (
          <p className="text-base">
            Damit nichts verloren geht:{" "}
            <Link href="/optionen" className="font-bold underline underline-offset-4">
              Fortschritt mit einem Konto sichern
            </Link>
          </p>
        )}
      </section>
    </main>
  );
}
