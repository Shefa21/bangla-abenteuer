"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
  closeLabel?: string;
  onClose: () => void;
}

/** A modal box. Closes with the button, a tap outside, or Escape. */
export function PixelDialog({ title, children, closeLabel = "Alles klar", onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
      aria-labelledby="dialog-title"
      className="pixel-box m-auto w-[calc(100%-2.5rem)] max-w-sm bg-paper font-sans text-base text-ink backdrop:bg-ink/60"
    >
      <div className="flex flex-col gap-4 p-6 text-center">
        <h2 id="dialog-title" className="font-pixel text-sm leading-relaxed">
          {title}
        </h2>
        {children}
        <button type="button" onClick={() => ref.current?.close()} className="pixel-button bg-paper">
          {closeLabel}
        </button>
      </div>
    </dialog>
  );
}
