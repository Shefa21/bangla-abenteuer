"use client";

import { useLayoutEffect } from "react";
import { useNight } from "@/lib/use-night";

/** Tells the styles in daylight.css whether it is day or night. */
export function Daylight() {
  const night = useNight();
  useLayoutEffect(() => {
    document.documentElement.dataset.time = night ? "night" : "day";
  }, [night]);
  return null;
}
