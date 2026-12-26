interface Props<K extends string> {
  label: string;
  options: Record<K, string>;
  value: K;
  onChange: (value: K) => void;
}

/** Buttons next to each other, one of them is chosen. */
export function Choices<K extends string>({ label, options, value, onChange }: Props<K>) {
  return (
    <div role="group" aria-label={label} className="flex border-[3px] border-ink">
      {(Object.keys(options) as K[]).map((key) => (
        <button
          key={key}
          type="button"
          aria-pressed={key === value}
          onClick={() => onChange(key)}
          className={`min-h-11 min-w-0 flex-1 px-1 text-base font-bold not-first:border-l-[3px] not-first:border-ink ${key === value ? "bg-marigold" : "bg-paper"}`}
        >
          {options[key]}
        </button>
      ))}
    </div>
  );
}
