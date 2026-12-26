import Link from "next/link";
import { showLegal } from "@/config/legal";

const linkClass = "flex min-h-11 items-center px-2 underline underline-offset-4";

export function LegalLinks() {
  if (!showLegal) return null;
  return (
    <nav aria-label="Rechtliches" className="flex justify-center gap-4 text-base text-muted">
      <Link href="/datenschutz" className={linkClass}>
        Datenschutz
      </Link>
      <Link href="/impressum" className={linkClass}>
        Impressum
      </Link>
    </nav>
  );
}
