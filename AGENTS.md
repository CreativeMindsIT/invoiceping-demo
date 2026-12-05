# Agent rules — InvoicePing demo

This repository is a small public demo for a live talk. Follow these rules when making changes.

## Keep changes minimal

- Prefer the smallest diff that solves the request.
- Do not refactor, rename, or “clean up” unrelated code.
- Never touch unrelated files.

## Tests with every change

- Add or adjust a test in `test/` for every behavior change.
- Run `npm test` before considering work done.
- Prefer built-in `node:test` — do not add npm dependencies.

## No real data or secrets

- All sample data must stay clearly fictional (fake names, `@example.com` emails, invented amounts).
- Never commit real companies, clients, emails, API keys, tokens, or credentials.
- Do not introduce environment secrets or private config files.

## Stack constraints

- Plain modern JavaScript (ES modules), Node 20+.
- Zero npm dependencies in `package.json`.
- Keep the UI projector-friendly: clean, readable, no clutter.
