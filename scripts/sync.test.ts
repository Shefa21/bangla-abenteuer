import assert from "node:assert/strict";
import { test } from "node:test";
import { mergeProgress, same } from "../src/lib/merge.ts";
import { parseProgress, type Progress } from "../src/lib/progress.ts";
import { sync, type Local, type Remote } from "../src/lib/sync.ts";

const make = (fields: Partial<Progress> = {}): Progress => ({ ...parseProgress('{"version":2,"stars":{},"activeDays":[]}').progress, name: "Lena", ...fields });
const [mon, tue, wed] = ["2026-12-21", "2026-12-22", "2026-12-23"];

/** A database row, which like Postgres returns its fields in another order. */
function account(start?: Progress) {
  let row = start ? { data: start as object, version: 1 } : null;
  let before: (() => void) | null = null;
  const remote: Remote = {
    load: async () => row && { data: Object.fromEntries(Object.entries(row.data).reverse()), version: row.version },
    insert: async (data) => {
      if (row) return false;
      row = { data, version: 1 };
      return true;
    },
    update: async (data, version) => {
      before?.();
      before = null;
      if (row?.version !== version) return false;
      row = { data, version: version + 1 };
      return true;
    },
  };
  return { remote, row: () => row!, set: (data: object) => (row = { data, version: (row?.version ?? 0) + 1 }), beforeUpdate: (action: () => void) => (before = action) };
}

function device(progress: Progress) {
  let base: Progress | null = null;
  const local: Local & { change(fields: Partial<Progress>): void } = {
    read: () => progress,
    base: () => base,
    save: (next, nextBase) => ([progress, base] = [next, nextBase]),
    change: (fields) => (progress = { ...progress, ...fields }),
  };
  return local;
}

test("the first sync brings the progress of both devices together", async () => {
  const { remote } = account();
  const phone = device(make({ name: "Lena", stars: { 1: [mon, mon, tue], 2: [tue] }, activeDays: [mon, tue], notes: [{ id: "a", text: "eins" }], favorites: ["x"] }));
  const laptop = device(make({ name: "Leni", stars: { 1: [tue, wed] }, activeDays: [tue, wed], notes: [{ id: "b", text: "zwei" }], favorites: ["y", "x"] }));
  await sync(remote, phone);
  await sync(remote, laptop);
  await sync(remote, phone);
  assert.deepEqual(phone.read(), laptop.read());
  const both = phone.read();
  assert.equal(both.name, "Lena", "the account knows the name already");
  assert.deepEqual([both.stars, both.activeDays], [{ 1: [mon, mon, tue], 2: [tue] }, [mon, tue, wed]]);
  assert.deepEqual([both.notes.map((note) => note.id).sort(), [...both.favorites].sort()], [["a", "b"], ["x", "y"]]);
});

test("removed things stay removed, and changes on either device arrive", async () => {
  const { remote } = account();
  const phone = device(make({ notes: [{ id: "a", text: "eins" }, { id: "b", text: "zwei" }], favorites: ["x", "y"] }));
  const laptop = device(make());
  await sync(remote, phone);
  await sync(remote, laptop);
  phone.change({ notes: [{ id: "b", text: "zwei!" }], favorites: ["y"], dayTime: "night" });
  laptop.change({ favorites: ["z", "x", "y"], name: "Leni" });
  await sync(remote, phone);
  await sync(remote, laptop);
  await sync(remote, phone);
  assert.deepEqual(phone.read(), laptop.read());
  const { notes, favorites, dayTime, name } = phone.read();
  assert.deepEqual({ notes, favorites, dayTime, name }, { notes: [{ id: "b", text: "zwei!" }], favorites: ["z", "y"], dayTime: "night", name: "Leni" });
});

test("starting again counts on every device, but not when a device meets the account for the first time", async () => {
  const { remote } = account();
  const phone = device(make({ stars: { 1: [mon, mon, mon] }, activeDays: [mon] }));
  const laptop = device(make());
  await sync(remote, phone);
  await sync(remote, laptop);
  phone.change({ stars: {}, activeDays: [], resets: 1 });
  await sync(remote, phone);
  await sync(remote, laptop);
  assert.deepEqual([laptop.read().stars, laptop.read().resets], [{}, 1]);

  const full = account(make({ stars: { 1: [mon, mon, mon] }, activeDays: [mon] }));
  const old = device(make({ resets: 3 }));
  await sync(full.remote, old);
  assert.deepEqual(old.read().stars, { 1: [mon, mon, mon] });
});

test("two devices at the same moment lose nothing, and neither does learning during a sync", async () => {
  const db = account(make());
  const phone = device(make());
  await sync(db.remote, phone);
  phone.change({ stars: { 1: [tue] }, activeDays: [tue] });
  db.beforeUpdate(() => {
    db.set(make({ stars: { 1: [mon, mon] }, activeDays: [mon] }));
    phone.change({ favorites: ["new"] });
  });
  await sync(db.remote, phone);
  await sync(db.remote, phone);
  assert.deepEqual([phone.read().stars, phone.read().activeDays, phone.read().favorites], [{ 1: [mon, mon] }, [mon, tue], ["new"]]);
  assert.ok(same(parseProgress(JSON.stringify(db.row().data)).progress, phone.read()));

  const { version } = db.row();
  await sync(db.remote, phone);
  assert.equal(db.row().version, version, "nothing new, nothing written");
});

test("the later review of a word counts, on the same day the more careful one", () => {
  const review = (mine: Progress["reviews"], theirs: Progress["reviews"]) => mergeProgress(null, make({ reviews: mine }), make({ reviews: theirs })).reviews;
  // Practised on the 20th (7 days) and on the 22nd (1 day)
  assert.deepEqual(review({ w: { step: 2, due: "2026-12-27" } }, { w: { step: 0, due: "2026-12-23" } }), { w: { step: 0, due: "2026-12-23" } });
  // Both on the 20th
  assert.deepEqual(review({ w: { step: 1, due: "2026-12-23" } }, { w: { step: 0, due: "2026-12-21" } }), { w: { step: 0, due: "2026-12-21" } });
});

test("data of a newer app is never damaged", async () => {
  const known = account({ ...make(), pet: "cat" } as Progress);
  const phone = device(make({ favorites: ["x"] }));
  await sync(known.remote, phone);
  assert.equal((known.row().data as { pet?: string }).pet, "cat");

  const unknown = account({ ...make(), version: 3 } as unknown as Progress);
  await assert.rejects(sync(unknown.remote, phone));
  assert.equal(unknown.row().version, 1);
});
