export const E2E_LOCALE = "en";

export function localePath(locale: string, path: string): string {
  if (path === "/") return `/${locale}`;
  return `/${locale}${path}`;
}

export function L(path: string): string {
  return localePath(E2E_LOCALE, path);
}
