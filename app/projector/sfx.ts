/**
 * Synthesized sound effects (Web Audio), so they need no asset files.
 * All tunes here are original.
 */
let ctx: AudioContext | null = null;

const audio = () => {
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
};

/**
 * Create/resume the audio context from inside a click handler, so the first
 * synthesized sound isn't refused. Safe to call repeatedly.
 */
export function unlockSfx() {
  try {
    audio();
  } catch {
    // No Web Audio; the sounds will just stay silent.
  }
}

function tone(
  freq: number,
  start: number,
  dur: number,
  type: OscillatorType,
  gain: number
) {
  const a = audio();
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = a.currentTime + start;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

/** Short fanfare: a rising arpeggio into a held major chord. */
export function playFanfare() {
  try {
    const C5 = 523.25;
    const E5 = 659.25;
    const G5 = 783.99;
    const C6 = 1046.5;
    const notes: [number, number, number][] = [
      [G5 / 2, 0, 0.15],
      [C5, 0.15, 0.15],
      [E5, 0.3, 0.15],
      [G5, 0.45, 0.3],
      [E5, 0.8, 0.12],
      [G5, 0.95, 0.9],
    ];
    for (const [f, s, d] of notes) {
      tone(f, s, d, "sawtooth", 0.08);
      tone(f, s, d, "triangle", 0.15);
    }
    for (const f of [C5, E5, G5, C6]) tone(f, 0.95, 1.4, "triangle", 0.09);
    tone(C5 / 4, 0.95, 1.4, "sine", 0.15);
  } catch (error) {
    console.warn("Failed to play fanfare", error);
  }
}

/** Rising "whoosh" swell for an intro card. */
export function playWhoosh() {
  try {
    const a = audio();
    const osc = a.createOscillator();
    const g = a.createGain();
    const t = a.currentTime;
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(900, t + 0.5);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.08, t + 0.4);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    osc.connect(g).connect(a.destination);
    osc.start(t);
    osc.stop(t + 0.65);
  } catch (error) {
    console.warn("Failed to play whoosh", error);
  }
}

/** Bright two-note sting for revealing the category. */
export function playSting() {
  try {
    tone(659.25, 0, 0.18, "triangle", 0.18);
    tone(987.77, 0.12, 0.6, "triangle", 0.18);
    tone(1318.5, 0.12, 0.6, "sine", 0.06);
  } catch (error) {
    console.warn("Failed to play sting", error);
  }
}
