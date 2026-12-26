import type { Color } from "../grid";
import type { Sheet } from "../sheet";

/** A small pattern that is scattered over the ground. */
export interface Motif {
  /** How often it appears compared to the others. */
  weight: number;
  rows: string[];
  colors: Record<string, Color>;
}

export interface GroundStyle {
  /** Light to dark. */
  tones: Color[];
  motifs: Motif[];
  /** Colours of loose specks that gather in patches, such as petals. */
  drift?: Color[];
  /**
   * Floors and paths: the colour at a spot of the map, or 0 where the plain
   * ground with its motifs shows.
   */
  floor?: (x: number, y: number) => Color;
  /** Where there is water. Only props with `water` stand there. */
  water?: (x: number, y: number) => boolean;
}

export interface Prop {
  /** Name in `sprites`, or "cat". */
  sprite: string;
  /** Bottom centre in art pixels, relative to the middle of the group. */
  x: number;
  y: number;
  /** Left out where there is no room. The others are required. */
  optional?: boolean;
  /** Goes with the prop before it, such as a speech bubble: left out when that one is missing, and drawn in front. */
  attached?: boolean;
  /** Drives back and forth over this many art pixels; the whole way is kept free. */
  drive?: number;
  /** Floats: needs water below. */
  water?: boolean;
}

/** Things that stand together, for example a bench, a lantern and flowers. */
export interface Cluster {
  props: Prop[];
  /** At most once per chapter. */
  once?: boolean;
}

export interface BiomeArt {
  sprites: Record<string, Sheet>;
  ground: GroundStyle;
  /** The large scenes, one per chapter in turn; the first prop is the main building. */
  landmarks: Cluster[];
  /** Larger groups that fill most of the chapter. */
  clusters: Cluster[];
  /** Small ones for the gaps that are left. */
  fillers: Cluster[];
  /** Blossoms fall through the air. */
  petals?: boolean;
}
