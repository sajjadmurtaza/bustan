# Bustan SEO

People-first public pages. We do not keyword-stuff, invent reviews, or generate thin city/keyword pages.

## What is public

Indexable (see `src/domains/marketing/seo.ts` `PUBLIC_RESTS`):

- `/[locale]` homepage
- `/[locale]/parents` parent start (no family data)
- `/[locale]/about`
- `/[locale]/activities` and featured slugs (`grow-a-bean`, …)
- category and age landings under `/activities/…`
- `/[locale]/guides/…`
- `/[locale]/ramadan` and `/ramadan/activities`

Private / app (noindex, not in sitemap):

- all `/[locale]/child/…`
- `/[locale]/onboarding`
- `/[locale]/parents/home`, `now`, `garden`, `settings`, `help`, `activities` (the in-app library)
- `/[locale]/dev/…`

Child and family state must never be rendered on public pages.

## Technical checks

| Item                                                   | Where                                                                                               |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Titles, descriptions, canonical, hreflang, OG, Twitter | `buildMetadata` in `seo-metadata.ts`                                                                |
| robots.txt                                             | `src/app/robots.ts` → `/robots.txt`                                                                 |
| sitemap                                                | `src/app/sitemap.ts` → `/sitemap.xml`                                                               |
| Organization + WebSite + FAQ                           | homepage JSON-LD                                                                                    |
| Breadcrumbs                                            | public activity/guide pages + schema                                                                |
| Locale URLs                                            | `localePrefix: "always"`, `localeDetection: false` so crawlers are not bounced by `Accept-Language` |
| 404                                                    | unknown routes use Next `not-found` (HTTP 404)                                                      |

`lastModified` on the sitemap is the editorial date `PUBLIC_CONTENT_DATE`, not “today”. Public page “Updated …” lines use `toLocaleDateString` for that date.

Public catalog filters do not use query-string URLs. Category and age landings are dedicated paths (`/activities/think`, `/activities/age-3-5`) with their own metadata. Do not add `?age=` / `?place=` indexable variants.

WebSite JSON-LD uses the **current locale** description. Breadcrumb labels use localized nav copy. `html lang` is `zh-Hans` on `/zh`. Private routes stay `noindex,nofollow` and are listed in `robots.txt`.

Do not generate thin per-age-per-room pages. Do not claim ranking guarantees. SEO copy must match the product: a short screen warm-up, then a real-world activity, then a garden memory.

## Public activity URLs

Stable English slugs. Internal IDs stay in the app (`nature-grow-bean`).

Example: `/en/activities/grow-a-bean` → activity id `nature-grow-bean`.

Only featured activities have public detail pages. Other catalog rows may appear as titles on category pages without a thin extra URL.

## After a production domain exists

1. Set `NEXT_PUBLIC_SITE_URL` to the real origin (no trailing slash).
2. Optional: `NEXT_PUBLIC_GSC_VERIFICATION` for Search Console HTML-tag verification.
3. Open `https://YOUR_DOMAIN/robots.txt` and `https://YOUR_DOMAIN/sitemap.xml` and confirm they match this doc.
4. Add the property in [Google Search Console](https://search.google.com/search-console) and submit the sitemap.
5. Add the site in [Bing Webmaster Tools](https://www.bing.com/webmasters) and submit the same sitemap.
6. If you add analytics, keep it on public/parent marketing pages only. Do not use Child Mode events for advertising.

## Validation

```bash
npm run validate:seo
```

CI runs this before the production build.

## QA matrix (manual)

Visit each locale home (`/en`, `/ar`, `/bn`, `/de`, `/es`, `/fr`, `/hi`, `/id`, `/ja`, `/ko`, `/ru`, `/tr`, `/ur`, `/zh`) plus `/en/activities`, `/en/activities/grow-a-bean`, `/en/guides/screen-free-muslim-kids`.

Confirm `hreflang` includes every supported language (`zh-Hans` for Mandarin) plus `x-default` pointing at `/en`. Sitemap URLs must include every locale for each public rest.

Check title, description, one H1, visible copy, internal links, `dir`, and that Child Mode games are not loaded on those URLs.
