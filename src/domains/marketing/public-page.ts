import type { SupportedLocale } from "@/i18n/config";
import { PUBLIC_CONTENT_DATE, PUBLIC_GUIDE_SLUGS } from "./public-catalog";

export const GUIDE_SECTION_COUNTS: Record<(typeof PUBLIC_GUIDE_SLUGS)[number], number> =
  {
    "screen-free-muslim-kids": 4,
    "islamic-character-for-kids": 3,
    "replacing-cartoons-with-real-play": 3,
  };

export function formatPublicDate(locale: SupportedLocale): string {
  return new Date(`${PUBLIC_CONTENT_DATE}T00:00:00`).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
