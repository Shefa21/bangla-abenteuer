"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useProgress } from "@/lib/progress";
import { CloudIntro } from "./CloudIntro";

/** Asks for the learner's name before anything else, in front of the map. The lessons use it. */
export function Welcome({ children }: { children: ReactNode }) {
  const progress = useProgress();
  const router = useRouter();
  const onMap = usePathname() === "/";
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
    if (asking && !onMap) router.replace("/");
  }, [asking, onMap, router]);

  return (
    <>
      <div inert={asking}>{(!asking || onMap) && children}</div>
      {(asking || leaving) && <CloudIntro leaving={leaving} onGone={finish} />}
    </>
  );
}
