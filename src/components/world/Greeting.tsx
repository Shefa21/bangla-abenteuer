import { appConfig } from "@/config/app";

/** Floats in the sky above the mountains. The colours are in daylight.css. */
export function Greeting({ name }: { name: string }) {
  return (
    <div className="sky-title px-14 pt-7 pb-6 text-center">
      <h1 className="font-pixel text-base leading-relaxed wrap-anywhere lg:text-2xl">{name ? `Hallo, ${name}!` : "Hallo!"}</h1>
      <p className="mt-1 text-base font-semibold lg:text-xl">{appConfig.tagline}</p>
    </div>
  );
}
