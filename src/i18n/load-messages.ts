import type { SupportedLocale } from "./config";

export const MESSAGE_NAMESPACES = [
  "common",
  "child",
  "parent",
  "activities",
  "errors",
  "public",
] as const;

export type MessageNamespace = (typeof MESSAGE_NAMESPACES)[number];

export type AppMessages = Record<MessageNamespace, Record<string, unknown>>;

const publicCatalog: Record<
  SupportedLocale,
  () => Promise<{ default: Record<string, unknown> }>
> = {
  en: () => import("./locales/en/public.json"),
  ar: () => import("./locales/ar/public.json"),
  ur: () => import("./locales/ur/public.json"),
  ja: () => import("./locales/ja/public.json"),
  de: () => import("./locales/de/public.json"),
  fr: () => import("./locales/fr/public.json"),
  hi: () => import("./locales/hi/public.json"),
  bn: () => import("./locales/bn/public.json"),
  tr: () => import("./locales/tr/public.json"),
  es: () => import("./locales/es/public.json"),
  id: () => import("./locales/id/public.json"),
  ko: () => import("./locales/ko/public.json"),
  zh: () => import("./locales/zh/public.json"),
  ru: () => import("./locales/ru/public.json"),
};

export async function loadMessages(locale: SupportedLocale): Promise<AppMessages> {
  const [common, child, parent, activities, errors, pub] = await Promise.all([
    import(`./locales/${locale}/common.json`),
    import(`./locales/${locale}/child.json`),
    import(`./locales/${locale}/parent.json`),
    import(`./locales/${locale}/activities.json`),
    import(`./locales/${locale}/errors.json`),
    publicCatalog[locale](),
  ]);
  return {
    common: common.default,
    child: child.default,
    parent: parent.default,
    activities: activities.default,
    errors: errors.default,
    public: pub.default,
  };
}
