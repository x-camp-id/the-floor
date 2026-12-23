"use client";
import { useEffect, useRef } from "react";
import { useSound, type SoundName } from "../hooks/useSound";
import { playFanfare, stopSfx } from "./sfx";
import { useSoundMuted } from "./sound-output";
export type SoundCue = SoundName | "fanfare" | "music-stop" | "music-opening" | "music-main" | "music-duel" | "music-preview-on" | "music-preview-off";
let sender: BroadcastChannel | null = null;
const STATE_KEY = "the-floor-music-state";
type MusicState = { desired: "opening" | "main" | "duel" | "stop"; preview: boolean };
function readState(): MusicState {
 try {
  const state = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
  if (state && ["opening", "main", "duel", "stop"].includes(state.desired) && typeof state.preview === "boolean") return state;
 } catch {}
 return { desired: "main", preview: false };
}
export function emitSound(cue: SoundCue) {
 try {
  if (cue.startsWith("music-")) {
   const state = readState();
   if (cue === "music-preview-on" || cue === "music-preview-off") state.preview = cue === "music-preview-on";
   else if (cue === "music-stop" || cue === "music-opening" || cue === "music-main" || cue === "music-duel") state.desired = cue.slice(6) as MusicState["desired"];
   localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }
  sender ??= new BroadcastChannel("the-floor-sound"); sender.postMessage({ cue });
 } catch {}
}
// The caller enforces its minimum visual duration and bounded fallback; the
// host acknowledgement follows actual playback, including rejected playback.
export function emitSoundAndWait(cue: SoundName, minimum: number, fallback: number): Promise<void> {
 return new Promise(resolve => {
  const id = `${Date.now()}-${Math.random()}`;
  let minDone = false, soundDone = false, settled = false;
  let channel: BroadcastChannel | undefined;
  const finish = () => { if (!settled && minDone && soundDone) { settled = true; clearTimeout(deadline); channel?.close(); resolve(); } };
  const deadline = setTimeout(() => { soundDone = true; finish(); }, fallback);
  setTimeout(() => { minDone = true; finish(); }, minimum);
  try {
   channel = new BroadcastChannel("the-floor-sound");
   channel.onmessage = (e: MessageEvent<{done?: string}>) => { if (e.data.done === id) { soundDone = true; finish(); } };
   channel.postMessage({ cue, id });
  } catch { soundDone = true; finish(); }
 });
}
export function useSoundHost(enabled: boolean) {
 const { playSound, preloadSounds, stopAllSounds } = useSound();
 const [muted] = useSoundMuted();
 const mutedRef = useRef(muted);
 mutedRef.current = muted;
 const refresh = useRef<() => void>(() => {});
 useEffect(() => { refresh.current(); if (muted) { stopAllSounds(); stopSfx(); } }, [muted, stopAllSounds]);
 useEffect(() => {
  if (!enabled) return;
  preloadSounds();
  const tracks = { opening: new Audio("/sounds/music/opening-theme.m4a"), main: new Audio("/sounds/music/main-theme.m4a"), duel: new Audio("/sounds/music/duel-music-bed.m4a") };
  tracks.main.loop = true; tracks.duel.loop = true;
  let { desired, preview } = readState();
  let timer: ReturnType<typeof setInterval> | undefined;
  const transition = () => {
   if (timer) clearInterval(timer);
   const next = preview || mutedRef.current || desired === "stop" ? null : tracks[desired];
   // Mute is immediate; normal transitions fade every track, including ones
   // left playing by an interrupted crossfade.
   if (mutedRef.current) {
    Object.values(tracks).forEach(a => { a.pause(); a.volume = 0; });
    return;
   }
   if (next && next.paused) { if (next.volume === 0) next.volume = 0; void next.play().catch(() => {}); }
   timer = setInterval(() => {
    let done = true;
    Object.values(tracks).forEach(a => {
     if (a === next) { const target = a === tracks.duel ? 1.0 : 0.4; a.volume = Math.min(target, a.volume + 0.04); if (a.volume < target) done = false; }
     else { a.volume = Math.max(0, a.volume - 0.1); if (a.volume === 0) a.pause(); else done = false; }
    });
    if (done) { clearInterval(timer); timer = undefined; }
   }, 50);
  };
  Object.values(tracks).forEach(a => { a.volume = 0; });
  refresh.current = transition;
  tracks.opening.onended = () => { if (desired === "opening") { desired = "main"; emitSound("music-main"); transition(); } };
  transition();
  // Retry rejected autoplay synchronously in the next trusted gesture.
  const retry = () => transition();
  window.addEventListener("pointerdown", retry, true);
  window.addEventListener("keydown", retry, true);
  const channel = new BroadcastChannel("the-floor-sound");
  channel.onmessage = (event: MessageEvent<{cue: SoundCue; id?: string}>) => {
   const cue = event.data.cue;
   if (cue === "music-stop" || cue === "music-opening" || cue === "music-main" || cue === "music-duel") { if (cue === "music-main" && desired === "opening" && !tracks.opening.ended) { localStorage.setItem(STATE_KEY, JSON.stringify({ desired, preview })); return; } desired = cue.slice(6) as MusicState["desired"]; if (desired === "opening") tracks.opening.currentTime = 0; transition(); return; }
   if (cue === "music-preview-on" || cue === "music-preview-off") { preview = cue === "music-preview-on"; transition(); return; }
   if (!cue) return;
   const done = () => { if (event.data.id) channel.postMessage({ done: event.data.id }); };
   if (mutedRef.current) { done(); return; }
   if (cue === "fanfare") playFanfare(); else playSound(cue, done);
  };
  return () => { window.removeEventListener("pointerdown", retry, true); window.removeEventListener("keydown", retry, true); channel.close(); refresh.current = () => {}; if (timer) clearInterval(timer); Object.values(tracks).forEach(a => a.pause()); stopAllSounds(); stopSfx(); };
 }, [enabled, playSound, preloadSounds, stopAllSounds]);
}
