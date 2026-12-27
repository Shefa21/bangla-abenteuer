"use client";

import { useEffect, useRef, useState } from "react";
import { AVATAR, avatarSpot, avatarWalk, type MapSize } from "@/lib/map-layout";
import type { Player } from "@/lib/progress";
import { players } from "../pixel-art/shared";
import { SheetSprite } from "./SheetSprite";

/** The level the avatar stood at when the map was last open, so it can walk on from there. */
let lastLevel: number | null = null;

const WALK_DELAY = 700;
/** Milliseconds per pixel of way. */
const PACE = 9;

export function LearnerAvatar({ number, size, player }: { number: number; size: MapSize; player: Player }) {
  const placeRef = useRef<HTMLDivElement>(null);
  const turnRef = useRef<HTMLDivElement>(null);
  const [from] = useState(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return lastLevel !== null && lastLevel < number && !still ? lastLevel : null;
  });
  const [walking, setWalking] = useState(from !== null);

  useEffect(() => {
    lastLevel = number;
  }, [number]);

  useEffect(() => {
    const place = placeRef.current;
    const turn = turnRef.current;
    if (!walking || from === null || !place || !turn) return;

    const way = avatarWalk(from, number, size);
    const lengths = way.map((point, i) => (i ? Math.hypot(point.x - way[i - 1]!.x, point.y - way[i - 1]!.y) : 0));
    const total = lengths.reduce((sum, length) => sum + length, 0);
    const end = way[way.length - 1]!;
    let done = 0;
    const offsets = lengths.map((length) => Math.min(1, (done += length) / total));

    const timing: KeyframeAnimationOptions = { duration: total * PACE, delay: WALK_DELAY, fill: "both" };
    const move = place.animate(
      way.map((point, i) => ({ transform: `translate(${point.x - end.x}px, ${point.y - end.y}px)`, offset: offsets[i] })),
      timing,
    );
    const face = turn.animate(
      way.map((point, i) => {
        const next = way[i + 1] ?? point;
        const before = way[i - 1] ?? point;
        const direction = i + 1 < way.length ? next.x - point.x : point.x - before.x;
        return { transform: `scaleX(${direction < 0 ? -1 : 1})`, offset: offsets[i], easing: "step-end" };
      }),
      timing,
    );
    move.onfinish = () => {
      setWalking(false);
      move.cancel();
      face.cancel();
    };
    return () => {
      move.onfinish = null;
      move.cancel();
      face.cancel();
    };
  }, [walking, from, number, size]);

  const { scale } = size;
  const spot = avatarSpot(number, size);
  return (
    <div
      ref={placeRef}
      aria-hidden
      className="pointer-events-none absolute z-10"
      style={{ left: Math.round(spot.x - (AVATAR.w * scale) / 2), top: Math.round(spot.y - AVATAR.h * scale) }}
    >
      <div ref={turnRef}>
        {/* The glowing level lights the avatar up at night, so it always keeps its day colours. */}
        <SheetSprite key={String(walking)} sheet={walking ? players[player].walk : players[player].idle} scale={scale} night={false} />
      </div>
    </div>
  );
}
