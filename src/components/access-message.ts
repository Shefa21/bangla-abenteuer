import { TOTAL_LEVELS } from "@/data/course";
import { currentLevel, type Access, type Completed } from "@/lib/path";

/** Friendly explanation why a level cannot be opened right now. */
export function accessMessage(access: Access, completed: Completed) {
  const next = currentLevel(completed);
  if (access === "placeholder") {
    return {
      title: "Neue Level kommen bald",
      text: "Du bist schneller als wir! Hier wird noch gebastelt. Tippe solange auf ein goldenes Level und wiederhole es. Auch das zählt für deine Serie.",
    };
  }
  return {
    title: "Noch verschlossen",
    text:
      next <= TOTAL_LEVELS
        ? `Schritt für Schritt: Zuerst ist Level ${next} dran.`
        : "Dieses Level gibt es nicht. Auf dem Pfad findest du alle anderen.",
  };
}
