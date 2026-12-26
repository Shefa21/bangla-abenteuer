"use client";

import { useState } from "react";
import { cleanName, MAX_NAME_LENGTH } from "@/lib/personal";
import { setName } from "@/lib/progress";

interface Props {
  name?: string;
  label: string;
  onSaved?: () => void;
}

export function NameForm({ name = "", label, onSaved }: Props) {
  const [text, setText] = useState(name);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setName(text);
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
      <button type="submit" disabled={!cleanName(text)} className="pixel-button w-full bg-emerald text-white disabled:bg-stone disabled:text-muted">
        {label}
      </button>
    </form>
  );
}
