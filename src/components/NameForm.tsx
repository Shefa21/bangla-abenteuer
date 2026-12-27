"use client";

import { useState } from "react";
import { cleanName, MAX_NAME_LENGTH } from "@/lib/personal";
import { changeSettings, playerKinds, setName, type Player } from "@/lib/progress";
import { players } from "./pixel-art/shared";
import { SheetSprite } from "./world/SheetSprite";

interface Props {
  name?: string;
  player?: Player;
  label: string;
  /** The large start button of the welcome screen. */
  inviting?: boolean;
  onSaved?: () => void;
}

const playerNames: Record<Player, string> = { shirt: "Figur mit T-Shirt", dress: "Figur mit Kleid" };

export function NameForm({ name = "", player = "shirt", label, inviting = false, onSaved }: Props) {
  const [text, setText] = useState(name);
  const [chosen, setChosen] = useState(player);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setName(text);
        changeSettings({ player: chosen });
        onSaved?.();
      }}
      className="flex flex-col gap-4"
    >
      <label className="flex flex-col gap-2 text-left text-base font-bold">
        Dein Name
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={MAX_NAME_LENGTH}
          autoComplete="given-name"
          enterKeyHint="done"
          className="min-h-13 w-full border-[3px] border-ink bg-white px-3 text-xl font-bold"
        />
      </label>
      <fieldset className="flex flex-col gap-2 text-left">
        <legend className="mb-2 text-base font-bold">Deine Figur</legend>
        <div className="grid grid-cols-2 gap-3">
          {playerKinds.map((kind) => (
            <button
              key={kind}
              type="button"
              aria-pressed={chosen === kind}
              aria-label={playerNames[kind]}
              onClick={() => setChosen(kind)}
              className={`grid min-h-28 place-items-center border-[3px] bg-[#a8d08d] py-2 ${chosen === kind ? "border-ink shadow-[0_0_0_3px_var(--color-marigold)]" : "border-ink/30 opacity-75"}`}
            >
              <SheetSprite sheet={players[kind].idle} scale={3} night={false} />
            </button>
          ))}
        </div>
      </fieldset>
      <button type="submit" disabled={!cleanName(text)} className={`pixel-button w-full disabled:bg-stone disabled:text-muted ${inviting ? "start-button" : "bg-emerald text-white"}`}>
        {label}
      </button>
    </form>
  );
}
