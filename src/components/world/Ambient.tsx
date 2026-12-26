import type { Chapter } from "@/data/chapters";
import { CHAPTER_HEIGHT, type MapSize } from "@/lib/map-layout";
import { seededRandom } from "@/lib/random";
import { airSpots, type PlacedSprite } from "@/lib/scenery-layout";
import { biomeArt, isUnique } from "../pixel-art/biomes";
import { lookOf } from "../pixel-art/looks";
import { cloud, cloudShadow, firefly, flyingBird, flyingButterfly, petals, stars } from "../pixel-art/shared";
import { SheetSprite } from "./SheetSprite";

interface Props {
  chapter: Chapter;
  items: PlacedSprite[];
  size: MapSize;
  night: boolean;
}

/** Shadows of clouds passing over the ground, below all scenery. */
export function CloudShadows({ chapter, size, night }: Omit<Props, "items">) {
  const random = seededRandom(chapter.number + 9000);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {[0.15, 0.6].map((y) => (
        <div
          key={y}
          className="drift-across absolute left-0"
          style={{
            top: (y + random() * 0.2) * CHAPTER_HEIGHT,
            animationDuration: `${size.width / 16 + 20}s`,
            animationDelay: `${-random() * 60}s`,
            ["--from" as string]: `${-cloudShadow.w * size.scale}px`,
            ["--to" as string]: `${size.width}px`,
          }}
        >
          <SheetSprite sheet={cloudShadow} scale={size.scale} night={night} />
        </div>
      ))}
    </div>
  );
}

/** Everything in the air above the scenery, but below the levels. */
export function Ambient({ chapter, items, size, night }: Props) {
  const { scale, wide, width } = size;
  const index = chapter.number - 1;
  const art = biomeArt(chapter.biome);
  const random = seededRandom(index + 7000);
  const range = 14 * scale;
  // Clouds may cover trees, but neither the main scene nor people and vehicles.
  const highlights = items.filter((item) => item.main || item.front || item.drive > 0 || isUnique(item.sprite));
  const clouds = airSpots(index, size, wide ? 2 : 1, cloud.w * scale + range, (cloud.h + 12) * scale, highlights);
  const small = airSpots(index + 73, size, wide ? 26 : 9, 40, 40);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {night &&
        small.map((spot, i) =>
          i % 2 ? (
            <div key={i} className="firefly absolute" style={{ left: spot.x, top: spot.y, animationDelay: `${-spot.random * 11}s` }}>
              <div className="firefly-light" style={{ animationDelay: `${-spot.random * 5}s` }}>
                <SheetSprite sheet={firefly} scale={scale} night />
              </div>
            </div>
          ) : (
            <div key={i} className="twinkle absolute" style={{ left: spot.x, top: spot.y, animationDelay: `${-spot.random * 6}s` }}>
              <SheetSprite sheet={stars[i % stars.length]!} scale={scale} night />
            </div>
          ),
        )}
      {!night &&
        small.slice(0, wide ? 4 : 2).map((spot, i) => (
          <div key={i} className="flutter absolute" style={{ left: spot.x, top: spot.y, animationDelay: `${-spot.random * 9}s` }}>
            <SheetSprite sheet={flyingButterfly} scale={scale} night={false} />
          </div>
        ))}
      {art.petals &&
        Array.from({ length: wide ? 22 : 10 }, (_, i) => (
          <div
            key={i}
            className="petal absolute"
            style={{
              left: random() * width,
              top: random() * CHAPTER_HEIGHT * 0.75,
              animationDuration: `${8 + random() * 6}s`,
              animationDelay: `${-random() * 14}s`,
              ["--drift" as string]: `${40 + random() * 60}px`,
              ["--fall" as string]: `${CHAPTER_HEIGHT * 0.25}px`,
            }}
          >
            <div className="petal-sway" style={{ animationDelay: `${-random() * 3}s` }}>
              <SheetSprite sheet={petals[i % petals.length]!} scale={scale} night={night} look={lookOf(chapter)} />
            </div>
          </div>
        ))}
      {clouds.map((spot, i) => (
        <div
          key={i}
          className="hover-cloud absolute"
          style={{ left: spot.x, top: spot.y, animationDelay: `${-spot.random * 40}s`, opacity: 0.92, ["--to" as string]: `${range}px` }}
        >
          <SheetSprite sheet={cloud} scale={scale} night={night} flip={i % 2 === 1} />
        </div>
      ))}
      {!night && (
        <div
          className="bird absolute left-0"
          style={{
            top: (0.25 + random() * 0.5) * CHAPTER_HEIGHT,
            animationDelay: `${-random() * 10}s`,
            animationDuration: wide ? "30s" : "18s",
            ["--from" as string]: `${-flyingBird.w * scale}px`,
            ["--to" as string]: `${width + 10}px`,
          }}
        >
          <SheetSprite sheet={flyingBird} scale={scale} night={false} />
        </div>
      )}
    </div>
  );
}
