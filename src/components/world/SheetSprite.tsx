import { toRgba, type Grid } from "../pixel-art/grid";
import type { Sheet } from "../pixel-art/sheet";
import "./world.css";

export function paintCanvas(canvas: HTMLCanvasElement, grid: Grid, night: boolean) {
  canvas.width = grid.w;
  canvas.height = grid.h;
  canvas.getContext("2d")?.putImageData(new ImageData(toRgba(grid, night), grid.w, grid.h), 0, 0);
}

const images = { day: new WeakMap<Sheet, string>(), night: new WeakMap<Sheet, string>() };

/** Every sprite is drawn once and then reused as an image. */
function imageOf(sheet: Sheet, night: boolean): string {
  const cache = night ? images.night : images.day;
  let url = cache.get(sheet);
  if (!url) {
    const canvas = document.createElement("canvas");
    paintCanvas(canvas, sheet.draw(night), night);
    url = `url(${canvas.toDataURL()})`;
    cache.set(sheet, url);
  }
  return url;
}

interface Props {
  sheet: Sheet;
  scale: number;
  night: boolean;
  flip?: boolean;
  /** Seconds; keeps neighbours from moving in step. */
  offset?: number;
}

export function SheetSprite({ sheet, scale, night, flip = false, offset = 0 }: Props) {
  const { w, h, frames, motion } = sheet;
  const loops = motion !== "cat" && motion !== "marvin";
  return (
    <span className="sheet" style={{ width: w * scale, height: h * scale, transform: flip ? "scaleX(-1)" : undefined }}>
      <span
        className={`sheet-strip ${motion ? `sheet-${motion}` : ""}`}
        style={{
          width: w * frames * scale,
          backgroundImage: imageOf(sheet, night),
          animationDelay: motion && `${-offset}s`,
          animationTimingFunction: motion && loops ? `steps(${frames})` : undefined,
        }}
      />
    </span>
  );
}
