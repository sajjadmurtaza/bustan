# Localization

Bustan is localized from the first screen. Language is presentation: mission state, garden progress, and activity IDs never change when the parent switches locale.

## Supported locales

| Code | Name              | Native           | Direction |
| ---- | ----------------- | ---------------- | --------- |
| `en` | English (default) | English          | LTR       |
| `ar` | Arabic            | العربية          | RTL       |
| `ur` | Urdu              | اردو             | RTL       |
| `ja` | Japanese          | 日本語           | LTR       |
| `de` | German            | Deutsch          | LTR       |
| `fr` | French            | Français         | LTR       |
| `hi` | Hindi             | हिन्दी           | LTR       |
| `bn` | Bengali           | বাংলা            | LTR       |
| `tr` | Turkish           | Türkçe           | LTR       |
| `es` | Spanish           | Español          | LTR       |
| `id` | Indonesian        | Bahasa Indonesia | LTR       |

Single source of truth: `src/i18n/config.ts`.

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
```

UI never hardcodes user-facing copy. Activity IDs stay English (`nature-grow-bean`) and localized fields overlay the seed.

## RTL

`html[dir=rtl]` is set for `ar` and `ur`. Layout uses logical CSS (`ps`/`pe`/`ms`/`me`). The illustrated world is not mirrored. Directional icons should flip; play/check marks should not.

## Islamic content

See [islamic-terminology.md](./localization/islamic-terminology.md).

- Never machine-translate Qur’an Arabic
- Show a locale Qur’an/hadith translation only when `reviewStatus` is `approved`
- English seed translations remain the fallback

## Validation

```bash
npm run validate:i18n
```

CI / `npm run verify` fail on missing keys, empty required strings, unknown locales, or activity ID drift.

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
