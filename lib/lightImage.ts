"use client";

import { useEffect, useState } from "react";

import { isLightOnTransparent } from "./imageTone";

const SAMPLE = 48;
const cache = new Map<string, Promise<boolean>>();

/**
 * Pictures on this site are checked right here: a second copy is drawn into a
 * canvas (the displayed <img> is untouched). Pictures elsewhere -- community
 * ones on R2, which sends no CORS headers -- are checked by the server.
 * Either way a failure just means "not light": the board stays white.
 */
const check = (src: string): Promise<boolean> => {
  const known = cache.get(src);
  if (known) return known;

  const sameOrigin =
    src.startsWith("data:") ||
    new URL(src, window.location.href).origin === window.location.origin;

  const result = sameOrigin ? checkInBrowser(src) : checkOnServer(src);
  cache.set(src, result);
  return result;
};

const checkOnServer = (src: string): Promise<boolean> =>
  fetch(`/api/image-tone?src=${encodeURIComponent(src)}`)
    .then((response) => (response.ok ? response.json() : { light: false }))
    .then((body: { light?: boolean }) => body.light === true)
    .catch(() => false);

const checkInBrowser = (src: string): Promise<boolean> => {
  return new Promise<boolean>((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = SAMPLE;
        canvas.height = SAMPLE;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return resolve(false);
        context.drawImage(image, 0, 0, SAMPLE, SAMPLE);
        resolve(isLightOnTransparent(context.getImageData(0, 0, SAMPLE, SAMPLE).data));
      } catch {
        resolve(false); // tainted canvas: no CORS on this host
      }
    };
    image.onerror = () => resolve(false);
    image.src = src;
  });
};

/** True once `src` is known to be a light shape on transparency. */
export function useLightImage(src: string | undefined): boolean {
  const [light, setLight] = useState<{ src: string; light: boolean }>();

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    void check(src).then((result) => {
      if (!cancelled) setLight({ light: result, src });
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return Boolean(src && light?.src === src && light.light);
}
