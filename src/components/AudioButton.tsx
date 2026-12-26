"use client";

import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { appConfig } from "@/config/app";
import type { Item } from "@/data/types";
import { playItem, prepareVoices, stopAudio } from "@/lib/audio";

export function AudioButton({ item }: { item: Item }) {
  const [state, setState] = useState<"idle" | "loading" | "unavailable">("idle");
  const taps = useRef(0);

  useEffect(() => {
    prepareVoices();
    return stopAudio;
  }, []);

  async function play() {
    const tap = ++taps.current;
    setState("loading");
    const heard = await playItem(item);
    if (tap === taps.current) setState(heard ? "idle" : "unavailable");
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" onClick={play} className="pixel-button bg-marigold" aria-busy={state === "loading"}>
        <Volume2 size={22} strokeWidth={2.5} aria-hidden />
        Anhören
      </button>
      <div role="status">
        {state === "unavailable" && (
          <p className="border-[3px] border-dashed border-ink bg-parchment px-3 py-2 text-base">
            {`Dein Gerät hat gerade keine Bangla-Stimme. Lies es einfach laut vor, oder frag ${appConfig.partnerName}, wie es klingt!`}
          </p>
        )}
      </div>
    </div>
  );
}
