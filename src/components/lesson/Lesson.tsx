"use client";

import { Lock, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { levels as allLevels } from "@/data/levels";
import type { Level } from "@/data/types";
import { getAccess, getRoundAccess, getRounds, type Stars } from "@/lib/path";
import { withName } from "@/lib/personal";
import { useProgress } from "@/lib/progress";
import { accessMessage } from "../access-message";
import { Loading } from "../Loading";
import { Star } from "../Stars";
import { RoundPlayer } from "./RoundPlayer";

/** /lektion?level=3 shows the rounds of a level, /lektion?level=3&runde=2 plays one. */
export function Lesson() {
  const params = useSearchParams();
  const number = Number(params.get("level"));
  const round = Number(params.get("runde") ?? 0) - 1;
  const progress = useProgress();
  const name = progress?.name ?? "";
  const levels = useMemo(() => withName(allLevels, name), [name]);
  if (!progress) return <Loading />;

  const access = getAccess(number, progress.stars);
  const level = levels.find((other) => other.number === number);
  if (!level || (access !== "open" && access !== "replay")) {
    const message = accessMessage(access, progress.stars);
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

  const roundAccess = getRoundAccess(number, round, progress.stars);
  // A round that was just finished stays on screen: it is now a replay.
  if (roundAccess === "open" || roundAccess === "replay") {
    return <RoundPlayer key={`${number}-${round}`} level={level} levels={levels} round={round} progress={progress} />;
  }
  return <LevelOverview level={level} stars={progress.stars} />;
}

function LevelOverview({ level, stars }: { level: Level; stars: Stars }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col gap-6 px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
      <header className="flex items-center gap-3">
        <Link href="/" aria-label="Zurück zum Pfad" className="grid size-11 shrink-0 place-items-center border-[3px] border-ink bg-paper">
          <X size={22} strokeWidth={3} aria-hidden />
        </Link>
        <p className="font-pixel text-xs">{level.kind === "boss" ? `Level ${level.number} · Boss` : `Level ${level.number}`}</p>
      </header>

      <section className="pixel-box bg-paper px-5 py-6 text-center">
        <h1 className="text-3xl leading-tight font-black">{level.title}</h1>
        <p className="mt-3 text-lg">{level.situation}</p>
      </section>

      <ol className="flex flex-col gap-5">
        {getRounds(level.number).map(({ title, text }, round) => {
          const access = getRoundAccess(level.number, round, stars);
          const locked = access === "locked";
          const content = (
            <>
              {locked ? <Lock size={28} strokeWidth={3} aria-hidden className="mx-1 shrink-0" /> : <Star lit={access === "replay"} size={36} />}
              <span className="grow text-left">
                <span className="block text-xl leading-tight font-extrabold">{title}</span>
                <span className="block text-base">{text}</span>
              </span>
              {!locked && <span className="shrink-0 font-pixel text-[10px]">{access === "open" ? "Los!" : "Nochmal"}</span>}
            </>
          );
          const box = "pixel-box flex min-h-20 items-center gap-4 px-4 py-3";
          return (
            <li key={title}>
              {locked ? (
                <div className={`${box} bg-stone text-muted`}>
                  {content}
                  <span className="sr-only">Noch gesperrt</span>
                </div>
              ) : (
                <Link
                  href={`/lektion?level=${level.number}&runde=${round + 1}`}
                  className={`${box} active:translate-1 active:shadow-none ${access === "open" ? "bg-emerald text-white" : "bg-marigold"}`}
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <p className="text-center text-base text-muted">Nach jeder Runde wird gespeichert. Du kannst also jederzeit Pause machen.</p>
    </main>
  );
}
