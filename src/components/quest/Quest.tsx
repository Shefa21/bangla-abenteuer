"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { LEVELS_PER_CHAPTER, XP_PER_QUEST } from "@/data/course";
import type { VoiceMessage } from "@/data/types";
import { useToday } from "@/lib/date";
import { getAccess } from "@/lib/path";
import { finishQuest, useProgress, type Progress } from "@/lib/progress";
import { getMessage, getQuestAccess } from "@/lib/quest";
import { shuffle } from "@/lib/random";
import { useVoiceMessage } from "@/lib/use-voice-message";
import { RoundFrame } from "../lesson/RoundFrame";
import { Loading } from "../Loading";
import { Phonetic } from "../Phonetic";
import { PixelSprite } from "../pixel-art/PixelSprite";
import { phone } from "../pixel-art/sprites";
import { StreakSummary } from "../Streak";
import { MessagePlayer } from "./MessagePlayer";

/** /hoeren?etappe=3: the voice message after chapter 3. */
export function Quest() {
  const chapter = Number(useSearchParams().get("etappe"));
  const progress = useProgress();
  if (!progress) return <Loading />;
  const message = getMessage(chapter);
  if (!message || getQuestAccess(chapter, progress.stars, progress.quests) === "locked") {
    return (
      <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center px-5">
        <div className="pixel-box flex flex-col gap-5 bg-paper p-6 text-center">
          <h1 className="font-pixel text-sm leading-relaxed">Noch keine Nachricht</h1>
          <p className="text-lg">
            {message ? `Diese Sprachnachricht öffnet sich, sobald du Level ${chapter * LEVELS_PER_CHAPTER} geschafft hast.` : "Hier wartet noch keine Sprachnachricht auf dich."}
          </p>
          <Link href="/" className="pixel-button bg-emerald text-white">
            Zum Pfad
          </Link>
        </div>
      </main>
    );
  }
  return <Challenge key={chapter} message={message} progress={progress} />;
}

const answerButton = "pixel-box min-h-14 px-4 py-3 text-lg font-bold enabled:active:translate-1 enabled:active:shadow-none disabled:cursor-default";

function Challenge({ message, progress }: { message: VoiceMessage; progress: Progress }) {
  const player = useVoiceMessage(message);
  const [options] = useState(() => message.questions.map(({ answer, wrong }) => shuffle([answer, ...wrong], Math.random)));
  /** 0 is listening, then one step per question. */
  const [step, setStep] = useState(0);
  const [heard, setHeard] = useState(false);
  const [hint, setHint] = useState(false);
  /** Wrong answers to the current question. Everyone can try again. */
  const [missed, setMissed] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [result, setResult] = useState<{ earned: boolean } | null>(null);

  const silent = player.state === "unavailable";
  if (!heard && (player.state === "playing" || silent)) setHeard(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [result]);

  if (result) return <QuestResult message={message} earned={result.earned} progress={progress} player={player} />;

  const current = message.questions[step - 1];

  function next() {
    if (step < message.questions.length) {
      setStep(step + 1);
      setMissed([]);
      setSolved(false);
    } else setResult({ earned: finishQuest(message.chapter) });
  }

  const waiting = current ? !solved : !heard;
  return (
    <RoundFrame
      closeHref="/"
      closeLabel="Hör-Challenge verlassen"
      label={`Hör-Challenge · Kapitel ${message.chapter}`}
      done={step + Number(solved)}
      total={message.questions.length + 1}
      pageKey="quest"
      footer={
        <button type="button" onClick={next} disabled={waiting} className="pixel-button w-full bg-emerald text-white disabled:bg-stone disabled:text-muted">
          {!current ? (heard ? "Zu den Fragen" : "Erst anhören") : waiting ? "Wähle eine Antwort" : "Weiter"}
        </button>
      }
    >
      <div className="flex flex-col gap-5">
        <section className="flex items-center gap-4">
          <PixelSprite sprite={phone} size={42} />
          <div className="min-w-0">
            <p className="text-base font-bold text-muted">Sprachnachricht aus Bangladesch</p>
            <h1 className="text-2xl leading-tight font-black">{message.title}</h1>
          </div>
        </section>
        {!current && <p className="text-lg">{message.scene}</p>}

        <MessagePlayer message={message} player={player} />

        {silent && (
          <div role="status" className="flex flex-col gap-2 border-[3px] border-dashed border-ink bg-paper px-4 py-3">
            <p className="text-base font-bold">Dein Gerät hat gerade keine Bangla-Stimme. Lies die Nachricht einfach mit:</p>
            <p className="text-lg leading-relaxed">
              <Phonetic text={message.germanPhonetic} />
            </p>
          </div>
        )}

        {hint ? (
          <section aria-label="Tipp" className="flex flex-col gap-3 border-[3px] border-ink bg-[#fdf0c4] px-4 py-3">
            <p className="text-lg">{message.hint}</p>
            <ul className="flex flex-col gap-1.5 text-lg">
              {message.words.map((word) => (
                <li key={word.bangla}>
                  <Phonetic text={word.germanPhonetic} />
                  {` = ${word.german}`}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <button type="button" onClick={() => setHint(true)} className="flex min-h-11 items-center gap-2 self-start px-1 text-base font-bold underline underline-offset-4">
            <Lightbulb size={20} strokeWidth={2.5} aria-hidden />
            Tipp zeigen
          </button>
        )}

        {current && (
          <motion.section key={step} initial={{ x: 24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.2 }} className="flex flex-col gap-4">
            <h2 className="text-xl leading-tight font-black">{current.question}</h2>
            {options[step - 1]!.map((option) => {
              const right = option === current.answer;
              const wrong = missed.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  disabled={solved || wrong}
                  onClick={() => (right ? setSolved(true) : setMissed([...missed, option]))}
                  className={`${answerButton} ${solved && right ? "bg-emerald text-white" : wrong ? "bg-rose" : solved ? "bg-stone text-muted" : "bg-paper"}`}
                >
                  {option}
                </button>
              );
            })}
            <p role="status" className="min-h-7 text-center text-lg font-extrabold">
              {solved ? "Genau, gut hingehört!" : missed.length > 0 ? "Fast! Hör gern noch einmal rein." : ""}
            </p>
          </motion.section>
        )}
      </div>
    </RoundFrame>
  );
}

function QuestResult({ message, earned, progress, player }: { message: VoiceMessage; earned: boolean; progress: Progress; player: ReturnType<typeof useVoiceMessage> }) {
  const today = useToday();
  const nextLevel = message.chapter * LEVELS_PER_CHAPTER + 1;
  const goOn = getAccess(nextLevel, progress.stars) === "open";
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center gap-6 px-5 py-8">
      <section className="pixel-box flex flex-col items-center gap-5 bg-paper px-5 py-8 text-center">
        <motion.div initial={{ scale: 0.4, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.6 }}>
          <PixelSprite sprite={phone} size={70} />
        </motion.div>
        <h1 className="font-pixel text-lg leading-relaxed">Nachricht verstanden!</h1>
        {earned ? (
          <p className="border-[3px] border-ink bg-marigold px-3 py-2 font-pixel text-sm">{`+${XP_PER_QUEST} XP`}</p>
        ) : (
          <p className="text-lg">Schön, dass du noch einmal reingehört hast.</p>
        )}
        {today && <StreakSummary activeDays={progress.activeDays} today={today} />}
        {goOn && (
          <Link href={`/lektion?level=${nextLevel}`} className="pixel-button w-full bg-emerald text-white">
            Nächstes Level
          </Link>
        )}
        <Link href="/" className={`pixel-button w-full ${goOn ? "bg-paper" : "bg-emerald text-white"}`}>
          Zum Pfad
        </Link>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-black">Zum Mitlesen</h2>
        <MessagePlayer message={message} player={player} />
        <div className="pixel-box flex flex-col gap-4 bg-paper px-4 py-5">
          <p className="text-xl leading-relaxed font-semibold">
            <Phonetic text={message.germanPhonetic} />
          </p>
          {progress.showBangla && (
            <p lang="bn" className="font-bangla text-lg leading-relaxed text-muted">
              {message.bangla}
            </p>
          )}
          <p className="border-t-[3px] border-dashed border-stone pt-4 text-lg leading-relaxed">{message.german}</p>
        </div>
      </section>
    </main>
  );
}
