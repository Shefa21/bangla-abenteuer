import Link from "next/link";
import { notFound } from "next/navigation";
import { showLegal } from "@/config/legal";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  if (!showLegal) notFound();
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col gap-6 px-4 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))]">
      {children}
      {/* Without a name yet, Optionen leads on to the welcome screen. */}
      <Link href="/optionen" className="pixel-button bg-emerald text-white">
        Zurück
      </Link>
    </main>
  );
}
