# Security

## Supported versions

This repository is an unreleased local-first MVP. Treat the current `main` branch as the only supported line.

## Reporting a vulnerability

Please email the maintainer privately. Do not open a public issue for child-privacy or security problems.

## Child privacy

- Nickname only. No public profiles or child chat.
- No advertising, no child analytics IDs, no third-party trackers.
- Persistence is local. Invalid stored JSON is rejected.

## What this MVP does not claim

Local email/password is a demo stand-in. It is not production authentication. A future backend must add real auth, transport security, and server-side authorization.

## Secrets

Do not commit `.env` files or API keys. The MVP currently needs none.
