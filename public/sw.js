// Keeps a complete copy of the app on the device, so it opens without internet.
// Pages come from the internet first, so everybody gets new versions right away.
// The recordings are kept apart and loaded in the background, so lessons can be heard without internet too.

const PAGES = ["/", "/lektion", "/ueben", "/hoeren", "/woerter", "/notizen", "/optionen", "/datenschutz", "/impressum"];
const PREFIX = "app-";
/** Saved last. A copy without it is incomplete and is never used. */
const COMPLETE = "/complete";
/** After this long on a bad connection, the copy opens instead. */
const PATIENCE = 4000;
/** Every recording, with its version. Written by "npm run audio:manifest". */
const AUDIO_LIST = "/audio-list.json";
const AUDIO = "recordings";

self.addEventListener("install", (event) => {
  event.waitUntil(update().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// The page asks for this once it is open. The download must never be part of "activate":
// until that is over, every request of the page would wait.
self.addEventListener("message", (event) => {
  if (event.data === "save-recordings") event.waitUntil(saveRecordings());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") event.respondWith(openPage(event, url.pathname));
  // The names of these files change with their content, so a copy is never out of date.
  else if (url.pathname.startsWith("/_next/static/")) event.respondWith(getFile(request));
  else if (url.pathname.startsWith("/audio/")) event.respondWith(playRecording(request, url.pathname));
});

async function openPage(event, path) {
  const copy = await findCopy();
  const saved = await copy?.match(path);
  const fresh = fetch(event.request).then((response) => {
    if (response.ok && PAGES.includes(path)) event.waitUntil(updateIfNew(response.clone(), saved?.clone()));
    return response;
  });
  if (!saved) return fresh.catch(async () => (await copy?.match("/")) ?? Response.error());
  event.waitUntil(fresh.then(() => saveRecordings()).catch(() => {}));
  const late = new Promise((resolve) => setTimeout(() => resolve(saved.clone()), PATIENCE));
  return Promise.race([fresh, late]).catch(() => saved);
}

async function getFile(request) {
  const copy = await findCopy();
  const saved = await copy?.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  // Parts that are only loaded when needed, like the one for accounts.
  if (response.ok && copy) await copy.put(request, response.clone());
  return response;
}

async function findCopy() {
  for (const name of (await caches.keys()).filter((key) => key.startsWith(PREFIX)).reverse()) {
    const copy = await caches.open(name);
    if (await copy.match(COMPLETE)) return copy;
  }
  return null;
}

async function updateIfNew(response, saved) {
  if (saved && (await response.text()) === (await saved.text())) return;
  // Without a connection the old copy simply stays.
  await update().catch(() => {});
}

let updating = null;

function update() {
  updating ??= saveCopy().finally(() => (updating = null));
  return updating;
}

/** Loads all pages with everything they need into a new copy, and only then drops the old one. */
async function saveCopy() {
  const pages = new Map();
  await Promise.all(
    PAGES.map(async (path) => {
      const response = await load(path);
      if (response) pages.set(path, response);
    }),
  );
  const texts = await Promise.all(PAGES.map((path) => pages.get(path)?.clone().text() ?? ""));
  const name = PREFIX + (await fingerprint(texts.join("\n")));
  const copy = await caches.open(name);
  if (!(await copy.match(COMPLETE))) {
    const files = new Set(texts.flatMap((text) => findFiles(text)));
    await Promise.all([...files].map((file) => saveFile(copy, file)));
    await Promise.all([...pages].map(([path, response]) => copy.put(path, response)));
    await copy.put(COMPLETE, new Response("yes"));
  }
  const old = (await caches.keys()).filter((key) => key.startsWith(PREFIX) && key !== name);
  await Promise.all(old.map((key) => caches.delete(key)));
}

const findFiles = (text) => (text.match(/static\/[\w./~-]+\.(?:js|css|woff2)/g) ?? []).map((file) => `/_next/${file}`);

async function saveFile(copy, file) {
  const response = await load(file);
  if (!response) return;
  if (file.endsWith(".css")) {
    // The fonts
    const parts = [...(await response.clone().text()).matchAll(/url\(["']?([^"')]+\.woff2)/g)];
    await Promise.all(parts.map(([, url]) => saveFile(copy, new URL(url, self.location.origin + file).pathname)));
  }
  await copy.put(file, response);
}

/** Null if the file does not exist. Everything else that goes wrong stops the update. */
async function load(path) {
  const response = await fetch(path, path.startsWith("/_next/") ? {} : { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response;
}

async function fingerprint(text) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].slice(0, 8).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function playRecording(request, path) {
  const saved = await (await caches.open(AUDIO)).match(path);
  if (!saved) return fetch(request);
  // Safari asks for the recording in pieces.
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (!range) return saved;
  const blob = await saved.blob();
  const start = range[1] ? Number(range[1]) : Math.max(0, blob.size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), blob.size - 1) : blob.size - 1;
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": saved.headers.get("Content-Type") ?? "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${blob.size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

let recordingsChecked = 0;
let savingRecordings = null;

/** Loads every recording that is missing or has changed, a few at a time. What is done stays done if the connection drops. */
function saveRecordings() {
  if (Date.now() - recordingsChecked < 10 * 60 * 1000) return Promise.resolve();
  savingRecordings ??= loadRecordings()
    .then(() => (recordingsChecked = Date.now()))
    .catch(() => {})
    .finally(() => (savingRecordings = null));
  return savingRecordings;
}

async function loadRecordings() {
  const list = await (await fetch(AUDIO_LIST, { cache: "no-store" })).json();
  const store = await caches.open(AUDIO);
  for (const request of await store.keys()) {
    if (!(new URL(request.url).pathname in list)) await store.delete(request);
  }
  const missing = [];
  for (const [path, version] of Object.entries(list)) {
    if ((await store.match(path))?.headers.get("X-Version") !== version) missing.push([path, version]);
  }
  const next = async () => {
    for (let job = missing.shift(); job; job = missing.shift()) {
      const [path, version] = job;
      const response = await fetch(`${path}?v=${version}`);
      if (!response.ok) continue;
      const headers = { "Content-Type": response.headers.get("Content-Type") ?? "audio/mpeg", "X-Version": version };
      await store.put(path, new Response(await response.blob(), { headers }));
    }
  };
  await Promise.all([next(), next(), next(), next()]);
}
