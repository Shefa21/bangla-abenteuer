import { useSyncExternalStore } from "react";

/**
 * installed: runs as an app. ready: the browser can install it with one tap.
 * ios and manual: only the learner can do it, in the menu of the browser.
 */
export type InstallState = "installed" | "ready" | "ios" | "manual";

/** Not in the types of TypeScript, because only Chrome, Edge and similar browsers have it. */
interface InstallPrompt extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

let prompt: InstallPrompt | null = null;
let justInstalled = false;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());

let started = false;

/** Call once when the app opens. The browser offers the installation early, long before the learner opens Optionen. */
export function startInstall() {
  if (started) return;
  started = true;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    prompt = event as InstallPrompt;
    changed();
  });
  window.addEventListener("appinstalled", () => {
    prompt = null;
    justInstalled = true;
    changed();
  });
  // While developing, a saved copy would only hide changes.
  if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {
      // The app works without it, just not offline.
    });
  }
}

function readState(): InstallState {
  const standalone = window.matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && navigator.standalone === true);
  if (standalone || justInstalled) return "installed";
  if (prompt) return "ready";
  // An iPad says it is a Mac, but no Mac has a touchscreen.
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "manual";
}

/** Null until the page runs in the browser. */
export function useInstallState(): InstallState | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    readState,
    () => null,
  );
}

/** Shows the browser's own question. It can only be asked once per offer. */
export async function install() {
  const offer = prompt;
  if (!offer) return;
  prompt = null;
  await offer.prompt();
  changed();
}
