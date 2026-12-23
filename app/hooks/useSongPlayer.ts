import { useCallback, useEffect, useRef, useState } from "react";
import { useSoundMuted } from "../projector/sound-output";
import {
  isAudioExample,
  type ResolvedAudioExample,
  type ResolvedExample,
} from "../categories/registry";

/**
 * How many upcoming songs to buffer. A preview is ~0.5 MB, and with a
 * 45-second clock a song that takes a second to start is a second stolen
 * from the player, so the next couple are always loading in the background.
 */
const PRELOAD_AHEAD = 2;

/**
 * Plays the round's song previews on the projector.
 *
 * One `<audio>` element per song in a small window around the current one:
 * the current song plays, the next few buffer, everything else is torn down.
 * The 30-second previews are shorter than a 45-second turn, so a song that
 * runs out loops back to its start point rather than going silent.
 *
 * Browsers refuse to play audio in a window nobody has clicked, and the
 * projector is usually a window nobody touches. `blocked` turns true when that
 * happens (or is about to), and `unlock` -- called from any click -- retries.
 */
export function useSongPlayer({
  examples,
  index,
  playing,
}: {
  examples: ResolvedExample[];
  index: number;
  /** True while the current song should be audible. */
  playing: boolean;
}) {
  const [muted] = useSoundMuted();
  playing = playing && !muted;
  const elements = useRef(new Map<number, HTMLAudioElement>());
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const indexRef = useRef(index);
  indexRef.current = index;
  const hasAudio = examples.some(isAudioExample);
  const [blocked, setBlocked] = useState(false);

  // Warn before the first song rather than after it fails: if this window has
  // never been clicked, the first play() is going to be refused.
  useEffect(() => {
    if (!hasAudio) return;
    const activation = (
      navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }
    ).userActivation;
    if (activation && !activation.hasBeenActive) setBlocked(true);
  }, [hasAudio]);

  const startOf = (example: ResolvedAudioExample) =>
    Math.max(0, example.audio.start ?? 0);

  // Keep exactly the current song and the next few mounted.
  useEffect(() => {
    const wanted = new Set<number>();
    for (let i = index; i <= index + PRELOAD_AHEAD && i < examples.length; i++) {
      const example = examples[i];
      if (!example || !isAudioExample(example)) continue;
      wanted.add(i);
      if (elements.current.has(i)) continue;

      const start = startOf(example);
      const audio = new Audio();
      audio.preload = "auto";
      // The media fragment makes the browser fetch from the start point
      // instead of buffering the intro we're about to skip.
      audio.src = start
        ? `${example.audio.previewUrl}#t=${start}`
        : example.audio.previewUrl;
      audio.addEventListener("ended", () => {
        audio.currentTime = start;
        if (playingRef.current && indexRef.current === i && elements.current.get(i) === audio) {
          void audio.play().catch(() => {});
        }
      });
      elements.current.set(i, audio);
    }

    for (const [i, audio] of elements.current) {
      if (wanted.has(i)) continue;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      elements.current.delete(i);
    }
  }, [examples, index]);

  const play = useCallback(async (audio: HTMLAudioElement) => {
    try {
      await audio.play();
      setBlocked(false);
    } catch (error) {
      if ((error as DOMException)?.name === "NotAllowedError") {
        setBlocked(true);
      } else if ((error as DOMException)?.name !== "AbortError") {
        // A pause() racing the play() is an AbortError and is expected.
        console.warn("Song preview failed to play:", error);
      }
    }
  }, []);

  // Only the current song is ever audible.
  useEffect(() => {
    for (const [i, audio] of elements.current) {
      if (i !== index || !playing) audio.pause();
    }
    const current = elements.current.get(index);
    if (current && playing) void play(current);
  }, [index, playing, play, examples]);

  // Stop everything when the round goes away.
  useEffect(() => {
    const map = elements.current;
    return () => {
      for (const audio of map.values()) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
      map.clear();
    };
  }, []);

  /** Back to the start point of the current song. */
  const replay = useCallback(() => {
    const current = elements.current.get(index);
    const example = examples[index];
    if (!current || !example || !isAudioExample(example)) return;
    current.currentTime = startOf(example);
    if (playing) void play(current);
  }, [examples, index, playing, play]);

  /** Retry after a click; must be called from inside the click handler. */
  const unlock = useCallback(() => {
    const current = elements.current.get(index);
    if (current && playing) {
      void play(current);
    } else {
      setBlocked(false);
    }
  }, [index, playing, play]);

  return { hasAudio, blocked, replay, unlock };
}
