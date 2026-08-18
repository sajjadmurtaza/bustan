# Child experience redesign — interaction first

**Date:** 2026-08-18  
**Status:** Implementation slice 2 — age-split UX  
**Priority:** Critical usability (not “more animation”)

## Problem

Child Mode reads as an educational website. Children are unsure what to touch, success is unclear, and the route architecture (Home → Demo → Away → Reflect → Garden) is a mental model a 5-year-old should never need.

Loop we design for:

**SEE → TOUCH → REACTION → TRY → SUCCESS → CELEBRATE → NEXT**

Perceived journey (routes stay internal):

BUSTAN WORLD → Noor/Misk shows something → PLAY → “I can do this for real!” → COME BACK → CELEBRATE + WORLD GROWS

## Architecture decisions

Classify: **design** (dual ownership of completion vs animation; closed play states).

| Fact | Owner | Must not own |
|---|---|---|
| Age → UX (type, targets, choices, hints) | `domains/child-play/explorer-band.ts` | Scattered `age <= 5` in pages |
| Legal play phases / double-complete | `domains/child-play/play-machine.ts` | Framer timing, JSX |
| Size-order correctness | `domains/child-play/sort-sizes.ts` | Pointer math |
| Motion, glow, snap visuals | `components/child/play/*` | Mission persistence |
| Mission lifecycle | existing `mission-machine` | Play phases |
| Copy | `src/i18n/locales/*/child.json` | Hardcoded English in UI |

Deletion test: swapping `SortSizesPlay` must not rewrite mission persistence. Deleting Framer must still leave a completable reduced-motion path.

## Slice 1 (this change)

Ship the **size-ordering** digital demo as the reference interaction, plus the primitives other activities will reuse later.

In:

- Child tokens (targets, springs, hint timing, celebration durations)
- Play state machine (`idle` → `instruction` → `playing` → feedback/hint → `completed` → `celebrating` → `ready_to_continue`)
- Magnetic drag + tap-to-place (forgiving hitboxes; no pixel-perfect drops)
- Multimodal success (visual + movement + optional sound + character)
- Kind incorrect path (wiggle, return, “look again”, no red X)
- Mission celebration (~1–2s), then a visual continue
- Away as “the world opens”, then a large **I’m back**
- Reflection as faces + draw, then **growth reveal** (not an instant garden dashboard)
- Home: one primary action; first-time teach-by-doing
- Original category SVG icons (no production emoji)
- World souvenirs for bridge / kindness flowers / bird / workshop gear

Out of this slice:

- Voice audio files (optional `speechSynthesis` only when parent enables Voice)
- Rebuilding stack-bridge / match-pairs / stretch-path to the same quality
- Casino rewards, streaks, coins, endless confetti

## Wrong-answer and success rules

Never: ❌, “WRONG”, buzzer, failure screen.  
Correct: immediate snap + glow + optional soft sound + character smile.  
Idle guidance: object nudge → Misk approaches → Noor demonstrates. Never flash the whole screen.

## Child test (observe, do not ask “do you like it?”)

Give the device to a 5–8-year-old with no UI explanation. Record: first touch, drag success, whether they notice success, whether they know what happens next, adult help, smiles, stop points. Protocol: `docs/child-play-test.md`.
