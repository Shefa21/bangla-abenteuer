"use client";

import { Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { saveNote, type Note } from "@/lib/progress";
import { useEntries } from "@/lib/use-entries";
import { Loading } from "../Loading";
import { PixelDialog } from "../PixelDialog";
import { EntryRow } from "../words/EntryRow";
import { SoundGuide } from "./SoundGuide";

export function NotesPage() {
  const { progress, entries } = useEntries();
  const favorites = progress?.favorites;
  const saved = useMemo(
    () => (favorites ?? []).flatMap((id) => entries.find((entry) => entry.item.id === id) ?? []),
    [favorites, entries],
  );
  if (!progress) return <Loading />;
  return (
    <div className="flex flex-col gap-8 px-4 py-6">
      <h1 className="font-pixel text-lg leading-relaxed">Notizen</h1>

      <section className="flex flex-col gap-4">
        <h2 className="font-pixel text-sm leading-relaxed">Meine Notizen</h2>
        <NewNote />
        {progress.notes.length > 0 && (
          <ul className="flex flex-col gap-4">
            {progress.notes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-pixel text-sm leading-relaxed">Gemerkt</h2>
        {saved.length > 0 ? (
          <ul className="border-[3px] border-ink bg-paper px-3">
            {saved.map((entry) => (
              <EntryRow key={entry.item.id} entry={entry} progress={progress} />
            ))}
          </ul>
        ) : (
          <p className="text-lg">Tippe bei einem Wort oder Satz auf das Lesezeichen, dann findest du es hier wieder.</p>
        )}
      </section>

      <SoundGuide />
    </div>
  );
}

const field = "w-full resize-none border-[3px] border-ink bg-white px-3 py-2 text-lg field-sizing-content";

function NewNote() {
  const [text, setText] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        saveNote(text);
        setText("");
      }}
      className="flex flex-col gap-3"
    >
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={3}
        aria-label="Neue Notiz"
        placeholder="Eselsbrücken, neue Wörter, was du heute gehört hast …"
        className={field}
      />
      <button type="submit" disabled={!text.trim()} className="pixel-button bg-emerald text-white disabled:bg-stone disabled:text-muted">
        Speichern
      </button>
    </form>
  );
}

/** Can be changed right in place; it is saved when the learner leaves the field. */
function NoteCard({ note }: { note: Note }) {
  const [text, setText] = useState(note.text);
  const [deleting, setDeleting] = useState(false);
  return (
    <li className="flex items-start gap-2">
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        onBlur={() => {
          // Only the bin deletes a note.
          if (text.trim()) saveNote(text, note.id);
          else setText(note.text);
        }}
        rows={2}
        aria-label="Notiz bearbeiten"
        className={field}
      />
      <button type="button" onClick={() => setDeleting(true)} aria-label="Notiz löschen" className="grid size-11 shrink-0 place-items-center border-[3px] border-ink bg-paper">
        <Trash2 size={20} strokeWidth={2.5} aria-hidden />
      </button>
      {deleting && (
        <PixelDialog title="Notiz löschen?" closeLabel="Behalten" onClose={() => setDeleting(false)}>
          <p className="line-clamp-4 text-lg">{note.text}</p>
          <button type="button" onClick={() => saveNote("", note.id)} className="pixel-button bg-rose">
            Löschen
          </button>
        </PixelDialog>
      )}
    </li>
  );
}
