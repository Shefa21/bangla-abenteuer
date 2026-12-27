"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { VoiceMessage } from "@/data/types";
import { prepareVoices, readAloud, recordingOf, stopAudio } from "./audio";
import { wordsOf } from "./text";

/** "Langsamer". The pitch of the voice stays the same. */
const SLOW = 0.75;
/** Seconds per word at a natural pace, for the progress of a device voice. */
const PER_WORD = 0.48;

export interface VoicePlayer {
  state: "idle" | "loading" | "playing" | "unavailable";
  /** 0-1 */
  progress: number;
  /** Seconds, once they are known. */
  duration: number | null;
  slow: boolean;
  toggle: () => void;
  setSlow: (slow: boolean) => void;
}

/** Plays the recording of a voice message. While there is none, or it cannot be loaded, the device reads the text. */
export function useVoiceMessage(message: VoiceMessage): VoicePlayer {
  const [state, setState] = useState<VoicePlayer["state"]>("idle");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState<number | null>(null);
  const [slow, setSlowState] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  /** Goes up with every start and stop, so older ones know they were replaced. */
  const turn = useRef(0);
  const url = recordingOf(message);

  useEffect(() => {
    prepareVoices();
    if (!url) return;
    const element = new Audio();
    element.preload = "metadata";
    element.onloadedmetadata = () => setDuration(Number.isFinite(element.duration) ? element.duration : null);
    element.src = url;
    audio.current = element;
    return () => {
      element.pause();
      element.removeAttribute("src");
      audio.current = null;
    };
  }, [url]);

  useEffect(
    () => () => {
      turn.current++;
      stopAudio();
    },
    [],
  );

  // Moves the progress while something is playing.
  useEffect(() => {
    if (state !== "playing") return;
    const element = audio.current;
    const started = performance.now();
    const expected = (wordsOf(message.bangla).length * PER_WORD * 1000) / (slow ? SLOW : 1);
    const timer = window.setInterval(() => {
      const playing = element && !element.paused && element.duration;
      setProgress(playing ? element.currentTime / element.duration : Math.min(0.97, (performance.now() - started) / expected));
    }, 100);
    return () => window.clearInterval(timer);
  }, [state, slow, message]);

  const stop = useCallback(() => {
    turn.current++;
    stopAudio();
    setState("idle");
    // A recording goes on where it was stopped, a device voice starts again.
    if (audio.current && !audio.current.paused) audio.current.pause();
    else setProgress(0);
  }, []);

  const start = useCallback(
    async (slowly: boolean) => {
      const mine = ++turn.current;
      const current = () => turn.current === mine;
      const finish = () => {
        if (!current()) return;
        setState("idle");
        setProgress(0);
      };
      stopAudio();
      setState("loading");
      const element = audio.current;
      if (element) {
        try {
          element.onended = finish;
          element.playbackRate = slowly ? SLOW : 1;
          await element.play();
          if (current()) setState("playing");
          return;
        } catch {
          // Offline, for example. The device can still read it.
          if (!current()) return;
        }
      }
      setProgress(0);
      const heard = await readAloud(message.bangla, slowly ? SLOW : 1, finish);
      if (!current()) return;
      setState(heard ? "playing" : "unavailable");
    },
    [message],
  );

  const busy = state === "playing" || state === "loading";
  return {
    state,
    progress,
    duration,
    slow,
    toggle: () => (busy ? stop() : void start(slow)),
    setSlow: (next) => {
      setSlowState(next);
      const element = audio.current;
      if (element) {
        element.playbackRate = next ? SLOW : 1;
        // A recording goes on at the new speed, a device voice has to start again.
        if (!element.paused) return;
      }
      if (busy) void start(next);
    },
  };
}
