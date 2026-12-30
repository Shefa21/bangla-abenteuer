/** Short voice recordings for the speaking exercise. They stay in memory on this device and are never sent anywhere. */

export function canRecord(): boolean {
  return typeof window !== "undefined" && "MediaRecorder" in window && !!navigator.mediaDevices?.getUserMedia;
}

export interface Recorder {
  /** Resolves to the address of the recording, for an audio element. */
  stop: () => Promise<string>;
  /** Stops without keeping anything. */
  cancel: () => void;
}

/** Asks for the microphone and starts recording. Rejects if the learner says no or there is no microphone. */
export async function startRecording(): Promise<Recorder> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const release = () => stream.getTracks().forEach((track) => track.stop());
  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(stream);
  } catch (error) {
    release();
    throw error;
  }
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  recorder.start();
  return {
    stop: () =>
      new Promise((resolve) => {
        recorder.onstop = () => {
          release();
          resolve(URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || "audio/mp4" })));
        };
        recorder.stop();
      }),
    cancel: () => {
      recorder.onstop = release;
      if (recorder.state !== "inactive") recorder.stop();
      else release();
    },
  };
}
