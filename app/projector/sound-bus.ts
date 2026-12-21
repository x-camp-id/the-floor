"use client";
/**
 * The projector names a sound; whichever window is the sound output (see
 * sound-output.ts) plays it.
 *
 * By default that is the presenter. Browsers only allow sound in a window the
 * user has clicked, and the projector is opened once, dragged to the TV and
 * never touched -- so any sound it played itself would be blocked. Both
 * windows are on the same computer anyway (BroadcastChannel), so they share
 * speakers.
 *
 * For online games shared over Google Meet the host can switch the output to
 * the projector, because Meet only carries the shared tab's own audio. Then
 * the projector hosts the sounds itself, after one click to unlock audio.
 *
 * BroadcastChannel delivers to every other channel object of the same name,
 * including ones in the sending window, so the projector can host its own
 * cues with no special casing.
 */
import { useEffect } from "react";
import { useSound } from "../hooks/useSound";
import { playFanfare, playSting, playWhoosh } from "./sfx";

export type SoundCue =
  | "correct-ding"
  | "countdown"
  | "fanfare"
  | "incorrect-buzz"
  | "sting"
  | "whoosh";

const CHANNEL = "the-floor-sound";

let sender: BroadcastChannel | null = null;

/** Ask the presenter to play a sound. Fire-and-forget. */
export function emitSound(cue: SoundCue) {
  try {
    sender ??= new BroadcastChannel(CHANNEL);
    sender.postMessage({ cue });
  } catch (error) {
    console.warn("Failed to send sound cue", cue, error);
  }
}

/**
 * Mount in both windows; only the one where `enabled` is true plays what the
 * projector asks for.
 */
export function useSoundHost(enabled: boolean) {
  const { playSound, preloadSounds } = useSound();

  useEffect(() => {
    if (!enabled) return;
    preloadSounds();
    const channel = new BroadcastChannel(CHANNEL);
    channel.onmessage = (event: MessageEvent<{ cue: SoundCue }>) => {
      switch (event.data.cue) {
        case "correct-ding":
        case "countdown":
        case "incorrect-buzz":
          void playSound(event.data.cue);
          break;
        case "fanfare":
          playFanfare();
          break;
        case "sting":
          playSting();
          break;
        case "whoosh":
          playWhoosh();
          break;
      }
    };
    return () => channel.close();
  }, [enabled, playSound, preloadSounds]);
}
