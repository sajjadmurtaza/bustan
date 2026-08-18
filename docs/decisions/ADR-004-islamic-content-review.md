# ADR-004: Islamic content requires explicit review state

## Context

Generated or unsourced quotations would be a trust failure.

## Decision

Every Islamic connection stores `contentReviewStatus`. Child Mode renders only `approved` items with source fields. CI validates approved seed content.

## Alternatives

- Attach a verse to every activity: feels forced and risks invented text.
- Free-form markdown: cannot be validated.

## Consequences

Some activities have a character theme and no quotation. That is intentional.
