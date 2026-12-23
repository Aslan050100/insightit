"use client";

import { useCallback, useSyncExternalStore } from "react";
import { isPromoActive, promoEnd } from "@/lib/promo";

const MAX_TIMEOUT = 2 ** 31 - 1;

/**
 * The site is a static export, so the build date says nothing about today:
 * the visitor's clock decides. `initial` is the build-time answer already in
 * the HTML; it is corrected right after hydration, and again at midnight.
 */
export function usePromoActive(endsAt: string, initial: boolean): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const left = promoEnd(endsAt) - Date.now();
      if (left <= 0 || left > MAX_TIMEOUT) return () => {};
      const timer = setTimeout(onChange, left);
      return () => clearTimeout(timer);
    },
    [endsAt],
  );
  return useSyncExternalStore(
    subscribe,
    () => isPromoActive(endsAt),
    () => initial,
  );
}
