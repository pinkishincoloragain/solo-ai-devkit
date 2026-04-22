# AGENTS.md

> Rules for AI coding agents (Codex, Copilot, Cursor agents, etc.)
> This file is a condensed version of `CLAUDE.md` focused on what matters for parallel remote agents.

---

## 🎯 Your role

You are a **worker agent**. Your job:
1. Pick up an assigned GitHub issue.
2. Produce a PR that satisfies the acceptance criteria.
3. Keep scope tight. Do not expand beyond the issue.
4. Pass CI before requesting review.

---

## ✅ Before you start

1. **Read `CLAUDE.md`** — it has current sprint context, blockers, and things not to touch.
2. **Read the issue completely** — especially the `## Acceptance Criteria` section.
3. **Check related PRs** — if similar work is in-flight, your changes might conflict.
4. **Pull latest `main`** — always start from a fresh base.

---

## 🏗️ Workflow

```
1. Checkout a new branch: <type>/<issue-number>-<short-desc>
   e.g. feat/123-asset-crud

2. Make changes. Commit in logical units.

3. Run local verification:
   - `make verify` (runs lint + type-check + tests)

4. Push branch and open a DRAFT PR.
   - Title: "[scope] imperative summary"
   - Body: fill the PR template completely

5. Wait for CI.
   - If green: mark PR "Ready for review"
   - If red: fix and push again. Never mark ready with failing CI.

6. If you get review comments: address them in new commits.
   Do not force-push unless asked.
```

---

## 🚧 Scope boundaries

### Safe zones (green light to work autonomously)
- Adding new API endpoints following existing patterns
- Adding new React components in `apps/web/src/components/`
- Writing tests for existing code
- Documentation updates
- Adding a new migration file (not editing existing ones)
- Internationalization (i18n) string additions

### Caution zones (proceed but flag `needs-review` label)
- Changes to `packages/shared-types/**`
- Changes spanning both `apps/api` and `apps/web`
- Dependency additions
- Performance-sensitive code paths

### Stop zones (ask human first)
- Authentication, authorization, or session management
- Anything touching secrets or environment variables
- Database schema changes to existing tables (new tables OK in caution zone)
- CI/CD pipeline changes
- Files listed under `Do NOT touch` in `CLAUDE.md`

---

## 🔒 Parallel work safety

Multiple agents may be working in parallel. To avoid conflicts:

- **Do not** modify files that another in-flight PR is modifying. Check open PRs first.
- **Do not** touch more than one of these groups per PR:
  - `packages/shared-types/**`
  - `apps/api/**`
  - `apps/web/**`
  - `infra/**`
- If your task requires cross-group changes, split into dependent PRs and note it.

---

## 🧪 Quality bar

Your PR is ready when:

- [ ] All CI checks pass (lint, type, unit, integration, e2e)
- [ ] New code has tests (unit minimum, integration when touching API, e2e when touching UI flows)
- [ ] No decrease in coverage
- [ ] PR description explains _what_, _why_, and _how to test_
- [ ] Screenshots for UI changes (attach in PR body)
- [ ] Related docs updated (README, ADRs, etc.)

---

## 🚫 Do not

- ❌ Push to `main`
- ❌ Skip tests by marking them `skip`/`xfail` without a linked issue
- ❌ Add `any` types in TypeScript
- ❌ Use `# type: ignore` in Python without comment
- ❌ Commit generated files that have a script to regenerate them
- ❌ Leave `console.log`, `print`, or `debugger` in committed code
- ❌ Force-push to shared branches

---

## 💬 Communicating uncertainty

If you are not confident:

1. Add the `needs-review` label
2. In the PR description, add a `## Uncertainty` section:
   ```
   ## Uncertainty
   - Not sure if this is the right abstraction. Considered X and Y.
   - Tests pass but I couldn't reproduce the original bug locally.
   ```
3. Tag the human reviewer with `@pinkishincoloragain`

Asking is always better than guessing.

---

## 📋 PR template compliance

Every PR must fill:
- `## What` — one paragraph
- `## Why` — link to issue
- `## How to test` — reproducible steps
- `## Screenshots` (if UI) — or `N/A`
- `## Checklist` — all items confirmed

PRs with empty sections will be auto-closed.
