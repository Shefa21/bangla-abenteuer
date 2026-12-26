"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useAccount } from "@/lib/account";
import { useProgress } from "@/lib/progress";
import { InstallReminder } from "../install/InstallOffer";
import { CloudIntro } from "./CloudIntro";

/** Everybody can read these without telling a name first. */
const OPEN_PAGES = ["/datenschutz", "/impressum"];

/** Asks for the learner's name before anything else, in front of the map. The lessons use it. */
export function Welcome({ children }: { children: ReactNode }) {
  const progress = useProgress();
  const router = useRouter();
  const signedIn = useAccount().status === "on";
  const path = usePathname();
  const onMap = path === "/";
  const open = OPEN_PAGES.includes(path);
  const [leaving, setLeaving] = useState(false);
  const asking = progress !== null && !progress.name;
  // The name is there, typed or from the account: the clouds open.
  const [wasAsking, setWasAsking] = useState(asking);
  if (asking !== wasAsking) {
    setWasAsking(asking);
    setLeaving(!asking);
  }
  const finish = useCallback(() => setLeaving(false), []);

  // The adventure always starts on the map.
  useEffect(() => {
    if (asking && !onMap && !open) router.replace("/");
  }, [asking, onMap, open, router]);

  if (open) return children;
  return (
    <>
      <div inert={asking}>{(!asking || onMap) && children}</div>
      {(asking || leaving) && <CloudIntro leaving={leaving} onGone={finish} />}
      {progress?.name && !leaving && onMap && <InstallReminder signedIn={signedIn} />}
    </>
  );
}
