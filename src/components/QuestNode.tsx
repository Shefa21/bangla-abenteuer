"use client";

import type { Box } from "@/lib/map-layout";
import type { QuestAccess } from "@/lib/quest";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { padlock, phone } from "./pixel-art/sprites";
import { Star } from "./Stars";

interface Props {
  spot: Box;
  night: boolean;
  chapter: number;
  access: QuestAccess;
  onSelect: (chapter: number) => void;
}

/** What a phone looks like that is still switched off. */
const off = { s: "#8d8797", w: "#b3adb9", b: "#7b7585", k: "#6a6476", K: "#565064" };

/** The phone next to the last level of a chapter. It rings once the voice message has arrived. */
export function QuestNode({ spot, night, chapter, access, onSelect }: Props) {
  const status = access === "open" ? "neue Sprachnachricht" : access === "replay" ? "geschafft" : "gesperrt";
  return (
    <button
      type="button"
      onClick={() => onSelect(chapter)}
      aria-label={`Hör-Challenge zu Kapitel ${chapter}, ${status}`}
      className="absolute flex flex-col items-center justify-end active:translate-y-1"
      style={{ left: spot.left, top: spot.top, width: spot.right - spot.left, height: spot.bottom - spot.top }}
    >
      <span className="relative">
        {access === "open" && <span aria-hidden className="glow glow-pulse pointer-events-none absolute -inset-4" />}
        <span className={`relative block ${access === "open" ? "ringing" : ""}`} style={night && access !== "open" ? { filter: "brightness(0.72)" } : undefined}>
          <PixelSprite sprite={phone} size={42} colors={access === "locked" ? off : undefined} />
        </span>
        <span className="absolute -right-4 -bottom-1">
          {access === "locked" ? <PixelSprite sprite={padlock} size={21} colors={{ o: "#2b211e", a: "#d8c9b0" }} /> : access === "replay" ? <Star lit size={24} /> : null}
        </span>
      </span>
      <span aria-hidden className="mt-1.5 bg-(--bar) px-1.5 text-sm font-extrabold whitespace-nowrap text-(--bar-ink)">
        Hör-Challenge
      </span>
    </button>
  );
}
