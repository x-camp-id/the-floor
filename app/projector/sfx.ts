/**
 * Synthesized sound effects (Web Audio), so they need no asset files.
 * All tunes here are original.
 */
let ctx: AudioContext | null = null;
const oscillators = new Set<OscillatorNode>();
function track(osc: OscillatorNode) {
  oscillators.add(osc);
  osc.addEventListener("ended", () => oscillators.delete(osc), { once: true });
}
export function stopSfx() {
  for (const osc of oscillators) { try { osc.stop(); } catch {} }
  oscillators.clear();
}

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
  track(osc);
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
