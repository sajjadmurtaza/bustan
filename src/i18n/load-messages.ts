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

export async function loadMessages(locale: SupportedLocale): Promise<AppMessages> {
  const [common, child, parent, activities, errors, pub] = await Promise.all([
    import(`./locales/${locale}/common.json`),
    import(`./locales/${locale}/child.json`),
    import(`./locales/${locale}/parent.json`),
    import(`./locales/${locale}/activities.json`),
    import(`./locales/${locale}/errors.json`),
    import(`./locales/${locale}/public.json`),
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
