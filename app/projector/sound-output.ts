"use client";
/**
 * Which window plays the game's sound.
 *
 * "presenter" (the default) suits a room: both windows run on the same
 * computer and share its speakers, and the presenter is the window the host
 * keeps clicking, so the browser never blocks its audio.
 *
 * "projector" is for online games: Google Meet (Chrome "share a tab" + "Also
 * share tab audio") only carries the sound of the tab being shared, so the
 * sound has to come from the projector tab itself. The catch is that a
 * browser only lets a page play sound after a click *in that page*, so the
 * projector asks for one click before its first sound.
 *
 * Stored in localStorage so both windows see it; useLocalStorage follows
 * `storage` events, so flipping it in the presenter updates the projector
 * immediately.
 */
import { useSyncExternalStore } from "react";
import { useLocalStorage } from "usehooks-ts";

export type SoundOutput = "presenter" | "projector";

const KEY = "the-floor-sound-output";

export function useSoundOutput() {
  return useLocalStorage<SoundOutput>(KEY, "presenter");
}

const hasBeenActive = () =>
  !!(
    navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }
  ).userActivation?.hasBeenActive;

let interacted = false;

function subscribe(onChange: () => void) {
  const onInteract = () => {
    interacted = true;
    onChange();
  };
  window.addEventListener("pointerdown", onInteract, true);
  window.addEventListener("keydown", onInteract, true);
  return () => {
    window.removeEventListener("pointerdown", onInteract, true);
    window.removeEventListener("keydown", onInteract, true);
  };
}

/**
 * Whether this page has been clicked (or a key pressed) yet -- i.e. whether
 * the browser will let it play sound.
 */
export function useHasUserActivation(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => interacted || hasBeenActive(),
    () => false
  );
}

export function useSoundMuted() {
  return useLocalStorage<boolean>("the-floor-sound-muted", false);
}
