const PUNCTUATION = /[.,!?;:।„“”"…]/g;

/** Exercises compare the same few texts again and again, so every text is only taken apart once. */
function remembered<T>(work: (text: string) => T): (text: string) => T {
  const results = new Map<string, T>();
  return (text) => {
    let result = results.get(text);
    if (result === undefined) results.set(text, (result = work(text)));
    return result;
  };
}

/** Non-breaking spaces stay: they hold names like "Anna Lena" together. */
export function cleanText(text: string): string {
  return text.replace(PUNCTUATION, "").replace(/[ \n\t]+/g, " ").trim();
}

/** The words of a phrase without punctuation. Phonetics keep their ** marks. */
export const wordsOf = remembered((text): readonly string[] => cleanText(text).split(" ").filter(Boolean));

/** "**dhon**-no-bad" -> ["**dhon**", "no", "bad"] */
export function syllablesOf(phonetic: string): string[] {
  return cleanText(phonetic).split("-").filter(Boolean);
}

export const plainPhonetic = remembered((phonetic) => cleanText(phonetic.replaceAll("**", "")).toLowerCase());

/** Every meaning of a German translation: "okay / aha" has two, and notes in brackets do not count. */
export const sensesOf = remembered((german): readonly string[] =>
  german
    .replace(/\([^)]*\)/g, "")
    .split("/")
    .map((sense) => cleanText(sense).toLowerCase())
    .filter(Boolean),
);
