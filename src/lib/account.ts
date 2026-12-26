import type { SupabaseClient, User } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";
import { supabaseConfig } from "@/config/supabase";
import { same } from "./merge";
import { cleanName } from "./personal";
import { forgetProgress, onProgressChange, parseProgress, readProgress, replaceProgress, setName, type Progress } from "./progress";
import { sync, type Local, type Remote } from "./sync";

export type AccountState =
  | { status: "off"; problem?: "cancelled" | "failed" | "expired" }
  /** Coming back from Google, until the progress is here. */
  | { status: "connecting" }
  | { status: "on"; email: string; saving: "saving" | "saved" | "offline" | "failed" };

const LINK_KEY = "bangla-abenteuer-konto";
const SAVE_DELAY = 1500;
const RETRY_DELAY = 30_000;
const TIME_LIMIT = 8000;

/** Which account this device belongs to, and what both had after the last sync. */
interface Link {
  userId: string;
  email: string;
  base: Progress | null;
}

const off: AccountState = { status: "off" };
let state: AccountState = off;
const listeners = new Set<() => void>();

function setState(next: AccountState) {
  state = next;
  listeners.forEach((listener) => listener());
}

export function useAccount(): AccountState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => off,
  );
}

function readLink(): Link | null {
  try {
    const data = JSON.parse(window.localStorage.getItem(LINK_KEY) ?? "null") as Link | null;
    if (!data || typeof data.userId !== "string" || typeof data.email !== "string") return null;
    const { progress, damaged } = parseProgress(JSON.stringify(data.base));
    return { userId: data.userId, email: data.email, base: damaged ? null : progress };
  } catch {
    return null;
  }
}

function writeLink(link: Link | null) {
  try {
    if (link) window.localStorage.setItem(LINK_KEY, JSON.stringify(link));
    else window.localStorage.removeItem(LINK_KEY);
  } catch {
    // Without storage the next sync simply starts from the beginning.
  }
}

let client: Promise<SupabaseClient> | null = null;

/** Only loaded for learners who use an account. Nobody else ever contacts Supabase. */
function getClient(): Promise<SupabaseClient> {
  client ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(supabaseConfig.url, supabaseConfig.key, { auth: { flowType: "pkce", detectSessionInUrl: false } }),
  );
  // After a failed download the next try starts again.
  client.catch(() => (client = null));
  return client;
}

/** Leaves the page for Google and comes back to `path`. */
export async function signIn(path: "/" | "/optionen") {
  setState({ status: "connecting" });
  try {
    const { auth } = await getClient();
    const { error } = await auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + path, queryParams: { prompt: "select_account" } },
    });
    if (error) throw error;
  } catch {
    setState({ status: "off", problem: "failed" });
  }
}

let started = false;

/** Call once when the app opens. Does nothing without an account. */
export function startAccount() {
  if (started) return;
  started = true;
  // Going back from Google restores the page as it was, still waiting.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted && state.status === "connecting") setState(off);
  });

  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  const refused = params.get("error");
  if (code || refused) window.history.replaceState(window.history.state, "", window.location.pathname);
  if (refused) setState({ status: "off", problem: refused === "access_denied" ? "cancelled" : "failed" });
  if (code) void finishSignIn(code);
  else if (readLink()) void resume();
}

async function finishSignIn(code: string) {
  setState({ status: "connecting" });
  try {
    const { auth } = await getClient();
    const { data, error } = await auth.exchangeCodeForSession(code);
    if (error) throw error;
    await connect(data.user);
  } catch {
    setState({ status: "off", problem: "failed" });
  }
}

async function resume() {
  const link = readLink();
  if (!link) return;
  setState({ status: "on", email: link.email, saving: "saving" });
  try {
    const { auth } = await getClient();
    const { data, error } = await auth.getSession();
    if (data.session) return await connect(data.session.user);
    // Without internet the session is still there, it just cannot be renewed yet.
    if (error?.name === "AuthRetryableFetchError") throw error;
    setState({ status: "off", problem: "expired" });
  } catch {
    setState({ status: "on", email: link.email, saving: navigator.onLine ? "failed" : "offline" });
    window.addEventListener("online", () => void resume(), { once: true });
  }
}

let userId: string | null = null;

async function connect(user: User) {
  const email = user.email ?? "";
  const link = readLink();
  if (link?.userId !== user.id) {
    // Somebody else has used this device: their progress must not end up in this account.
    if (link && link.email !== email) forgetProgress({ backup: true });
    writeLink({ userId: user.id, email, base: null });
  }
  const isNew = userId === null;
  userId = user.id;
  if (isNew) watch();
  await save();
  // The very first visit started with Google: the name comes from there.
  if (!readProgress().name) {
    const { given_name, full_name, name } = user.user_metadata as Record<string, unknown>;
    const known = [given_name, full_name, name].find((value) => typeof value === "string") as string | undefined;
    setName(known?.trim().split(/\s+/)[0] ?? "");
  }
}

/** One quick try each: the learner should not have to wait, and save() comes back later by itself. */
const limit = () => AbortSignal.timeout(TIME_LIMIT);

function remoteFor(supabase: SupabaseClient, id: string): Remote {
  const table = () => supabase.from("progress");
  return {
    async load() {
      const { data, error } = await table().select("data, version").eq("user_id", id).abortSignal(limit()).retry(false).maybeSingle();
      if (error) throw error;
      return data as { data: unknown; version: number } | null;
    },
    async insert(data) {
      const { error } = await table().insert({ user_id: id, data }).abortSignal(limit()).retry(false);
      // 23505: another device has created the row a moment ago.
      if (error && error.code !== "23505") throw error;
      return !error;
    },
    async update(data, version) {
      const { data: rows, error } = await table().update({ data, version: version + 1 }).eq("user_id", id).eq("version", version).select("version").abortSignal(limit()).retry(false);
      if (error) throw error;
      return rows.length > 0;
    },
  };
}

const local: Local = {
  read: readProgress,
  base: () => readLink()?.base ?? null,
  save(progress, base) {
    const link = readLink();
    // First the progress: with a base that is ahead of it, new stars would look like removed ones.
    if (!same(progress, readProgress())) replaceProgress(progress);
    if (link) writeLink({ ...link, base });
  },
};

let running: Promise<boolean> | null = null;
let timer: number | undefined;

/** One sync at a time. Resolves to whether everything is in the account now. */
function save(): Promise<boolean> {
  window.clearTimeout(timer);
  running ??= (async () => {
    const id = userId;
    const email = readLink()?.email ?? "";
    if (!id) return false;
    setState({ status: "on", email, saving: "saving" });
    try {
      await sync(remoteFor(await getClient(), id), local);
      if (userId === id) setState({ status: "on", email, saving: "saved" });
      return true;
    } catch {
      if (userId === id) setState({ status: "on", email, saving: navigator.onLine ? "failed" : "offline" });
      saveSoon(RETRY_DELAY);
      return false;
    }
  })().finally(() => {
    running = null;
    if (userId && state.status === "on" && state.saving === "saved" && !same(readProgress(), local.base())) saveSoon();
  });
  return running;
}

function saveSoon(delay = SAVE_DELAY) {
  window.clearTimeout(timer);
  timer = window.setTimeout(() => void save(), delay);
}

let watching = false;

function watch() {
  if (watching) return;
  watching = true;
  const saveNow = () => void (userId && save());
  onProgressChange(() => {
    if (userId && !same(readProgress(), local.base())) saveSoon();
  });
  window.addEventListener("online", saveNow);
  // Leaving the app saves the last changes, coming back gets those of other devices.
  document.addEventListener("visibilitychange", saveNow);
  void getClient().then(({ auth }) =>
    auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_OUT" || !userId) return;
      userId = null;
      // Without a link another tab has signed out on purpose.
      setState(readLink() ? { status: "off", problem: "expired" } : off);
    }),
  );
}

/** Takes the progress off this device, but only when all of it is safe in the account, and the learner has not changed their mind. */
export async function signOut(stillWanted: () => boolean): Promise<boolean> {
  if (running) await running;
  if (!stillWanted() || !(await save()) || !stillWanted()) return false;
  await leave();
  forgetProgress({ backup: false });
  return true;
}

/** Deletes the account with everything in it. The progress on this device stays. */
export async function deleteAccount(): Promise<boolean> {
  if (running) await running;
  const { error } = await (await getClient()).rpc("delete_account").abortSignal(limit());
  if (error) return false;
  await leave();
  return true;
}

async function leave() {
  userId = null;
  window.clearTimeout(timer);
  writeLink(null);
  const { auth } = await getClient();
  await auth.signOut({ scope: "local" });
  setState(off);
}
