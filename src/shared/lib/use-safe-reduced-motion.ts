"use client";

import { useSyncExternalStore } from "react";
import { useApp } from "@/components/app-provider";
import { prefersReducedMotion } from "@/shared/lib/reduced-motion";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function osPrefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * OS preference is false during SSR/hydration so the first paint matches.
 * Framer's useReducedMotion is not used — it can disagree with the server HTML.
 */
export function useSafeReducedMotion() {
  const { settings } = useApp();
  const osReduce = useSyncExternalStore(
    subscribeReducedMotion,
    osPrefersReducedMotion,
    () => false,
  );
  return prefersReducedMotion(osReduce, settings.accessibility.reducedMotion);
}
