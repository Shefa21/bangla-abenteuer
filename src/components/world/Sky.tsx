"use client";

import { useEffect, useRef } from "react";
import type { MapSize } from "@/lib/map-layout";
import { seededRandom } from "@/lib/random";
import { cloud, moon, stars } from "../pixel-art/shared";
import { SKY_HEIGHT, drawSky, skyTop } from "../pixel-art/sky";
import { SheetSprite, paintCanvas } from "./SheetSprite";

/** The sky above the first chapter; the greeting floats in it. */
export function Sky({ size, night, children }: { size: MapSize; night: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { width, scale, wide } = size;
  const columns = Math.ceil(width / scale);
  const random = seededRandom(1);

  useEffect(() => {
    if (ref.current) paintCanvas(ref.current, drawSky(columns, night), night);
  }, [columns, night]);

  return (
    <div className="world relative overflow-hidden" style={{ background: night ? skyTop.night : skyTop.day }}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <canvas
          ref={ref}
          className="pixel-canvas absolute bottom-0 left-0"
          style={{ width: columns * scale, height: SKY_HEIGHT * scale, maxWidth: "none" }}
        />
        {night && (
          <div className="absolute" style={{ right: "6%", top: 14 }}>
            <SheetSprite sheet={moon} scale={scale} night />
          </div>
        )}
        {night &&
          Array.from({ length: wide ? 60 : 24 }, (_, i) => (
            <div
              key={i}
              className="twinkle absolute"
              style={{ left: `${random() * 100}%`, top: `${random() * 55}%`, animationDelay: `${-random() * 6}s` }}
            >
              <SheetSprite sheet={stars[i % 7 ? 1 + (i % 2) : 0]!} scale={scale} night />
            </div>
          ))}
        {Array.from({ length: wide ? 5 : 3 }, (_, i) => {
          const duration = width / 14 + 40 + random() * 30;
          return (
            <div
              key={i}
              className="drift-across absolute left-0"
              style={{
                top: `${4 + ((i * 23) % 48)}%`,
                animationDuration: `${duration}s`,
                animationDelay: `${-duration * ((i + random() * 0.6) / (wide ? 5 : 3))}s`,
                ["--from" as string]: `${-cloud.w * scale}px`,
                ["--to" as string]: `${width}px`,
              }}
            >
              <SheetSprite sheet={cloud} scale={scale} night={night} flip={i % 2 === 1} />
            </div>
          );
        })}
      </div>
      {/* Leaves the mountains free */}
      <div className="relative mx-auto max-w-[640px]" style={{ paddingBottom: 52 * scale }}>
        {children}
      </div>
    </div>
  );
}
