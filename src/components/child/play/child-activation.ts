import { CHILD_TAP_THROUGH_MS, isChildTransitionHot } from "./child-nav-guard";

export { CHILD_TAP_THROUGH_MS };

/**
 * One child tap must become one command.
 * A pointer that began on the previous screen must not fire the next CTA.
 */
export const CHILD_COMMAND_LOCK_MS = 400;

export type ChildActivationGuard = {
  pointerDown: () => void;
  arm: () => void;
  consume: () => boolean;
  reset: () => void;
};

export function createChildActivationGuard(
  options: { arrivalGuard?: boolean } = {},
): ChildActivationGuard {
  const arrivalGuard = options.arrivalGuard === true;
  let receivedPointer = false;
  let inflight = false;

  return {
    pointerDown() {
      if (arrivalGuard && isChildTransitionHot()) return;
      receivedPointer = true;
    },
    arm() {
      receivedPointer = true;
    },
    consume() {
      if (inflight) return false;
      if (!receivedPointer) return false;
      receivedPointer = false;
      inflight = true;
      return true;
    },
    reset() {
      inflight = false;
    },
  };
}
