import type { Chapter } from "@/data/chapters";
import type { MapSize } from "@/lib/map-layout";
import type { PlacedSprite } from "@/lib/scenery-layout";
import { biomeArt, findSheet } from "../pixel-art/biomes";
import { lightHalo, smoke } from "../pixel-art/shared";
import type { Sheet } from "../pixel-art/sheet";
import { SheetSprite } from "./SheetSprite";

const halos = new Map<number, Sheet>();

function haloOf(radius: number): Sheet {
  let halo = halos.get(radius);
  if (!halo) {
    halo = lightHalo(radius);
    halos.set(radius, halo);
  }
  return halo;
}

interface Props {
  chapter: Chapter;
  items: PlacedSprite[];
  size: MapSize;
  night: boolean;
}

export function Scenery({ chapter, items, size: { scale }, night }: Props) {
  const art = biomeArt(chapter.biome);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {items.map(({ sprite, flip, left, top }, i) => {
        const sheet = findSheet(art, sprite);
        const offset = (left % 37) / 10;
        const mirrored = (x: number) => (flip ? sheet.w - 1 - x : x);
        const shines = night || sheet.litByDay;
        return (
          <div key={i} className="absolute" style={{ left, top }}>
            <SheetSprite sheet={sheet} scale={scale} night={night} flip={flip} offset={offset} />
            {shines &&
              sheet.lights?.map(([x, y, r]) => (
                <div
                  key={x}
                  className="absolute"
                  style={{ left: (mirrored(x) - r) * scale, top: (y - r) * scale, opacity: night ? 1 : 0.55 }}
                >
                  <div className="flicker" style={{ animationDelay: `${-offset - x / 9}s` }}>
                    <SheetSprite sheet={haloOf(r)} scale={scale} night={night} />
                  </div>
                </div>
              ))}
            {sheet.steam &&
              [0, 1.4, 2.8].map((delay) => (
                <div
                  key={delay}
                  className="steam absolute"
                  style={{
                    left: (mirrored(sheet.steam![0]) - smoke.w / 2) * scale,
                    top: (sheet.steam![1] - smoke.h) * scale,
                    animationDelay: `${-delay}s`,
                    ["--drift" as string]: `${4 * scale}px`,
                    ["--rise" as string]: `${-20 * scale}px`,
                  }}
                >
                  <SheetSprite sheet={smoke} scale={scale} night={night} />
                </div>
              ))}
          </div>
        );
      })}
    </div>
  );
}
