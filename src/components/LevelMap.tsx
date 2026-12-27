"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { chapters } from "@/data/chapters";
import { LEVELS_PER_CHAPTER, TOTAL_LEVELS } from "@/data/course";
import { CHAPTER_HEIGHT, chapterIndex, mapSize, nodeY } from "@/lib/map-layout";
import { currentLevel, getAccess, type Access } from "@/lib/path";
import { useProgress, type Progress } from "@/lib/progress";
import { getQuestAccess } from "@/lib/quest";
import { useNight } from "@/lib/use-night";
import { AccessDialog } from "./AccessDialog";
import { ChapterSection } from "./ChapterSection";
import { Loading } from "./Loading";
import { PixelDialog } from "./PixelDialog";
import { groundColor } from "./pixel-art/ground";
import { Greeting } from "./world/Greeting";
import { LearnerAvatar } from "./world/LearnerAvatar";
import { Sky } from "./world/Sky";

export function LevelMap() {
  const progress = useProgress();
  if (!progress) return <Loading />;
  // Progress from another device can arrive while the map is open. Then it opens again at the right level.
  return <LoadedMap key={currentLevel(progress.stars)} progress={progress} />;
}

/** The width before the first measurement: the whole page on desktop, a phone column below. A tab in the background can be 0 wide. */
function expectedWidth(): number {
  const page = document.documentElement.clientWidth || 480;
  return window.matchMedia("(min-width: 64rem)").matches ? page : Math.min(page, 480);
}

/** The chapters on the screen when the map opens with this level in the middle. */
function chaptersAround(level: number): { from: number; to: number } {
  const half = window.innerHeight / 2;
  return {
    from: Math.floor((nodeY(level) - half) / CHAPTER_HEIGHT),
    to: Math.floor((nodeY(level) + half) / CHAPTER_HEIGHT),
  };
}

/** Room for a level with its name and for the navigation at the bottom. */
const BELOW_LEVEL = 150;

/** Puts the level in the middle of the screen. Close to the start, the sky with the greeting stays visible instead. */
function scrollToLevel(map: HTMLElement, level: number) {
  const place = map.getBoundingClientRect().top + window.scrollY + nodeY(level);
  const top = place - window.innerHeight / 2;
  window.scrollTo(0, top < 60 || place + BELOW_LEVEL < window.innerHeight ? 0 : top);
}

function LoadedMap({ progress }: { progress: Progress }) {
  const router = useRouter();
  const mapRef = useRef<HTMLDivElement>(null);
  const { stars, quests } = progress;

  // The map opens at the level that was current when it was mounted.
  const [startLevel] = useState(() => Math.min(currentLevel(stars), TOTAL_LEVELS));
  const [visible, setVisible] = useState(() => ({ from: chapterIndex(startLevel) - 1, to: chapterIndex(startLevel) + 1 }));
  const [first] = useState(() => chaptersAround(startLevel));
  const [size, setSize] = useState(() => mapSize(expectedWidth()));
  const night = useNight();
  const [blocked, setBlocked] = useState<Access | null>(null);
  const [lockedQuest, setLockedQuest] = useState<number | null>(null);

  // Before the first picture, so the map never shows another place first. The router scrolls
  // to the top in the same step; the microtask runs right after it, and still before the picture.
  useLayoutEffect(() => {
    queueMicrotask(() => {
      if (mapRef.current) scrollToLevel(mapRef.current, startLevel);
    });
  }, [startLevel]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const mapTop = () => map.getBoundingClientRect().top + window.scrollY;

    const update = () => {
      const top = window.scrollY - mapTop();
      const from = Math.floor(top / CHAPTER_HEIGHT) - 1;
      const to = Math.floor((top + window.innerHeight) / CHAPTER_HEIGHT) + 1;
      setVisible((old) => (old.from === from && old.to === to ? old : { from, to }));
    };

    const measure = () => setSize((old) => (!map.clientWidth || old.width === map.clientWidth ? old : mapSize(map.clientWidth)));
    const observer = new ResizeObserver(measure);
    observer.observe(map);

    // Again one frame later, in case something above the map has changed its height.
    const frame = requestAnimationFrame(() => {
      scrollToLevel(map, startLevel);
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [startLevel]);

  const select = useCallback(
    (number: number) => {
      const access = getAccess(number, stars);
      if (access === "open" || access === "replay") router.push(`/lektion?level=${number}`);
      else setBlocked(access);
    },
    [stars, router],
  );

  const selectQuest = useCallback(
    (chapter: number) => {
      if (getQuestAccess(chapter, stars, quests) === "locked") setLockedQuest(chapter);
      else router.push(`/hoeren?etappe=${chapter}`);
    },
    [stars, quests, router],
  );

  return (
    <>
      <Sky size={size} night={night}>
        <Greeting name={progress.name} />
      </Sky>
      <div ref={mapRef} data-world className="world relative">
        {chapters.map((chapter, index) => (
          <section
            key={chapter.number}
            aria-label={`Kapitel ${chapter.number}: ${chapter.title}`}
            className="relative overflow-x-clip"
            style={{ height: CHAPTER_HEIGHT, background: groundColor(index, night) }}
          >
            {index >= visible.from && index <= visible.to && (
              <ChapterSection
                chapter={chapter}
                size={size}
                night={night}
                stars={stars}
                quests={quests}
                first={index >= first.from && index <= first.to}
                onSelect={select}
                onQuest={selectQuest}
              />
            )}
          </section>
        ))}
        <LearnerAvatar number={startLevel} size={size} player={progress.player} />
      </div>
      {blocked && <AccessDialog access={blocked} stars={stars} onClose={() => setBlocked(null)} />}
      {lockedQuest !== null && (
        <PixelDialog title="Hör-Challenge" onClose={() => setLockedQuest(null)}>
          <p className="text-lg">{`Hier wartet eine Sprachnachricht auf Bangla auf dich. Sie öffnet sich, sobald du Level ${lockedQuest * LEVELS_PER_CHAPTER} geschafft hast.`}</p>
        </PixelDialog>
      )}
    </>
  );
}
