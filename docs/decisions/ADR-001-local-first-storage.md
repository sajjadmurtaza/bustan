# ADR-001: Local-first storage for the MVP

## Context

The first release must run without accounts in the cloud, so a parent can try the product on one device.

## Decision

Persist family data in `localStorage` behind repository functions and a versioned Zod envelope.

## Alternatives

- Supabase from day one: stronger auth, but blocks a same-day demo.
- IndexedDB: better for large drawings, more API surface than we need.

## Consequences

Data stays on device. A later `Supabase*Repository` can replace the adapter. Migrations must be tested so families never clear storage.
