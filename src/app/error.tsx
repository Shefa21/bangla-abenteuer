"use client";

export default function ErrorPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5">
      <div className="pixel-box flex flex-col gap-5 bg-paper p-6 text-center">
        <h1 className="font-pixel text-sm leading-relaxed">Hoppla!</h1>
        <p className="text-lg">Da ist etwas schiefgegangen. Dein Fortschritt ist noch da.</p>
        <button type="button" onClick={() => window.location.assign("/")} className="pixel-button bg-emerald text-white">
          Neu laden
        </button>
      </div>
    </main>
  );
}
