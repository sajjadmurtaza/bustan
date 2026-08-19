import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PublicCrumbs, PublicFrame, TryCta } from "@/components/public/public-frame";
import {
  AGE_BODY,
  CATEGORY_BODY,
  RELATED_LABELS,
} from "@/domains/marketing/discover-copy";
import {
  AGE_COPY,
  CATALOG_COPY,
  CATEGORY_COPY,
  PUBLIC_NAV,
} from "@/domains/marketing/public-copy";
import {
  FEATURED_PUBLIC_ACTIVITIES,
  PUBLIC_AGE_SLUGS,
  PUBLIC_CATEGORY_SLUGS,
  activitiesForAgeBand,
  activitiesForPublicCategory,
  publicSlugForActivity,
  type PublicCategorySlug,
} from "@/domains/marketing/public-catalog";
import { loadPublicActivity } from "@/domains/marketing/load-public-activity";
import { buildMetadata } from "@/domains/marketing/seo-metadata";
import { parseLocale } from "@/i18n/config";
import {
  localizeActivity,
  type LocalizedActivityContent,
} from "@/domains/activities/localize-activity";
import { loadMessages } from "@/i18n/load-messages";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return [
    ...PUBLIC_CATEGORY_SLUGS.map((slug) => ({ slug })),
    ...PUBLIC_AGE_SLUGS.map((slug) => ({ slug })),
    ...FEATURED_PUBLIC_ACTIVITIES.map((item) => ({ slug: item.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const loaded = await loadPublicActivity(locale, slug);
  if (loaded) {
    return buildMetadata(
      locale,
      `activities/${slug}`,
      loaded.activity.title,
      loaded.activity.description,
    );
  }
  return buildMetadata(locale, `activities/${slug}`);
}

export default async function PublicActivitySlugPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const lang = parseLocale(locale);
  if ((PUBLIC_CATEGORY_SLUGS as readonly string[]).includes(slug)) {
    return <CategoryView locale={locale} slug={slug as PublicCategorySlug} />;
  }
  if ((PUBLIC_AGE_SLUGS as readonly string[]).includes(slug)) {
    return <AgeView locale={locale} slug={slug as (typeof PUBLIC_AGE_SLUGS)[number]} />;
  }
  const loaded = await loadPublicActivity(locale, slug);
  if (!loaded) notFound();
  const { activity, featured } = loaded;
  const islam = activity.islamicConnection;
  const missionT = await getTranslations({ locale: lang, namespace: "parent.mission" });
  return (
    <PublicFrame
      locale={locale}
      rest={`activities/${slug}`}
      topic={activity.title}
      description={activity.description}
    >
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/activities", label: PUBLIC_NAV[lang].activities },
          { href: `/activities/${slug}`, label: activity.title },
        ]}
      />
      <article className="mt-6 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold">
          {activity.title}
        </h1>
        {activity.childTitle && activity.childTitle !== activity.title && (
          <p className="mt-3 text-navy/80">
            <span className="font-semibold">{missionT("childSees")}:</span> “
            {activity.childTitle}”
          </p>
        )}
        <p className="mt-4 text-lg text-navy/80">{activity.description}</p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <Info label="Ages" value={`${activity.ageMin}–${activity.ageMax}`} />
          <Info label="Time" value={`${activity.durationMinutes} minutes`} />
          <Info label="Place" value={activity.location} />
          <Info
            label="Adult nearby"
            value={
              activity.supervisionRequired === "none"
                ? "Usually none"
                : activity.supervisionRequired
            }
          />
        </dl>
        <h2 className="mt-8 text-2xl font-bold">Why children enjoy it</h2>
        <p className="mt-3 text-navy/80">{featured.why}</p>
        <h2 className="mt-8 text-2xl font-bold">Skills</h2>
        <ul className="mt-3 list-disc ps-5 text-navy/80">
          {activity.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-2xl font-bold">What you need</h2>
        <ul className="mt-3 list-disc ps-5 text-navy/80">
          {(activity.materials.length ? activity.materials : ["Nothing special"]).map(
            (item) => (
              <li key={item}>{item}</li>
            ),
          )}
        </ul>
        {activity.materialsWarnings.length > 0 ? (
          <p className="mt-3 font-semibold text-navy/80">
            {activity.materialsWarnings.join(" ")}
          </p>
        ) : null}
        <h2 className="mt-8 text-2xl font-bold">Simple steps</h2>
        <ol className="mt-3 list-decimal space-y-2 ps-5 text-navy/80">
          {activity.instructions.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <h2 className="mt-8 text-2xl font-bold">Parent involvement</h2>
        <p className="mt-3 text-navy/80">{featured.parentNote}</p>
        <p className="mt-3 text-navy/80">{activity.parentSupport}</p>
        <h2 className="mt-8 text-2xl font-bold">Safety</h2>
        <p className="mt-3 text-navy/80">{activity.safety}</p>
        <h2 className="mt-8 text-2xl font-bold">Real-world learning</h2>
        <p className="mt-3 text-navy/80">{featured.realWorld}</p>
        {islam && islam.contentReviewStatus === "approved" ? (
          <>
            <h2 className="mt-8 text-2xl font-bold">Islamic character note</h2>
            <p className="mt-3 text-navy/80">{islam.explanation}</p>
            {islam.quran ? (
              <p className="mt-3 text-sm text-navy/70">
                {islam.quran.translation} ({islam.quran.translationSource})
              </p>
            ) : null}
          </>
        ) : null}
        <h2 className="mt-8 text-2xl font-bold">Related</h2>
        <ul className="mt-3 space-y-2">
          <li>
            <Link
              className="font-semibold underline-offset-4 hover:underline"
              href="/activities/grow"
            >
              {RELATED_LABELS.moreNature}
            </Link>
          </li>
          <li>
            <Link
              className="font-semibold underline-offset-4 hover:underline"
              href="/guides/screen-free-muslim-kids"
            >
              {RELATED_LABELS.moreScreenFree}
            </Link>
          </li>
          <li>
            <Link
              className="font-semibold underline-offset-4 hover:underline"
              href={activity.ageMin <= 5 ? "/activities/age-3-5" : "/activities/age-6-8"}
            >
              {activity.ageMin <= 5
                ? RELATED_LABELS.moreLittle
                : RELATED_LABELS.moreGrowing}
            </Link>
          </li>
        </ul>
        <TryCta href="/parents" label={RELATED_LABELS.tryInBustan} />
      </article>
    </PublicFrame>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]">
      <dt className="text-sm font-semibold text-navy/60">{label}</dt>
      <dd className="mt-1 font-bold">{value}</dd>
    </div>
  );
}

async function CategoryView({
  locale,
  slug,
}: {
  locale: string;
  slug: PublicCategorySlug;
}) {
  const lang = parseLocale(locale);
  const copy = CATEGORY_BODY[slug];
  if (!copy) notFound();
  const messages = await loadMessages(lang);
  const list = activitiesForPublicCategory(slug).slice(0, 8);
  return (
    <PublicFrame
      locale={locale}
      rest={`activities/${slug}`}
      topic={CATEGORY_COPY[slug][lang].title}
    >
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/activities", label: PUBLIC_NAV[lang].activities },
          { href: `/activities/${slug}`, label: copy.h1 },
        ]}
      />
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {copy.h1}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-navy/80">{copy.lead}</p>
      <h2 className="mt-8 text-2xl font-bold">Parent advice</h2>
      <p className="mt-3 max-w-2xl text-navy/80">{copy.advice}</p>
      <h2 className="mt-8 text-2xl font-bold">Activities in this group</h2>
      <ul className="mt-4 space-y-4">
        {list.map((raw) => {
          const overlay = messages.activities[raw.id] as
            LocalizedActivityContent | undefined;
          const activity = localizeActivity(raw, overlay, lang);
          const publicSlug = publicSlugForActivity(raw.id);
          return (
            <li
              key={raw.id}
              className="min-w-0 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
            >
              <h3 className="text-xl font-extrabold">
                {publicSlug ? (
                  <Link
                    href={`/activities/${publicSlug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {activity.title}
                  </Link>
                ) : (
                  activity.title
                )}
              </h3>
              <p className="mt-2 text-navy/75">{activity.description}</p>
              <p className="mt-2 text-sm text-navy/60">
                Ages {activity.ageMin}–{activity.ageMax}
              </p>
            </li>
          );
        })}
      </ul>
    </PublicFrame>
  );
}

async function AgeView({
  locale,
  slug,
}: {
  locale: string;
  slug: (typeof PUBLIC_AGE_SLUGS)[number];
}) {
  const lang = parseLocale(locale);
  const copy = AGE_BODY[slug];
  const messages = await loadMessages(lang);
  const featuredIds = new Set<string>(
    FEATURED_PUBLIC_ACTIVITIES.map((item) => item.activityId),
  );
  const list = activitiesForAgeBand(slug)
    .filter((activity) => featuredIds.has(activity.id))
    .slice(0, 10);
  return (
    <PublicFrame
      locale={locale}
      rest={`activities/${slug}`}
      topic={AGE_COPY[slug][lang].title}
    >
      <PublicCrumbs
        items={[
          { href: "/", label: "Bustan" },
          { href: "/activities", label: PUBLIC_NAV[lang].activities },
          { href: `/activities/${slug}`, label: copy.h1 },
        ]}
      />
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-extrabold">
        {copy.h1}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-navy/80">{copy.lead}</p>
      <h2 className="mt-8 text-2xl font-bold">How to choose</h2>
      <p className="mt-3 max-w-2xl text-navy/80">{copy.advice}</p>
      <ul className="mt-6 space-y-4">
        {list.map((raw) => {
          const overlay = messages.activities[raw.id] as
            LocalizedActivityContent | undefined;
          const activity = localizeActivity(raw, overlay, lang);
          const publicSlug = publicSlugForActivity(raw.id);
          if (!publicSlug) return null;
          return (
            <li
              key={raw.id}
              className="min-w-0 rounded-[1.6rem] bg-white p-5 shadow-[0_10px_24px_rgba(27,43,75,0.06)]"
            >
              <h3 className="text-xl font-extrabold">
                <Link
                  href={`/activities/${publicSlug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {activity.title}
                </Link>
              </h3>
              <p className="mt-2 text-navy/75">{activity.description}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-sm text-navy/60">{CATALOG_COPY[lang].description}</p>
    </PublicFrame>
  );
}
