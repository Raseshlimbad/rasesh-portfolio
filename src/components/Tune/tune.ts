import { weeks } from './bars';

/** Five-note scale, in semitones. Any order of these notes sounds pleasant. */
const SCALE = [0, 2, 4, 7, 9];
const LOWEST = 196;
const NOTES = 15;
export const NOTE_LENGTH = 0.31;

/** Plays one note a week: more views, higher and louder. Returns a stop function. */
export function playTune(values: readonly number[], onProgress: (part: number) => void, onEnd: () => void) {
  const audio = new AudioContext();
  const out = audio.createGain();
  const echo = audio.createDelay(1);
  const echoLevel = audio.createGain();
  out.gain.value = 0.55;
  echo.delayTime.value = NOTE_LENGTH * 0.75;
  echoLevel.gain.value = 0.22;
  out.connect(audio.destination);
  out.connect(echo).connect(echoLevel).connect(audio.destination);

  const sums = weeks(values);
  const low = Math.log(Math.min(...sums));
  const high = Math.log(Math.max(...sums));
  const start = audio.currentTime + 0.08;

  sums.forEach((sum, week) => {
    const share = (Math.log(sum) - low) / (high - low);
    const note = Math.round(share * (NOTES - 1));
    const semitones = Math.floor(note / SCALE.length) * 12 + SCALE[note % SCALE.length];
    const at = start + week * NOTE_LENGTH;
    for (const [shape, octave, level] of [
      ['triangle', 1, 0.3],
      ['sine', 2, 0.1],
    ] as const) {
      const voice = audio.createOscillator();
      const envelope = audio.createGain();
      voice.type = shape;
      voice.frequency.value = LOWEST * octave * 2 ** (semitones / 12);
      envelope.gain.setValueAtTime(0, at);
      envelope.gain.linearRampToValueAtTime(level * (0.45 + share * 0.55), at + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.001, at + 0.75);
      voice.connect(envelope).connect(out);
      voice.start(at);
      voice.stop(at + 0.8);
    }
  });

  const length = sums.length * NOTE_LENGTH;
  let frame = 0;
  let ended = false;
  const stop = () => {
    if (ended) return;
    ended = true;
    cancelAnimationFrame(frame);
    setTimeout(() => void audio.close(), 900);
    out.gain.linearRampToValueAtTime(0, audio.currentTime + 0.8);
    onEnd();
  };
  const follow = () => {
    const part = (audio.currentTime - start) / length;
    onProgress(Math.min(1, Math.max(0, part)));
    if (part >= 1) stop();
    else frame = requestAnimationFrame(follow);
  };
  frame = requestAnimationFrame(follow);
  return stop;
}
