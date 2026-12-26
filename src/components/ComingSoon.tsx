import { PixelSprite } from "./pixel-art/PixelSprite";
import { heart } from "./pixel-art/sprites";

export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <section className="px-5 py-10">
      <div className="pixel-box flex flex-col items-center gap-5 bg-paper px-5 py-10 text-center">
        <PixelSprite sprite={heart} size={56} />
        <h1 className="font-pixel text-lg">{title}</h1>
        <p className="bg-marigold px-3 py-2 font-pixel text-sm">Kommt bald</p>
        <p className="text-lg">{text}</p>
      </div>
    </section>
  );
}
