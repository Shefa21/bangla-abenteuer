"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { showLegal } from "@/config/legal";
import { deleteAccount, signOut, useAccount } from "@/lib/account";
import { Choices } from "../Choices";
import { PixelDialog } from "../PixelDialog";
import { AccountForm } from "./AccountForm";

const savingTexts = {
  saving: "Wird gesichert …",
  saved: "Alles gesichert.",
  offline: "Kein Internet. Dein Fortschritt wird gesichert, sobald du wieder online bist.",
  failed: "Das Sichern klappt gerade nicht. Auf diesem Gerät ist alles da, wir versuchen es wieder.",
};

const kinds = { new: "Neues Konto", existing: "Anmelden" };

const underlined = "min-h-11 text-base font-bold underline underline-offset-4";

export function AccountPanel() {
  const account = useAccount();
  const [kind, setKind] = useState<keyof typeof kinds | null>(null);
  const [asking, setAsking] = useState<"signOut" | "delete" | null>(null);

  if (account.status !== "on") {
    return (
      <>
        <p className="text-base">
          {account.expired
            ? "Du bist nicht mehr angemeldet. Melde dich wieder an, damit alles gesichert wird."
            : "Mit einem Konto geht dein Fortschritt nicht verloren und ist auf allen deinen Geräten gleich."}
        </p>
        <Choices label="Konto" options={kinds} value={kind ?? (account.expired ? "existing" : "new")} onChange={setKind} />
        <AccountForm kind={kind ?? (account.expired ? "existing" : "new")} />
        <p className="text-sm text-muted">
          Wir speichern dann deine E-Mail-Adresse und alles, was du in der App einträgst und lernst, bei unserem Anbieter Supabase. Du kannst dein Konto jederzeit hier löschen.
          {showLegal && (
            <>
              {" "}
              Mehr steht unter{" "}
              <Link href="/datenschutz" className="font-bold underline underline-offset-4">
                Datenschutz
              </Link>
              .
            </>
          )}
        </p>
      </>
    );
  }

  return (
    <>
      <p className="text-base wrap-anywhere">
        Angemeldet als <strong>{account.email}</strong>
      </p>
      <p role="status" className="text-base">
        {savingTexts[account.saving]}
      </p>
      <button type="button" onClick={() => setAsking("signOut")} className="pixel-button bg-paper">
        Abmelden
      </button>
      <button type="button" onClick={() => setAsking("delete")} className={underlined}>
        Konto löschen
      </button>
      {asking === "signOut" && (
        <Confirm
          title="Abmelden?"
          text="Dein Fortschritt bleibt in deinem Konto und wird von diesem Gerät entfernt. Nach dem Anmelden ist alles wieder da."
          label="Abmelden"
          failed="Dein letzter Fortschritt ist noch nicht gesichert. Versuch es noch einmal, wenn du Internet hast."
          action={signOut}
          onClose={() => setAsking(null)}
        />
      )}
      {asking === "delete" && (
        <Confirm
          title="Konto löschen?"
          text="Dein Konto und alles darin wird für immer gelöscht. Auf diesem Gerät bleibt dein Fortschritt."
          label="Für immer löschen"
          failed="Das hat nicht geklappt. Versuch es noch einmal, wenn du Internet hast."
          action={deleteAccount}
          onClose={() => setAsking(null)}
        />
      )}
    </>
  );
}

interface ConfirmProps {
  title: string;
  text: string;
  label: string;
  failed: string;
  /** Resolves to false if it did not work. After success the whole panel changes. */
  action: (stillWanted: () => boolean) => Promise<boolean>;
  onClose: () => void;
}

function Confirm({ title, text, label, failed, action, onClose }: ConfirmProps) {
  const [step, setStep] = useState<"ask" | "busy" | "failed">("ask");
  const open = useRef(true);
  useEffect(() => {
    open.current = true;
    return () => void (open.current = false);
  }, []);
  return (
    <PixelDialog title={title} closeLabel="Abbrechen" onClose={onClose}>
      <p role={step === "failed" ? "alert" : undefined} className="text-lg">
        {step === "failed" ? failed : text}
      </p>
      <button
        type="button"
        disabled={step === "busy"}
        onClick={async () => {
          setStep("busy");
          if (!(await action(() => open.current).catch(() => false))) setStep("failed");
        }}
        className="pixel-button bg-rose disabled:bg-stone disabled:text-muted"
      >
        {step === "busy" ? "Einen Moment …" : label}
      </button>
    </PixelDialog>
  );
}
