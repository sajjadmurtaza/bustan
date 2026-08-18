"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/shared/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("common.errors");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f4efe2] px-6 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold">
        {t("genericTitle")}
      </h1>
      <p className="mt-2 text-navy/70">{t("genericBody")}</p>
      <div className="mt-6 flex gap-3">
        <Button type="button" onClick={reset}>
          {t("tryAgain")}
        </Button>
        <Link
          href="/"
          className="min-h-12 rounded-full bg-[#fffaf0] px-5 py-3 font-semibold"
        >
          {t("goHome")}
        </Link>
      </div>
    </div>
  );
}
