import Link from "next/link";

const linkClass = "flex min-h-11 items-center px-2 underline underline-offset-4";

export function LegalLinks() {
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
