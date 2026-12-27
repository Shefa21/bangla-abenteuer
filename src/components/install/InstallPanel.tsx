"use client";

import { Download, EllipsisVertical, Menu, Share, SquarePlus } from "lucide-react";
import type { ReactNode } from "react";
import type { Browser } from "@/lib/browser";
import { install, type InstallState } from "@/lib/install";

type Place = "none" | "device" | "account";

interface Props {
  state: InstallState;
  /** Where the progress is. An installed app on an iPhone starts empty. */
  progress: Place;
}

const iosHints: Record<Place, string> = {
  none: "Öffne danach die neue App und fang dort an.",
  account: "Melde dich danach in der neuen App mit deinem Konto an, dann ist dein Fortschritt auch dort.",
  device: "Die neue App fängt leer an. Leg vorher in den Optionen ein Konto an und melde dich dann dort an, damit dein Fortschritt mitkommt.",
};

const icon = { size: 22, strokeWidth: 2.5, "aria-hidden": true, className: "mx-0.5 inline align-text-bottom" } as const;
const add = (
  <>
    Wähle <strong>App installieren</strong> oder <strong>Zum Startbildschirm hinzufügen</strong>.
  </>
);
const confirm = (
  <>
    Tippe auf <strong>Installieren</strong>.
  </>
);

/** What to do where only the learner can install the app. */
const guides: Partial<Record<Browser, ReactNode[]>> = {
  ios: [
    <>
      Tippe im Browser auf <strong>Teilen</strong> <Share {...icon} />. Manchmal liegt es hinter den drei Punkten.
    </>,
    <>
      Wisch nach unten und wähle <strong>Zum Home-Bildschirm</strong> <SquarePlus {...icon} />.
    </>,
    <>
      Tippe auf <strong>Hinzufügen</strong>.
    </>,
  ],
  android: [
    <>
      Tippe oben rechts auf die drei Punkte <EllipsisVertical {...icon} />.
    </>,
    add,
    confirm,
  ],
  firefoxAndroid: [
    <>
      Tippe neben der Adresse auf die drei Punkte <EllipsisVertical {...icon} />.
    </>,
    add,
    <>
      Tippe auf <strong>Hinzufügen</strong>.
    </>,
  ],
  samsung: [
    <>
      Tippe unten rechts auf die drei Striche <Menu {...icon} />.
    </>,
    <>
      Wähle <strong>Seite hinzufügen zu</strong> und dann <strong>Startbildschirm</strong>.
    </>,
    <>
      Tippe auf <strong>Hinzufügen</strong>.
    </>,
  ],
  chrome: [
    <>
      Klick oben rechts auf die drei Punkte <EllipsisVertical {...icon} />.
    </>,
    <>
      Wähle <strong>Streamen, speichern und teilen</strong> und dann <strong>Seite als App installieren</strong>.
    </>,
    <>
      Klick auf <strong>Installieren</strong>.
    </>,
  ],
  edge: [
    <>Klick oben rechts auf die drei Punkte.</>,
    <>
      Wähle <strong>Apps</strong> oder <strong>Weitere Tools</strong> und dann <strong>Diese Website als App installieren</strong>.
    </>,
    <>
      Klick auf <strong>Installieren</strong>.
    </>,
  ],
  macSafari: [
    <>
      Klick oben in der Menüleiste auf <strong>Ablage</strong>.
    </>,
    <>
      Wähle <strong>Zum Dock hinzufügen</strong>.
    </>,
    <>
      Klick auf <strong>Hinzufügen</strong>.
    </>,
  ],
  inApp: [
    <>Diese Seite ist gerade in einer anderen App offen. Tippe dort auf die drei Punkte.</>,
    <>
      Wähle <strong>Im Browser öffnen</strong>.
    </>,
    <>
      Geh dort in die Optionen und tippe wieder auf <strong>Installieren</strong>.
    </>,
  ],
};

export function InstallNow({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="pixel-button bg-emerald text-white">
      <Download size={22} aria-hidden />
      Installieren
    </button>
  );
}

/** How to put the app on this device. As soon as the browser can do it alone, the guide turns into a button. */
export function InstallPanel({ state, progress }: Props) {
  if (state === "installed") return <p className="text-base">Die App ist auf diesem Gerät. Sie funktioniert auch ohne Internet.</p>;
  if (state === "ready") {
    return (
      <>
        <p className="text-base">Dann öffnest du sie wie jede andere App, auch ohne Internet.</p>
        <InstallNow onClick={() => void install()} />
      </>
    );
  }
  const steps = guides[state];
  if (!steps) {
    return (
      <p className="text-base">
        Dieser Browser kann leider keine Apps installieren. Öffne <strong className="break-words">{window.location.host}</strong> in Chrome oder Edge und tippe dort wieder auf Installieren.
      </p>
    );
  }
  return (
    <>
      <p className="text-base">In deinem Browser geht das in drei kurzen Schritten:</p>
      <ol className="flex flex-col gap-3 text-base">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start gap-3">
            <span aria-hidden className="flex size-8 shrink-0 items-center justify-center border-[3px] border-ink bg-marigold font-extrabold">
              {index + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
      {state === "ios" && <p className="border-[3px] border-dashed border-ink bg-parchment px-3 py-2 text-base">{iosHints[progress]}</p>}
      {(state === "android" || state === "samsung" || state === "chrome" || state === "edge") && (
        <p className="text-base text-muted">Nichts davon zu sehen? Dann ist die App vielleicht schon auf deinem Gerät. Schau bei deinen anderen Apps nach.</p>
      )}
    </>
  );
}
