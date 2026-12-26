import { useMemo } from "react";
import { levels as allLevels } from "@/data/levels";
import { learnedEntries, type Entry } from "./dictionary";
import { withName } from "./personal";
import { useProgress, type Progress } from "./progress";

const none: Entry[] = [];

/** Everything learned so far, with the learner's name filled in. */
export function useEntries(): { progress: Progress | null; entries: Entry[] } {
  const progress = useProgress();
  const name = progress?.name ?? "";
  const stars = progress?.stars;
  const levels = useMemo(() => withName(allLevels, name), [name]);
  const entries = useMemo(() => (stars ? learnedEntries(levels, stars) : none), [levels, stars]);
  return { progress, entries };
}
