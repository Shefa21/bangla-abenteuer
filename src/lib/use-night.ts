import { useSyncExternalStore } from "react";
import { subscribeToClock } from "./date";
import { isNight } from "./daylight";
import { useProgress } from "./progress";

const nightNow = () => isNight(new Date(), Intl.DateTimeFormat().resolvedOptions().timeZone);

/**
 * True while it is dark outside, by the clock of the device. Changes at sunrise and sunset, also while the app is open.
 * In the settings, the learner can also choose day or night for good.
 */
export function useNight(): boolean {
  const dark = useSyncExternalStore(subscribeToClock, nightNow, () => false);
  const dayTime = useProgress()?.dayTime ?? "auto";
  return dayTime === "auto" ? dark : dayTime === "night";
}
