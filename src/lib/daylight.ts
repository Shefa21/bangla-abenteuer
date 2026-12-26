/** Where Marvin is most of the time. Other time zones use a rough estimate. */
const PLACES: Record<string, { latitude: number; longitude: number }> = {
  "Europe/Berlin": { latitude: 51, longitude: 10 },
  "Asia/Dhaka": { latitude: 23.8, longitude: 90.4 },
};
const DEFAULT_LATITUDE = 40;

/**
 * Minutes after local midnight at which the sun rises and sets. The time zone
 * is enough for that, so the app never asks for the location.
 */
export function sunTimes(date: Date, timeZone: string): { rise: number; set: number } {
  const offset = -date.getTimezoneOffset();
  // Without daylight saving time, the time zone lies around this longitude.
  const standard = -Math.max(new Date(date.getFullYear(), 0, 1).getTimezoneOffset(), new Date(date.getFullYear(), 6, 1).getTimezoneOffset());
  const { latitude, longitude } = PLACES[timeZone] ?? { latitude: DEFAULT_LATITUDE, longitude: standard / 4 };

  const dayOfYear = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 1)) / 86_400_000;
  const radians = Math.PI / 180;
  const tilt = -23.44 * radians * Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365);
  const phi = latitude * radians;
  // The sun counts as set when it is 0.83 degrees below the horizon.
  const cosine = (Math.sin(-0.83 * radians) - Math.sin(phi) * Math.sin(tilt)) / (Math.cos(phi) * Math.cos(tilt));
  const halfDay = (Math.acos(Math.min(1, Math.max(-1, cosine))) / Math.PI) * 720;
  const noon = 720 + offset - longitude * 4;
  return { rise: noon - halfDay, set: noon + halfDay };
}

export function isNight(date: Date, timeZone: string): boolean {
  const { rise, set } = sunTimes(date, timeZone);
  const now = date.getHours() * 60 + date.getMinutes();
  return now < rise || now >= set;
}
