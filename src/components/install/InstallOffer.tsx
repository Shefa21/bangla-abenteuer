"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { answerOffer, install, isOfferDue, useInstallState } from "@/lib/install";
import { PixelDialog } from "../PixelDialog";
import { InstallPanel } from "./InstallPanel";

const LATER = "Später";
const CONTINUE = "Hier weitermachen";

/** What both questions share: installing with one tap where the browser can do it, otherwise the guide. */
function useOffer(onDone: () => void) {
  const state = useInstallState() ?? "manual";
  const [guiding, setGuiding] = useState(false);
  const done = (answer: "later" | "never") => {
    answerOffer(answer);
    onDone();
  };
  const start = () => {
    if (state === "ready") void install();
    else setGuiding(true);
  };
  return { state, open: guiding || state === "installed", done, start };
}

function Question({ onInstall }: { onInstall: () => void }) {
  return (
    <>
      <p className="text-lg text-balance">Möchtest du Bangla-Abenteuer als App? Dann hast du es immer griffbereit, auch ohne Internet.</p>
      <button type="button" onClick={onInstall} className="pixel-button bg-emerald text-white">
        <Download size={22} aria-hidden />
        Installieren
      </button>
    </>
  );
}

function WithoutApp({ onClick }: { onClick: () => void }) {
  return (
    <>
      <button type="button" onClick={onClick} className="min-h-11 px-3 text-base font-bold underline underline-offset-4">
        Ohne App weitermachen
      </button>
      <p className="text-base text-muted">In den Optionen kannst du die App jederzeit installieren.</p>
    </>
  );
}

/** The first thing new learners see, in the clouds. */
export function InstallStep({ onDone }: { onDone: () => void }) {
  const { state, open, done, start } = useOffer(onDone);
  if (open) {
    return (
      <>
        <div className="flex flex-col gap-4 text-left">
          <InstallPanel state={state} progress="none" />
        </div>
        <button type="button" onClick={() => done(state === "installed" ? "never" : "later")} className="pixel-button bg-paper">
          {CONTINUE}
        </button>
      </>
    );
  }
  return (
    <>
      <Question onInstall={start} />
      <button type="button" onClick={() => done("later")} className="pixel-button bg-paper">
        {LATER}
      </button>
      <WithoutApp onClick={() => done("never")} />
    </>
  );
}

/** The same question on the map, for everybody who already has a name. */
export function InstallReminder({ signedIn }: { signedIn: boolean }) {
  const [asking, setAsking] = useState(isOfferDue);
  const { state, open, done, start } = useOffer(() => setAsking(false));
  if (!asking) return null;
  return (
    <PixelDialog title="Als App installieren?" closeLabel={open ? CONTINUE : LATER} onClose={() => done(state === "installed" ? "never" : "later")}>
      {open ? (
        <div className="flex flex-col gap-4 text-left">
          <InstallPanel state={state} progress={signedIn ? "account" : "device"} />
        </div>
      ) : (
        <>
          <Question onInstall={start} />
          <WithoutApp onClick={() => done("never")} />
        </>
      )}
    </PixelDialog>
  );
}
