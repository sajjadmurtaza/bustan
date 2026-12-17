import {
  SUPPORTED_LOCALES,
  htmlLang,
  isSupportedLocale,
  parseLocale,
  type SupportedLocale,
} from "@/i18n/config";
import {
  ABOUT_COPY,
  AGE_COPY,
  CATALOG_COPY,
  CATEGORY_COPY,
  GUIDE_COPY,
  PUBLIC_NAV,
  RAMADAN_ACTIVITIES_COPY,
  RAMADAN_COPY,
  activityPublicCopy,
} from "./public-copy";
import {
  PUBLIC_ACTIVITY_RESTS,
  PUBLIC_AGE_SLUGS,
  PUBLIC_CATEGORY_SLUGS,
  PUBLIC_STATIC_RESTS,
  featuredBySlug,
  type PublicCategorySlug,
} from "./public-catalog";
import {
  FAQS,
  HOME_COPY,
  LIBRARY_COPY,
  NOT_FOUND_COPY,
  PARENTS_COPY,
  type SeoCopy,
} from "./seo-copy";

export { FAQS } from "./seo-copy";

export const PUBLIC_RESTS = [
  "",
  "parents",
  ...PUBLIC_STATIC_RESTS,
  ...PUBLIC_ACTIVITY_RESTS,
] as const;

export const NOINDEX_RESTS = [
  "onboarding",
  "child",
  "child/world",
  "child/garden",
  "child/bored",
  "child/away",
  "parents/home",
  "parents/now",
  "parents/garden",
  "parents/settings",
  "parents/help",
  "parents/activities",
] as const;

export const OG_LOCALE: Record<SupportedLocale, string> = {
  en: "en_US",
  ar: "ar_AR",
  ur: "ur_PK",
  ja: "ja_JP",
  de: "de_DE",
  fr: "fr_FR",
  hi: "hi_IN",
  bn: "bn_BD",
  tr: "tr_TR",
  es: "es_ES",
  id: "id_ID",
  ko: "ko_KR",
  zh: "zh_CN",
  ru: "ru_RU",
};

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (host) return `https://${host.replace(/^https?:\/\//, "")}`;
  if (process.env.NODE_ENV === "production") return "https://bustan.vercel.app";
  return "http://localhost:3000";
}

export function isNoindexRest(rest: string): boolean {
  if ((NOINDEX_RESTS as readonly string[]).includes(rest)) return true;
  if (rest.startsWith("child/") || rest === "child") return true;
  if (rest.startsWith("dev/") || rest === "dev") return true;
  if (rest.startsWith("parents/activities")) return true;
  if (rest.startsWith("parents/help")) return true;
  return false;
}

export function indexableRests(): string[] {
  return [...PUBLIC_RESTS];
}

export function localePath(locale: SupportedLocale, rest = ""): string {
  const clean = rest.replace(/^\/+|\/+$/g, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

export function restPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && isSupportedLocale(parts[0])) return parts.slice(1).join("/");
  return parts.join("/");
}

export function localeFromPath(pathname: string): SupportedLocale {
  const first = pathname.split("/").filter(Boolean)[0];
  return parseLocale(first);
}

export function switchLocale(pathname: string, locale: SupportedLocale): string {
  return localePath(locale, restPath(pathname));
}

export function absoluteUrl(path: string): string {
  const origin = siteUrl();
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function seoFor(
  pathname: string,
  topic?: string,
  pageDescription?: string,
): SeoCopy & { robots: string; rest: string; lang: SupportedLocale } {
  const lang = localeFromPath(pathname);
  const rest = restPath(pathname);
  const noindex = isNoindexRest(rest);
  let copy = HOME_COPY[lang];
  if (rest === "parents") copy = PARENTS_COPY[lang];
  else if (rest === "about") copy = ABOUT_COPY[lang];
  else if (rest === "activities") copy = CATALOG_COPY[lang];
  else if (rest === "ramadan") copy = RAMADAN_COPY[lang];
  else if (rest === "ramadan/activities") copy = RAMADAN_ACTIVITIES_COPY[lang];
  else if (rest.startsWith("guides/")) {
    const slug = rest.slice("guides/".length) as keyof typeof GUIDE_COPY;
    copy = GUIDE_COPY[slug]?.[lang] ?? NOT_FOUND_COPY[lang];
  } else if (rest.startsWith("activities/")) {
    const slug = rest.slice("activities/".length);
    if ((PUBLIC_CATEGORY_SLUGS as readonly string[]).includes(slug)) {
      copy = CATEGORY_COPY[slug as PublicCategorySlug][lang];
    } else if ((PUBLIC_AGE_SLUGS as readonly string[]).includes(slug)) {
      copy = AGE_COPY[slug as keyof typeof AGE_COPY][lang];
    } else if (featuredBySlug(slug)) {
      copy = activityPublicCopy(
        lang,
        topic || slug,
        pageDescription || CATALOG_COPY[lang].description,
      );
    } else copy = NOT_FOUND_COPY[lang];
  } else if (rest === "parents/activities") copy = LIBRARY_COPY[lang];
  else if (rest.startsWith("parents/activities/")) {
    const name = topic || rest.slice("parents/activities/".length);
    copy = {
      title: `${name} | ${LIBRARY_COPY[lang].title}`,
      description: pageDescription || LIBRARY_COPY[lang].description,
    };
  } else if (rest && !noindex) copy = NOT_FOUND_COPY[lang];
  else if (noindex) copy = HOME_COPY[lang];

  return {
    ...copy,
    robots: noindex ? "noindex, nofollow" : "index, follow",
    rest,
    lang,
  };
}

export function alternateUrls(pathname: string): {
  locale: SupportedLocale;
  href: string;
  hreflang: string;
}[] {
  const rest = restPath(pathname);
  return SUPPORTED_LOCALES.map((locale) => ({
    locale,
    hreflang: htmlLang(locale),
    href: absoluteUrl(localePath(locale, rest)),
  }));
}

export function breadcrumbs(
  locale: SupportedLocale,
  rest: string,
  topic?: string,
): { name: string; path: string }[] {
  const crumbs = [{ name: "Bustan", path: localePath(locale) }];
  if (!rest) return crumbs;
  if (rest === "parents" || rest.startsWith("parents/")) {
    crumbs.push({
      name: PARENTS_COPY[locale].title.split(" | ")[0] ?? "Parents",
      path: localePath(locale, "parents"),
    });
  }
  if (rest === "about") {
    crumbs.push({
      name: ABOUT_COPY[locale].title.split(" | ")[0] ?? "About",
      path: localePath(locale, "about"),
    });
  }
  if (rest === "ramadan" || rest.startsWith("ramadan/")) {
    crumbs.push({
      name: RAMADAN_COPY[locale].title.split(" | ")[0] ?? "Ramadan",
      path: localePath(locale, "ramadan"),
    });
  }
  if (rest.startsWith("guides/")) {
    crumbs.push({
      name: PUBLIC_NAV[locale].guides,
      path: localePath(locale, "guides/screen-free-muslim-kids"),
    });
    crumbs.push({
      name: topic || rest.slice("guides/".length),
      path: localePath(locale, rest),
    });
    return crumbs;
  }
  if (rest === "activities" || rest.startsWith("activities/")) {
    crumbs.push({
      name: CATALOG_COPY[locale].title.split(" | ")[0] ?? "Activities",
      path: localePath(locale, "activities"),
    });
  }
  if (rest.startsWith("activities/") && rest !== "activities") {
    crumbs.push({
      name: topic || rest.slice("activities/".length),
      path: localePath(locale, rest),
    });
  }
  if (rest === "parents/activities" || rest.startsWith("parents/activities/")) {
    crumbs.push({
      name: LIBRARY_COPY[locale].title.split(" | ")[0] ?? "Library",
      path: localePath(locale, "parents/activities"),
    });
  }
  if (rest.startsWith("parents/activities/") && rest !== "parents/activities") {
    crumbs.push({
      name: topic || rest.slice("parents/activities/".length),
      path: localePath(locale, rest),
    });
  }
  return crumbs;
}

export function jsonLd(
  pathname: string,
  topic?: string,
  pageDescription?: string,
): Record<string, unknown> {
  const seo = seoFor(pathname, topic, pageDescription);
  const url = absoluteUrl(
    pathname.startsWith("/") ? pathname : localePath(seo.lang, seo.rest),
  );
  const crumbs = breadcrumbs(seo.lang, seo.rest, topic);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      name: "Bustan",
      url: siteUrl(),
      logo: absoluteUrl("/og.svg"),
    },
    {
      "@type": "WebSite",
      name: "Bustan",
      url: siteUrl(),
      inLanguage: SUPPORTED_LOCALES.map(htmlLang),
      description: HOME_COPY[seo.lang].description,
      publisher: { "@type": "Organization", name: "Bustan", url: siteUrl() },
    },
    {
      "@type": "WebPage",
      name: seo.title,
      description: seo.description,
      url,
      inLanguage: htmlLang(seo.lang),
      isPartOf: { "@type": "WebSite", url: siteUrl() },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    },
  ];
  if (
    seo.rest.startsWith("activities/") &&
    featuredBySlug(seo.rest.slice("activities/".length))
  ) {
    graph.push({
      "@type": "LearningResource",
      name: seo.title,
      description: seo.description,
      inLanguage: htmlLang(seo.lang),
      url,
      isAccessibleForFree: true,
      educationalLevel: "preschool",
    });
  }
  if (!seo.rest) {
    graph.push({
      "@type": "SoftwareApplication",
      name: "Bustan",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      inLanguage: SUPPORTED_LOCALES.map(htmlLang),
      description: seo.description,
      url,
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: FAQS[seo.lang].map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
