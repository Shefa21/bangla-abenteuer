"use client";

import { Download, Share } from "lucide-react";
import { install, type InstallState } from "@/lib/install";

interface Props {
  state: InstallState;
  /** Where the progress is. An installed app on an iPhone starts empty. */
  progress: "none" | "device" | "account";
}

const iosHints: Record<Props["progress"], string> = {
  none: "Öffne danach die neue App und fang dort an.",
  account: "Melde dich danach in der neuen App mit deinem Konto an, dann ist dein Fortschritt auch dort.",
  device: "Die neue App fängt leer an. Leg vorher in den Optionen ein Konto an und melde dich dann dort an, damit dein Fortschritt mitkommt.",
};

/** How to put the app on this device. */
export function InstallPanel({ state, progress }: Props) {
  if (state === "installed") return <p className="text-base">Die App ist auf diesem Gerät. Sie funktioniert auch ohne Internet.</p>;
  return (
    <>
      <p className="text-base">Dann öffnest du sie wie jede andere App, auch ohne Internet.</p>
      {state === "ready" && (
        <button type="button" onClick={() => void install()} className="pixel-button bg-emerald text-white">
          <Download size={22} aria-hidden />
          Installieren
        </button>
      )}
      {state === "ios" && (
        <>
          <ol className="flex list-decimal flex-col gap-2 pl-6 text-base">
            <li>
              Tippe im Browser auf <strong>Teilen</strong> <Share size={20} aria-hidden className="inline align-text-bottom" />. Manchmal liegt es hinter den drei Punkten.
            </li>
            <li>
              Wähle <strong>Zum Home-Bildschirm</strong>.
            </li>
            <li>
              Tippe auf <strong>Hinzufügen</strong>.
            </li>
          </ol>
          <p className="border-[3px] border-dashed border-ink bg-parchment px-3 py-2 text-base">
            {iosHints[progress]}
          </p>
        </>
      )}
      {state === "manual" && (
        <p className="text-base">
          Öffne das Menü deines Browsers und wähle <strong>App installieren</strong> oder <strong>Zum Startbildschirm hinzufügen</strong>. Steht da nichts davon, probier es mit Chrome oder
          Edge.
        </p>
      )}
    </>
  );
}
