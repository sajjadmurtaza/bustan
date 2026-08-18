# Search and social metadata

Bustan uses the same jobs as driving-questions-jp: unique titles, descriptions, canonical URLs, hreflang, Open Graph, Twitter cards, JSON-LD, `sitemap.xml`, and `robots.txt`.

Child play and logged-in family dashboards stay out of search.

## What is public

| Path                                                     | Robots              | In sitemap |
| -------------------------------------------------------- | ------------------- | ---------- |
| `/[locale]` marketing home                               | `index, follow`     | yes        |
| `/[locale]/parents`                                      | `index, follow`     | yes        |
| `/[locale]/parents/activities`                           | `index, follow`     | yes        |
| `/[locale]/parents/activities/[id]`                      | `index, follow`     | yes        |
| `/[locale]/child…`                                       | `noindex, nofollow` | no         |
| `/[locale]/onboarding`                                   | `noindex, nofollow` | no         |
| `/[locale]/parents/home`, `/now`, `/garden`, `/settings` | `noindex, nofollow` | no         |
| `/[locale]/dev…`                                         | `noindex, nofollow` | no         |

Copy, FAQ schema, and QA tests live in `src/domains/marketing/seo.ts` and `seo-copy.ts`.

## Environment

| Variable                       | Required       | Purpose                              |
| ------------------------------ | -------------- | ------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`         | for production | Canonical origin (no trailing slash) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | no             | Google Search Console HTML-tag token |

If `NEXT_PUBLIC_SITE_URL` is unset, the app uses the Vercel host when present, otherwise `https://bustan.vercel.app`. See `.env.example`.

There are no ads. Do not add AdSense.

## After deploy

1. Set `NEXT_PUBLIC_SITE_URL` to the live origin and rebuild.
2. Open `/sitemap.xml` and `/robots.txt`.
3. Submit the sitemap in Search Console.
4. Check one locale home for title, description, canonical, and `hreflang` including `x-default` (English).
