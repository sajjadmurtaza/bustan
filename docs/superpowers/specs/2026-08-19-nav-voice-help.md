# Navigation, voice, Help — craft ledger

**Date:** 2026-08-19  
**Classify:** design (nav order, speech provider, Help copy each had dual owners)

## Ownership

| Fact | Owner | Must not own |
|---|---|---|
| Parent destinations + order | `domains/parent/navigation.ts` | Per-page link lists |
| Parent chrome | `ParentShell` via `parents/layout` | Individual parent pages |
| Child chrome | `ChildShell` via `child/layout` | Per-page Home/Parents markup |
| Last spoken line | `ChildChromeProvider` | Duplicate speaker buttons |
| Speak / stop | `speechService` + providers | Demo components calling `speechSynthesis` |
| Help copy | `HELP_TOPICS` + `parent.help` | Footer/settings/home FAQ forks |

## Voice

Browser TTS is the fallback. Cloud stays behind `POST /api/voice` (no `NEXT_PUBLIC` keys). Without `BUSTAN_TTS_KEY`, cloud returns 204 and the composite provider uses the browser voice at a slower, warmer rate.

## Commits

Deferred until asked.
