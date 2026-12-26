import { TOTAL_LEVELS } from "@/data/course";
import { currentDay, type Access, type Completed } from "@/lib/path";

/** Friendly explanation why a level cannot be opened right now. */
export function accessMessage(access: Access, completed: Completed) {
  const next = currentDay(completed);
  if (access === "limit") {
    return {
      title: "Für heute geschafft!",
      text: "Du warst heute schon richtig fleißig. Morgen wartet das nächste Level auf dich. Bis dahin kannst du in Ruhe üben.",
      practice: true,
    };
  }
  if (access === "placeholder") {
    return {
      title: "Neue Level kommen bald",
      text: "Du bist schneller als wir! Hier wird noch gebastelt. Bis dahin kannst du in Ruhe üben.",
      practice: true,
    };
  }
  return {
    title: "Noch verschlossen",
    text:
      next <= TOTAL_LEVELS
        ? `Schritt für Schritt: Zuerst ist Tag ${next} dran.`
        : "Dieses Level gibt es nicht. Auf dem Pfad findest du alle anderen.",
    practice: false,
  };
}
