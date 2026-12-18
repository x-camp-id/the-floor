"use client";
/**
 * Every sound in the game plays from the presenter window, not the projector.
 *
 * Browsers only allow sound in a window the user has clicked. The projector
 * is opened once, dragged to the TV and never touched -- everything is driven
 * from the presenter -- so any sound it tried to play itself would be
 * blocked and need a "click to enable sound" prompt. Both windows have to be
 * on the same computer anyway (BroadcastChannel), so they share speakers:
 * the projector just names the sound and the presenter, which the host clicks
 * all the time, plays it.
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

/** Mount once in the presenter: plays whatever the projector asks for. */
export function useSoundHost() {
  const { playSound, preloadSounds } = useSound();

  useEffect(() => {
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
  }, [playSound, preloadSounds]);
}
