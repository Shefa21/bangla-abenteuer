import type { Sprite } from "./PixelSprite";

/** A large pixel picture as one path per colour, which is much lighter to move around than <PixelSprite>. */
export function PixelPicture({ sprite, className }: { sprite: Sprite; className?: string }) {
  const paths: Record<string, string> = {};
  sprite.rows.forEach((row, y) => {
    for (const run of row.matchAll(/([^.])\1*/g)) {
      const width = run[0].length;
      paths[run[1]!] = `${paths[run[1]!] ?? ""}M${run.index} ${y}h${width}v1h-${width}z`;
    }
  });
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${sprite.rows[0]!.length} ${sprite.rows.length}`}
      className={`pixel-art block ${className ?? ""}`}
      style={{ width: `calc(var(--cloud-pixel) * ${sprite.rows[0]!.length})` }}
    >
      {Object.entries(paths).map(([key, path]) => (
        <path key={key} d={path} fill={sprite.palette[key]} />
      ))}
    </svg>
  );
}
