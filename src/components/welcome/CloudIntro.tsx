"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { appConfig } from "@/config/app";
import { useAccount } from "@/lib/account";
import { playStartChime } from "@/lib/chime";
import { isOfferDue } from "@/lib/install";
import { useNight } from "@/lib/use-night";
import { AccountForm } from "../account/AccountForm";
import { InstallStep } from "../install/InstallOffer";
import { LegalLinks } from "../legal/LegalLinks";
import { NameForm } from "../NameForm";
import { AppLogo } from "../pixel-art/AppLogo";
import { PixelDialog } from "../PixelDialog";
import { Clouds, PARTING, TwinklingStars } from "./Clouds";

const FADE = 0.35;

interface Props {
  /** The name is saved: the clouds open. */
  leaving: boolean;
  onGone: () => void;
}

/** Clouds over the map with the question for the name. They part when the learner starts. */
export function CloudIntro({ leaving, onGone }: Props) {
  const night = useNight();
  const still = useReducedMotion() ?? false;
  const [muted, setMuted] = useState(false);
  const account = useAccount();
  const [signingIn, setSigningIn] = useState(false);
  const [offering, setOffering] = useState(isOfferDue);
  // Just signed in: the name arrives with the progress.
  const waiting = !leaving && account.status === "on" && account.saving === "saving";

  useEffect(() => {
    if (!leaving) return;
    // A timer also runs out when the tab is in the background, so nothing can block the map for good.
    const timer = window.setTimeout(onGone, (still ? FADE : PARTING) * 1000 + 50);
    return () => window.clearTimeout(timer);
  }, [leaving, still, onGone]);

  return (
    <motion.div
      role="dialog"
      aria-labelledby="welcome-title"
      className={`fixed inset-0 z-50 overflow-hidden ${leaving ? "pointer-events-none" : ""}`}
      animate={{ opacity: leaving && still ? 0 : 1 }}
      transition={{ duration: FADE }}
    >
      <motion.div
        className="absolute inset-0 bg-(--veil) backdrop-blur-[3px]"
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: still ? FADE : 0.9 }}
      >
        {night && <TwinklingStars />}
      </motion.div>
      <Clouds parting={leaving} still={still} />

      {/* One pixel taller than the screen: it catches all scrolling, so the map below stays in place. */}
      <div className="absolute inset-0 overflow-y-auto overscroll-contain [scrollbar-width:none]">
        <div className="mx-auto flex min-h-[calc(100%+1px)] max-w-[480px] flex-col justify-center px-5 py-8">
          <motion.section
            className="pixel-box relative flex flex-col gap-5 bg-paper px-5 py-8 text-center"
            animate={leaving && !still ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
            transition={{ duration: FADE, ease: "easeIn" }}
          >
            <button
              type="button"
              onClick={() => setMuted(!muted)}
              aria-pressed={!muted}
              aria-label="Startklang"
              className="absolute top-1 right-1 grid size-11 place-items-center text-muted"
            >
              {muted ? <VolumeX size={22} aria-hidden /> : <Volume2 size={22} aria-hidden />}
            </button>
            <div className="flex flex-col items-center gap-3">
              <AppLogo size={96} />
              <p className="px-8 font-pixel text-xs leading-relaxed text-terracotta">{appConfig.appName}</p>
            </div>
            <h1 id="welcome-title" className="text-3xl leading-tight font-black text-balance">
              Schön, dass du da bist!
            </h1>
            {waiting ? (
              <p role="status" className="py-10 text-lg">
                Einen Moment, dein Konto wird geöffnet …
              </p>
            ) : offering ? (
              <InstallStep onDone={() => setOffering(false)} />
            ) : (
              <>
                <p className="text-lg text-balance">Wie heißt du? Mit deinem Namen stellst du dich hier bald auf Bangla vor.</p>
                <NameForm
                  label="Los geht’s!"
                  inviting
                  onSaved={() => {
                    if (!muted) playStartChime();
                  }}
                />
                <p className="text-base text-muted">Ohne Konto bleibt dein Name auf diesem Gerät.</p>
                {account.status === "off" && (
                  <button type="button" onClick={() => setSigningIn(true)} className="min-h-11 px-3 text-base font-bold underline underline-offset-4">
                    Ich habe schon ein Konto
                  </button>
                )}
                <LegalLinks />
              </>
            )}
          </motion.section>
          {signingIn && account.status === "off" && (
            <PixelDialog title="Willkommen zurück!" closeLabel="Abbrechen" onClose={() => setSigningIn(false)}>
              <AccountForm kind="existing" />
            </PixelDialog>
          )}
        </div>
      </div>
    </motion.div>
  );
}
