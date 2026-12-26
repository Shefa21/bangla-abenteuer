"use client";

import { motion } from "framer-motion";
import { Check, Crown, Lock } from "lucide-react";
import { ROUNDS_PER_LEVEL, isBossLevel } from "@/data/course";
import type { Access } from "@/lib/path";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { crown, star } from "./pixel-art/sprites";
import { StarRow } from "./Stars";

interface Props {
  number: number;
  title: string | null;
  access: Access;
  /** 0-3 */
  stars: number;
  current: boolean;
  night: boolean;
  onSelect: (number: number) => void;
}


export function LevelNode({ number, title, access, stars, current, night, onSelect }: Props) {
  const completed = stars === ROUNDS_PER_LEVEL;
  const boss = isBossLevel(number);
  const bubble = access === "placeholder" ? "BALD" : stars > 0 ? "WEITER!" : boss ? "BOSS!" : "START!";
  const status = completed ? "geschafft" : access === "open" ? "bereit" : access === "placeholder" ? "kommt bald" : "gesperrt";
  const color = completed ? "bg-marigold" : current ? "bg-emerald text-white" : "bg-stone text-muted";
  return (
    <div className="relative flex w-24 flex-col items-center">
      {current && (
        <motion.div
          aria-hidden
          className="absolute bottom-full mb-0.5 border-[3px] border-ink bg-paper px-2 py-1 font-pixel text-[10px]"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          {bubble}
        </motion.div>
      )}
      <motion.div
        initial={current ? { scale: 0.4 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.6 }}
        className={`relative p-1.5 ${current ? "bg-marigold" : ""}`}
      >
        <button
          type="button"
          onClick={() => onSelect(number)}
          aria-label={`${boss ? "Boss-Level" : "Level"} ${number}${title ? `: ${title}` : ""}, ${status}${stars > 0 ? `, ${stars} von ${ROUNDS_PER_LEVEL} Sternen` : ""}`}
          className={`grid size-15 place-items-center border-[3px] border-ink shadow-[0_6px_0_#2b211e] active:translate-y-1.5 active:shadow-none ${color}`}
        >
          {completed ? (
            boss ? <Crown size={30} strokeWidth={3} aria-hidden /> : <Check size={30} strokeWidth={4} aria-hidden />
          ) : current ? (
            <PixelSprite sprite={boss ? crown : star} size={36} />
          ) : (
            <Lock size={24} strokeWidth={3} aria-hidden />
          )}
        </button>
        {(completed || (current && access === "open")) && (
          <span className="pointer-events-none absolute inset-x-0 -bottom-1 flex justify-center">
            <StarRow count={stars} size={18} />
          </span>
        )}
      </motion.div>
      <span aria-hidden className={`mt-1.5 px-1.5 text-sm font-extrabold ${night ? "bg-[#2d2850] text-parchment" : "bg-paper"}`}>{`Level ${number}`}</span>
    </div>
  );
}
