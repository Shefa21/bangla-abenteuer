"use client";

import { useState } from "react";
import { appConfig } from "@/config/app";
import { NameForm } from "./NameForm";
import { PixelDialog } from "./PixelDialog";

export function Banner({ name }: { name: string }) {
  const [editing, setEditing] = useState(false);
  return (
    <section className="p-4">
      <div className="pixel-box bg-rose px-4 pt-4 pb-1 text-center">
        <h1 className="font-pixel text-sm leading-relaxed wrap-anywhere">{name ? `Hallo, ${name}!` : "Hallo!"}</h1>
        <p className="mt-1 text-lg font-bold">{appConfig.tagline}</p>
        <button type="button" onClick={() => setEditing(true)} className="min-h-11 px-3 text-base underline underline-offset-4">
          Name ändern
        </button>
      </div>
      {editing && (
        <PixelDialog title="Wie heißt du?" closeLabel="Abbrechen" onClose={() => setEditing(false)}>
          <NameForm name={name} label="Speichern" onSaved={() => setEditing(false)} />
        </PixelDialog>
      )}
    </section>
  );
}
