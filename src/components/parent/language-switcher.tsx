"use client";

import { useLocale, useTranslations } from "next-intl";
import { useApp } from "@/components/app-provider";
import { settingsService } from "@/domains/settings/settings-service";
import { LOCALE_CONFIG, SUPPORTED_LOCALES, type SupportedLocale } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { refresh } = useApp();

  return (
    <div className={`relative inline-flex min-w-[10.5rem] ${className}`}>
      <select
        aria-label={t("language")}
        value={locale}
        onChange={(event) => {
          const next = event.target.value as SupportedLocale;
          settingsService.update({ preferredLocale: next });
          refresh();
          router.replace(pathname, { locale: next });
        }}
        className="h-11 w-auto min-w-[10.5rem] cursor-pointer appearance-none rounded-full border border-navy/10 bg-white pe-10 ps-4 text-sm font-semibold leading-none text-navy"
      >
        {SUPPORTED_LOCALES.map((code) => (
          <option key={code} value={code} lang={code}>
            {LOCALE_CONFIG[code].nativeName}
          </option>
        ))}
      </select>
      <span
        className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-navy/60"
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
    </div>
  );
}
