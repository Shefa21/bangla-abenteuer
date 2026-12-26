const texts = {
  cancelled: "Du hast die Anmeldung abgebrochen. Dein Fortschritt hier ist unverändert.",
  failed: "Die Anmeldung hat gerade nicht geklappt. Versuch es bitte noch einmal.",
  expired: "Du bist nicht mehr angemeldet. Melde dich wieder an, damit alles gesichert wird.",
};

export function SignInProblem({ problem }: { problem: keyof typeof texts }) {
  return (
    <p role="status" className="border-[3px] border-dashed border-ink bg-parchment px-3 py-2 text-base">
      {texts[problem]}
    </p>
  );
}
