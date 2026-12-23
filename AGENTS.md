# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **`main` must not read the whole store with `.const()`.** `set-admin-password` writes `adminEmail`, and a read spanning it would restart Discourse the instant a user creates their account. Add a key to the projection only if changing it should restart the service.
- **`prepareStack` must stay free of `.const()`.** An init handler re-runs from the top on every change to anything it reads reactively, and this one costs a full asset compile. That is why it resolves SMTP to `null` rather than calling `getSmtpCredentials`.
