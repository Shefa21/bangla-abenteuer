import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, weekdayIndex } from "../src/lib/date.ts";
import { getStreak, getWeek } from "../src/lib/streak.ts";

const today = "2026-12-26"; // a Saturday

test("no lessons yet", () => {
  assert.deepEqual(getStreak([], today), { current: 0, longest: 0, doneToday: false });
});

test("today counts at once, and several lessons on one day count once", () => {
  assert.deepEqual(getStreak([today, today], today), { current: 1, longest: 1, doneToday: true });
});

test("the streak stays alive while today is still open", () => {
  assert.deepEqual(getStreak(["2026-12-24", "2026-12-25"], today), { current: 2, longest: 2, doneToday: false });
});

test("a missed day ends the streak, but the best one is kept", () => {
  assert.deepEqual(getStreak(["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24"], today), { current: 0, longest: 4, doneToday: false });
});

test("order does not matter, and future dates do not count towards today", () => {
  assert.equal(getStreak([today, "2026-12-27", "2026-12-25"], today).current, 2);
});

// Germany, Bangladesh, and a place where the clocks used to change at midnight.
for (const zone of ["Europe/Berlin", "Asia/Dhaka", "America/Sao_Paulo"]) {
  test(`streaks cross months, years, leap days and clock changes in ${zone}`, () => {
    const before = process.env.TZ;
    process.env.TZ = zone;
    try {
      assert.equal(Intl.DateTimeFormat().resolvedOptions().timeZone, zone);
      for (const [end, length] of [["2027-01-02", 5], ["2028-03-01", 3], ["2026-03-30", 4], ["2026-10-26", 4], ["2018-11-05", 4]] as const) {
        const days = Array.from({ length }, (_, index) => addDays(end, -index));
        assert.equal(new Set(days).size, length);
        assert.equal(getStreak(days, end).current, length);
      }
      assert.equal(addDays("2028-03-01", -1), "2028-02-29");
      assert.equal(addDays("2026-12-31", 1), "2027-01-01");
    } finally {
      if (before === undefined) delete process.env.TZ;
      else process.env.TZ = before;
    }
  });
}

test("the week runs from Monday to Sunday", () => {
  const week = getWeek(["2026-12-21", today], today);
  assert.deepEqual(week.map((day) => day.date), ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27"]);
  assert.deepEqual(week.filter((day) => day.active).map((day) => day.label), ["Mo", "Sa"]);
  assert.deepEqual(week.map((day) => day.state), ["past", "past", "past", "past", "past", "today", "future"]);
  assert.equal(weekdayIndex("2026-12-27"), 6);
});
