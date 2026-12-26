/** Shows "**Ah**-mi" with the stressed syllable highlighted. A word never breaks between its syllables; only names, which have no marks, may. */
export function Phonetic({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className={word.includes("**") ? "whitespace-nowrap" : "wrap-anywhere"}>
        {word.split("**").map((part, position) =>
          position % 2 === 1 ? (
            <strong key={position} className="font-black text-terracotta">
              {part}
            </strong>
          ) : (
            part
          ),
        )}
      </span>
    </span>
  ));
}
