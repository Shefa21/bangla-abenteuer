/** Shows "**Ah**-mi" with the stressed syllable highlighted. A word never breaks between its syllables. */
export function Phonetic({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="whitespace-nowrap">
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
