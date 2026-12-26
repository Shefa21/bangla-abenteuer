import { useSyncExternalStore } from "react";

/** Local calendar date as YYYY-MM-DD. Never UTC. */
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function isDateKey(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  return toDateKey(new Date(year, month - 1, day)) === value;
}

/** Same day and month, in a later year than `start`. */
export function isAnniversary(start: string, today: string): boolean {
  return isDateKey(start) && today.slice(5) === start.slice(5) && today.slice(0, 4) > start.slice(0, 4);
}

/** Reports every half minute, and when the app comes back to the front. */
export function subscribeToClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 30_000);
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/** Today's date key. Updates at midnight, even while the app stays open. */
export function useToday(): string {
  return useSyncExternalStore(subscribeToClock, () => toDateKey(new Date()), () => "");
}
