import { toRgba, type Grid } from "../pixel-art/grid";
import type { Look } from "../pixel-art/looks";
import type { Sheet } from "../pixel-art/sheet";
import "./world.css";

export function paintCanvas(canvas: HTMLCanvasElement, grid: Grid, night: boolean, look?: Look) {
  canvas.width = grid.w;
  canvas.height = grid.h;
  canvas.getContext("2d")?.putImageData(new ImageData(toRgba(grid, night, look?.swap), grid.w, grid.h), 0, 0);
}

const images = new WeakMap<Sheet, Map<string, string>>();

/** Every sprite is drawn once per season and time of day, and then reused as an image. */
function imageOf(sheet: Sheet, night: boolean, look?: Look): string {
  let cache = images.get(sheet);
  if (!cache) images.set(sheet, (cache = new Map()));
  const key = `${look?.id ?? ""}-${night}`;
  let url = cache.get(key);
  if (!url) {
    const canvas = document.createElement("canvas");
    paintCanvas(canvas, sheet.draw(night), night, look);
    url = `url(${canvas.toDataURL()})`;
    cache.set(key, url);
  }
  return url;
}

interface Props {
  sheet: Sheet;
  scale: number;
  night: boolean;
  look?: Look;
  flip?: boolean;
  /** Seconds; keeps neighbours from moving in step. */
  offset?: number;
}

export function SheetSprite({ sheet, scale, night, look, flip = false, offset = 0 }: Props) {
  const { w, h, frames, motion } = sheet;
  const loops = motion !== "cat" && motion !== "learner";
  return (
    <span className="sheet" style={{ width: w * scale, height: h * scale, transform: flip ? "scaleX(-1)" : undefined }}>
      <span
        className={`sheet-strip ${motion ? `sheet-${motion}` : ""}`}
        style={{
          width: w * frames * scale,
          backgroundImage: imageOf(sheet, night, look),
          animationDelay: motion && `${-offset}s`,
          animationTimingFunction: motion && loops ? `steps(${frames})` : undefined,
        }}
      />
    </span>
  );
}
