const PUNCTUATION = /[.,!?;:।„“”"…]/g;

/** Non-breaking spaces stay: they hold names like "Anna Lena" together. */
export function cleanText(text: string): string {
  return text.replace(PUNCTUATION, "").replace(/[ \n\t]+/g, " ").trim();
}

/** The words of a phrase without punctuation. Phonetics keep their ** marks. */
export function wordsOf(text: string): string[] {
  return cleanText(text).split(" ").filter(Boolean);
}

/** "**dhon**-no-bad" -> ["**dhon**", "no", "bad"] */
export function syllablesOf(phonetic: string): string[] {
  return cleanText(phonetic).split("-").filter(Boolean);
}

export function plainPhonetic(phonetic: string): string {
  return cleanText(phonetic.replaceAll("**", "")).toLowerCase();
}

/** Every meaning of a German translation: "okay / aha" has two, and notes in brackets do not count. */
export function sensesOf(german: string): string[] {
  return german
    .replace(/\([^)]*\)/g, "")
    .split("/")
    .map((sense) => cleanText(sense).toLowerCase())
    .filter(Boolean);
}
