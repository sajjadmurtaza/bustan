export const E2E_LOCALE = "en";

export function localePath(locale: string, path: string): string {
  if (path === "/") return `/${locale}`;
  return `/${locale}${path}`;
}

export function L(path: string): string {
  return localePath(E2E_LOCALE, path);
}

/** Arrival-guard window after a child navigation. Humans perceive the new screen; Playwright does not. */
export const CHILD_ARRIVAL_MS = 400;
