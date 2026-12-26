"use client";

import { useState } from "react";
import type { Item } from "@/data/types";
import type { QuizOption } from "@/lib/quiz";
import { AudioButton } from "./AudioButton";
import { Phonetic } from "./Phonetic";

interface Props {
  item: Item;
  options: QuizOption[];
  onSolved: () => void;
}

export function Quiz({ item, options, onSolved }: Props) {
  const [wrong, setWrong] = useState<string[]>([]);

  function choose(option: QuizOption) {
    if (option.correct) onSolved();
    else setWrong([...wrong, option.text]);
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="pixel-box flex flex-col items-center gap-4 bg-paper px-4 py-6 text-center">
        <h2 className="text-lg font-bold">Was bedeutet das?</h2>
        <p className="text-3xl leading-tight font-semibold">
          <Phonetic text={item.germanPhonetic} />
        </p>
        <AudioButton item={item} />
      </div>
      <div className="flex flex-col gap-4">
        {options.map((option) => (
          <button
            key={option.text}
            type="button"
            disabled={wrong.includes(option.text)}
            onClick={() => choose(option)}
            className="pixel-box min-h-14 bg-paper px-4 py-3 text-lg font-bold active:translate-1 active:shadow-none disabled:translate-0 disabled:cursor-default disabled:bg-stone disabled:line-through disabled:shadow-none"
          >
            {option.text}
          </button>
        ))}
      </div>
      <p role="status" className="min-h-14 text-center text-lg font-bold">
        {wrong.length > 0 && "Fast! Hör noch einmal hin und probier es gleich nochmal."}
      </p>
    </section>
  );
}
