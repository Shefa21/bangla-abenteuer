import { logo, logoPaths } from "./logo";

const paths = logoPaths(logo);

/** The logo of the app. Sharpest at multiples of 64 px. The name of the app always stands next to it, so it needs no text. */
export function AppLogo({ size = 128 }: { size?: number }) {
  return (
    <svg aria-hidden className="pixel-art block shrink-0" width={size} height={size} viewBox={`0 0 ${logo.w} ${logo.h}`}>
      {paths.map(({ fill, d }) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </svg>
  );
}
