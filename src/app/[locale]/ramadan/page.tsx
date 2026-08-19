import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import { PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { formatPublicDate } from "@/domains/marketing/public-page";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, "ramadan");
}

export default async function RamadanPage({ params }: PageProps) {
  const { locale } = await params;
  const lang = parseLocale(locale);
  const t = await getTranslations({ locale: lang, namespace: "public" });
  return (
    <PublicFrame locale={locale} rest="ramadan">
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/ramadan", label: PUBLIC_NAV[lang].ramadan },
        ]}
      />
      <article className="mt-6 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {t("ramadan.h1")}
        </h1>
        <p className="mt-2 text-sm text-navy/60">
          {t("updated", { date: formatPublicDate(lang) })}
        </p>
        <p className="mt-5 text-lg text-navy/80">{t("ramadan.lead")}</p>
        <h2 className="mt-8 text-2xl font-bold">{t("ramadan.notRulingHeading")}</h2>
        <p className="mt-3 text-navy/80">{t("ramadan.notFiqh")}</p>
        <h2 className="mt-8 text-2xl font-bold">{t("ramadan.eveningHeading")}</h2>
        <p className="mt-3 text-navy/80">{t("ramadan.evenings")}</p>
        <p className="mt-6">
          <Link
            href="/ramadan/activities"
            className="font-semibold underline-offset-4 hover:underline"
          >
            {t("ramadan.missionsLink")}
          </Link>
        </p>
        <p className="mt-3">
          <Link
            href="/guides/screen-free-muslim-kids"
            className="font-semibold underline-offset-4 hover:underline"
          >
            {t("related.moreScreenFree")}
          </Link>
        </p>
        <TryCta href="/parents" label={t("related.startFamily")} />
      </article>
    </PublicFrame>
  );
}
