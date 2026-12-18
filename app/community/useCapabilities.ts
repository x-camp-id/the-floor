"use client";

import { useEffect, useState } from "react";

export type Capabilities = {
  aiSuggestions: boolean;
  webImageSearch: boolean;
  /** This deployment mirrors another's pool and can't write to it. */
  readOnly: boolean;
  /** Where the pool actually lives, when `readOnly`. */
  upstreamUrl?: string;
};

const NONE: Capabilities = {
  aiSuggestions: false,
  readOnly: false,
  webImageSearch: false,
};

/** What this deployment's community API can do. Starts pessimistic-but-writable. */
export function useCapabilities(): Capabilities {
  const [capabilities, setCapabilities] = useState<Capabilities>(NONE);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/community/capabilities")
      .then((response) => response.json())
      .then((found) => {
        if (cancelled) return;
        setCapabilities({
          aiSuggestions: Boolean(found.aiSuggestions),
          readOnly: Boolean(found.readOnly),
          upstreamUrl:
            typeof found.upstreamUrl === "string" ? found.upstreamUrl : undefined,
          webImageSearch: Boolean(found.webImageSearch),
        });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  return capabilities;
}
