# ADR-003: Framer Motion for UI movement

## Context

Child Mode needs calm motion that can turn off.

## Decision

Use Framer Motion with `useReducedMotion`. Keep characters as original SVG, not Rive files we cannot author in this repo.

## Alternatives

- Rive: richer puppets, extra tooling and payload.
- CSS only: fine for clouds, weaker for shared character states.

## Consequences

Animation is progressive enhancement. Reduced motion still shows a complete illustrated world.
