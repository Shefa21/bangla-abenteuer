"use client";

import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import type { Access } from "@/lib/path";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { star } from "./pixel-art/sprites";

interface Props {
  day: number;
  title: string | null;
  access: Access;
  completed: boolean;
  current: boolean;
  night: boolean;
  onSelect: (day: number) => void;
}

const bubbles: Partial<Record<Access, string>> = { open: "START!", limit: "MORGEN", placeholder: "BALD" };

export function LevelNode({ day, title, access, completed, current, night, onSelect }: Props) {
  const status = completed ? "geschafft" : access === "open" ? "bereit" : access === "limit" ? "ab morgen" : access === "placeholder" ? "kommt bald" : "gesperrt";
  const color = completed ? "bg-marigold" : current ? "bg-emerald text-white" : "bg-stone text-muted";
  return (
    <div className="relative flex w-24 flex-col items-center">
      {current && (
        <motion.div
          aria-hidden
          className="absolute bottom-full mb-2 border-[3px] border-ink bg-paper px-2 py-1.5 font-pixel text-[10px]"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          {bubbles[access]}
        </motion.div>
      )}
      <motion.div
        initial={current ? { scale: 0.4 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.6 }}
        className={current ? "bg-marigold p-1.5" : "p-1.5"}
      >
        <button
          type="button"
          onClick={() => onSelect(day)}
          aria-label={`Tag ${day}${title ? `: ${title}` : ""}, ${status}`}
          className={`grid size-15 place-items-center border-[3px] border-ink shadow-[0_6px_0_#2b211e] active:translate-y-1.5 active:shadow-none ${color}`}
        >
          {completed ? (
            <Check size={30} strokeWidth={4} aria-hidden />
          ) : current ? (
            <PixelSprite sprite={star} size={36} />
          ) : (
            <Lock size={24} strokeWidth={3} aria-hidden />
          )}
        </button>
      </motion.div>
      <span aria-hidden className={`mt-1.5 px-1.5 text-sm font-extrabold ${night ? "bg-[#2d2850] text-parchment" : "bg-paper"}`}>{`Tag ${day}`}</span>
    </div>
  );
}
