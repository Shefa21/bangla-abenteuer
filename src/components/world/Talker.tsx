"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { playBlip } from "@/lib/chime";
import type { Box, MapSize } from "@/lib/map-layout";

/** How long a bubble stays, in milliseconds. */
const TALK = 7000;
const BUBBLE_WIDTH = 232;
/** Space for the bubble below the bars at the top of the screen. */
const ROOM_ABOVE = 260;

interface Props {
  spot: Box;
  size: MapSize;
  /** For screen readers: "Mit dem Koch reden". */
  label: string;
  /** The next thing to say. */
  say: () => string;
  /** What is drawn; nothing when the sprite is drawn with the scenery and this is only the place to tap. */
  children?: (talking: boolean) => ReactNode;
}

/** Somebody on the map who says something short in a speech bubble when tapped. */
export function Talker({ spot, size, label, say, children }: Props) {
  const placeRef = useRef<HTMLDivElement>(null);
  const [talk, setTalk] = useState<{ text: string; below: boolean; id: number } | null>(null);

  useEffect(() => {
    if (!talk) return;
    const close = () => setTalk(null);
    const timer = window.setTimeout(close, TALK);
    const elsewhere = (event: PointerEvent) => {
      if (!placeRef.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", elsewhere);
    document.addEventListener("keydown", escape);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerdown", elsewhere);
      document.removeEventListener("keydown", escape);
    };
  }, [talk]);

  const tap = () => {
    playBlip();
    const top = placeRef.current?.getBoundingClientRect().top ?? 0;
    setTalk((before) => ({ text: say(), below: top < ROOM_ABOVE, id: (before?.id ?? 0) + 1 }));
  };

  // The bubble stays on the screen, and its tip points at the speaker.
  const width = Math.min(BUBBLE_WIDTH, size.width - 24);
  const middle = (spot.left + spot.right) / 2;
  const left = Math.max(10, Math.min(size.width - width - 14, middle - width / 2));
  return (
    <div
      ref={placeRef}
      className={`absolute ${talk ? "z-[15]" : ""}`}
      style={{ left: spot.left, top: spot.top, width: spot.right - spot.left, height: spot.bottom - spot.top }}
    >
      <button type="button" onClick={tap} aria-label={label} className="block size-full cursor-pointer">
        {children?.(talk !== null)}
      </button>
      <div role="status" className="pointer-events-none">
        <AnimatePresence mode="wait">
          {talk && (
            <motion.div
              key={talk.id}
              initial={{ opacity: 0, y: talk.below ? -6 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className={`absolute ${talk.below ? "top-full mt-3" : "bottom-full mb-3"}`}
              style={{ left: left - spot.left, width }}
            >
              <p className="pixel-box bg-paper px-3 py-2 text-center text-base leading-snug font-bold text-balance text-ink">{talk.text}</p>
              <span
                aria-hidden
                className={`absolute size-3 rotate-45 border-ink bg-paper ${talk.below ? "-top-1.5 border-t-[3px] border-l-[3px]" : "-bottom-1.5 border-r-[3px] border-b-[3px]"}`}
                style={{ left: middle - left - 6 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
