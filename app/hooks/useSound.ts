import { useCallback, useEffect, useRef } from "react";
export type SoundName = "incorrect-buzz" | "correct-ding" | "countdown" | "pass-buzz" | "times-up" | "round-duel-starts" | "choosing-the-contestant";
const names: SoundName[] = ["incorrect-buzz", "correct-ding", "countdown", "pass-buzz", "times-up", "round-duel-starts", "choosing-the-contestant"];
export function useSound() {
 const cache = useRef(new Map<SoundName, HTMLAudioElement>());
 const audioGraph = useRef<AudioContext | null>(null);
 const generation = useRef(0);
 const preloadSounds = useCallback(() => { for (const name of names) { if (!cache.current.has(name)) { const a = new Audio(`/sounds/sfx/${name}.m4a`); a.preload = "auto"; a.load(); cache.current.set(name, a); } } }, []);
 const playSound = useCallback((name: SoundName, done?: () => void) => {
  const a = cache.current.get(name); if (!a) { done?.(); return; }
  a.pause(); a.currentTime = 0;
  let finished = false;
  const finish = () => { if (finished) return; finished = true; a.removeEventListener("ended", finish); a.removeEventListener("error", finish); done?.(); };
  a.addEventListener("ended", finish); a.addEventListener("error", finish);
  const token = generation.current;
  const start = async () => {
   if (name === "incorrect-buzz") {
    try {
     let context = audioGraph.current;
     if (!context) {
      context = new AudioContext();
      try {
       if (context.state !== "running") await context.resume();
       if (context.state !== "running") throw new Error("Audio unavailable");
       if (generation.current !== token) { void context.close(); return; }
       const gain = context.createGain(); gain.gain.value = 2;
       const limiter = context.createDynamicsCompressor();
       limiter.threshold.value = -3; limiter.knee.value = 0; limiter.ratio.value = 20;
       limiter.attack.value = 0.003; limiter.release.value = 0.1;
       context.createMediaElementSource(a).connect(gain).connect(limiter).connect(context.destination);
       audioGraph.current = context;
      } catch (error) { void context.close(); throw error; }
     } else if (context.state !== "running") await context.resume();
    } catch { /* Fall back to ordinary playback if Web Audio is unavailable. */ }
   }
   if (generation.current === token) void a.play().catch(finish);
  };
  void start();
 }, []);
 const stopAllSounds = useCallback(() => { generation.current++; cache.current.forEach(a => { a.pause(); a.currentTime = 0; }); }, []);
 useEffect(() => () => stopAllSounds(), [stopAllSounds]);
 return { playSound, preloadSounds, stopAllSounds };
}
