import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import { GUIDE_BODIES, RELATED_LABELS } from "@/domains/marketing/discover-copy";
import { GUIDE_COPY, PUBLIC_NAV } from "@/domains/marketing/public-copy";
import { PUBLIC_GUIDE_SLUGS } from "@/domains/marketing/public-catalog";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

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
  const body = GUIDE_BODIES[slug];
  if (!body) notFound();
  const lang = parseLocale(locale);
  const meta = GUIDE_COPY[slug as keyof typeof GUIDE_COPY]?.[lang];
  return (
    <PublicFrame locale={locale} rest={`guides/${slug}`} topic={body.h1}>
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/guides/screen-free-muslim-kids", label: PUBLIC_NAV[lang].guides },
          { href: `/guides/${slug}`, label: body.h1 },
        ]}
      />
      <article className="mt-6 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {body.h1}
        </h1>
        <p className="mt-2 text-sm text-navy/60">Updated {body.published}</p>
        {body.sections.map((section) => (
          <section key={section.h2} className="mt-8">
            <h2 className="text-2xl font-bold">{section.h2}</h2>
            <p className="mt-3 text-navy/80">{section.p}</p>
          </section>
        ))}
        <h2 className="mt-8 text-2xl font-bold">Activities in this guide</h2>
        <ul className="mt-3 space-y-2">
          <li>
            <Link
              className="font-semibold underline-offset-4 hover:underline"
              href="/activities/grow-a-bean"
            >
              Grow a Bean
            </Link>
          </li>
          <li>
            <Link
              className="font-semibold underline-offset-4 hover:underline"
              href="/activities/cloud-watch"
            >
              Cloud Watch
            </Link>
          </li>
          <li>
            <Link
              className="font-semibold underline-offset-4 hover:underline"
              href="/activities/prepare-the-table"
            >
              Prepare the Table
            </Link>
          </li>
        </ul>
        <TryCta href="/parents" label={RELATED_LABELS.startFamily} />
        {meta ? <p className="mt-6 text-sm text-navy/60">{meta.description}</p> : null}
      </article>
    </PublicFrame>
  );
}
