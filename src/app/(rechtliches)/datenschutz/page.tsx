import type { Metadata } from "next";
import { LegalLink, LegalList, LegalSection, Operator, Representative } from "@/components/legal/LegalText";
import { appConfig } from "@/config/app";
import { legalConfig } from "@/config/legal";
import { hasMessages } from "@/lib/quest";

export const metadata: Metadata = { title: `Datenschutz · ${appConfig.appName}` };

/** Describes what the app really does. Whoever changes what is stored or sent also changes this page. */
export default function DatenschutzPage() {
  return (
    <>
      <h1 className="font-pixel text-lg leading-relaxed">Datenschutz</h1>

      <LegalSection title="Kurz gesagt">
        <LegalList>
          <li>Ohne Konto bleibt alles, was du lernst und einträgst, auf deinem Gerät.</li>
          <li>Mit einem Konto wird es zusätzlich in einer Datenbank in Irland gespeichert. Das ist freiwillig.</li>
          <li>Es gibt keine Werbung, keine Cookies und keine Auswertung deines Verhaltens.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Verantwortlich">
        <Operator />
      </LegalSection>

      <LegalSection title="Vertretung in der EU">
        <p>Ich lebe außerhalb der EU. An diese Stelle kannst du dich in der EU auch wenden (Art. 27 DSGVO):</p>
        <Representative />
      </LegalSection>

      <LegalSection title="Wenn du die App öffnest">
        <p>
          Die App liegt auf Servern von Vercel (Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA). Damit sie bei dir ankommt, verarbeitet Vercel technische Daten: deine
          IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und Angaben zu Browser und Gerät. Das ist nötig, um die App auszuliefern und vor Angriffen zu schützen.
        </p>
        <p>
          Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren App, die funktioniert (Art. 6 Abs. 1 lit. f DSGVO). Ich selbst sehe Protokolle dazu nur kurz und nutze sie nur, um
          Fehler zu finden. Wie lange Vercel technische Daten aufbewahrt, steht in der <LegalLink href="https://vercel.com/legal/privacy-notice">Datenschutzerklärung von Vercel</LegalLink>.
        </p>
        <p>
          Dabei können Daten in die USA gelangen. Vercel ist nach eigenen Angaben nach dem EU-US Data Privacy Framework zertifiziert. Für zertifizierte Unternehmen hat die EU-Kommission ein
          angemessenes Schutzniveau festgestellt (Art. 45 DSGVO).
        </p>
      </LegalSection>

      <LegalSection title="Was auf deinem Gerät bleibt">
        <p>Die App merkt sich im Speicher deines Browsers (Local Storage):</p>
        <LegalList>
          <li>deinen Namen</li>
          <li>deine Sterne, {hasMessages() && "welche Hör-Challenges du geschafft hast, "}die Tage, an denen du gelernt hast, und wann welches Wort wieder dran ist</li>
          <li>gemerkte Wörter und deine Notizen</li>
          <li>deine Einstellungen</li>
          <li>mit einem Konto auch deine E-Mail-Adresse und deine Anmeldung</li>
        </LegalList>
        <p>
          Ohne diesen Speicher könnte die App deinen Fortschritt nicht behalten. Er ist also für die Funktion nötig, die du nutzen möchtest, und braucht keine Einwilligung (§&nbsp;25 Abs. 2 Nr. 2
          TDDDG). Du kannst ihn jederzeit in deinem Browser löschen.
        </p>
        <p>Außerdem legt der Browser eine Kopie der App auf deinem Gerät ab, damit sie auch ohne Internet funktioniert. In dieser Kopie steht nichts über dich.</p>
      </LegalSection>

      <LegalSection title="Wenn du ein Konto anlegst">
        <p>Dann wird zusätzlich gespeichert:</p>
        <LegalList>
          <li>deine E-Mail-Adresse</li>
          <li>dein Passwort, aber nur verschlüsselt als sogenannter Hash. Niemand kann es dort lesen.</li>
          <li>alles, was oben unter „Was auf deinem Gerät bleibt“ steht</li>
          <li>wann du dich angemeldet hast, mit IP-Adresse und Angaben zum Browser</li>
        </LegalList>
        <p>
          So geht dein Fortschritt nicht verloren und ist auf allen deinen Geräten gleich. Rechtsgrundlage ist die Nutzung des Kontos, das du angelegt hast (Art. 6 Abs. 1 lit. b DSGVO). Ohne
          E-Mail-Adresse und Passwort gibt es kein Konto, die App kannst du aber trotzdem ganz nutzen.
        </p>
        <p>
          Die Datenbank betreibt Supabase (Supabase Pte. Ltd., Singapur) in meinem Auftrag. Sie steht in Irland. Falls Supabase Daten außerhalb der EU verarbeitet, gelten dafür die
          Standardvertragsklauseln der EU-Kommission (Art. 46 DSGVO). Mehr dazu steht im{" "}
          <LegalLink href="https://supabase.com/legal/customer-resources/data-processing-addendum">Vertrag zur Auftragsverarbeitung</LegalLink>.
        </p>
        <p>
          Andere Lernende können deine Daten nicht sehen. Schreib trotzdem nichts in deine Notizen, was geheim bleiben muss, zum Beispiel Passwörter: Weil ich die Datenbank verwalte, könnte ich
          technisch darauf zugreifen.
        </p>
        <p>
          Das mache ich nur, wenn es nötig ist, zum Beispiel um einen Fehler zu beheben, und dann von Bangladesch aus. Für Bangladesch hat die EU-Kommission kein angemessenes Schutzniveau
          festgestellt. Für mich gilt bei deinen Daten trotzdem die DSGVO, mit allen Rechten, die unten stehen.
        </p>
      </LegalSection>

      <LegalSection title="Wann deine Daten gelöscht werden">
        <p>
          Dein Konto bleibt, bis du es löschst. Das geht jederzeit selbst: <strong>Optionen → Dein Konto → Konto löschen</strong>. Dann werden dein Konto und dein gespeicherter Fortschritt sofort
          aus der Datenbank entfernt. In Sicherungskopien und technischen Protokollen von Supabase können einzelne Angaben noch eine Zeit lang stehen, bis sie dort regelmäßig gelöscht werden.
        </p>
        <p>Auf deinem Gerät bleibt der Fortschritt, bis du ihn in deinem Browser löschst.</p>
      </LegalSection>

      <LegalSection title="Wenn du dir etwas anhörst">
        <p>
          Die meisten Wörter und Sätze spielt die App als Aufnahme ab, die in der App selbst liegt. Nur wo es keine Aufnahme gibt, nutzt sie eine Stimme deines Browsers oder Geräts.
          Einige Browser schicken den Text dafür an ihren Hersteller, zum Beispiel Microsoft oder Google. Es geht nur um das Wort oder den Satz, den du antippst. Manchmal steht darin der Name, den du eingegeben hast. Das passiert erst, wenn du etwas abspielst. Darauf, was dein Browser dabei macht,
          habe ich keinen Einfluss.
        </p>
        <p>Rechtsgrundlage ist mein berechtigtes Interesse daran, dass du die Aussprache hören kannst (Art. 6 Abs. 1 lit. f DSGVO).</p>
      </LegalSection>

      <LegalSection title="Wenn du nachsprichst">
        <p>
          Bei „Sprich nach!“ nimmt die App deine Stimme mit dem Mikrofon auf, aber nur, wenn du auf „Aufnehmen“ tippst und dein Browser die Erlaubnis dafür hat. Die Aufnahme bleibt im
          Arbeitsspeicher deines Geräts, damit du sie mit der App vergleichen kannst. Sie wird nicht gespeichert, nicht übertragen und ist weg, sobald die Übung vorbei ist.
        </p>
      </LegalSection>

      <LegalSection title="Wenn du mir schreibst">
        <p>
          Dann nutze ich deine E-Mail-Adresse und deine Nachricht nur, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO), und lösche beides, wenn deine Frage geklärt ist und ich es nicht aus
          rechtlichen Gründen aufbewahren muss.
        </p>
      </LegalSection>

      <LegalSection title="Deine Rechte">
        <p>Du kannst jederzeit</p>
        <LegalList>
          <li>erfahren, welche Daten über dich gespeichert sind (Art. 15 DSGVO)</li>
          <li>falsche Daten berichtigen lassen (Art. 16 DSGVO)</li>
          <li>deine Daten löschen oder ihre Verarbeitung einschränken lassen (Art. 17 und 18 DSGVO)</li>
          <li>deine Daten zum Mitnehmen bekommen (Art. 20 DSGVO), auch selbst über „Sichern“ in den Optionen</li>
        </LegalList>
        <p>
          <strong>Widerspruch:</strong> Wenn ich Daten wegen eines berechtigten Interesses verarbeite, kannst du dem aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit
          widersprechen (Art. 21 DSGVO).
        </p>
        <p>
          Schreib mir dafür einfach eine E-Mail. Du kannst dich auch bei einer Datenschutzbehörde beschweren (Art. 77 DSGVO), zum Beispiel bei der Behörde dort, wo du wohnst. In Deutschland findest
          du sie beim <LegalLink href="https://www.bfdi.bund.de/DE/Service/Anschriften/anschriften_table.html">Bundesbeauftragten für den Datenschutz</LegalLink>.
        </p>
        <p>Es gibt keine automatisierten Entscheidungen über dich und kein Profiling.</p>
      </LegalSection>

      <p className="text-base text-muted">{`Stand: ${legalConfig.updated}`}</p>
    </>
  );
}
