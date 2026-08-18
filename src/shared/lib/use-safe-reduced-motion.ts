"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const emptySubscribe = () => () => {};

/** Reduced-motion must stay false until mount so SSR HTML matches the first client paint. */
export function useSafeReducedMotion() {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  return mounted ? Boolean(reduce) : false;
}
