"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { parseLocale } from "@/i18n/config";

export function SiteFooter() {
  const t = useTranslations("parent.footer");
  const nav = PUBLIC_NAV[parseLocale(useLocale())];
  const path = usePathname();
  const inParentApp = path.startsWith("/parents") || path.startsWith("/onboarding");
  return (
    <footer className="mx-auto mt-8 max-w-5xl px-4 pb-8 text-sm text-navy/70">
      <nav aria-label={t("help")} className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          href={inParentApp ? "/parents/activities" : "/activities"}
          className="font-semibold underline-offset-4 hover:underline"
        >
          {nav.activities}
        </Link>
        <Link href="/about" className="font-semibold underline-offset-4 hover:underline">
          {nav.about}
        </Link>
        <Link
          href="/parents/help"
          className="font-semibold underline-offset-4 hover:underline"
        >
          {t("helpAndQuestions")}
        </Link>
        <Link
          href="/parents/help#privacy"
          className="font-semibold underline-offset-4 hover:underline"
        >
          {t("privacy")}
        </Link>
        <Link href="/#about" className="font-semibold underline-offset-4 hover:underline">
          {t("about")}
        </Link>
      </nav>
    </footer>
  );
}
