"use client";

import { useState } from "react";
import { signIn, type SignInProblem } from "@/lib/account";

const MIN_PASSWORD = 8;

const problemTexts: Record<SignInProblem, string> = {
  invalid: "E-Mail oder Passwort stimmt nicht.",
  exists: "Zu dieser E-Mail-Adresse gibt es schon ein Konto. Wähle „Anmelden“.",
  weak: `Dieses Passwort ist zu kurz oder zu einfach. Nimm mindestens ${MIN_PASSWORD} Zeichen.`,
  email: "Diese E-Mail-Adresse stimmt nicht ganz. Schau bitte noch einmal.",
  tooMany: "Das waren viele Versuche. Warte kurz und probier es dann noch einmal.",
  offline: "Keine Verbindung. Probier es noch einmal, wenn du Internet hast.",
  failed: "Das hat gerade nicht geklappt. Probier es bitte später noch einmal.",
};

const field = "min-h-13 w-full border-[3px] border-ink bg-white px-3 text-lg";

/** Email and password, for a new account or one that is already there. */
export function AccountForm({ kind }: { kind: "new" | "existing" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<SignInProblem | null>(null);
  const isNew = kind === "new";

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (isNew && password.length < MIN_PASSWORD) return setProblem("weak");
        setBusy(true);
        setProblem(null);
        setProblem(await signIn(kind, email, password));
        setBusy(false);
      }}
      className="flex flex-col gap-4 text-left"
    >
      <label className="flex flex-col gap-2 text-base font-bold">
        E-Mail
        <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className={field} />
      </label>
      <div className="flex flex-col gap-2">
        <label className="flex flex-col gap-2 text-base font-bold">
          Passwort
          <input
            type={visible ? "text" : "password"}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={isNew ? "new-password" : "current-password"}
            autoCapitalize="none"
            spellCheck={false}
            className={field}
          />
        </label>
        <label className="flex min-h-11 items-center gap-3 text-base">
          <input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} className="size-5 accent-emerald" />
          Passwort anzeigen
        </label>
      </div>
      {isNew && <p className="text-base">{`Mindestens ${MIN_PASSWORD} Zeichen. Merk es dir gut: Zurücksetzen können wir es noch nicht.`}</p>}
      {problem && (
        <p role="alert" className="border-[3px] border-dashed border-ink bg-parchment px-3 py-2 text-base">
          {problemTexts[problem]}
        </p>
      )}
      <button type="submit" disabled={busy} className="pixel-button bg-emerald text-white disabled:bg-stone disabled:text-muted">
        {busy ? "Einen Moment …" : isNew ? "Konto erstellen" : "Anmelden"}
      </button>
    </form>
  );
}
