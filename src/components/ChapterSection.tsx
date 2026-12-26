"use client";

import { memo } from "react";
import type { Chapter } from "@/data/chapters";
import { CHAPTER_HEIGHT, HEADER_HEIGHT, nodeOffset, nodeY, sceneryFor, trailPoints, trailX } from "@/lib/map-layout";
import { currentDay, getAccess, levelTitle, type Completed } from "@/lib/path";
import { LevelNode } from "./LevelNode";
import { PixelSprite } from "./pixel-art/PixelSprite";
import { placeholderScenery } from "./pixel-art/sprites";

interface Props {
  chapter: Chapter;
  completed: Completed;
  today: string;
  limit: number;
  onSelect: (day: number) => void;
}

export const ChapterSection = memo(function ChapterSection({ chapter, completed, today, limit, onSelect }: Props) {
  const index = chapter.number - 1;
  const { biome } = chapter;
  const next = currentDay(completed);
  const days = Array.from({ length: chapter.lastDay - chapter.firstDay + 1 }, (_, i) => chapter.firstDay + i);
  const points = trailPoints(index);

  return (
    <>
      <div className="absolute inset-0" style={{ background: biome.ground }}>
        <svg
          aria-hidden
          className="absolute inset-0 size-full"
          viewBox={`0 0 100 ${CHAPTER_HEIGHT}`}
          preserveAspectRatio="none"
          fill="none"
        >
          <polyline points={points} stroke="#2b211e" strokeWidth={30} vectorEffect="non-scaling-stroke" />
          <polyline points={points} stroke="#ecd6a8" strokeWidth={23} vectorEffect="non-scaling-stroke" />
        </svg>
        {sceneryFor(index).map((item) => (
          <div
            key={item.key}
            className="absolute -translate-1/2"
            style={{ left: `${item.x}%`, top: item.y }}
          >
            <PixelSprite
              sprite={placeholderScenery[item.variant]!}
              size={item.size}
              flip={item.flip}
              colors={{ a: biome.plant }}
            />
          </div>
        ))}
        {days.map((day) => (
          <div
            key={day}
            className="absolute -translate-1/2"
            style={{ left: `${trailX(nodeY(day))}%`, top: nodeOffset(day) }}
          >
            <LevelNode
              day={day}
              title={levelTitle(day)}
              access={getAccess(day, completed, today, limit)}
              completed={Boolean(completed[day])}
              current={day === next}
              onSelect={onSelect}
            />
          </div>
        ))}
      </div>
      <header className="sticky top-(--topbar) z-20 px-3 pt-3" style={{ height: HEADER_HEIGHT }}>
        <div className="pixel-box px-3 py-1.5" style={{ background: biome.accent }}>
          <h2 className="text-lg leading-tight font-black">{biome.title}</h2>
          <p className="text-sm font-bold">{`Kapitel ${chapter.number} · Tag ${chapter.firstDay}–${chapter.lastDay} · ${biome.subtitle}`}</p>
        </div>
      </header>
    </>
  );
});
