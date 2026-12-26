"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { appConfig } from "@/config/app";
import { chapters } from "@/data/chapters";
import { TOTAL_LEVELS } from "@/data/course";
import { useToday } from "@/lib/date";
import { CHAPTER_HEIGHT, chapterIndex, mapSize, nodeY } from "@/lib/map-layout";
import { currentDay, getAccess, type Access } from "@/lib/path";
import { useProgress, type Progress } from "@/lib/progress";
import { useNight } from "@/lib/use-night";
import { AccessDialog } from "./AccessDialog";
import { Banner } from "./Banner";
import { ChapterSection } from "./ChapterSection";
import { Loading } from "./Loading";
import { MarvinAvatar } from "./world/MarvinAvatar";
import { Sky } from "./world/Sky";

export function LevelMap() {
  const progress = useProgress();
  const today = useToday();
  if (!progress || !today) return <Loading />;
  return <LoadedMap progress={progress} today={today} />;
}

/** The width before the first measurement: the whole page on desktop, a phone column below. */
function expectedWidth(): number {
  const page = document.documentElement.clientWidth;
  return window.matchMedia("(min-width: 64rem)").matches ? page : Math.min(page, 480);
}

function LoadedMap({ progress, today }: { progress: Progress; today: string }) {
  const router = useRouter();
  const mapRef = useRef<HTMLDivElement>(null);
  const { completed } = progress;
  const limit = appConfig.maxNewLevelsPerDay;

  // The map opens at the level that was current when it was mounted.
  const [startDay] = useState(() => Math.min(currentDay(completed), TOTAL_LEVELS));
  const [visible, setVisible] = useState(() => ({ from: chapterIndex(startDay) - 1, to: chapterIndex(startDay) + 1 }));
  const [size, setSize] = useState(() => mapSize(expectedWidth()));
  const night = useNight();
  const [blocked, setBlocked] = useState<Access | null>(null);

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

    const measure = () => setSize((old) => (old.width === map.clientWidth ? old : mapSize(map.clientWidth)));
    const observer = new ResizeObserver(measure);
    observer.observe(map);

    // One frame later, so it wins over the router's own scroll to the top.
    const frame = requestAnimationFrame(() => {
      const top = mapTop() + nodeY(startDay) - window.innerHeight / 2;
      // Close to the start the whole banner stays visible.
      window.scrollTo(0, top < 60 ? 0 : top);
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
  }, [startDay]);

  const select = useCallback(
    (day: number) => {
      const access = getAccess(day, completed, today, limit);
      if (access === "open" || access === "replay") router.push(`/lektion?tag=${day}`);
      else setBlocked(access);
    },
    [completed, today, limit, router],
  );

  return (
    <>
      <Sky size={size} night={night}>
        <Banner today={today} />
      </Sky>
      <div ref={mapRef} data-world className="world relative">
        {chapters.map((chapter, index) => (
          <section
            key={chapter.number}
            aria-label={`Kapitel ${chapter.number}: ${chapter.biome.title}`}
            className="relative overflow-x-clip"
            style={{ height: CHAPTER_HEIGHT }}
          >
            {index >= visible.from && index <= visible.to && (
              <ChapterSection chapter={chapter} size={size} night={night} completed={completed} today={today} limit={limit} onSelect={select} />
            )}
          </section>
        ))}
        <MarvinAvatar day={startDay} size={size} />
      </div>
      {blocked && <AccessDialog access={blocked} completed={completed} onClose={() => setBlocked(null)} />}
    </>
  );
}
