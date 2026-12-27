import { useSyncExternalStore } from "react";

/** Only for this device, so it is not part of the progress that an account copies to other devices. */
const KEY = "bangla-abenteuer-ton";
const listeners = new Set<() => void>();
/** Used when nothing can be saved. */
let muted = false;

/** Whether the little sounds of the game are off. The pronunciation is not one of them. */
export function isMuted(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "aus";
  } catch {
    return muted;
  }
}

export function setMuted(next: boolean) {
  muted = next;
  try {
    if (next) window.localStorage.setItem(KEY, "aus");
    else window.localStorage.removeItem(KEY);
  } catch {
    // It stays like this until the app is closed.
  }
  listeners.forEach((listener) => listener());
}

export function useMuted(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    isMuted,
    () => false,
  );
}
