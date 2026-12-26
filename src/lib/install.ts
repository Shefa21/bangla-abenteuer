import { useSyncExternalStore } from "react";
import { addDays, isDateKey, toDateKey } from "./date";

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

/** Only for this device, so it is not part of the progress that an account copies to other devices. */
const ANSWER_KEY = "bangla-abenteuer-installieren";
const ASK_AGAIN_AFTER = 3;

/** Whether to ask now. Never where it is not possible, like in Firefox on a computer. */
export function isOfferDue(): boolean {
  const state = readState();
  if (state === "installed") return false;
  if (state === "manual" && !("onbeforeinstallprompt" in window) && !/Android/.test(navigator.userAgent)) return false;
  try {
    const answer = window.localStorage.getItem(ANSWER_KEY);
    if (answer === "never") return false;
    return !answer || !isDateKey(answer) || toDateKey(new Date()) >= addDays(answer, ASK_AGAIN_AFTER);
  } catch {
    // Without storage the question would come back every time.
    return false;
  }
}

/** "later" asks again in a few days. */
export function answerOffer(answer: "later" | "never") {
  try {
    window.localStorage.setItem(ANSWER_KEY, answer === "never" ? answer : toDateKey(new Date()));
  } catch {
    // isOfferDue() does not ask without storage.
  }
}

/** Shows the browser's own question. It can only be asked once per offer. */
export async function install() {
  const offer = prompt;
  if (!offer) return;
  prompt = null;
  await offer.prompt();
  changed();
}
