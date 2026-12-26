"use client";

import { useState } from "react";
import { getStreak, getWeek, type Streak } from "@/lib/streak";
import { PixelDialog } from "./PixelDialog";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { flame } from "./pixel-art/sprites";

interface Props {
  activeDays: readonly string[];
  today: string;
}

const cold = { a: "#b9ac9c", b: "#cfc4b4", w: "#e9e0d2" };

function Flame({ lit, size }: { lit: boolean; size: number }) {
  return <PixelSprite sprite={flame} size={size} colors={lit ? undefined : cold} />;
}

function dayCount(count: number): string {
  return count === 1 ? "1 Tag" : `${count} Tage`;
}

/** Monday to Sunday, with a flame on every learning day. */
function StreakWeek({ activeDays, today }: Props) {
  return (
    <ol className="grid w-full grid-cols-7 gap-1">
      {getWeek(activeDays, today).map(({ label, date, active, state }) => (
        <li key={date} className="flex flex-col items-center gap-1 text-sm font-bold">
          <span aria-hidden className={state === "today" ? "" : "text-muted"}>
            {label}
          </span>
          <span
            role="img"
            aria-label={`${label}: ${active ? "gelernt" : state === "past" ? "Pause" : "noch offen"}`}
            className={`grid aspect-square w-full max-w-10 place-items-center border-[3px] ${state === "today" ? "border-ink" : "border-stone"} ${active ? "bg-marigold/40" : ""}`}
          >
            {active && <Flame lit size={18} />}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** The streak at the end of a round. */
export function StreakSummary({ activeDays, today }: Props) {
  return (
    <div className="flex w-full flex-col items-center gap-3 border-y-[3px] border-dashed border-stone py-4">
      <p className="flex items-center gap-2 text-lg font-bold">
        <Flame lit size={22} />
        {`${dayCount(getStreak(activeDays, today).current)} in Folge`}
      </p>
      <StreakWeek activeDays={activeDays} today={today} />
    </div>
  );
}

function message({ current, longest, doneToday }: Streak): string {
  if (doneToday) return "Heute hast du schon gelernt. Deine Flamme brennt!";
  if (current > 0) return "Ein Level heute, neu oder wiederholt, und deine Serie geht weiter.";
  if (longest > 0) return "Halb so wild! Mit einem Level fängst du einfach neu an.";
  return "Mach dein erstes Level und zünde die Flamme an.";
}

export function StreakButton({ activeDays, today }: Props) {
  const [open, setOpen] = useState(false);
  const streak = getStreak(activeDays, today);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Deine Serie: ${dayCount(streak.current)}${streak.doneToday ? "" : ", heute noch offen"}`}
        className="flex h-11 items-center gap-1.5 px-2"
      >
        <Flame lit={streak.doneToday} size={20} />
        <span aria-hidden>{streak.current}</span>
      </button>
      {open && (
        <PixelDialog title={streak.current > 0 ? `${dayCount(streak.current)} in Folge` : "Deine Serie"} onClose={() => setOpen(false)}>
          <div className="flex justify-center">
            <Flame lit={streak.doneToday} size={66} />
          </div>
          <StreakWeek activeDays={activeDays} today={today} />
          <p className="text-lg">{message(streak)}</p>
          {streak.longest > 0 && <p className="text-base font-bold text-muted">{`Längste Serie: ${dayCount(streak.longest)}`}</p>}
        </PixelDialog>
      )}
    </>
  );
}
