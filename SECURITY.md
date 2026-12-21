# Security Policy

DevBrain stores what coding agents learn, so a leak or a bypass matters. Thanks
for reporting carefully.

## Reporting a vulnerability

Use GitHub's private reporting: **Security → Report a vulnerability** on this
repository. Please don't open a public issue.

Include what you found, how to reproduce it, and the version or commit. You
should get a reply within 7 days.

## In scope

- Secrets surviving redaction into storage or to a model (`redact.ts`)
- Reaching the dashboard or HTTP transport from another origin or host
  without the token (`httpGuard.ts`)
- Reading or writing memory outside the configured store
- Anything in the published plugin that runs or sends data it doesn't disclose

## Supported versions

Only the latest release of the plugin and `main` receive fixes.
