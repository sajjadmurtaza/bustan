"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { useApp } from "@/components/app-provider";
import { prefersReducedMotion } from "@/shared/lib/reduced-motion";

const emptySubscribe = () => () => {};

/** Reduced-motion must stay false until mount so SSR HTML matches the first client paint. */
export function useSafeReducedMotion() {
  const osReduce = useReducedMotion();
  const { settings } = useApp();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  return mounted
    ? prefersReducedMotion(Boolean(osReduce), settings.accessibility.reducedMotion)
    : false;
}
