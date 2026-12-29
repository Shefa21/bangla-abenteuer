import { useSyncExternalStore } from "react";
import { LEVELS_PER_CHAPTER, ROUNDS_PER_LEVEL, TOTAL_LEVELS } from "../data/course.ts";
import { isDateKey, toDateKey } from "./date.ts";
import { getRoundAccess, type Stars } from "./path.ts";
import { cleanName } from "./personal.ts";
import { getQuestAccess } from "./quest.ts";
import { isReview, reviewed, type Reviews } from "./review.ts";

const STORAGE_KEY = "bangla-abenteuer";
/** Where progress was saved before the app was for everyone. */
const OLD_STORAGE_KEY = "marvins-bangla-abenteuer";
/** Unreadable data is copied here instead of being thrown away. */
const BACKUP_KEY = `${STORAGE_KEY}-backup`;
/** Version 1 was the test version with 365 small levels. */
const VERSION = 2;

export interface Note {
  id: string;
  text: string;
}

const dayTimes = ["auto", "day", "night"] as const;
export type DayTime = (typeof dayTimes)[number];
export const playerKinds = ["shirt", "dress"] as const;
export type Player = (typeof playerKinds)[number];

export interface Progress {
  version: typeof VERSION;
  /** Empty until the learner has typed it on the welcome screen. */
  name: string;
  /** Who walks over the map. */
  player: Player;
  /** Level number -> local date (YYYY-MM-DD) of each star, in the order of the rounds. */
  stars: Stars;
  /** Chapters whose voice message was understood. Sorted, each one once. */
  quests: readonly number[];
  /** Local dates with at least one finished round or voice message, new or repeated. Sorted, each one once. */
  activeDays: readonly string[];
  showBangla: boolean;
  /** Item ID -> when to practise this word again. */
  reviews: Reviews;
  /** IDs of the items the learner has saved, the newest first. */
  favorites: readonly string[];
  /** The newest first. */
  notes: readonly Note[];
  /** "auto" follows the sun. */
  dayTime: DayTime;
  slowSpeech: boolean;
  /** How often the learner has started again. Tells an account that missing stars are meant to be gone. */
  resets: number;
}

const emptyProgress: Progress = {
  version: VERSION,
  name: "",
  player: "shirt",
  stars: {},
  quests: [],
  activeDays: [],
  showBangla: true,
  reviews: {},
  favorites: [],
  notes: [],
  dayTime: "auto",
  slowSpeech: false,
  resets: 0,
};

const isNote = (value: unknown): value is Note =>
  typeof value === "object" && value !== null && "id" in value && typeof value.id === "string" && "text" in value && typeof value.text === "string";

const isChapter = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 1 && (value as number) * LEVELS_PER_CHAPTER <= TOTAL_LEVELS;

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

  const { name, player, stars, quests, activeDays, showBangla, reviews, favorites, notes, dayTime, slowSpeech, resets } = data as Record<string, unknown>;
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
  let dropped = false;
  /** Data from before a field existed is fine without it. */
  const listOf = <T>(value: unknown, isValid: (entry: unknown) => entry is T): T[] => {
    const list: unknown[] = Array.isArray(value) ? value : [];
    const kept = list.filter(isValid);
    if ((value !== undefined && !Array.isArray(value)) || kept.length !== list.length) dropped = true;
    return kept;
  };
  const reviewEntries = typeof reviews === "object" && reviews !== null ? Object.entries(reviews) : [];
  return {
    progress: {
      version: VERSION,
      name: typeof name === "string" ? cleanName(name) : "",
      player: playerKinds.find((option) => option === player) ?? "shirt",
      stars: Object.fromEntries(valid) as Record<number, string[]>,
      quests: [...new Set(listOf(quests, isChapter))].sort((a, b) => a - b),
      activeDays: sortedDays([...validDays, ...valid.flatMap(([, dates]) => dates)]),
      showBangla: typeof showBangla === "boolean" ? showBangla : true,
      reviews: Object.fromEntries(listOf(reviewEntries, (entry): entry is [string, Reviews[string]] => Array.isArray(entry) && isReview(entry[1]))),
      favorites: [...new Set(listOf(favorites, (id): id is string => typeof id === "string"))],
      notes: listOf(notes, isNote).map(({ id, text }) => ({ id, text })),
      dayTime: dayTimes.find((option) => option === dayTime) ?? "auto",
      slowSpeech: slowSpeech === true,
      resets: Number.isSafeInteger(resets) && (resets as number) > 0 ? (resets as number) : 0,
    },
    damaged: dropped || !isRecord || valid.length !== entries.length || !Array.isArray(activeDays) || validDays.length !== days.length,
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

export function readProgress(): Progress {
  return read();
}

/** Takes over progress that was brought together with the account. */
export function replaceProgress(progress: Progress) {
  write(progress);
}

export function onProgressChange(listener: () => void): () => void {
  return subscribe(listener);
}

/** Removes everything from this device, as before the first visit. */
export function forgetProgress({ backup }: { backup: boolean }) {
  if (backup) backUp();
  write(emptyProgress);
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(OLD_STORAGE_KEY);
    if (!backup) window.localStorage.removeItem(BACKUP_KEY);
  } catch {
    // Without storage there is nothing to remove.
  }
}

export function setName(name: string) {
  write({ ...read(), name: cleanName(name) });
}

/** Settings that are simply switched. */
export function changeSettings(settings: Partial<Pick<Progress, "showBangla" | "dayTime" | "slowSpeech" | "player">>) {
  write({ ...read(), ...settings });
}

export function isSlowSpeech(): boolean {
  return read().slowSpeech;
}

export function getPlayer(): Player {
  return read().player;
}

export function toggleFavorite(id: string) {
  const progress = read();
  const others = progress.favorites.filter((other) => other !== id);
  write({ ...progress, favorites: others.length < progress.favorites.length ? others : [id, ...others] });
}

/** Saves a new note, or changes the one with this ID. An empty text deletes it. */
export function saveNote(text: string, id?: string) {
  const progress = read();
  const clean = text.trim();
  const notes = id
    ? progress.notes.flatMap((note) => (note.id !== id ? [note] : clean ? [{ id, text: clean }] : []))
    : clean
      ? [{ id: Date.now().toString(36), text: clean }, ...progress.notes]
      : progress.notes;
  write({ ...progress, notes });
}

/** Keeps a copy of what is about to be replaced. */
function backUp() {
  try {
    window.localStorage.setItem(BACKUP_KEY, JSON.stringify(read()));
  } catch {
    // Without storage there is nothing to lose.
  }
}

/** The file for "Fortschritt sichern". */
export function exportProgress(): string {
  return JSON.stringify(read(), null, 2);
}

/** Replaces everything with progress from a file. */
export function restoreProgress(progress: Progress) {
  backUp();
  write({ ...progress, resets: Math.max(progress.resets, read().resets) + 1 });
}

/** Starts from level 1 again. The name, the settings and the learner's own notes stay. */
export function resetProgress() {
  backUp();
  write({ ...read(), stars: {}, quests: [], activeDays: [], reviews: {}, favorites: [], resets: read().resets + 1 });
}

/** Call when a practice session is finished: item ID -> whether it was right at the first try. Counts for the streak. */
export function finishPractice(results: ReadonlyMap<string, boolean>) {
  const progress = read();
  const today = toDateKey(new Date());
  const reviews = { ...progress.reviews };
  for (const [id, right] of results) reviews[id] = reviewed(reviews[id], right, today);
  write({ ...progress, reviews, activeDays: sortedDays([...progress.activeDays, today]) });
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

/** Call when a voice message was understood. Counts for the streak; returns true the first time. */
export function finishQuest(chapter: number): boolean {
  const progress = read();
  const access = getQuestAccess(chapter, progress.stars, progress.quests);
  if (access === "locked") return false;
  write({
    ...progress,
    quests: access === "open" ? [...progress.quests, chapter].sort((a, b) => a - b) : progress.quests,
    activeDays: sortedDays([...progress.activeDays, toDateKey(new Date())]),
  });
  return access === "open";
}
