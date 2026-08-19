import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import { ABOUT_COPY, PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { formatPublicDate } from "@/domains/marketing/public-page";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, "about");
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const lang = parseLocale(locale);
  const t = await getTranslations({ locale: lang, namespace: "public" });
  return (
    <PublicFrame locale={locale} rest="about">
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/about", label: PUBLIC_NAV[lang].about },
        ]}
      />
      <article className="prose-bustan mt-6 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {t("about.h1")}
        </h1>
        <p className="mt-2 text-sm text-navy/60">
          {t("updated", { date: formatPublicDate(lang) })}
        </p>
        <p className="mt-5 text-lg text-navy/80">{t("about.lead")}</p>
        <h2 className="mt-8 text-2xl font-bold">{t("about.whoHeading")}</h2>
        <p className="mt-3 text-navy/80">{t("about.who")}</p>
        <h2 className="mt-8 text-2xl font-bold">{t("about.privacyHeading")}</h2>
        <p className="mt-3 text-navy/80">{t("about.privacy")}</p>
        <h2 className="mt-8 text-2xl font-bold">{t("about.islamHeading")}</h2>
        <p className="mt-3 text-navy/80">{t("about.islam")}</p>
        <h2 className="mt-8 text-2xl font-bold">{t("about.safetyHeading")}</h2>
        <p className="mt-3 text-navy/80">{t("about.safety")}</p>
        <h2 className="mt-8 text-2xl font-bold">{t("about.correctionHeading")}</h2>
        <p className="mt-3 text-navy/80">{t("about.correction")}</p>
        <TryCta href="/parents" label={t("related.startFamily")} />
        <p className="mt-4 text-sm text-navy/60">{ABOUT_COPY[lang].description}</p>
      </article>
    </PublicFrame>
  );
}
