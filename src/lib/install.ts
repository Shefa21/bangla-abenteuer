import { useSyncExternalStore } from "react";
import { detectBrowser, type Browser } from "./browser";
import { addDays, isDateKey, toDateKey } from "./date";

/**
 * installed: runs as an app. ready: the browser can install it with one tap.
 * Otherwise only the learner can do it, and the browser decides how.
 */
export type InstallState = "installed" | "ready" | Browser;

/** Not in the types of TypeScript, because only Chrome, Edge and similar browsers have it. */
interface InstallPrompt extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    /** An offer that came before the app was running, see catchEarlyOffer. */
    earlyInstallPrompt?: Event;
  }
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
  if (window.earlyInstallPrompt) {
    prompt = window.earlyInstallPrompt as InstallPrompt;
    changed();
  }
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
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .then(() => navigator.serviceWorker.ready)
      // Loads the recordings in the background, so lessons can be heard offline.
      .then((registration) => registration.active?.postMessage("save-recordings"))
      .catch(() => {
        // The app works without it, just not offline.
      });
  }
}

function readState(): InstallState {
  const standalone = window.matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && navigator.standalone === true);
  if (standalone || justInstalled) return "installed";
  if (prompt) return "ready";
  return detectBrowser(navigator.userAgent, navigator.maxTouchPoints);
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

const NEVER_ASKED: InstallState[] = ["installed", "inApp", "macSafari", "none"];

/** Whether to ask now. Never where it is not possible, like in Firefox on a computer. */
export function isOfferDue(): boolean {
  if (NEVER_ASKED.includes(readState())) return false;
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
