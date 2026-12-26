"use client";

import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { appConfig } from "@/config/app";
import type { Spoken } from "@/data/types";
import { playItem, prepareVoices, stopAudio } from "@/lib/audio";

interface Props {
  item: Spoken;
  /** Only the icon, for dialogue lines. */
  compact?: boolean;
  /** Called instead of showing the tip when nothing could be heard. */
  onUnavailable?: () => void;
}

export function AudioButton({ item, compact = false, onUnavailable }: Props) {
  const [state, setState] = useState<"idle" | "loading" | "unavailable">("idle");
  const taps = useRef(0);

  useEffect(() => {
    prepareVoices();
    return () => {
      taps.current++;
      stopAudio();
    };
  }, []);

  async function play() {
    const tap = ++taps.current;
    setState("loading");
    const heard = await playItem(item);
    if (tap !== taps.current) return;
    setState(heard ? "idle" : "unavailable");
    if (!heard) onUnavailable?.();
  }

  return (
    <div className={`flex flex-col gap-3 ${compact ? "items-start" : "items-center"}`}>
      <button
        type="button"
        onClick={play}
        aria-label={compact ? "Anhören" : undefined}
        aria-busy={state === "loading"}
        className={compact ? "grid size-11 place-items-center border-[3px] border-ink bg-marigold" : "pixel-button bg-marigold"}
      >
        <Volume2 size={22} strokeWidth={2.5} aria-hidden />
        {!compact && "Anhören"}
      </button>
      <div role="status" className={state === "unavailable" ? "" : "hidden"}>
        {state === "unavailable" && !onUnavailable && (
          <p className="border-[3px] border-dashed border-ink bg-parchment px-3 py-2 text-base">
            {`Dein Gerät hat gerade keine Bangla-Stimme. Lies es einfach laut vor, oder frag ${appConfig.partnerName}, wie es klingt!`}
          </p>
        )}
      </div>
    </div>
  );
}
