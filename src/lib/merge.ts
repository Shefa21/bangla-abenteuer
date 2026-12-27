import type { Note, Progress } from "./progress.ts";
import { laterReview } from "./review.ts";

/** Compares content. The database may return the fields in another order. */
export function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => key in b && same(a[key as never], b[key as never]));
}

/** Lists with the newest first. What one side has removed since `base` stays removed. */
function mergeLists<T>(base: readonly T[], local: readonly T[], remote: readonly T[], idOf: (entry: T) => string): T[] {
  const ids = (list: readonly T[]) => new Set(list.map(idOf));
  const [inBase, inLocal, inRemote] = [ids(base), ids(local), ids(remote)];
  const added = local.filter((entry) => !inRemote.has(idOf(entry)) && !inBase.has(idOf(entry)));
  return [...added, ...remote.filter((entry) => inLocal.has(idOf(entry)) || !inBase.has(idOf(entry)))];
}

/**
 * Brings the progress of this device (`local`) and of the account (`remote`) together.
 * `base` is what both had after the last sync, or null if they meet for the first time.
 */
export function mergeProgress(base: Progress | null, local: Progress, remote: Progress): Progress {
  /** For single values: a change on this device wins, otherwise the account does. */
  const pick = <K extends keyof Progress>(key: K): Progress[K] => (base && !same(local[key], base[key]) ? local[key] : remote[key]);

  const oldNotes = new Map(base?.notes.map((note) => [note.id, note.text]));
  const myNotes = new Map(local.notes.map((note) => [note.id, note.text]));
  const notes = mergeLists<Note>(base?.notes ?? [], local.notes, remote.notes, (note) => note.id).map((note) => {
    const mine = myNotes.get(note.id);
    return mine !== undefined && oldNotes.has(note.id) && mine !== oldNotes.get(note.id) ? { id: note.id, text: mine } : note;
  });

  const merged: Progress = {
    version: remote.version,
    name: pick("name") || local.name,
    player: pick("player"),
    showBangla: pick("showBangla"),
    dayTime: pick("dayTime"),
    slowSpeech: pick("slowSpeech"),
    notes,
    resets: Math.max(local.resets, remote.resets),
    stars: {},
    quests: [],
    activeDays: [],
    reviews: {},
    favorites: [],
  };

  // One side has started again: what the other one still has from before is gone.
  if (base && local.resets !== remote.resets) {
    const { stars, quests, activeDays, reviews, favorites } = local.resets > remote.resets ? local : remote;
    return { ...merged, stars, quests, activeDays, reviews, favorites };
  }

  const stars: Record<number, readonly string[]> = { ...remote.stars };
  for (const [level, mine] of Object.entries(local.stars)) {
    const theirs = stars[Number(level)] ?? [];
    const [long, short] = mine.length > theirs.length ? [mine, theirs] : [theirs, mine];
    stars[Number(level)] = long.map((day, round) => (short[round] && short[round] < day ? short[round] : day));
  }
  const reviews = { ...remote.reviews };
  for (const [id, mine] of Object.entries(local.reviews)) reviews[id] = reviews[id] ? laterReview(mine, reviews[id]) : mine;
  return {
    ...merged,
    stars,
    quests: [...new Set([...local.quests, ...remote.quests])].sort((a, b) => a - b),
    activeDays: [...new Set([...local.activeDays, ...remote.activeDays])].sort(),
    reviews,
    favorites: mergeLists(base?.favorites ?? [], local.favorites, remote.favorites, (id) => id),
  };
}
