"use client";

import { motion } from "framer-motion";
import { ROUNDS_PER_LEVEL, isBossLevel } from "@/data/course";
import type { Access } from "@/lib/path";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { bubbleTip, crown, lantern, padlock, star } from "./pixel-art/sprites";
import { plaque, steppingStone, weatheredStone } from "./pixel-art/tiles";
import { StarRow } from "./Stars";

interface Props {
  number: number;
  title: string | null;
  access: Access;
  /** 0-3 */
  stars: number;
  current: boolean;
  onSelect: (number: number) => void;
}

const looks = {
  done: { tile: plaque, className: "tile-done" },
  current: { tile: steppingStone, className: "tile-current" },
  locked: { tile: weatheredStone, className: "tile-locked" },
};

export function LevelNode({ number, title, access, stars, current, onSelect }: Props) {
  const completed = stars === ROUNDS_PER_LEVEL;
  const boss = isBossLevel(number);
  const bubble = access === "placeholder" ? "BALD" : stars > 0 ? "WEITER!" : boss ? "BOSS!" : "START!";
  const status = completed ? "geschafft" : access === "open" ? "bereit" : access === "placeholder" ? "kommt bald" : "gesperrt";
  const state = completed ? "done" : current ? "current" : "locked";
  const { tile, className } = looks[state];
  return (
    <div className="relative flex w-24 flex-col items-center">
      {current && (
        <motion.div
          aria-hidden
          className="absolute bottom-full z-10 mb-1 flex flex-col items-center"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          <span className="speech px-2 py-1.5 font-pixel text-[10px] leading-none">{bubble}</span>
          <span className="relative -mt-[3px]">
            <PixelSprite sprite={bubbleTip} size={15} />
          </span>
        </motion.div>
      )}
      <motion.div
        initial={current ? { scale: 0.4 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.6 }}
        className={`relative p-1.5 ${className}`}
      >
        {state !== "locked" && (
          <span
            aria-hidden
            className={`glow pointer-events-none absolute -inset-5 ${current ? "glow-pulse" : ""}`}
            style={current ? undefined : { opacity: "var(--lantern-glow)" }}
          />
        )}
        <button
          type="button"
          onClick={() => onSelect(number)}
          aria-label={`${boss ? "Boss-Level" : "Level"} ${number}${title ? `: ${title}` : ""}, ${status}${stars > 0 ? `, ${stars} von ${ROUNDS_PER_LEVEL} Sternen` : ""}`}
          className="relative block size-15 active:translate-y-1"
        >
          <PixelSprite sprite={tile} size={60} />
          <span className="absolute inset-0 grid place-items-center pb-1.5">
            {state === "locked" ? (
              <PixelSprite sprite={padlock} size={24} />
            ) : (
              <PixelSprite sprite={boss ? crown : completed ? lantern : star} size={completed && !boss ? 33 : 36} />
            )}
          </span>
        </button>
        {(completed || (current && access === "open")) && (
          <span className="pointer-events-none absolute inset-x-0 -bottom-1 flex justify-center">
            <StarRow count={stars} size={18} />
          </span>
        )}
      </motion.div>
      <span aria-hidden className="relative mt-1.5 bg-(--bar) px-1.5 text-sm font-extrabold text-(--bar-ink)">{`Level ${number}`}</span>
    </div>
  );
}
