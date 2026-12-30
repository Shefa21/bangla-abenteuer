"use client";

import { useState } from "react";
import type { Spoken } from "@/data/types";
import type { ChoiceExercise, Exercise, GapExercise, Option, OrderExercise, PairsExercise, ReplyExercise } from "@/lib/exercises";
import { characterOf, speakerOf } from "@/lib/characters";
import { AudioButton } from "../AudioButton";
import { Phonetic } from "../Phonetic";
import { Character } from "./Character";
import { Bubble } from "./DialogueView";
import { Speak } from "./Speak";

interface Shared {
  answered: boolean;
  /** The item that was wrong, or null when everything was right. */
  onAnswer: (missed: Spoken | null) => void;
}

interface Props extends Shared {
  exercise: Exercise;
  onCannotListen: () => void;
  onCannotSpeak: () => void;
}

const headings: Record<Exercise["type"], string> = {
  meaning: "Was bedeutet das?",
  phonetic: "Wie heißt das auf Bangla?",
  listen: "Was hörst du?",
  gap: "Was fehlt hier?",
  reply: "Was antwortest du?",
  pairs: "Was gehört zusammen?",
  order: "Baue den Satz!",
  speak: "Sprich nach!",
};

export function ExerciseView({ exercise, answered, onAnswer, onCannotListen, onCannotSpeak }: Props) {
  const heading = exercise.type === "order" && exercise.unit === "syllable" ? "Baue das Wort!" : headings[exercise.type];
  return (
    <section className="flex flex-col gap-5">
      <h1 className="font-pixel text-base leading-relaxed">{heading}</h1>
      {exercise.type === "pairs" ? (
        <Pairs exercise={exercise} answered={answered} onAnswer={onAnswer} />
      ) : exercise.type === "speak" ? (
        <Speak exercise={exercise} answered={answered} onAnswer={onAnswer} onCannotSpeak={onCannotSpeak} />
      ) : exercise.type === "order" ? (
        <Order exercise={exercise} answered={answered} onAnswer={onAnswer} />
      ) : (
        <Choice exercise={exercise} answered={answered} onAnswer={onAnswer} onCannotListen={onCannotListen} />
      )}
    </section>
  );
}

const card = "pixel-box flex flex-col items-center gap-4 bg-paper px-4 py-6 text-center";
const big = "text-3xl leading-tight font-semibold";
const choiceButton = "pixel-box min-h-14 px-4 py-3 text-lg font-bold enabled:active:translate-1 enabled:active:shadow-none disabled:cursor-default";

/** Whoever says the line in question, or is named in it. */
function Person({ item }: { item: Spoken }) {
  const id = characterOf(item);
  return id && <Character id={id} named />;
}

function Prompt({ exercise, onCannotListen }: { exercise: ChoiceExercise | GapExercise | ReplyExercise; onCannotListen: () => void }) {
  switch (exercise.type) {
    case "meaning":
      return (
        <div className={card}>
          <Person item={exercise.item} />
          <p className={big}>
            <Phonetic text={exercise.item.germanPhonetic} />
          </p>
          <AudioButton item={exercise.item} />
        </div>
      );
    case "phonetic":
      return (
        <div className={card}>
          <Person item={exercise.item} />
          <p className="text-2xl font-extrabold">{exercise.item.german}</p>
        </div>
      );
    case "listen": {
      // Someone who is only named in the line would give the answer away.
      const speaker = speakerOf(exercise.item);
      return (
        <div className={card}>
          {speaker && <Character id={speaker} named />}
          <AudioButton item={exercise.item} onUnavailable={onCannotListen} />
          <button type="button" onClick={onCannotListen} className="min-h-11 px-2 text-base font-bold underline underline-offset-4">
            Ich kann gerade nichts hören
          </button>
        </div>
      );
    }
    case "gap":
      return (
        <div className={card}>
          <Person item={exercise.item} />
          <p className={big}>
            {exercise.words.map((word, index) => (
              <span key={index}>
                {index > 0 && " "}
                {index === exercise.gap ? (
                  <span role="img" aria-label="Lücke" className="inline-block w-16 border-b-4 border-dashed border-terracotta" />
                ) : (
                  <Phonetic text={word} />
                )}
              </span>
            ))}
          </p>
          <p className="text-xl font-extrabold">{exercise.item.german}</p>
        </div>
      );
    case "reply": {
      const speaker = speakerOf(exercise.prompt);
      return (
        <div className="flex items-end gap-3">
          {speaker && <Character id={speaker} />}
          <div className="min-w-0 grow">
            <Bubble line={exercise.prompt} />
          </div>
        </div>
      );
    }
  }
}

function Choice({ exercise, answered, onAnswer, onCannotListen }: Shared & { exercise: ChoiceExercise | GapExercise | ReplyExercise; onCannotListen: () => void }) {
  const [chosen, setChosen] = useState<Option | null>(null);
  const look = (option: Option) => {
    if (!answered) return "bg-paper";
    if (option.correct) return "bg-emerald text-white [&_strong]:text-white";
    return option === chosen ? "bg-rose" : "bg-stone text-muted";
  };
  return (
    <>
      <Prompt exercise={exercise} onCannotListen={onCannotListen} />
      <div className="flex flex-col gap-4">
        {exercise.options.map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={answered}
            onClick={() => {
              setChosen(option);
              onAnswer(option.correct ? null : exercise.item);
            }}
            className={`${choiceButton} ${look(option)}`}
          >
            {exercise.type === "meaning" ? option.text : <Phonetic text={option.text} />}
          </button>
        ))}
      </div>
    </>
  );
}

function Pairs({ exercise, answered, onAnswer }: Shared & { exercise: PairsExercise }) {
  const [bangla, setBangla] = useState<string | null>(null);
  const [german, setGerman] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [missed, setMissed] = useState<Spoken | null>(null);
  const [hint, setHint] = useState(false);

  function choose(side: "bangla" | "german", id: string) {
    const left = side === "bangla" ? id : bangla;
    const right = side === "german" ? id : german;
    setHint(false);
    if (!left || !right) {
      setBangla(left);
      setGerman(right);
      return;
    }
    setBangla(null);
    setGerman(null);
    if (left !== right) {
      setHint(true);
      setMissed(missed ?? exercise.items.find((item) => item.id === left)!);
      return;
    }
    const all = [...matched, left];
    setMatched(all);
    if (all.length === exercise.items.length) onAnswer(missed);
  }

  const button = (side: "bangla" | "german", item: Spoken) => {
    const done = matched.includes(item.id);
    const selected = (side === "bangla" ? bangla : german) === item.id;
    return (
      <button
        type="button"
        disabled={answered || done}
        aria-pressed={selected}
        onClick={() => choose(side, item.id)}
        className={`${choiceButton} h-full w-full px-2 leading-tight ${done ? "bg-emerald text-white [&_strong]:text-white" : selected ? "bg-marigold" : "bg-paper"}`}
      >
        {side === "bangla" ? <Phonetic text={item.germanPhonetic} /> : item.german}
      </button>
    );
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">
        {exercise.items.map((item, index) => (
          <div key={item.id} className="contents">
            {button("bangla", item)}
            {button("german", exercise.german[index]!)}
          </div>
        ))}
      </div>
      <p role="status" className="min-h-7 text-center text-lg font-bold">
        {hint && "Die zwei passen nicht zusammen. Probier es nochmal!"}
      </p>
    </>
  );
}

function Order({ exercise, answered, onAnswer }: Shared & { exercise: OrderExercise }) {
  /** Positions in `tiles`, because the same tile can be there twice. */
  const [placed, setPlaced] = useState<number[]>([]);
  const length = exercise.answers[0]!.length;
  const text = placed.map((index) => exercise.tiles[index]!);
  const correct = exercise.answers.some((answer) => answer.join(" ") === text.join(" "));
  const tile = "border-[3px] border-ink px-3 min-h-12 min-w-12 text-xl font-bold";

  return (
    <>
      <div className={card}>
        <Person item={exercise.item} />
        <p className="text-xl font-extrabold">{exercise.item.german}</p>
        <ol className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length }, (_, place) => {
            const index = placed[place];
            return (
              <li key={place}>
                {index === undefined ? (
                  <span role="img" aria-label="Freier Platz" className="block min-h-12 min-w-14 border-[3px] border-dashed border-stone" />
                ) : (
                  <button
                    type="button"
                    disabled={answered}
                    onClick={() => setPlaced(placed.filter((other) => other !== index))}
                    className={`${tile} ${!answered ? "bg-marigold" : correct ? "bg-emerald text-white [&_strong]:text-white" : "bg-rose"}`}
                  >
                    <Phonetic text={exercise.tiles[index]!} />
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {exercise.tiles.map((label, index) => (
          <button
            key={index}
            type="button"
            disabled={answered || placed.includes(index) || placed.length === length}
            onClick={() => setPlaced([...placed, index])}
            className={`${tile} ${placed.includes(index) ? "opacity-25" : "bg-paper"}`}
          >
            <Phonetic text={label} />
          </button>
        ))}
      </div>
      {!answered && (
        <button
          type="button"
          disabled={placed.length < length}
          onClick={() => onAnswer(correct ? null : exercise.item)}
          className="pixel-button bg-emerald text-white disabled:bg-stone disabled:text-muted"
        >
          Prüfen
        </button>
      )}
    </>
  );
}
