import { isMuted } from "./sound";

/** C5 E5 G5 C6 E6 G6, like the start of an old console game. */
const CHIME = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
/** G5 C6 */
const BLIP = [783.99, 1046.5];
const STEP = 0.085;
const VOLUME = 0.05;

/** A short rising melody. */
export const playStartChime = () => play(CHIME, 0.5);

/** Two soft, quick tones, when somebody on the map says something. */
export const playBlip = () => play(BLIP, 0.12);

/** Only works right after a tap; without sound nothing happens. `ring` is how long the last tone lasts, in seconds. */
function play(notes: number[], ring: number) {
  if (isMuted()) return;
  try {
    const audio = new AudioContext();
    const start = audio.currentTime + 0.03;
    notes.forEach((frequency, index) => {
      const last = index === notes.length - 1;
      const from = start + index * STEP;
      const until = from + (last ? ring : STEP * 1.6);
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.type = "square";
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(VOLUME, from);
      volume.gain.exponentialRampToValueAtTime(0.0001, until);
      tone.connect(volume).connect(audio.destination);
      tone.start(from);
      tone.stop(until);
      if (last) tone.onended = () => void audio.close();
    });
  } catch {
    // The game works just as well without it.
  }
}
