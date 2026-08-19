"use client";

import { useTranslations } from "next-intl";

export function RouteLoading() {
  const t = useTranslations("common");
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-64 max-w-4xl items-center justify-center px-6"
    >
      <div className="w-full animate-pulse space-y-4 motion-reduce:animate-none">
        <div className="h-8 w-2/3 rounded-full bg-navy/10" />
        <div className="h-4 w-full rounded-full bg-navy/10" />
        <div className="h-4 w-5/6 rounded-full bg-navy/10" />
      </div>
      <span className="sr-only">{t("loading")}</span>
    </div>
  );
}
