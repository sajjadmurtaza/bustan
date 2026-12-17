"use client";

import { useLocale, useTranslations } from "next-intl";
import { settingsService } from "@/domains/settings/settings-service";
import {
  LANGUAGE_MENU_LOCALES,
  LOCALE_CONFIG,
  parseLocale,
  type SupportedLocale,
} from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("common");
  const locale = parseLocale(useLocale());
  const pathname = usePathname();
  const router = useRouter();
  return (
    <label
      className={`inline-flex w-full min-w-0 max-w-full shrink-0 items-center gap-2 rounded-full border-2 border-emerald bg-white py-1 ps-3 pe-2 shadow-sm md:w-auto ${className}`}
    >
      <span className="shrink-0 text-xs font-extrabold uppercase tracking-wide text-emerald">
        {t("language")}
      </span>
      <span className="relative min-w-0 flex-1 md:flex-none">
        <select
          aria-label={t("language")}
          value={locale}
          onChange={(event) => {
            const next = event.target.value as SupportedLocale;
            if (next === locale) return;
            settingsService.update({ preferredLocale: next });
            router.replace(pathname, { locale: next });
          }}
          className="h-10 w-full min-w-0 cursor-pointer appearance-none bg-transparent pe-8 ps-1 text-base font-extrabold leading-none text-navy md:w-auto md:min-w-[10rem] md:text-sm"
        >
          {LANGUAGE_MENU_LOCALES.map((code) => {
            const item = LOCALE_CONFIG[code];
            return (
              <option key={code} value={code} lang={code}>
                {item.flag} {item.nativeName}
              </option>
            );
          })}
        </select>
        <span
          className="pointer-events-none absolute inset-y-0 end-1 flex items-center text-navy/60"
          aria-hidden
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4">
            <path
              d="M4 6 L8 11 L12 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </label>
  );
}
