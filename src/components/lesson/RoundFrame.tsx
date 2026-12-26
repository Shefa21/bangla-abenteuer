import { motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
  closeHref: string;
  closeLabel: string;
  label: string;
  done: number;
  total: number;
  /** Changes with every new page, which then slides in. */
  pageKey: string;
  footer: ReactNode;
  children: ReactNode;
}

/** The screen of a round or a practice session: progress on top, buttons at the bottom. */
export function RoundFrame({ closeHref, closeLabel, label, done, total, pageKey, footer, children }: Props) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col gap-5 px-4 pt-[calc(1rem+env(safe-area-inset-top))]">
      <header className="flex items-center gap-3">
        <Link href={closeHref} aria-label={closeLabel} className="grid size-11 shrink-0 place-items-center border-[3px] border-ink bg-paper">
          <X size={22} strokeWidth={3} aria-hidden />
        </Link>
        <div
          role="progressbar"
          aria-label="Fortschritt der Runde"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          className="flex h-5 grow gap-0.5 border-[3px] border-ink bg-paper p-0.5"
        >
          {Array.from({ length: total }, (_, index) => (
            <span key={index} className={`grow ${index < done ? "bg-emerald" : "bg-stone"}`} />
          ))}
        </div>
      </header>

      <p className="text-base font-bold text-muted">{label}</p>

      <div className="grow">
        <motion.div key={pageKey} initial={{ x: 24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.2 }}>
          {children}
        </motion.div>
      </div>

      <footer className="sticky bottom-0 -mx-4 bg-parchment px-4 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">{footer}</footer>
    </main>
  );
}
