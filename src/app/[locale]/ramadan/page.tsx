import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import { RAMADAN_BODY, RELATED_LABELS } from "@/domains/marketing/discover-copy";
import { PUBLIC_NAV } from "@/domains/marketing/public-copy";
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
          {RAMADAN_BODY.h1}
        </h1>
        <p className="mt-2 text-sm text-navy/60">Updated {RAMADAN_BODY.published}</p>
        <p className="mt-5 text-lg text-navy/80">{RAMADAN_BODY.lead}</p>
        <h2 className="mt-8 text-2xl font-bold">Not a ruling guide</h2>
        <p className="mt-3 text-navy/80">{RAMADAN_BODY.notFiqh}</p>
        <h2 className="mt-8 text-2xl font-bold">A useful evening</h2>
        <p className="mt-3 text-navy/80">{RAMADAN_BODY.evenings}</p>
        <p className="mt-6">
          <Link
            href="/ramadan/activities"
            className="font-semibold underline-offset-4 hover:underline"
          >
            Ramadan family missions you can actually do
          </Link>
        </p>
        <p className="mt-3">
          <Link
            href="/guides/screen-free-muslim-kids"
            className="font-semibold underline-offset-4 hover:underline"
          >
            {RELATED_LABELS.moreScreenFree}
          </Link>
        </p>
        <TryCta href="/parents" label={RELATED_LABELS.startFamily} />
      </article>
    </PublicFrame>
  );
}
