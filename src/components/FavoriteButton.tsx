import { Bookmark } from "lucide-react";
import type { Spoken } from "@/data/types";
import { toggleFavorite, type Progress } from "@/lib/progress";

/** Saves an item for the "Notizen" page. */
export function FavoriteButton({ item, progress }: { item: Spoken; progress: Progress }) {
  const saved = progress.favorites.includes(item.id);
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(item.id)}
      aria-pressed={saved}
      aria-label={`${item.german} merken`}
      className={`grid size-11 shrink-0 place-items-center border-[3px] border-ink ${saved ? "bg-rose" : "bg-paper"}`}
    >
      <Bookmark size={22} strokeWidth={2.5} fill={saved ? "currentColor" : "none"} aria-hidden />
    </button>
  );
}
