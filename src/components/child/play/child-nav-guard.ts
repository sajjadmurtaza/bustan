export const CHILD_TAP_THROUGH_MS = 320;

let navigatedAt = Number.NEGATIVE_INFINITY;

/** Call in the same tap that leaves a child screen. */
export function markChildTransition(): void {
  navigatedAt = typeof performance !== "undefined" ? performance.now() : Date.now();
}

export function resetChildTransition(): void {
  navigatedAt = Number.NEGATIVE_INFINITY;
}

export function isChildTransitionHot(windowMs = CHILD_TAP_THROUGH_MS): boolean {
  const now = typeof performance !== "undefined" ? performance.now() : Date.now();
  return now - navigatedAt < windowMs;
}
