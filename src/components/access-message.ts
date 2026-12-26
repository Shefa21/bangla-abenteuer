import { TOTAL_LEVELS } from "@/data/course";
import { currentLevel, type Access, type Stars } from "@/lib/path";

/** Friendly explanation why a level cannot be opened right now. */
export function accessMessage(access: Access, stars: Stars) {
  const next = currentLevel(stars);
  if (access === "placeholder") {
    return {
      title: "Neue Level kommen bald",
      text: "Du bist schneller als wir! Hier wird noch gebastelt. Übe solange deine Wörter oder wiederhole ein Level mit Laterne. Auch das zählt für deine Serie.",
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
