# ADR-005: No streaks or punishment for absence

## Context

The product must not compete for screen time.

## Decision

Garden levels are `floor(completed / 3)` per category. Missed days do not reduce anything. Characters never become sad because a child did not return.

## Alternatives

- Daily streaks: familiar, but they create guilt and FOMO.
- Randomized rewards: undeterministic and addictive.

## Consequences

Tests can assert exact garden levels. Progress feels slow and durable.
