"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { chapters } from "@/data/chapters";
import { LEVELS_PER_CHAPTER } from "@/data/course";
import { useToday } from "@/lib/date";
import { searchEntries, type Entry } from "@/lib/dictionary";
import type { Progress } from "@/lib/progress";
import { isDue, statusOf } from "@/lib/review";
import { useEntries } from "@/lib/use-entries";
import { Choices } from "../Choices";
import { Loading } from "../Loading";
import { EntryRow } from "./EntryRow";

export function WordsPage() {
  const { progress, entries } = useEntries();
  if (!progress) return <Loading />;
  if (entries.length === 0) {
    return (
      <section className="px-5 py-10">
        <div className="pixel-box flex flex-col gap-5 bg-paper px-5 py-10 text-center">
          <h1 className="font-pixel text-base leading-relaxed">Dein Wörterbuch</h1>
          <p className="text-lg">Noch ist es leer. Nach deiner ersten Runde stehen hier die ersten sechs Wörter.</p>
          <Link href="/" className="pixel-button bg-emerald text-white">
            Zum Pfad
          </Link>
        </div>
      </section>
    );
  }
  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <PracticeCard entries={entries} progress={progress} />
      <Dictionary entries={entries} progress={progress} />
    </div>
  );
}

function PracticeCard({ entries, progress }: { entries: Entry[]; progress: Progress }) {
  const today = useToday();
  const words = entries.filter((entry) => entry.kind === "word");
  const due = words.filter(({ item }) => isDue(progress.reviews[item.id], today)).length;
  const mastered = words.filter(({ item }) => statusOf(progress.reviews[item.id]) === "mastered").length;
  return (
    <section className="pixel-box flex flex-col gap-4 bg-paper px-5 py-6 text-center">
      <h1 className="font-pixel text-base leading-relaxed">Wörter üben</h1>
      <p className="text-lg">
        {due > 0 ? `${due === 1 ? "1 Wort wartet" : `${due} Wörter warten`} heute auf dich.` : "Für heute ist alles geübt. Eine Extrarunde geht immer!"}
      </p>
      <Link href="/ueben" className="pixel-button w-full bg-emerald text-white">
        {`${Math.min(10, words.length)} Wörter üben`}
      </Link>
      <p className="text-base font-bold text-muted">{`${words.length} Wörter gelernt · ${mastered} sitzen schon`}</p>
    </section>
  );
}

const kinds = { word: "Wörter", phrase: "Phrasen & Sätze" };
const orders = { german: "A–Z", chapter: "Nach Kapitel" };

/** Groups that belong together stand next to each other already. */
function groupBy(entries: Entry[], titleOf: (entry: Entry) => string): [string, Entry[]][] {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) groups.set(titleOf(entry), [...(groups.get(titleOf(entry)) ?? []), entry]);
  return [...groups];
}

const chapterOf = ({ level }: Entry) => chapters[Math.floor((level - 1) / LEVELS_PER_CHAPTER)]!.title;
/** "Ä" belongs to "A". */
const letterOf = ({ item }: Entry) => (item.german.normalize("NFD").match(/\p{L}/u)?.[0] ?? "#").toUpperCase();

function Dictionary({ entries, progress }: { entries: Entry[]; progress: Progress }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Entry["kind"]>("word");
  const [order, setOrder] = useState<keyof typeof orders>("german");
  const wanted = useDeferredValue(query);

  // A search looks through everything.
  const groups = useMemo(() => {
    const found = wanted.trim() ? searchEntries(entries, wanted) : entries.filter((entry) => entry.kind === kind);
    if (order === "chapter") return groupBy(found, chapterOf);
    return groupBy([...found].sort((a, b) => letterOf(a).localeCompare(letterOf(b)) || a.item.german.localeCompare(b.item.german, "de")), letterOf);
  }, [entries, wanted, kind, order]);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-pixel text-base leading-relaxed">Wörterbuch</h2>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Deutsch oder Bangla"
        aria-label="Im Wörterbuch suchen"
        className="min-h-13 w-full border-[3px] border-ink bg-white px-3 text-lg"
      />
      {!wanted.trim() && <Choices label="Was" options={kinds} value={kind} onChange={setKind} />}
      <Choices label="Reihenfolge" options={orders} value={order} onChange={setOrder} />
      {groups.length === 0 && <p className="py-6 text-center text-lg">Nichts gefunden. Vielleicht kommt das Wort in einem späteren Level.</p>}
      {groups.map(([title, group]) => (
        <section key={title} aria-label={title}>
          <h3 className="mb-2 font-pixel text-xs leading-relaxed text-terracotta">{title}</h3>
          <ul className="border-[3px] border-ink bg-paper px-3">
            {group.map((entry) => (
              <EntryRow key={entry.item.id} entry={entry} progress={progress} />
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
