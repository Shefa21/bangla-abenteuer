import { speakers, type CharacterId } from "@/data/speakers";
import { cast } from "../pixel-art/people";
import { SheetSprite } from "../world/SheetSprite";

/** Rows of the sprite down to the chest. */
const BUST = 19;

/** Only head and shoulders, next to a name. */
export function Bust({ id }: { id: CharacterId }) {
  const sheet = cast[id];
  return (
    <span aria-hidden className="block shrink-0 overflow-hidden" style={{ width: sheet.w * 2, height: BUST * 2 }}>
      <SheetSprite sheet={sheet} scale={2} night={false} />
    </span>
  );
}

/** The whole person, with the name below. */
export function Character({ id, named = false }: { id: CharacterId; named?: boolean }) {
  return (
    <span className="flex shrink-0 flex-col items-center gap-1">
      <span aria-hidden>
        <SheetSprite sheet={cast[id]} scale={3} night={false} />
      </span>
      {named && <span className="text-sm font-bold text-muted">{speakers[id]}</span>}
    </span>
  );
}
