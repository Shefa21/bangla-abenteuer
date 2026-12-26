"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Access, Completed } from "@/lib/path";
import { accessMessage } from "./access-message";

interface Props {
  access: Access;
  completed: Completed;
  onClose: () => void;
}

export function AccessDialog({ access, completed, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { title, text, practice } = accessMessage(access, completed);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
      aria-labelledby="access-title"
      className="pixel-box m-auto w-[calc(100%-2.5rem)] max-w-sm bg-paper text-ink backdrop:bg-ink/60"
    >
      <div className="flex flex-col gap-4 p-6 text-center">
        <h2 id="access-title" className="font-pixel text-sm leading-relaxed">
          {title}
        </h2>
        <p className="text-lg">{text}</p>
        {practice && (
          <Link href="/ueben" className="pixel-button bg-emerald text-white">
            Zum Üben
          </Link>
        )}
        <button type="button" onClick={() => ref.current?.close()} className="pixel-button bg-paper">
          Alles klar
        </button>
      </div>
    </dialog>
  );
}
