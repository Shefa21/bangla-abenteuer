export interface Sprite {
  /** One string per pixel row; "." is transparent, other letters are colours. */
  rows: string[];
  palette: Record<string, string>;
}

interface Props {
  sprite: Sprite;
  /** Width in px. */
  size: number;
  /** Replaces single palette colours, for example { a: "#f00" }. */
  colors?: Record<string, string>;
  flip?: boolean;
}

export function PixelSprite({ sprite, size, colors, flip = false }: Props) {
  const width = sprite.rows[0]?.length ?? 1;
  const palette = { ...sprite.palette, ...colors };
  return (
    <svg
      aria-hidden
      className="pixel-art block"
      width={size}
      height={(size / width) * sprite.rows.length}
      viewBox={`0 0 ${width} ${sprite.rows.length}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {sprite.rows.flatMap((row, y) =>
        // Neighbouring pixels of one colour become a single rectangle.
        [...row.matchAll(/([^.])\1*/g)].map((run) => (
          <rect key={`${run.index}-${y}`} x={run.index} y={y} width={run[0].length} height={1} fill={palette[run[1]!]} />
        )),
      )}
    </svg>
  );
}
