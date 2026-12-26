"use client";

import { useState } from "react";
import type { Entry } from "@/lib/dictionary";
import type { Progress } from "@/lib/progress";
import { statusOf, type WordStatus } from "@/lib/review";
import { AudioButton, NoVoiceTip } from "../AudioButton";
import { FavoriteButton } from "../FavoriteButton";
import { Phonetic } from "../Phonetic";

const badges: Record<WordStatus, { label: string; className: string }> = {
  new: { label: "Neu", className: "bg-stone text-ink" },
  learning: { label: "Am Üben", className: "bg-marigold text-ink" },
  mastered: { label: "Sitzt", className: "bg-emerald text-white" },
};

/** One entry of the dictionary. A tap shows the tip and where it comes from. */
export function EntryRow({ entry, progress }: { entry: Entry; progress: Progress }) {
  const [open, setOpen] = useState(false);
  const [silent, setSilent] = useState(false);
  const { item, level, kind } = entry;
  const badge = badges[statusOf(progress.reviews[item.id])];
  return (
    <li className="border-b-2 border-dashed border-stone py-2 last:border-b-0">
      <div className="flex items-start gap-2">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="min-h-11 min-w-0 grow text-left">
          <span className="block text-lg leading-snug font-semibold">
            <Phonetic text={item.germanPhonetic} />
          </span>
          {progress.showBangla && (
            <span lang="bn" className="block font-bangla text-base text-muted">
              {item.bangla}
            </span>
          )}
          <span className="block text-base font-bold">{item.german}</span>
        </button>
        <FavoriteButton item={item} progress={progress} />
        <AudioButton item={item} compact onUnavailable={() => setSilent(true)} />
      </div>
      {silent && (
        <div role="status" className="mt-2">
          <NoVoiceTip />
        </div>
      )}
      {open && (
        <div className="mt-2 flex flex-col gap-2 bg-parchment px-3 py-3 text-base">
          {item.literal && <p>{`Wörtlich: „${item.literal}“`}</p>}
          {item.tip && <p>{item.tip}</p>}
          <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
            {`Aus Level ${level}`}
            {kind === "word" && <span className={`border-2 border-ink px-1.5 ${badge.className}`}>{badge.label}</span>}
          </p>
        </div>
      )}
    </li>
  );
}
