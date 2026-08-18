"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { useApp } from "@/components/app-provider";
import { settingsService } from "@/domains/settings/settings-service";
import { isSupportedLocale } from "./config";

/** Persist the first detected locale without overriding a parent choice. */
export function LocaleSync() {
  const locale = useLocale();
  const { ready, settings, refresh } = useApp();

  useEffect(() => {
    if (!ready || !isSupportedLocale(locale)) return;
    if (settings.preferredLocale) return;
    settingsService.update({ preferredLocale: locale });
    refresh();
  }, [ready, locale, settings.preferredLocale, refresh]);

  return null;
}
