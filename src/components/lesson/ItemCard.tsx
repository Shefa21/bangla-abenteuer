"use client";

import type { Item } from "@/data/types";
import { characterOf } from "@/lib/characters";
import { changeSettings, type Progress } from "@/lib/progress";
import { AudioButton } from "../AudioButton";
import { FavoriteButton } from "../FavoriteButton";
import { Phonetic } from "../Phonetic";
import { Character } from "./Character";

const registerLabels = {
  tumi: "vertraut · tumi (du)",
  apni: "höflich · apni (Sie)",
  neutral: null,
};

export function ItemCard({ item, progress }: { item: Item; progress: Progress }) {
  const { showBangla } = progress;
  const register = registerLabels[item.register];
  const person = characterOf(item);
  return (
    <article className="pixel-box flex flex-col items-center gap-4 bg-paper px-4 py-6 text-center">
      {register && <p className="border-2 border-ink bg-rose px-2 py-0.5 text-sm font-bold">{register}</p>}
      {person && <Character id={person} named />}
      <p className="text-4xl leading-tight font-semibold">
        <Phonetic text={item.germanPhonetic} />
      </p>
      {showBangla && (
        <p lang="bn" className="font-bangla text-xl text-muted">
          {item.bangla}
        </p>
      )}
      <div className="flex items-start justify-center gap-4">
        <AudioButton item={item} />
        <div className="py-1">
          <FavoriteButton item={item} progress={progress} />
        </div>
      </div>
      <div className="w-full border-t-[3px] border-dashed border-stone pt-4">
        <p className="text-2xl font-extrabold">{item.german}</p>
        {item.literal && <p className="mt-1 text-base text-muted">{`Wörtlich: „${item.literal}“`}</p>}
      </div>
      {item.tip && <p className="w-full bg-parchment px-3 py-3 text-base">{item.tip}</p>}
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-base font-bold">
        <input
          type="checkbox"
          checked={showBangla}
          onChange={(event) => changeSettings({ showBangla: event.target.checked })}
          className="size-5 accent-emerald"
        />
        Bangla-Schrift anzeigen
      </label>
    </article>
  );
}
