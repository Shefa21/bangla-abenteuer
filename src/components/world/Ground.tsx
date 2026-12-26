"use client";

import { useLayoutEffect, useRef } from "react";
import { CHAPTER_HEIGHT, type MapSize } from "@/lib/map-layout";
import { drawGround } from "../pixel-art/ground";
import { paintCanvas } from "./SheetSprite";

interface Props {
  chapter: number;
  size: MapSize;
  night: boolean;
  /** On the screen when the map opens, so it has to be there from the first moment. */
  first: boolean;
}

export function Ground({ chapter, size, night, first }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const paint = () => paintCanvas(canvas, drawGround(chapter, size), night);
    const { top, bottom } = canvas.getBoundingClientRect();
    if (first || (bottom > 0 && top < window.innerHeight)) {
      paint();
      return;
    }
    // Chapters outside the screen wait, so scrolling stays smooth.
    const timer = setTimeout(paint, 60);
    return () => clearTimeout(timer);
  }, [chapter, size, night, first]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pixel-canvas absolute top-0 left-0"
      style={{ width: Math.ceil(size.width / size.scale) * size.scale, height: CHAPTER_HEIGHT, maxWidth: "none" }}
    />
  );
}
