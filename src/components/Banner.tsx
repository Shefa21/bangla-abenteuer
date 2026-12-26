import { appConfig, personalText } from "@/config/app";
import { isAnniversary } from "@/lib/date";

export function Banner({ today }: { today: string }) {
  const special = isAnniversary(appConfig.anniversaryDate, today) ? personalText(appConfig.anniversaryMessage) : null;
  const note = special ?? personalText(appConfig.welcomeNote);
  return (
    <section className="p-4">
      <div className="pixel-box bg-rose px-4 py-4 text-center">
        <h1 className="font-pixel text-sm leading-relaxed">{appConfig.bannerTitle}</h1>
        <p className="mt-1 text-lg font-bold">{appConfig.bannerText}</p>
        {note && <p className="mt-3 border-t-[3px] border-dashed border-ink pt-3 text-base">{note}</p>}
      </div>
    </section>
  );
}
