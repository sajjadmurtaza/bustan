# Localization

Bustan is localized from the first screen. Language is presentation: mission state, garden progress, and activity IDs never change when the parent switches locale.

## Supported locales

| Code | Name              | Native           | Direction |
| ---- | ----------------- | ---------------- | --------- |
| `en` | English (default) | English          | LTR       |
| `ar` | Arabic            | العربية          | RTL       |
| `bn` | Bengali           | বাংলা            | LTR       |
| `fr` | French            | Français         | LTR       |
| `de` | German            | Deutsch          | LTR       |
| `hi` | Hindi             | हिन्दी           | LTR       |
| `id` | Indonesian        | Bahasa Indonesia | LTR       |
| `ja` | Japanese          | 日本語           | LTR       |
| `ko` | Korean            | 한국어           | LTR       |
| `zh` | Mandarin Chinese  | 中文             | LTR       |
| `ru` | Russian           | Русский          | LTR       |
| `es` | Spanish           | Español          | LTR       |
| `tr` | Turkish           | Türkçe           | LTR       |
| `ur` | Urdu              | اردو             | RTL       |

Single source of truth: `src/i18n/config.ts`. The language control in the public and parent headers is a labeled emerald pill with a regional flag and the native name (`LANGUAGE_MENU_LOCALES`: English first, then A–Z by English name).

## Stack

- `next-intl` with App Router
- Locale-prefixed routes: `/en/child`, `/ar/child`
- `src/proxy.ts` negotiates locale (URL → cookie → `Accept-Language` → `en`)
- Search metadata, hreflang, sitemap, and FAQ schema: [`docs/seo.md`](seo.md)
- Parent Settings stores `preferredLocale` and must not override an explicit parent choice

## Files

```
src/i18n/
  config.ts
  routing.ts
  navigation.ts
  request.ts
  locales/{locale}/
    common.json
    child.json
    parent.json
    activities.json
    errors.json
    public.json
```

UI never hardcodes user-facing copy, including `aria-label` and public headings. Activity IDs stay English (`nature-grow-bean`). Mission fields live in `activities.json` (parent title, child title, materials, steps, safety, Islamic overlay). Public marketing bodies and featured notes live in `public.json`. Dates and times use locale-aware formatters, not hand-built English strings. Plurals use next-intl ICU rules.

There are **14** supported locales, not 11. Arabic and Urdu are RTL.

## RTL

`html[dir=rtl]` is set for `ar` and `ur`. Mandarin pages use `lang="zh-Hans"` on `/zh`. Layout uses logical CSS (`ps`/`pe`/`ms`/`me`). The illustrated world is not mirrored. Directional icons should flip; play/check marks should not.

## Islamic content

See [islamic-terminology.md](./localization/islamic-terminology.md).

- Never machine-translate Qur’an Arabic
- Show a locale Qur’an/hadith translation only when `reviewStatus` is `approved`
- English seed translations remain the fallback

## Validation

```bash
npm run validate:i18n
```

CI / `npm run verify` fail on missing keys, empty required strings, unknown locales, activity ID drift, missing required mission fields, leftover English in non-English files, or hardcoded English headings in public pages.

Development: missing keys should be obvious. Production: fall back to English rather than raw key paths.

## Add a language

1. Add the code to `SUPPORTED_LOCALES` and `LOCALE_CONFIG`
2. Create `src/i18n/locales/{code}/*.json`
3. Translate UI keys and activity overlays
4. Add approved Islamic translations where available
5. Run `npm run validate:i18n`, unit tests, and a visual pass
6. Enable the locale in production only at 100% required coverage

## Audio later

Reserve `audio/{locale}/` for narration. Do not hard-wire English-only filenames.
