import type { ReactNode } from "react";
import { legalConfig } from "@/config/legal";

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pixel-box flex flex-col gap-3 bg-paper px-4 py-5 text-base wrap-anywhere">
      <h2 className="font-pixel text-sm leading-relaxed hyphens-auto">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="flex list-disc flex-col gap-2 pl-5">{children}</ul>;
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="font-bold underline underline-offset-4">
      {children}
    </a>
  );
}

/** Whom learners and authorities in the EU can turn to. */
export function Representative() {
  const { representative } = legalConfig;
  if (representative.length === 0) {
    return (
      <p>
        <Missing>Vertretung in der EU</Missing>
      </p>
    );
  }
  return <address className="whitespace-pre-line not-italic">{representative.join("\n")}</address>;
}

/** Name and address of the person who runs the app. Whatever is still missing stands out. */
export function Operator() {
  const { name, street, city, country, email } = legalConfig;
  return (
    <>
      <address className="not-italic">
        {name || <Missing>Vor- und Nachname</Missing>}
        <br />
        {street || <Missing>Straße und Hausnummer</Missing>}
        <br />
        {city || <Missing>PLZ und Ort</Missing>}
        <br />
        {country || <Missing>Land</Missing>}
      </address>
      <p>E-Mail: {email ? <LegalLink href={`mailto:${email}`}>{email}</LegalLink> : <Missing>E-Mail-Adresse</Missing>}</p>
    </>
  );
}

function Missing({ children }: { children: ReactNode }) {
  return <mark className="bg-marigold px-1">[{children} fehlt noch]</mark>;
}
