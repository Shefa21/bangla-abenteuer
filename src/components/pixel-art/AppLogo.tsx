import { PixelSprite } from "./PixelSprite";
import { logo } from "./logo";

/** The logo of the app. Sharpest at multiples of 32 px. The name of the app always stands next to it, so it needs no text. */
export function AppLogo({ size = 96 }: { size?: number }) {
  return <PixelSprite sprite={logo} size={size} />;
}
