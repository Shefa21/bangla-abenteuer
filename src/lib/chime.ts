/** C5 E5 G5 C6 E6 G6, like the start of an old console game. */
const NOTES = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
const STEP = 0.085;
const VOLUME = 0.05;

/** A short rising melody. Only works right after a tap; without sound nothing happens. */
export function playStartChime() {
  try {
    const audio = new AudioContext();
    const start = audio.currentTime + 0.03;
    NOTES.forEach((frequency, index) => {
      const last = index === NOTES.length - 1;
      const from = start + index * STEP;
      const until = from + (last ? 0.5 : STEP * 1.6);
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
    // The game starts just as well without it.
  }
}
