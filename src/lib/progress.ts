import { useSyncExternalStore } from "react";
import { ROUNDS_PER_LEVEL, TOTAL_LEVELS } from "../data/course.ts";
import { isDateKey, toDateKey } from "./date.ts";
import { getRoundAccess, type Stars } from "./path.ts";
import { cleanName } from "./personal.ts";

const STORAGE_KEY = "bangla-abenteuer";
/** Where progress was saved before the app was for everyone. */
const OLD_STORAGE_KEY = "marvins-bangla-abenteuer";
/** Unreadable data is copied here instead of being thrown away. */
const BACKUP_KEY = `${STORAGE_KEY}-backup`;
/** Version 1 was the test version with 365 small levels. */
const VERSION = 2;

export interface Progress {
  version: typeof VERSION;
  /** Empty until the learner has typed it on the welcome screen. */
  name: string;
  /** Level number -> local date (YYYY-MM-DD) of each star, in the order of the rounds. */
  stars: Stars;
  /** Local dates with at least one finished round, new or repeated. Sorted, each one once. */
  activeDays: readonly string[];
  showBangla: boolean;
}

const emptyProgress: Progress = { version: VERSION, name: "", stars: {}, activeDays: [], showBangla: true };

function sortedDays(days: readonly string[]): string[] {
  return [...new Set(days)].sort();
}

/** Keeps everything valid and reports whether something had to be dropped. */
export function parseProgress(raw: string): { progress: Progress; damaged: boolean } {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return { progress: emptyProgress, damaged: true };
  }
  if (typeof data !== "object" || data === null || !("version" in data) || data.version !== VERSION) {
    return { progress: emptyProgress, damaged: true };
  }

  const { name, stars, activeDays, showBangla } = data as Record<string, unknown>;
  const isRecord = typeof stars === "object" && stars !== null && !Array.isArray(stars);
  const entries = isRecord ? Object.entries(stars) : [];
  const valid = entries.filter((entry): entry is [string, string[]] => {
    const number = Number(entry[0]);
    const dates: unknown = entry[1];
    return (
      Number.isInteger(number) &&
      number >= 1 &&
      number <= TOTAL_LEVELS &&
      Array.isArray(dates) &&
      dates.length > 0 &&
      dates.length <= ROUNDS_PER_LEVEL &&
      dates.every(isDateKey)
    );
  });
  const days = Array.isArray(activeDays) ? activeDays : [];
  const validDays = days.filter(isDateKey);
  return {
    progress: {
      version: VERSION,
      name: typeof name === "string" ? cleanName(name) : "",
      stars: Object.fromEntries(valid) as Record<number, string[]>,
      activeDays: sortedDays([...validDays, ...valid.flatMap(([, dates]) => dates)]),
      showBangla: typeof showBangla === "boolean" ? showBangla : true,
    },
    damaged: !isRecord || valid.length !== entries.length || !Array.isArray(activeDays) || validDays.length !== days.length,
  };
}

let current: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(OLD_STORAGE_KEY);
    if (raw === null) return emptyProgress;
    const { progress, damaged } = parseProgress(raw);
    if (damaged) window.localStorage.setItem(BACKUP_KEY, raw);
    return progress;
  } catch {
    // Storage is blocked: the app still works, but only until it is closed.
    return current ?? emptyProgress;
  }
}

function read(): Progress {
  current ??= load();
  return current;
}

function write(next: Progress) {
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Keep going with the copy in memory.
  }
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  // Another tab saved progress (key is null when everything was cleared).
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  current = load();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

/** Saved progress, or null while the page is still loading. */
export function useProgress(): Progress | null {
  return useSyncExternalStore<Progress | null>(subscribe, read, () => null);
}

export function setName(name: string) {
  write({ ...read(), name: cleanName(name) });
}

export function setShowBangla(showBangla: boolean) {
  write({ ...read(), showBangla });
}

/**
 * Call when a round is finished. A repeated round also counts for the streak.
 * Returns true if this was the first time, so it earned a star. `round` counts from 0.
 */
export function finishRound(number: number, round: number): boolean {
  const progress = read();
  const today = toDateKey(new Date());
  const access = getRoundAccess(number, round, progress.stars);
  if (access !== "open" && access !== "replay") return false;
  write({
    ...progress,
    stars: access === "open" ? { ...progress.stars, [number]: [...(progress.stars[number] ?? []), today] } : progress.stars,
    activeDays: sortedDays([...progress.activeDays, today]),
  });
  return access === "open";
}
