import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import { PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { loadPublicActivity } from "@/domains/marketing/load-public-activity";
import { formatPublicDate } from "@/domains/marketing/public-page";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";

const RAMADAN_SLUGS = [
  "kindness-jar",
  "prepare-the-table",
  "grow-a-bean",
  "cloud-watch",
] as const;

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, "ramadan/activities");
}

export default async function RamadanActivitiesPage({ params }: PageProps) {
  const { locale } = await params;
  const lang = parseLocale(locale);
  const t = await getTranslations({ locale: lang, namespace: "public" });
  const items = await Promise.all(
    RAMADAN_SLUGS.map((slug) => loadPublicActivity(locale, slug)),
  );
  return (
    <PublicFrame locale={locale} rest="ramadan/activities">
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/ramadan", label: PUBLIC_NAV[lang].ramadan },
          { href: "/ramadan/activities", label: t("ramadanActivities.h1") },
        ]}
      />
      <article className="mt-6 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {t("ramadanActivities.h1")}
        </h1>
        <p className="mt-2 text-sm text-navy/60">
          {t("updated", { date: formatPublicDate(lang) })}
        </p>
        <p className="mt-5 text-lg text-navy/80">{t("ramadanActivities.lead")}</p>
        <ul className="mt-8 space-y-5">
          {items.map((item) =>
            item ? (
              <li
                key={item.featured.slug}
                className="min-w-0 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
              >
                <h2 className="text-xl font-extrabold">
                  <Link
                    href={`/activities/${item.featured.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {item.activity.title}
                  </Link>
                </h2>
                <p className="mt-2 text-navy/75">{item.activity.description}</p>
                <p className="mt-2 text-navy/80">
                  {t(`featured.${item.featured.slug}.parentNote`)}
                </p>
              </li>
            ) : null,
          )}
        </ul>
        <TryCta href="/parents" label={t("related.startFamily")} />
      </article>
    </PublicFrame>
  );
}
