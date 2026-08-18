# Design system

Tokens live in `src/shared/design/tokens.ts`.

- `motion.duration` — fast, normal, celebration, ambient
- `touchTarget.minimum` (48) and `touchTarget.childPrimary` (64)
- `radius.card` and `radius.childButton`
- `zIndex.header` and `zIndex.modal`

Shared primitives start in `src/shared/components/ui`. Pages should prefer those over one-off Tailwind button recipes as the system grows.

Parent Mode is calm cream/navy. Child Mode is illustrated, large-target, and reduced-motion compatible.
