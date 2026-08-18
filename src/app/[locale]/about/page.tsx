import type { Metadata } from "next";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import { ABOUT_BODY } from "@/domains/marketing/discover-copy";
import { RELATED_LABELS } from "@/domains/marketing/discover-copy";
import { ABOUT_COPY, PUBLIC_NAV } from "@/domains/marketing/public-copy";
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
          {ABOUT_BODY.h1}
        </h1>
        <p className="mt-2 text-sm text-navy/60">Updated {ABOUT_BODY.published}</p>
        <p className="mt-5 text-lg text-navy/80">{ABOUT_BODY.lead}</p>
        <h2 className="mt-8 text-2xl font-bold">Who it is for</h2>
        <p className="mt-3 text-navy/80">{ABOUT_BODY.who}</p>
        <h2 className="mt-8 text-2xl font-bold">Child privacy</h2>
        <p className="mt-3 text-navy/80">{ABOUT_BODY.privacy}</p>
        <h2 className="mt-8 text-2xl font-bold">Islamic notes</h2>
        <p className="mt-3 text-navy/80">{ABOUT_BODY.islam}</p>
        <h2 className="mt-8 text-2xl font-bold">Safety</h2>
        <p className="mt-3 text-navy/80">{ABOUT_BODY.safety}</p>
        <h2 className="mt-8 text-2xl font-bold">Corrections</h2>
        <p className="mt-3 text-navy/80">{ABOUT_BODY.correction}</p>
        <TryCta href="/parents" label={RELATED_LABELS.startFamily} />
        <p className="mt-4 text-sm text-navy/60">{ABOUT_COPY[lang].description}</p>
      </article>
    </PublicFrame>
  );
}
