"use client";

import { companionLine } from "@/lib/companion";
import { useToday } from "@/lib/date";
import type { Box, MapSize } from "@/lib/map-layout";
import { useProgress } from "@/lib/progress";
import { getStreak } from "@/lib/streak";
import { SheetSprite } from "../world/SheetSprite";
import { Talker } from "../world/Talker";
import { orangeBeard } from "./orange-beard";

/** Counts all taps, so he does not repeat himself in the next chapter. */
let taps = 0;

interface Props {
  spot: Box & { flip: boolean };
  size: MapSize;
  night: boolean;
}

/** The companion with the orange beard. Tapping him brings something about the learner's streak, a tip or a joke. */
export function OrangeBeardNpc({ spot, size, night }: Props) {
  const today = useToday();
  const progress = useProgress();
  if (!progress) return null;
  const say = () => companionLine(taps++, Math.floor(Date.parse(today) / 86_400_000), getStreak(progress.activeDays, today));
  return (
    <Talker spot={spot} size={size} label="Mit dem Wegbegleiter reden" say={say}>
      {(talking) => (
        <SheetSprite key={String(talking)} sheet={talking ? orangeBeard.waving : orangeBeard.idle} scale={size.scale} night={night} flip={spot.flip} />
      )}
    </Talker>
  );
}
