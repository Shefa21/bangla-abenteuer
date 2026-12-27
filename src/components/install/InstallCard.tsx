"use client";

import { useState } from "react";
import { install, type InstallState } from "@/lib/install";
import { PixelDialog } from "../PixelDialog";
import { InstallNow, InstallPanel } from "./InstallPanel";

/** For Optionen: always one button. It installs at once where the browser allows it, otherwise it opens the guide for this browser. */
export function InstallCard({ state, signedIn }: { state: InstallState; signedIn: boolean }) {
  const [guiding, setGuiding] = useState(false);
  const progress = signedIn ? "account" : "device";
  return (
    <>
      {state === "installed" ? (
        <InstallPanel state={state} progress={progress} />
      ) : (
        <>
          <p className="text-base">Dann öffnest du sie wie jede andere App, auch ohne Internet.</p>
          <InstallNow onClick={() => (state === "ready" ? void install() : setGuiding(true))} />
        </>
      )}
      {guiding && (
        <PixelDialog title="App installieren" onClose={() => setGuiding(false)}>
          <div className="flex flex-col gap-4 text-left">
            <InstallPanel state={state} progress={progress} />
          </div>
        </PixelDialog>
      )}
    </>
  );
}
