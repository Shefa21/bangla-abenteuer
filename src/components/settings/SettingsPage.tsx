"use client";

import { useRef, useState, type ReactNode } from "react";
import { toDateKey } from "@/lib/date";
import { useInstallState } from "@/lib/install";
import { totalStars } from "@/lib/path";
import { changeSettings, exportProgress, parseProgress, resetProgress, restoreProgress, useProgress, type Progress } from "@/lib/progress";
import { useAccount } from "@/lib/account";
import { setMuted, useMuted } from "@/lib/sound";
import { appConfig } from "@/config/app";
import { AccountPanel } from "../account/AccountPanel";
import { Choices } from "../Choices";
import { InstallCard } from "../install/InstallCard";
import { LegalLinks } from "../legal/LegalLinks";
import { Loading } from "../Loading";
import { NameForm } from "../NameForm";
import { AppLogo } from "../pixel-art/AppLogo";
import { PixelDialog } from "../PixelDialog";

const dayTimes = { auto: "Auto", day: "Tag", night: "Nacht" };
const speeds = { normal: "Normal", slow: "Langsam" };
const sounds = { on: "An", off: "Aus" };
const scripts = { on: "Anzeigen", off: "Verstecken" };

type Dialog = { kind: "restore"; progress: Progress } | { kind: "unreadable" } | { kind: "reset" } | { kind: "done"; text: string };

export function SettingsPage() {
  const progress = useProgress();
  const signedIn = useAccount().status === "on";
  const installState = useInstallState();
  const muted = useMuted();
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [nameSaved, setNameSaved] = useState(false);
  if (!progress) return <Loading />;
  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      <header className="flex items-center gap-4">
        <AppLogo size={64} />
        <div className="flex flex-col gap-1">
          <h1 className="font-pixel text-sm leading-relaxed min-[360px]:text-lg">Einstellungen</h1>
          <p className="text-base text-muted">{appConfig.appName}</p>
        </div>
      </header>

      {installState && (
        <Card title="App installieren">
          <InstallCard state={installState} signedIn={signedIn} />
        </Card>
      )}

      <Card title="Name und Figur">
        {/* A new key fills in the new name after a file was loaded. */}
        <NameForm key={`${progress.name}-${progress.player}`} name={progress.name} player={progress.player} label="Speichern" onSaved={() => setNameSaved(true)} />
        <p role="status" className={nameSaved ? "text-base font-bold" : "hidden"}>
          {nameSaved && "Gespeichert!"}
        </p>
      </Card>

      <Card title="Dein Konto">
        <AccountPanel />
      </Card>

      <Card title="Tag und Nacht">
        <Choices label="Tag und Nacht" options={dayTimes} value={progress.dayTime} onChange={(dayTime) => changeSettings({ dayTime })} />
        <p className="text-base">Auto heißt: Die Karte wird dunkel, wenn bei dir die Sonne untergeht.</p>
      </Card>

      <Card title="Bangla-Schrift">
        <Choices label="Bangla-Schrift" options={scripts} value={progress.showBangla ? "on" : "off"} onChange={(value) => changeSettings({ showBangla: value === "on" })} />
      </Card>

      <Card title="Sprechtempo">
        <Choices label="Sprechtempo" options={speeds} value={progress.slowSpeech ? "slow" : "normal"} onChange={(value) => changeSettings({ slowSpeech: value === "slow" })} />
      </Card>

      <Card title="Klänge">
        <Choices label="Klänge" options={sounds} value={muted ? "off" : "on"} onChange={(value) => setMuted(value === "off")} />
        <p className="text-base">Die kleinen Töne beim Start und auf der Karte. Die Aussprache hörst du immer.</p>
      </Card>

      <Card title="Dein Fortschritt">
        <p className="text-base">
          {signedIn
            ? "Dein Konto sichert alles von selbst. Wenn du magst, kannst du zusätzlich eine Datei speichern."
            : "Alles ist nur auf diesem Gerät gespeichert. Mit einem Konto oder einer Datei kannst du es sichern und auf ein anderes Gerät mitnehmen."}
        </p>
        <button type="button" onClick={download} className="pixel-button bg-marigold">
          Sichern
        </button>
        <LoadButton onLoaded={setDialog} />
        <button type="button" onClick={() => setDialog({ kind: "reset" })} className="min-h-11 text-base font-bold underline underline-offset-4">
          Von vorne anfangen
        </button>
      </Card>

      <LegalLinks />

      {dialog && <SettingsDialog key={dialog.kind} dialog={dialog} signedIn={signedIn} onChange={setDialog} />}
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pixel-box flex flex-col gap-4 bg-paper px-4 py-5">
      <h2 className="font-pixel text-sm leading-relaxed">{title}</h2>
      {children}
    </section>
  );
}

function download() {
  const url = URL.createObjectURL(new Blob([exportProgress()], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `bangla-abenteuer-${toDateKey(new Date())}.json`;
  link.click();
  // Some browsers start the download a moment later.
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function LoadButton({ onLoaded }: { onLoaded: (dialog: Dialog) => void }) {
  const input = useRef<HTMLInputElement>(null);
  async function load(file: File | undefined) {
    if (!file) return;
    const { progress, damaged } = parseProgress(await file.text());
    onLoaded(damaged || !progress.name ? { kind: "unreadable" } : { kind: "restore", progress });
  }
  return (
    <>
      <button type="button" onClick={() => input.current?.click()} className="pixel-button bg-paper">
        Aus Datei laden
      </button>
      <input
        ref={input}
        type="file"
        accept=".json,application/json"
        aria-label="Datei mit Fortschritt"
        className="hidden"
        onChange={(event) => {
          void load(event.target.files?.[0]);
          // The same file can be chosen again.
          event.target.value = "";
        }}
      />
    </>
  );
}

const starText = (progress: Progress) => {
  const count = totalStars(progress.stars);
  return count === 1 ? "1 Stern" : `${count} Sternen`;
};

function SettingsDialog({ dialog, signedIn, onChange }: { dialog: Dialog; signedIn: boolean; onChange: (dialog: Dialog | null) => void }) {
  const close = () => onChange(null);
  switch (dialog.kind) {
    case "restore":
      return (
        <PixelDialog title="Fortschritt laden?" closeLabel="Abbrechen" onClose={close}>
          <p className="text-lg">{`In der Datei ist der Fortschritt von ${dialog.progress.name} mit ${starText(dialog.progress)}. Er ersetzt alles, was jetzt auf diesem Gerät${signedIn ? " und in deinem Konto" : ""} ist.`}</p>
          <button
            type="button"
            onClick={() => {
              restoreProgress(dialog.progress);
              onChange({ kind: "done", text: "Dein Fortschritt ist wieder da." });
            }}
            className="pixel-button bg-emerald text-white"
          >
            Ersetzen
          </button>
        </PixelDialog>
      );
    case "reset":
      return (
        <PixelDialog title="Von vorne anfangen?" closeLabel="Abbrechen" onClose={close}>
          <p className="text-lg">{`Alle Sterne, deine Serie und alles Gemerkte sind dann weg${signedIn ? ", auch in deinem Konto" : ""}. Dein Name und deine Notizen bleiben.`}</p>
          <button
            type="button"
            onClick={() => {
              resetProgress();
              onChange({ kind: "done", text: "Level 1 wartet auf dich!" });
            }}
            className="pixel-button bg-rose"
          >
            Alles löschen
          </button>
        </PixelDialog>
      );
    case "unreadable":
      return (
        <PixelDialog title="Das hat nicht geklappt" onClose={close}>
          <p className="text-lg">Diese Datei ist beschädigt oder nicht aus dieser App. Dein Fortschritt hier ist unverändert.</p>
        </PixelDialog>
      );
    case "done":
      return (
        <PixelDialog title="Fertig!" onClose={close}>
          <p className="text-lg">{dialog.text}</p>
        </PixelDialog>
      );
  }
}
