"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { playBlip } from "@/lib/chime";
import type { Box, MapSize } from "@/lib/map-layout";

/** How long a bubble stays, in milliseconds. */
const TALK = 7000;
const BUBBLE_WIDTH = 232;
/** Space between the bubble and the bars at the top of the screen. */
const GAP = 8;

/** Something that drives back and forth on the map. It stops while it talks. */
export interface Drive {
  /** CSS pixels. */
  distance: number;
  /** In CSS pixels: the size of the vehicle itself. */
  w: number;
  h: number;
  /** Seconds; keeps vehicles from moving in step. */
  delay: number;
  duration: number;
  sprite: ReactNode;
}

interface Props {
  spot: Box;
  size: MapSize;
  /** For screen readers: "Mit dem Koch reden". */
  label: string;
  /** The next thing to say. */
  say: () => string;
  /** What is drawn; nothing when the sprite is drawn with the scenery and this is only the place to tap. */
  children?: (talking: boolean) => ReactNode;
  drive?: Drive;
}

interface Talk {
  text: string;
  id: number;
  /** Where the speaker is now, from the left of the spot. */
  middle: number;
  below: boolean;
}

/** The lowest edge of the bars that stay at the top of the screen, such as the chapter header, where they cover `left`-`right`. */
function coveredUntil(left: number, right: number): number {
  let bottom = 0;
  for (const bar of document.querySelectorAll("header")) {
    const { position } = window.getComputedStyle(bar);
    if (position !== "sticky" && position !== "fixed") continue;
    const box = bar.getBoundingClientRect();
    if (box.top < window.innerHeight / 2 && box.right > left && box.left < right) bottom = Math.max(bottom, box.bottom);
  }
  return bottom;
}

/** Somebody on the map who says something short in a speech bubble when tapped. */
export function Talker({ spot, size, label, say, children, drive }: Props) {
  const placeRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [talk, setTalk] = useState<Talk | null>(null);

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

  // A bubble above that a bar would cover goes below instead.
  useLayoutEffect(() => {
    const bubble = bubbleRef.current?.getBoundingClientRect();
    if (!talk || talk.below || !bubble) return;
    if (bubble.top < coveredUntil(bubble.left, bubble.right) + GAP) setTalk({ ...talk, below: true });
  }, [talk]);

  const tap = () => {
    playBlip();
    const place = placeRef.current?.getBoundingClientRect();
    const speaker = buttonRef.current?.getBoundingClientRect();
    const middle = place && speaker ? (speaker.left + speaker.right) / 2 - place.left : (spot.right - spot.left) / 2;
    setTalk((before) => ({ text: say(), id: (before?.id ?? 0) + 1, middle, below: false }));
  };

  // The bubble stays on the screen, and its tip points at the speaker.
  const width = Math.min(BUBBLE_WIDTH, size.width - 24);
  const middle = spot.left + (talk?.middle ?? (spot.right - spot.left) / 2);
  const left = Math.max(10, Math.min(size.width - width - 14, middle - width / 2));
  const top = drive ? spot.bottom - spot.top - drive.h : 0;
  const button = (
    <button
      ref={buttonRef}
      type="button"
      onClick={tap}
      aria-label={label}
      className="pointer-events-auto block size-full cursor-pointer"
      style={drive ? { width: drive.w, height: drive.h } : undefined}
    >
      {drive ? drive.sprite : children?.(talk !== null)}
    </button>
  );
  const paused = talk ? "paused" : "running";
  const trip = drive && { animationDuration: `${drive.duration}s`, animationDelay: `${drive.delay}s`, animationPlayState: paused };
  return (
    <div
      ref={placeRef}
      className={`pointer-events-none absolute ${talk ? "z-[15]" : ""}`}
      style={{ left: spot.left, top: spot.top, width: spot.right - spot.left, height: spot.bottom - spot.top }}
    >
      {drive ? (
        <div className="drive absolute left-0" style={{ top, ...trip, ["--to" as string]: `${drive.distance}px` }}>
          <div className="drive-turn" style={trip}>
            {button}
          </div>
        </div>
      ) : (
        button
      )}
      <div role="status" className="pointer-events-none">
        <AnimatePresence mode="wait">
          {talk && (
            <motion.div
              key={talk.id}
              ref={bubbleRef}
              initial={{ opacity: 0, y: talk.below ? -6 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="absolute"
              style={{ left: left - spot.left, width, ...(talk.below ? { top: spot.bottom - spot.top + 12 } : { bottom: spot.bottom - spot.top - top + 12 }) }}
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
