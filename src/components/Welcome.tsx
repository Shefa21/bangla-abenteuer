"use client";

import type { ReactNode } from "react";
import { appConfig } from "@/config/app";
import { useProgress } from "@/lib/progress";
import { NameForm } from "./NameForm";

/** Asks for the learner's name before anything else. The lessons use it. */
export function Welcome({ children }: { children: ReactNode }) {
  const progress = useProgress();
  if (!progress || progress.name) return children;
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5 py-8">
      <section className="pixel-box flex flex-col gap-5 bg-paper px-5 py-8 text-center">
        <p className="font-pixel text-xs leading-relaxed text-terracotta">{appConfig.appName}</p>
        <h1 className="text-3xl leading-tight font-black">Schön, dass du da bist!</h1>
        <p className="text-lg">Wie heißt du? Mit deinem Namen stellst du dich hier bald auf Bangla vor.</p>
        <NameForm label="Los geht’s!" />
        <p className="text-base text-muted">Dein Name wird nur auf diesem Gerät gespeichert.</p>
      </section>
    </main>
  );
}
