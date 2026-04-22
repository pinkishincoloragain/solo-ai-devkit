# /_ops Dashboard

> Project status page. Embed into your product or host separately.

Shows:
- Current sprint progress
- Open / in-flight PRs by agent
- CI health
- Sentry errors (last 24h)
- Velocity metrics

## Run locally

```bash
pnpm install
cp .env.example .env.local
# Fill in:
#   GITHUB_TOKEN=ghp_...         (repo read scope)
#   GITHUB_REPO=user/repo
#   SENTRY_AUTH_TOKEN=...        (optional)
#   SENTRY_ORG=...               (optional)
#   SENTRY_PROJECT=...           (optional)

pnpm dev
```

Open http://localhost:5173

## Deploy

One command to Vercel:
```bash
vercel --prod
```

Set the same env vars in Vercel dashboard.

## Design principles

- **One screen, no scroll on desktop.** Everything above the fold.
- **Mobile-first.** Long vertical scroll on mobile is fine.
- **Auto-refresh every 60s.** Don't make the human tap refresh.
- **Degrade gracefully.** If Sentry is down, the rest still works.
