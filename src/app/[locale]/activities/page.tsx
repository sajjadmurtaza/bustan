import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CategoryScene } from "@/components/parent/list-picture";
import { PublicCrumbs, PublicFrame } from "@/components/public/public-frame";
import { CATALOG_COPY, PUBLIC_NAV } from "@/domains/marketing/public-copy";
import {
  FEATURED_PUBLIC_ACTIVITIES,
  PUBLIC_AGE_SLUGS,
  PUBLIC_CATEGORY_SLUGS,
  PUBLIC_TO_CATEGORY,
} from "@/domains/marketing/public-catalog";
import { loadPublicActivity } from "@/domains/marketing/load-public-activity";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, "activities");
}

export default async function ActivitiesIndexPage({ params }: PageProps) {
  const { locale } = await params;
  const lang = parseLocale(locale);
  const categories = await getTranslations({
    locale: lang,
    namespace: "common.categories",
  });
  const common = await getTranslations({ locale: lang, namespace: "common" });
  const library = await getTranslations({ locale: lang, namespace: "parent.library" });
  const pub = await getTranslations({ locale: lang, namespace: "public" });
  const featured = await Promise.all(
    FEATURED_PUBLIC_ACTIVITIES.map((item) => loadPublicActivity(locale, item.slug)),
  );
  return (
    <PublicFrame locale={locale} rest="activities">
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/activities", label: PUBLIC_NAV[lang].activities },
        ]}
      />
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {pub("catalog.h1")}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-navy/80">{pub("catalog.lead")}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {featured.map((item) =>
          item ? (
            <li
              key={item.featured.slug}
              className="flex min-w-0 items-start gap-3 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
            >
              <CategoryScene id={item.activity.categoryId} />
              <div className="min-w-0">
                <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">
                  <Link
                    href={`/activities/${item.featured.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {item.activity.title}
                  </Link>
                </h2>
                <p className="mt-2 text-navy/75">{item.activity.description}</p>
                <p className="mt-2 text-sm text-navy/60">
                  {item.activity.ageMin}–{item.activity.ageMax} ·{" "}
                  {common("minutesShort", { count: item.activity.durationMinutes })}
                </p>
              </div>
            </li>
          ) : null,
        )}
      </ul>
      <h2 className="mt-10 font-[family-name:var(--font-display)] text-2xl font-extrabold">
        {library("category")}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {PUBLIC_CATEGORY_SLUGS.map((slug) => (
          <li key={slug}>
            <Link
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-extrabold shadow-sm"
              href={`/activities/${slug}`}
            >
              <CategoryScene
                id={PUBLIC_TO_CATEGORY[slug]}
                size={22}
                className="h-6 w-6"
              />
              {categories(`${PUBLIC_TO_CATEGORY[slug]}.short`)}
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-2">
        {PUBLIC_AGE_SLUGS.map((slug) => (
          <li key={slug}>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-extrabold shadow-sm"
              href={`/activities/${slug}`}
            >
              {slug === "age-3-5" ? pub("catalog.age3to5") : pub("catalog.age6to8")}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-navy/60">{CATALOG_COPY[lang].description}</p>
    </PublicFrame>
  );
}
