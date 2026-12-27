"use client";

import { memo, useMemo } from "react";
import type { Chapter } from "@/data/chapters";
import { HEADER_HEIGHT, SIDE_HEADER, nodeOffset, nodeY, trailX, type MapSize } from "@/lib/map-layout";
import { currentLevel, getAccess, getLevel, starCount, type Stars } from "@/lib/path";
import { COMPANION, QUEST, sceneryFor } from "@/lib/scenery-layout";
import { personLine } from "@/lib/companion";
import { useToday } from "@/lib/date";
import { getQuestAccess } from "@/lib/quest";
import { mapTalk } from "@/data/map-talk";
import { LevelNode } from "./LevelNode";
import { QuestNode } from "./QuestNode";
import { OrangeBeardNpc } from "./pixel-art/OrangeBeardNpc";
import { Ambient, CloudShadows } from "./world/Ambient";
import { Ground } from "./world/Ground";
import { Scenery } from "./world/Scenery";
import { SheetSprite } from "./world/SheetSprite";
import { Talker, type Drive } from "./world/Talker";
import { biomeArt, findSheet } from "./pixel-art/biomes";
import { lookOf, type Look } from "./pixel-art/looks";
import type { Sheet } from "./pixel-art/sheet";
import type { PlacedSprite } from "@/lib/scenery-layout";

interface Props {
  chapter: Chapter;
  size: MapSize;
  night: boolean;
  stars: Stars;
  quests: readonly number[];
  /** On the screen when the map opens. */
  first: boolean;
  onSelect: (number: number) => void;
  onQuest: (chapter: number) => void;
}

export const ChapterSection = memo(function ChapterSection({ chapter, size, night, stars, quests, first, onSelect, onQuest }: Props) {
  const { biome } = chapter;
  const next = currentLevel(stars);
  const numbers = Array.from({ length: chapter.lastLevel - chapter.firstLevel + 1 }, (_, i) => chapter.firstLevel + i);
  const items = useMemo(() => sceneryFor(chapter, size), [chapter, size]);
  const quest = items.find((item) => item.sprite === QUEST);
  const companion = items.find((item) => item.sprite === COMPANION);
  const talkers = items.filter((item) => item.sprite in mapTalk);
  const art = biomeArt(biome);
  const look = lookOf(chapter);
  const today = useToday();
  const day = Math.floor(Date.parse(today) / 86_400_000);

  return (
    <>
      <div className="absolute inset-0">
        <Ground chapter={chapter.number - 1} size={size} night={night} first={first} />
        <CloudShadows chapter={chapter} size={size} night={night} />
        <Scenery chapter={chapter} items={items} size={size} night={night} />
        <Ambient chapter={chapter} items={items} size={size} night={night} />
        {talkers.map((item) => (
          <Talker
            key={`${item.sprite}-${item.left}`}
            spot={item}
            size={size}
            label={mapTalk[item.sprite]!.label}
            say={() => personLine(item.sprite, day)!}
            drive={item.drive ? driveOf(item, findSheet(art, item.sprite), size.scale, night, look) : undefined}
          />
        ))}
        {numbers.map((number) => (
          <div
            key={number}
            className="absolute -translate-1/2"
            style={{ left: Math.round(trailX(nodeY(number), size)), top: nodeOffset(number) }}
          >
            <LevelNode
              number={number}
              title={getLevel(number)?.title ?? null}
              access={getAccess(number, stars)}
              stars={starCount(number, stars)}
              current={number === next}
              onSelect={onSelect}
            />
          </div>
        ))}
        {quest && <QuestNode spot={quest} night={night} chapter={chapter.number} access={getQuestAccess(chapter.number, stars, quests)} onSelect={onQuest} />}
        {companion && <OrangeBeardNpc spot={companion} size={size} night={night} />}
      </div>
      <header
        className="sticky top-(--topbar) z-20 px-3 pt-3"
        style={{ height: HEADER_HEIGHT, width: size.wide ? SIDE_HEADER : undefined }}
      >
        <div
          className={`pixel-box px-3 py-1.5 ${night ? "text-parchment" : ""}`}
          style={{ background: night ? "#4a3a6e" : biome.accent }}
        >
          <h2 className="text-lg leading-tight font-black">{chapter.title}</h2>
          <p className="text-sm font-bold">{`Level ${chapter.firstLevel}–${chapter.lastLevel} · ${biome.subtitle}`}</p>
        </div>
      </header>
    </>
  );
});

/** The same trip as in <Scenery>. */
function driveOf({ drive, left }: PlacedSprite, sheet: Sheet, scale: number, night: boolean, look: Look): Drive {
  return {
    distance: drive,
    w: sheet.w * scale,
    h: sheet.h * scale,
    duration: drive / (13 * scale) + 3,
    delay: -((left % 37) / 10) * 2,
    sprite: <SheetSprite sheet={sheet} scale={scale} night={night} look={look} />,
  };
}
