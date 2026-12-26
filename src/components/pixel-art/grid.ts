/**
 * A small drawing surface for pixel art. It knows nothing about the browser,
 * so sprites and ground can be drawn (and tested) anywhere.
 *
 * A colour is a number: 0xRRGGBB, plus an opacity of 0-15 in bits 24-27 and a
 * flag for things that glow by themselves and must not get darker at night.
 */
export type Color = number;

const GLOW = 1 << 28;

export function color(hex: string, opacity = 15): Color {
  return parseInt(hex.slice(1), 16) | (opacity << 24);
}

export function glow(hex: string, opacity = 15): Color {
  return color(hex, opacity) | GLOW;
}

/** Several tones of one colour, light to dark: ramp("#fff #ccc #999"). */
export function ramp(hexes: string): Color[] {
  return hexes.split(" ").map((hex) => color(hex));
}

const INK = color("#2b211e");
export const SHADOW = color("#2b211e", 4);

function mix(a: Color, b: Color, amount: number): Color {
  const channel = (shift: number) =>
    Math.round(((a >> shift) & 255) * (1 - amount) + ((b >> shift) & 255) * amount) << shift;
  return channel(16) | channel(8) | channel(0) | (a & ~0xffffff);
}

export function darker(value: Color, amount: number): Color {
  return mix(value, INK, amount);
}

/** Repeatable noise in 0-1 for a pixel. */
export function hash(x: number, y: number, seed = 0): number {
  let h = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ Math.imul(seed + 1, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth noise in 0-1 whose blotches are about `cell` pixels wide. */
export function smoothNoise(x: number, y: number, cell: number, seed = 0): number {
  const cx = Math.floor(x / cell);
  const cy = Math.floor(y / cell);
  const fx = x / cell - cx;
  const fy = y / cell - cy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const top = hash(cx, cy, seed) * (1 - sx) + hash(cx + 1, cy, seed) * sx;
  const bottom = hash(cx, cy + 1, seed) * (1 - sx) + hash(cx + 1, cy + 1, seed) * sx;
  return top * (1 - sy) + bottom * sy;
}

type Fill = Color | ((x: number, y: number) => Color);

export class Grid {
  readonly w: number;
  readonly h: number;
  readonly pixels: Int32Array;

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.pixels = new Int32Array(w * h);
  }

  /** One string per row; "." and characters without a colour stay transparent. */
  static fromRows(rows: string[], palette: Record<string, Color>): Grid {
    return new Grid(Math.max(...rows.map((row) => row.length)), rows.length).rows(0, 0, rows, palette);
  }

  get(x: number, y: number): Color {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.pixels[y * this.w + x]! : 0;
  }

  set(x: number, y: number, fill: Fill): this {
    const px = Math.round(x);
    const py = Math.round(y);
    if (px < 0 || py < 0 || px >= this.w || py >= this.h) return this;
    const value = typeof fill === "function" ? fill(px, py) : fill;
    if (value) this.pixels[py * this.w + px] = value;
    return this;
  }

  rows(x: number, y: number, rows: string[], palette: Record<string, Color>): this {
    rows.forEach((row, dy) => [...row].forEach((key, dx) => this.set(x + dx, y + dy, palette[key] ?? 0)));
    return this;
  }

  rect(x: number, y: number, w: number, h: number, fill: Fill): this {
    for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) this.set(x + dx, y + dy, fill);
    return this;
  }

  ellipse(cx: number, cy: number, rx: number, ry: number, fill: Fill): this {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) this.set(x, y, fill);
      }
    }
    return this;
  }

  line(x0: number, y0: number, x1: number, y1: number, fill: Fill, thickness = 1): this {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = y0 + ((y1 - y0) * i) / steps;
      this.rect(Math.round(x), Math.round(y), thickness, 1, fill);
    }
    return this;
  }

  polygon(points: [number, number][], fill: Fill): this {
    for (let y = 0; y < this.h; y++) {
      const crossings: number[] = [];
      points.forEach(([x0, y0], i) => {
        const [x1, y1] = points[(i + 1) % points.length]!;
        const middle = y + 0.5;
        if (y0 <= middle !== y1 <= middle) crossings.push(x0 + ((middle - y0) * (x1 - x0)) / (y1 - y0));
      });
      crossings.sort((a, b) => a - b);
      for (let i = 0; i + 1 < crossings.length; i += 2) {
        for (let x = Math.ceil(crossings[i]! - 0.5); x < crossings[i + 1]! - 0.5; x++) this.set(x, y, fill);
      }
    }
    return this;
  }

  stamp(other: Grid, x: number, y: number): this {
    for (let dy = 0; dy < other.h; dy++) for (let dx = 0; dx < other.w; dx++) this.set(x + dx, y + dy, other.get(dx, dy));
    return this;
  }

  /** A leafy ball, lit from the top left, in tones from light to dark. */
  puff(cx: number, cy: number, r: number, tones: Color[], seed = 0, squash = 0.88): this {
    for (let y = Math.floor(cy - r); y <= cy + r; y++) {
      for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const dx = (x - cx) / r;
        const dy = (y - cy) / (r * squash);
        // Leaves come in pairs of pixels, which looks less like noise.
        const leaf = hash(x >> 1, y, seed) - 0.5;
        if (dx * dx + dy * dy > 1 + leaf * 0.35) continue;
        const light = -dx * 0.55 - dy * 0.8 + leaf * 0.5;
        this.set(x, y, tones[light > 0.6 ? 0 : light > 0.05 ? 1 : light > -0.5 ? 2 : 3]!);
      }
    }
    return this;
  }

  /** A dark contour in a deeper shade of whatever it surrounds. */
  outline(amount = 0.62): this {
    const before = this.pixels.slice();
    const solid = (x: number, y: number) => {
      const value = x >= 0 && y >= 0 && x < this.w && y < this.h ? before[y * this.w + x]! : 0;
      return ((value >> 24) & 15) === 15 ? value : 0;
    };
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (solid(x, y)) continue;
        const neighbour = solid(x, y + 1) || solid(x + 1, y) || solid(x - 1, y) || solid(x, y - 1);
        if (neighbour) this.pixels[y * this.w + x] = darker(neighbour, amount) & ~GLOW;
      }
    }
    return this;
  }

  /** Puts a soft shadow behind everything drawn so far. */
  shadow(cx: number, cy: number, rx: number, ry: number): this {
    return this.ellipse(cx, cy, rx, ry, (x, y) => (this.get(x, y) ? 0 : SHADOW));
  }

  /** Moves whole rows sideways, for swaying trees. */
  shiftRows(offset: (y: number) => number): Grid {
    const result = new Grid(this.w, this.h);
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) result.set(x + offset(y), y, this.get(x, y));
    return result;
  }
}

/** Puts animation frames next to each other. */
export function joinFrames(frames: Grid[]): Grid {
  const first = frames[0]!;
  const sheet = new Grid(first.w * frames.length, first.h);
  frames.forEach((frame, i) => sheet.stamp(frame, i * first.w, 0));
  return sheet;
}

/** The finished picture as RGBA bytes, with some colours swapped; at night everything turns moonlit blue. */
export function toRgba(grid: Grid, night: boolean, swap?: ReadonlyMap<Color, Color>): Uint8ClampedArray<ArrayBuffer> {
  const data = new Uint8ClampedArray(grid.pixels.length * 4);
  grid.pixels.forEach((drawn, i) => {
    if (!drawn) return;
    const value = swap?.get(drawn) ?? drawn;
    const dark = night && !(value & GLOW);
    const r = (value >> 16) & 255;
    const g = (value >> 8) & 255;
    const b = value & 255;
    data[i * 4] = dark ? r * 0.36 + 8 : r;
    data[i * 4 + 1] = dark ? g * 0.41 + 14 : g;
    data[i * 4 + 2] = dark ? b * 0.46 + 52 : b;
    data[i * 4 + 3] = ((value >> 24) & 15) * 17;
  });
  return data;
}
