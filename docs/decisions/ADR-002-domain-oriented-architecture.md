# ADR-002: Domain logic stays independent of React

## Context

Recommendation, garden growth, and mission transitions are easy to get wrong and must be tested in CI.

## Decision

Keep those rules as pure TypeScript modules. Pages call services. Services call repositories.

## Alternatives

- Put rules in click handlers: fastest to write, hardest to test.
- A global state library: extra movement for one local store.

## Consequences

A new engineer can change a rule by opening one file and running Vitest.
