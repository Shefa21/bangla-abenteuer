"use client";

import { TOTAL_LEVELS } from "@/data/course";
import { XP_PER_LEVEL, countCompleted } from "@/lib/path";
import { useProgress } from "@/lib/progress";

export function TopBar() {
  const progress = useProgress();
  const done = progress ? countCompleted(progress.completed) : 0;
  return (
    <header className="fixed inset-x-0 top-0 z-30 h-(--topbar) border-b-[3px] border-ink bg-paper pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-full max-w-[480px] items-center justify-between px-4 font-pixel text-[11px]">
        <span>{`Tag ${done} / ${TOTAL_LEVELS}`}</span>
        <span className="border-[3px] border-ink bg-marigold px-2 py-1.5">{`${done * XP_PER_LEVEL} XP`}</span>
      </div>
    </header>
  );
}
