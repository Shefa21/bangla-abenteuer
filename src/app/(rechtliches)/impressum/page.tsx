import type { Metadata } from "next";
import { LegalSection, Operator } from "@/components/legal/LegalText";
import { appConfig } from "@/config/app";

export const metadata: Metadata = { title: `Impressum · ${appConfig.appName}` };

export default function ImpressumPage() {
  return (
    <>
      <h1 className="font-pixel text-lg leading-relaxed">Impressum</h1>
      <LegalSection title="Wer diese App macht">
        <Operator />
      </LegalSection>
      <LegalSection title="Über diese App">
        <p>{appConfig.appName} ist ein privates, kostenloses Projekt ohne Werbung.</p>
      </LegalSection>
    </>
  );
}
