import { motion } from "framer-motion";
import { bigCloud, longCloud, smallCloud, spark } from "../pixel-art/clouds";
import { PixelPicture } from "../pixel-art/PixelPicture";

const shapes = { big: bigCloud, long: longCloud, small: smallCloud };

interface CloudSpot {
  shape: keyof typeof shapes;
  /** Where the middle of the cloud is, in percent of the screen. */
  x: number;
  y: number;
  /** The way it leaves. */
  to: "left" | "right" | "up" | "down";
  flip?: boolean;
  /** Only for large screens; a phone is covered without it. */
  wide?: boolean;
}

/** The ones at the back first. They leave a little later than those in front. */
const back: CloudSpot[] = [
  { shape: "long", x: 14, y: 3, to: "up" },
  { shape: "big", x: 38, y: 1, to: "up", wide: true },
  { shape: "long", x: 62, y: 2, to: "up", flip: true },
  { shape: "big", x: 88, y: 4, to: "up", flip: true, wide: true },
  { shape: "big", x: 4, y: 33, to: "left" },
  { shape: "long", x: 97, y: 30, to: "right" },
  { shape: "long", x: 3, y: 66, to: "left", flip: true },
  { shape: "big", x: 97, y: 64, to: "right", flip: true },
  { shape: "big", x: 20, y: 95, to: "down" },
  { shape: "long", x: 45, y: 98, to: "down", flip: true, wide: true },
  { shape: "big", x: 74, y: 95, to: "down", flip: true },
];

const front: CloudSpot[] = [
  { shape: "big", x: 1, y: 8, to: "left" },
  { shape: "small", x: 50, y: 1, to: "up" },
  { shape: "small", x: 26, y: 0, to: "up", flip: true, wide: true },
  { shape: "small", x: 75, y: 0, to: "up", wide: true },
  { shape: "big", x: 100, y: 9, to: "right", flip: true },
  { shape: "small", x: 0, y: 50, to: "left" },
  { shape: "small", x: 100, y: 48, to: "right", flip: true },
  { shape: "long", x: 0, y: 84, to: "left" },
  { shape: "long", x: 100, y: 83, to: "right", flip: true },
  { shape: "small", x: 33, y: 100, to: "down" },
  { shape: "small", x: 64, y: 100, to: "down", flip: true },
  { shape: "big", x: 3, y: 100, to: "left", flip: true },
  { shape: "big", x: 97, y: 100, to: "right" },
];

const ways = {
  left: { x: "-60vw", y: "0vh" },
  right: { x: "60vw", y: "0vh" },
  up: { x: "0vw", y: "-48vh" },
  down: { x: "0vw", y: "48vh" },
};

/** Seconds until the last cloud is off the screen. */
export const PARTING = 1.3;
const STAGGER = 0.15;

interface Props {
  parting: boolean;
  /** Without movement the clouds only fade, together with everything else. */
  still: boolean;
}

export function Clouds({ parting, still }: Props) {
  const layer = (spots: CloudSpot[], isBack: boolean) =>
    spots.map(({ shape, x, y, to, flip, wide }, index) => (
      <motion.div
        key={`${isBack}-${index}`}
        className={`absolute ${wide ? "max-lg:hidden" : ""} ${isBack ? "cloud-back" : ""}`}
        style={{ left: `${x}%`, top: `${y}%` }}
        initial={{ x: "0vw", y: "0vh" }}
        animate={parting && !still ? ways[to] : { x: "0vw", y: "0vh" }}
        transition={{ duration: PARTING - STAGGER, delay: isBack ? STAGGER : 0, ease: [0.65, 0, 0.3, 1] }}
      >
        <motion.div
          animate={still ? undefined : { x: [0, index % 2 ? 12 : -12, 0], y: [0, index % 3 ? -7 : 7, 0] }}
          transition={{ duration: 6 + (index % 5) * 1.3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="-translate-1/2">
            <PixelPicture sprite={shapes[shape]} className={flip ? "-scale-x-100" : ""} />
          </div>
        </motion.div>
      </motion.div>
    ));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {layer(back, true)}
      {layer(front, false)}
    </div>
  );
}

const starSpots = [
  [9, 19], [24, 14], [41, 18], [59, 15], [78, 20], [91, 21], [17, 45], [86, 41], [13, 76], [30, 82], [70, 80], [88, 74],
] as const;

/** Night only. */
export function TwinklingStars() {
  return (
    <div aria-hidden className="world pointer-events-none absolute inset-0">
      {starSpots.map(([x, y], index) => (
        <div key={index} className="twinkle absolute" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-index * 1.1}s` }}>
          <div className={index % 3 ? "scale-50" : ""}>
            <PixelPicture sprite={spark} />
          </div>
        </div>
      ))}
    </div>
  );
}
