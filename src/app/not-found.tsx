import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5">
      <div className="pixel-box flex flex-col gap-5 bg-paper p-6 text-center">
        <h1 className="font-pixel text-sm leading-relaxed">Falsch abgebogen</h1>
        <p className="text-lg">Diese Seite gibt es nicht. Zurück geht es hier entlang.</p>
        <Link href="/" className="pixel-button bg-emerald text-white">
          Zum Pfad
        </Link>
      </div>
    </main>
  );
}
