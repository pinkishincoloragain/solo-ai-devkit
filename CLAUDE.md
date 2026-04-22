# Project Context for Claude Agents

> **Read this file first.** It is the single source of truth for AI agents working on this repo.
> Last updated: _(replace with date)_  |  Updated by: _(human or agent)_

---

## 🎯 Current Focus

<!-- What are we working on THIS week? Update every Monday. -->

**Sprint:** Week _N_ of _M_
**Goal:** _(one sentence)_
**Blockers:** _(external dependencies, pending decisions)_

### Active work
- [ ] _(issue link — who is working on it)_

### Paused / parked
- _(things intentionally not being worked on)_

### Do NOT touch
- _(files/paths the human is actively modifying — avoid conflicts)_

---

## 🏗️ Architecture Invariants

> These rules **never** break. If you think you need to break one, open a discussion first.

<!-- Examples — customize per project -->
- All monetary values are `BIGINT` in the smallest unit (won, cents). Never use floats for money.
- Shared types live in `packages/shared-types`. Do not hand-write types that should be generated.
- Secrets are read from environment variables. Never commit `.env` files.
- Database migrations use Alembic (Python) / Prisma (TS). No raw schema changes.

---

## 🧪 Testing Rules

- Unit tests required for new business logic.
- Integration tests required for new API endpoints.
- E2E (Playwright) required for new user-facing flows.
- Coverage threshold: **80%** — PRs below this will fail CI.

---

## 🎨 Code Style

- **Commits:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`)
- **PR titles:** `[scope] imperative summary` — e.g. `[api] add households CRUD endpoint`
- **Branches:** `type/short-desc` — e.g. `feat/asset-chart`, `fix/auth-redirect`
- **Languages:**
  - Python: `ruff` + `black`, strict `mypy`
  - TypeScript: `biome`, strict mode, no `any`
  - Markdown: `prettier`

---

## 🚨 Never Do

- ❌ Push directly to `main`
- ❌ Edit lockfiles (`pnpm-lock.yaml`, `poetry.lock`) manually
- ❌ Hardcode API keys, tokens, or URLs
- ❌ Add dependencies without updating `docs/adr/` if it's architectural
- ❌ Rewrite files in `docs/adr/` that are marked `Accepted` — supersede instead
- ❌ Touch anything under `Do NOT touch` above

---

## 📦 Recently Merged

<!-- Keep last 10 merged PRs here. Auto-updated by workflow or updated manually. -->

- _(PR #N — title — date)_

---

## 🔥 Known Issues

<!-- Things that are broken or sub-optimal but intentionally deferred. -->

- _(description — tracking issue — planned fix week)_

---

## 🤖 Guidance for Specific Agents

### For Claude Code (local, trusted)
- You can modify any file except those under `Do NOT touch`.
- Always run `make verify` (or equivalent) before committing.
- Prefer small, reviewable commits over large ones.

### For Codex (remote, parallel)
- Start every PR as `Draft`. Mark ready only after CI passes.
- Limit yourself to the scope defined in the issue — do not expand.
- If you're unsure, add the `needs-review` label and explain your uncertainty in the PR.
- **Do not** touch files in more than one of these groups in a single PR:
  - `packages/shared-types/**`
  - `apps/api/**`
  - `apps/web/**`
  - `infra/**`
- If your change affects shared contracts, **stop** and ask for human review first.

### For any agent
- If this file is older than 7 days, flag it to the human. Stale context leads to bad decisions.
- When you finish a task, suggest updates to `Recently Merged` and `Known Issues` sections.

---

## 📞 Escalation

When to stop and ask the human:
- Architectural changes (new service, new database, new auth provider)
- Anything touching billing, auth, or PII handling
- Performance regressions > 10%
- Any change where you'd say "I'm 70% sure" instead of "I'm 95% sure"
