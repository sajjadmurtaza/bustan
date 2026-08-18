import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/domains/marketing/seo-metadata";

export const metadata: Metadata = {
  ...buildMetadata("en", "missing"),
  robots: "noindex, nofollow",
};

export default async function NotFound() {
  const t = await getTranslations("common.errors");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#9fd4ea] px-6 text-center">
      <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-navy">
        {t("notFoundTitle")}
      </p>
      <p className="mt-3 text-xl text-navy/80">{t("notFoundBody")}</p>
      <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3">
        <Link
          href="/child"
          className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-emerald px-6 text-lg font-bold text-white"
        >
          {t("goHome")}
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#fffaf0] px-6 text-base font-bold"
        >
          Bustan
        </Link>
      </div>
    </div>
  );
}
