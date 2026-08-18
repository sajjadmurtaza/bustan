const KEY = "bustan.parentUnlocked";
const EVENT = "bustan:parent-session";

function notify() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Parental UI boundary for this tab only. Not server auth.
 * Missing key = parent-first session (unlocked). Child Mode writes locked.
 */
export const parentSession = {
  isUnlocked(): boolean {
    if (typeof window === "undefined") return true;
    return sessionStorage.getItem(KEY) !== "0";
  },
  unlock() {
    if (typeof window === "undefined") return;
    sessionStorage.setItem(KEY, "1");
    notify();
  },
  lock() {
    if (typeof window === "undefined") return;
    sessionStorage.setItem(KEY, "0");
    notify();
  },
  subscribe(onChange: () => void) {
    if (typeof window === "undefined") return () => undefined;
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  },
};
