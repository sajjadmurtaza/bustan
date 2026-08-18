"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("parent.footer");
  return (
    <footer className="mx-auto mt-8 max-w-5xl px-4 pb-8 text-sm text-navy/70">
      <nav aria-label={t("help")} className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          href="/parents/help"
          className="font-semibold underline-offset-4 hover:underline"
        >
          {t("help")}
        </Link>
        <Link
          href="/parents/help#questions"
          className="font-semibold underline-offset-4 hover:underline"
        >
          {t("questions")}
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
