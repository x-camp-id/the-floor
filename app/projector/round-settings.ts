"use client";
/**
 * How long each player's clock is in a duel, set by the host on the
 * presenter. Stored in localStorage so the projector (which runs the clock)
 * sees it; a round reads it when it starts, so changing it mid-round only
 * affects the next one.
 */
import { useLocalStorage } from "usehooks-ts";

export const DEFAULT_ROUND_SECONDS = 45;
export const MIN_ROUND_SECONDS = 5;
export const MAX_ROUND_SECONDS = 600;

const KEY = "the-floor-round-seconds";

/** Whole seconds within [MIN, MAX]; anything unusable falls back to the default. */
export function clampRoundSeconds(value: unknown): number {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_ROUND_SECONDS;
  return Math.min(MAX_ROUND_SECONDS, Math.max(MIN_ROUND_SECONDS, n));
}

export function useRoundSeconds(): [number, (seconds: number) => void] {
  const [stored, setStored] = useLocalStorage<number>(
    KEY,
    DEFAULT_ROUND_SECONDS
  );
  return [
    clampRoundSeconds(stored),
    (seconds) => setStored(clampRoundSeconds(seconds)),
  ];
}
