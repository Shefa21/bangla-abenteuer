import { addDays, isDateKey, weekdayIndex } from "./date.ts";

export interface Streak {
  /** Learning days in a row, up to today, or up to yesterday while today is still open. */
  current: number;
  longest: number;
  doneToday: boolean;
}

/** `activeDays` are the local dates on which at least one lesson was finished. */
export function getStreak(activeDays: readonly string[], today: string): Streak {
  const days = new Set(activeDays);
  const doneToday = days.has(today);

  let current = 0;
  for (let day = doneToday ? today : addDays(today, -1); days.has(day); day = addDays(day, -1)) current++;

  let longest = 0;
  for (const first of days) {
    if (!isDateKey(first) || days.has(addDays(first, -1))) continue;
    let length = 1;
    while (days.has(addDays(first, length))) length++;
    longest = Math.max(longest, length);
  }
  return { current, longest, doneToday };
}

export interface WeekDay {
  label: string;
  date: string;
  active: boolean;
  state: "past" | "today" | "future";
}

const labels = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

/** Monday to Sunday of the week that contains today. */
export function getWeek(activeDays: readonly string[], today: string): WeekDay[] {
  const monday = addDays(today, -weekdayIndex(today));
  return labels.map((label, index) => {
    const date = addDays(monday, index);
    return { label, date, active: activeDays.includes(date), state: date === today ? "today" : date < today ? "past" : "future" };
  });
}
