# Setup Guide

From `Use this template` click to first merged PR.

---

## 0. Prerequisites

- GitHub CLI (`gh`) installed and authenticated
- Node.js 20+ and pnpm 9+
- Python 3.12+ and `uv`
- (Optional) Sentry account, Vercel account

---

## 1. Create your project from the template

```bash
gh repo create my-project --template pinkishincoloragain/solo-ai-devkit --private --clone
cd my-project
```

Or via UI: https://github.com/pinkishincoloragain/solo-ai-devkit → **Use this template**.

---

## 2. Run init script

```bash
./scripts/init.sh
```

This will:
- Replace placeholder names (`solo-ai-devkit` → your project)
- Ask for your GitHub username (for CLAUDE.md references)
- Initialize git hooks
- Create a `.env.example`

---

## 3. Pick a stack template

```bash
./scripts/apply-template.sh monorepo my-project    # or fastapi-only, vite-only
```

The second argument is the project name — it replaces every `<PROJECT_NAME>` placeholder in the template files.

This copies stack-specific boilerplate into `apps/` and installs dependencies.

---

## 4. Configure secrets

### GitHub Actions secrets
```bash
gh secret set OPENAI_API_KEY
gh secret set SENTRY_DSN
# add others as needed
```

### Local dev (.env.local)
```bash
cp .env.example .env.local
# edit with your local values
```

---

## 5. Configure branch protection

```bash
./scripts/setup-branch-protection.sh
```

Or manually:
- Settings → Branches → Add rule for `main`
- Require PR before merging
- Require status checks: `all-green`
- Require branches to be up to date
- Do NOT require review for solo dev (you'll self-approve)

---

## 6. Configure Sentry → GitHub webhook (optional)

1. Create a Sentry project.
2. Create an Alert Rule: `Issue seen for the first time` in production.
3. Action: Send webhook.
4. URL: `https://api.github.com/repos/<owner>/<repo>/dispatches`
5. Headers:
   - `Authorization: Bearer <GitHub Personal Access Token with repo scope>`
   - `Accept: application/vnd.github+json`
6. Payload:
   ```json
   {
     "event_type": "sentry-alert",
     "client_payload": {
       "title": "{{ issue.title }}",
       "event_id": "{{ event.event_id }}",
       "environment": "{{ event.environment }}",
       "level": "{{ event.level }}",
       "url": "{{ issue.url }}",
       "count": "{{ issue.count }}"
     }
   }
   ```

---

## 7. First PR

Create an issue first:
```bash
gh issue create --template feature.md
```

Assign it to Codex (or Claude Code, or yourself). Watch the PR flow through CI.

---

## 8. Deploy the ops dashboard (optional but recommended)

```bash
cd tools/dashboard
pnpm install
pnpm build

# Deploy wherever — Vercel is easiest
vercel
```

Then set the dashboard URL in your bookmarks. Check it daily.

---

## Troubleshooting

### CI fails on first run
The `all-green` check aggregates `web`, `api`, `e2e`, `lint-docs`. If you don't have those
paths yet (e.g., pure docs PR), they'll be skipped — that's expected.

### `gh` can't create repo from template
Make sure the template repo is set as a template: Settings → General → Template repository ✓.

### Agents keep breaking the same rule
Two causes:
1. The rule isn't in `CLAUDE.md` or `AGENTS.md` — add it.
2. The rule is there but buried — move it to the top of the relevant section.

---

## What's next

Read [`PLAYBOOK.md`](PLAYBOOK.md) for the daily/weekly rhythm.
Read [`PHILOSOPHY.md`](PHILOSOPHY.md) for the why.
