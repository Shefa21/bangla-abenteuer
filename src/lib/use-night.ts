import { useSyncExternalStore } from "react";
import { subscribeToClock } from "./date";
import { isNight } from "./daylight";

const nightNow = () => isNight(new Date(), Intl.DateTimeFormat().resolvedOptions().timeZone);

/** True while it is dark outside, by the clock of the device. Changes at sunrise and sunset, also while the app is open. */
export function useNight(): boolean {
  return useSyncExternalStore(subscribeToClock, nightNow, () => false);
}
