import { ROUNDS_PER_LEVEL } from "@/data/course";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { star } from "./pixel-art/sprites";

const dark = { a: "#b9ac9c", b: "#a39685", w: "#cfc4b4" };

export function Star({ lit, size }: { lit: boolean; size: number }) {
  return <PixelSprite sprite={star} size={size} colors={lit ? undefined : dark} />;
}

export function StarRow({ count, size }: { count: number; size: number }) {
  return (
    <span aria-hidden className="flex">
      {Array.from({ length: ROUNDS_PER_LEVEL }, (_, index) => (
        <Star key={index} lit={index < count} size={size} />
      ))}
    </span>
  );
}
