import { Grid, joinFrames } from "./grid";

/** How a sprite moves; the matching CSS lives in world.css. */
export type SheetMotion = "sway" | "cat" | "learner" | "walk" | "flap" | "ripple" | "wave" | "roll" | "talk";

export interface Sheet {
  w: number;
  h: number;
  frames: number;
  motion?: SheetMotion;
  /** All frames next to each other. */
  draw: (night: boolean) => Grid;
  /** Lights that flicker at night: centre and radius in sprite pixels. */
  lights?: [x: number, y: number, r: number][];
  /** The lights are on during the day, too. */
  litByDay?: boolean;
  /** Where smoke or steam rises. */
  steam?: [x: number, y: number];
  /** Has letters on it, so it is never mirrored. */
  upright?: boolean;
}

type SheetOptions = Pick<Sheet, "motion" | "lights" | "litByDay" | "steam" | "upright">;

/** A sprite with one picture. */
export function still(w: number, h: number, paint: (grid: Grid, night: boolean) => void, options: SheetOptions = {}): Sheet {
  return animated(w, h, 1, paint, options);
}

/** A sprite with several pictures, painted one by one. */
export function animated(
  w: number,
  h: number,
  frames: number,
  paint: (grid: Grid, night: boolean, frame: number) => void,
  options: SheetOptions = {},
): Sheet {
  const draw = (night: boolean) =>
    joinFrames(
      Array.from({ length: frames }, (_, frame) => {
        const grid = new Grid(w, h);
        paint(grid, night, frame);
        return grid;
      }),
    );
  return { w, h, frames, draw, ...options };
}

/** A tree whose crown moves by whole pixels while the trunk below `pivot` stands still. */
export function swaying(w: number, h: number, pivot: number, paint: (grid: Grid) => void): Sheet {
  const lean = [0, 1, 2, 1];
  return {
    w,
    h,
    frames: lean.length,
    motion: "sway",
    draw: () => {
      const tree = new Grid(w, h);
      paint(tree);
      return joinFrames(lean.map((by) => tree.shiftRows((y) => (y < pivot ? Math.round((by * (pivot - y)) / pivot) : 0))));
    },
  };
}
