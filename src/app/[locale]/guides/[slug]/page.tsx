import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import { GUIDE_COPY, PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { PUBLIC_GUIDE_SLUGS } from "@/domains/marketing/public-catalog";
import { loadPublicActivity } from "@/domains/marketing/load-public-activity";
import { GUIDE_SECTION_COUNTS, formatPublicDate } from "@/domains/marketing/public-page";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

const GUIDE_LINKS = [
  { slug: "grow-a-bean" },
  { slug: "cloud-watch" },
  { slug: "prepare-the-table" },
] as const;

export function generateStaticParams() {
  return PUBLIC_GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!(PUBLIC_GUIDE_SLUGS as readonly string[]).includes(slug)) {
    return buildMetadata(locale, "missing");
  }
  return buildMetadata(locale, `guides/${slug}`);
}

export default async function GuidePage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!(PUBLIC_GUIDE_SLUGS as readonly string[]).includes(slug)) notFound();
  const guide = slug as (typeof PUBLIC_GUIDE_SLUGS)[number];
  const lang = parseLocale(locale);
  const t = await getTranslations({ locale: lang, namespace: "public" });
  const meta = GUIDE_COPY[guide]?.[lang];
  const title = t(`guides.${guide}.h1`);
  const sections = Array.from({ length: GUIDE_SECTION_COUNTS[guide] }, (_, index) => {
    const n = index + 1;
    return {
      h2: t(`guides.${guide}.s${n}h`),
      p: t(`guides.${guide}.s${n}p`),
    };
  });
  const linked = await Promise.all(
    GUIDE_LINKS.map((item) => loadPublicActivity(locale, item.slug)),
  );
  return (
    <PublicFrame locale={locale} rest={`guides/${slug}`} topic={title}>
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/guides/screen-free-muslim-kids", label: PUBLIC_NAV[lang].guides },
          { href: `/guides/${slug}`, label: title },
        ]}
      />
      <article className="mt-6 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {title}
        </h1>
        <p className="mt-2 text-sm text-navy/60">
          {t("updated", { date: formatPublicDate(lang) })}
        </p>
        {sections.map((section) => (
          <section key={section.h2} className="mt-8">
            <h2 className="text-2xl font-bold">{section.h2}</h2>
            <p className="mt-3 text-navy/80">{section.p}</p>
          </section>
        ))}
        <h2 className="mt-8 text-2xl font-bold">{t("guides.activitiesHeading")}</h2>
        <ul className="mt-3 space-y-2">
          {linked.map((item) =>
            item ? (
              <li key={item.featured.slug}>
                <Link
                  className="font-semibold underline-offset-4 hover:underline"
                  href={`/activities/${item.featured.slug}`}
                >
                  {item.activity.title}
                </Link>
              </li>
            ) : null,
          )}
        </ul>
        <TryCta href="/parents" label={t("related.startFamily")} />
        {meta ? <p className="mt-6 text-sm text-navy/60">{meta.description}</p> : null}
      </article>
    </PublicFrame>
  );
}
