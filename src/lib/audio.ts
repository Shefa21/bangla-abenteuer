import manifest from "@/generated/audio-manifest.json";
import type { Spoken } from "@/data/types";
import { getPlayer, isSlowSpeech } from "./progress";

const recordings: Record<string, string> = manifest;

/** What the learner says can also be recorded in a man's voice ("l01-d2@m"), for the player in the T-shirt. */
export const MALE = "@m";

/** The address of a recording, or null while there is none. */
export function recordingOf(item: Spoken): string | null {
  const learner = "speaker" in item && item.speaker === "learner";
  return (learner && getPlayer() === "shirt" ? recordings[item.id + MALE] : undefined) ?? recordings[item.id] ?? null;
}

/** Every new playback gets its own number, so older ones know they were replaced. */
let playback = 0;
let recording: HTMLAudioElement | null = null;
/** Kept here because Chrome may otherwise drop the utterance before it is spoken. */
let utterance: SpeechSynthesisUtterance | null = null;

function synth(): SpeechSynthesis | null {
  return typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
}

/** Asks the browser to load its voices early, so the first tap can speak at once. */
export function prepareVoices() {
  synth()?.getVoices();
}

/** Whether a recording or a Bangla voice is there. Voices load late, so call prepareVoices() before. */
export function isAudible(item: Spoken): boolean {
  if (recordings[item.id]) return true;
  const speech = synth();
  return speech !== null && findVoice(speech) !== undefined;
}

export function stopAudio() {
  playback++;
  recording?.pause();
  recording = null;
  utterance = null;
  synth()?.cancel();
}

function findVoice(speech: SpeechSynthesis): SpeechSynthesisVoice | undefined {
  const voices = speech.getVoices();
  const byLanguage = (language: string) =>
    voices.find((voice) => voice.lang.replace("_", "-").toLowerCase().startsWith(language));
  return byLanguage("bn-bd") ?? byLanguage("bn-in") ?? byLanguage("bn");
}

function waitForVoices(speech: SpeechSynthesis): Promise<void> {
  if (speech.getVoices().length > 0) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      window.clearTimeout(timer);
      speech.removeEventListener("voiceschanged", done);
      resolve();
    };
    const timer = window.setTimeout(done, 1500);
    speech.addEventListener("voiceschanged", done);
  });
}

function speak(speech: SpeechSynthesis, voice: SpeechSynthesisVoice, text: string, rate: number, onEnd?: () => void): Promise<boolean> {
  return new Promise((resolve) => {
    const next = new SpeechSynthesisUtterance(text);
    utterance = next;
    next.voice = voice;
    next.lang = voice.lang;
    next.rate = rate;
    // Some devices list a voice but never start speaking.
    const timer = window.setTimeout(() => resolve(false), 5000);
    const finish = (spoken: boolean) => {
      window.clearTimeout(timer);
      resolve(spoken);
    };
    next.onstart = () => finish(true);
    next.onend = () => {
      finish(true);
      onEnd?.();
    };
    next.onerror = () => {
      finish(false);
      onEnd?.();
    };
    speech.speak(next);
  });
}

/**
 * Plays a recording, or a Bangla voice of the device.
 * Resolves to false if nothing could be heard, so the UI can show a tip.
 */
export async function playItem(item: Spoken, onEnd?: () => void): Promise<boolean> {
  stopAudio();
  const mine = playback;
  const replaced = () => playback !== mine;

  const url = recordingOf(item);
  if (url) {
    try {
      recording = new Audio(url);
      recording.playbackRate = isSlowSpeech() ? 0.75 : 1;
      if (onEnd) recording.onended = onEnd;
      await recording.play();
      return true;
    } catch {
      if (replaced()) return true;
    }
  }

  return speakWithDevice(item.bangla, isSlowSpeech() ? 0.6 : 0.85, replaced, onEnd);
}

/** A longer text, read by the device. Call stopAudio() before. Resolves to false if nothing could be heard. */
export function readAloud(text: string, rate: number, onEnd: () => void): Promise<boolean> {
  const mine = playback;
  return speakWithDevice(text, rate, () => playback !== mine, onEnd);
}

async function speakWithDevice(text: string, rate: number, replaced: () => boolean, onEnd?: () => void): Promise<boolean> {
  const speech = synth();
  if (!speech) return false;
  // Speak without waiting if possible: iOS only allows speech right after a tap.
  if (!findVoice(speech)) await waitForVoices(speech);
  if (replaced()) return true;
  const voice = findVoice(speech);
  if (!voice) return false;
  const spoken = await speak(speech, voice, text, rate, onEnd);
  return spoken || replaced();
}
