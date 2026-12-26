"use client";

import { memo, useMemo } from "react";
import type { Chapter } from "@/data/chapters";
import { HEADER_HEIGHT, SIDE_HEADER, nodeOffset, nodeY, trailX, type MapSize } from "@/lib/map-layout";
import { currentDay, getAccess, levelTitle, type Completed } from "@/lib/path";
import { sceneryFor } from "@/lib/scenery-layout";
import { LevelNode } from "./LevelNode";
import { Ambient, CloudShadows } from "./world/Ambient";
import { Ground } from "./world/Ground";
import { Scenery } from "./world/Scenery";

interface Props {
  chapter: Chapter;
  size: MapSize;
  night: boolean;
  completed: Completed;
  today: string;
  limit: number;
  onSelect: (day: number) => void;
}

export const ChapterSection = memo(function ChapterSection({ chapter, size, night, completed, today, limit, onSelect }: Props) {
  const { biome } = chapter;
  const next = currentDay(completed);
  const days = Array.from({ length: chapter.lastDay - chapter.firstDay + 1 }, (_, i) => chapter.firstDay + i);
  const items = useMemo(() => sceneryFor(chapter, size), [chapter, size]);

  return (
    <>
      <div className="absolute inset-0">
        <Ground chapter={chapter.number - 1} size={size} night={night} />
        <CloudShadows chapter={chapter} size={size} night={night} />
        <Scenery chapter={chapter} items={items} size={size} night={night} />
        <Ambient chapter={chapter} items={items} size={size} night={night} />
        {days.map((day) => (
          <div
            key={day}
            className="absolute -translate-1/2"
            style={{ left: Math.round(trailX(nodeY(day), size)), top: nodeOffset(day) }}
          >
            <LevelNode
              day={day}
              title={levelTitle(day)}
              access={getAccess(day, completed, today, limit)}
              completed={Boolean(completed[day])}
              current={day === next}
              night={night}
              onSelect={onSelect}
            />
          </div>
        ))}
      </div>
      <header
        className="sticky top-(--topbar) z-20 px-3 pt-3"
        style={{ height: HEADER_HEIGHT, width: size.wide ? SIDE_HEADER : undefined }}
      >
        <div
          className={`pixel-box px-3 py-1.5 ${night ? "text-parchment" : ""}`}
          style={{ background: night ? "#4a3a6e" : biome.accent }}
        >
          <h2 className="text-lg leading-tight font-black">{biome.title}</h2>
          <p className="text-sm font-bold">{`Kapitel ${chapter.number} · Tag ${chapter.firstDay}–${chapter.lastDay} · ${biome.subtitle}`}</p>
        </div>
      </header>
    </>
  );
});
