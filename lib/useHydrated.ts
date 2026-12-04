"use client";

import { useEffect, useState } from "react";
import { useKova } from "./store";

/** True once the saved demo data has loaded from this browser. Avoids server/client mismatches. */
export function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (useKova.persist.hasHydrated()) setReady(true);
    return useKova.persist.onFinishHydration(() => setReady(true));
  }, []);
  return ready;
}
