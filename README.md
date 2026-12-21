# Clerx

**The search engine for your own company.** Clerx connects to the tools your team
already uses — Slack, Notion, Google Drive, Gmail and Google Calendar — and answers
your team's questions in plain language, drawing only on what those tools contain.

## How it works

- **Owners** connect their stack at `/connect`, then issue each team member a
  single **keycard** (an access code like `CLERX-7K2M`) from the console at
  `/dashboard`. Per tool, you decide what each keycard can reach.
- **Employees** enter their name + keycard at `/portal` and chat with Clerx.
  Answers come strictly from the connected sources — Clerx has no knowledge of
  its own and will say so when it doesn't have an answer.

## Tech

This is a [Base44](https://base44.com) app: a Vite + React frontend on the
Base44 backend. Any change pushed to the repo is reflected in the Base44 Builder.

- **Stack:** React 18, Vite, Tailwind CSS, Radix UI, TanStack Query, react-router
- **Backend:** Base44 entities (the `Employee` entity holds keycards: name, role,
  code, allowed tools, status) and functions (`slackSearch`, `notionSearch`,
  `driveSearch`, `gmailSearch`, `calendarSearch`) for per-tool reads
- **Tool catalog:** everything about the supported tools lives in one file,
  [`src/lib/tools.js`](src/lib/tools.js) — labels, connector IDs, backend
  function names, canonical ordering. Add a tool there and every surface
  (onboarding, console, portal, chat) picks it up.

## Project layout

```
src/
  api/          Base44 SDK client
  components/
    clerx/      Product components (Chat, Navbar, Footer, onboarding, demo sections)
    dashboard/  Keycard management (form + rows)
    ui/         shadcn/ui primitives
  lib/          Shared app logic — auth context, tools catalog, query client
  pages/        Home, Connect (onboarding), Dashboard (console), Portal (chat), auth pages
```

## Run locally

Full environment (local backend + frontend):

```bash
npm install
npm install -g base44@latest
base44 dev
```

Frontend-only against the hosted backend — create `.env.local`:

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=https://your-app.base44.app
```

then:

```bash
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint (see `lint:fix` to autofix) |
| `npm run typecheck` | Type-check via `jsconfig.json` |

## Publish

After pushing changes, open the Base44 dashboard and publish:

```bash
base44 dashboard open
```

## Security notes

- Keycard lookup matches **name + code**, and revoked keycards are rejected.
  Codes are short by design (they're shared verbally), so treat the portal as
  convenience-level access — don't connect sources you wouldn't be comfortable
  with a determined party reaching.
- No secrets belong in this repo; use `.env.local` (git-ignored) for local env
  values.

## Docs & support

- Base44 + GitHub: <https://docs.base44.com/Integrations/Using-GitHub>
- Base44 CLI reference: <https://docs.base44.com/developers/references/cli/commands/introduction>
- Support: <https://app.base44.com/support>
