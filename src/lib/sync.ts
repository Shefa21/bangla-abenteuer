import { mergeProgress, same } from "./merge.ts";
import { parseProgress, type Progress } from "./progress.ts";

/** The learner's row in the database. */
export interface Remote {
  load(): Promise<{ data: unknown; version: number } | null>;
  /** Both return false if another device was faster. */
  insert(data: object): Promise<boolean>;
  update(data: object, version: number): Promise<boolean>;
}

export interface Local {
  read(): Progress;
  /** The progress both sides had after the last sync. */
  base(): Progress | null;
  save(progress: Progress, base: Progress): void;
}

/** Brings device and account to the same state. Throws if the account cannot be reached or read. */
export async function sync(remote: Remote, local: Local): Promise<void> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const row = await remote.load();
    const mine = local.read();
    let merged = mine;
    let saved: boolean;
    if (row) {
      const { progress: theirs, damaged } = parseProgress(JSON.stringify(row.data));
      // Perhaps written by a newer version of the app: better no sync than a broken account.
      if (damaged) throw new Error("The progress in the account cannot be read.");
      merged = mergeProgress(local.base(), mine, theirs);
      // Fields this version does not know yet stay as they are.
      saved = same(merged, theirs) || (await remote.update({ ...(row.data as object), ...merged }, row.version));
    } else {
      saved = await remote.insert(mine);
    }
    if (!saved) continue;
    const now = local.read();
    // The learner may have gone on while the data was on its way.
    local.save(same(now, mine) ? merged : mergeProgress(mine, now, merged), merged);
    return;
  }
  throw new Error("Other devices kept changing the progress.");
}
