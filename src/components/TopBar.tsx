"use client";

import { TOTAL_LEVELS, XP_PER_STAR } from "@/data/course";
import { useToday } from "@/lib/date";
import { currentLevel, totalStars } from "@/lib/path";
import { useProgress } from "@/lib/progress";
import { StreakButton } from "./Streak";

export function TopBar() {
  const progress = useProgress();
  const today = useToday();
  const level = progress ? Math.min(currentLevel(progress.stars), TOTAL_LEVELS) : 1;
  const xp = progress ? totalStars(progress.stars) * XP_PER_STAR : 0;
  return (
    <header className="bar fixed inset-x-0 top-0 z-30 h-(--topbar) border-b-[3px] border-(--bar-edge) bg-(--bar) text-(--bar-ink) pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-full max-w-[480px] items-center justify-between px-3 font-pixel text-[10px] min-[380px]:px-4 min-[380px]:text-[11px]">
        <span>{`Level ${level} / ${TOTAL_LEVELS}`}</span>
        {progress && today && <StreakButton activeDays={progress.activeDays} today={today} />}
        <span className="border-[3px] border-(--bar-edge) bg-(--accent) px-2 py-1.5 text-(--accent-ink) shadow-(--accent-glow)">{`${xp} XP`}</span>
      </div>
    </header>
  );
}
