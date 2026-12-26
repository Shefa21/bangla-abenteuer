import { useSyncExternalStore } from "react";
import { TOTAL_LEVELS } from "@/data/course";
import { isDateKey, toDateKey } from "./date";
import { getAccess } from "./path";

const STORAGE_KEY = "marvins-bangla-abenteuer";
/** Unreadable data is copied here instead of being thrown away. */
const BACKUP_KEY = `${STORAGE_KEY}-backup`;
const VERSION = 1;

export interface Progress {
  version: typeof VERSION;
  /** Level number -> local date (YYYY-MM-DD) of the first completion. */
  completed: Readonly<Record<number, string>>;
  /** Local dates with at least one finished lesson, new or repeated. Sorted, each one once. */
  activeDays: readonly string[];
  showBangla: boolean;
}

const emptyProgress: Progress = { version: VERSION, completed: {}, activeDays: [], showBangla: true };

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

  const { completed, activeDays, showBangla } = data as Record<string, unknown>;
  const isRecord = typeof completed === "object" && completed !== null && !Array.isArray(completed);
  const entries = isRecord ? Object.entries(completed) : [];
  const valid = entries.filter(([key, date]) => {
    const number = Number(key);
    return Number.isInteger(number) && number >= 1 && number <= TOTAL_LEVELS && isDateKey(date);
  });
  const validCompleted = Object.fromEntries(valid) as Record<number, string>;
  // Progress saved before the streak existed has no activeDays yet.
  const days = Array.isArray(activeDays) ? activeDays : [];
  const validDays = days.filter(isDateKey);
  return {
    progress: {
      version: VERSION,
      completed: validCompleted,
      activeDays: sortedDays([...validDays, ...Object.values(validCompleted)]),
      showBangla: typeof showBangla === "boolean" ? showBangla : true,
    },
    damaged:
      !isRecord ||
      valid.length !== entries.length ||
      (activeDays !== undefined && !Array.isArray(activeDays)) ||
      validDays.length !== days.length,
  };
}

let current: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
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

export function setShowBangla(showBangla: boolean) {
  write({ ...read(), showBangla });
}

/**
 * Call when a lesson is finished. A repeated level also counts for the streak.
 * Returns true if this was the first completion, so XP was earned.
 */
export function finishLevel(number: number): boolean {
  const progress = read();
  const today = toDateKey(new Date());
  const access = getAccess(number, progress.completed);
  if (access !== "open" && access !== "replay") return false;
  write({
    ...progress,
    completed: access === "open" ? { ...progress.completed, [number]: today } : progress.completed,
    activeDays: sortedDays([...progress.activeDays, today]),
  });
  return access === "open";
}
