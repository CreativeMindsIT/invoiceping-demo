# InvoicePing

A tiny **demo** invoice-reminder app. It loads a list of invoices, shows which ones are overdue, and previews the reminder emails that would be sent.

Built for a live talk: plain modern JavaScript (ES modules), zero npm dependencies, Node 20+.

## What it does

1. Open the static page (`index.html`) to see a table of invoices.
2. Click **Preview reminders** to list the reminders that would go out today (invoice id, customer, amount) plus a count.

The page uses a fixed “today” of **2026-12-06** so the demo stays deterministic.

## Fake data only

All customers, emails, and amounts in `data/` are **generated and fictional**. There are no real companies, clients, emails, or secrets in this repository.

## Run locally

```bash
# Run the unit tests (built-in node:test — no install needed)
npm test

# Serve the static site (optional; needs network for npx)
npm start
```

Then open [http://localhost:3000](http://localhost:3000), or open `index.html` directly in a browser (some browsers restrict `fetch` of local JSON via `file://` — prefer the static server or GitHub Pages).

## GitHub Pages

When Pages is enabled for this repo, the demo is at:

https://creativemindsit.github.io/invoiceping-demo/

## Project layout

| Path | Purpose |
|------|---------|
| `index.html` / `src/app.js` | Projector-friendly UI |
| `src/reminders.js` | Reminder logic (`daysOverdue`, `shouldSendReminder`, `buildReminders`) |
| `data/invoices.json` | Sample invoices |
| `data/invoices_demo.csv` | Same data as CSV |
| `test/reminders.test.js` | Unit tests |
| `AGENTS.md` | Rules for coding agents |

## License

MIT — see [LICENSE](LICENSE).
