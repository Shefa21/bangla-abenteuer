/** Shows "**Ah**-mi" with the stressed syllable highlighted. */
export function Phonetic({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("**").map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-black text-terracotta">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </span>
  );
}
