# Playbook

> Daily and weekly operating rhythm. Follow this for a week, then adjust.

---

## 🌅 Daily (15 min, mobile-friendly)

### Morning check (~5 min)
1. Open the `/_ops` dashboard — any red signals?
2. GitHub mobile app → PRs waiting for approval → Approve / comment / request changes
3. Check Sentry for new prod errors (if any) → triage to issues

### Evening close (~10 min)
1. Review what agents produced today
2. Queue tomorrow's batch: create 2–3 new issues, label them, assign Codex
3. If `CLAUDE.md` is stale, write a one-line update

---

## 🔁 Weekly (Sunday, 1–2 hours)

### Retro
- What got done? What didn't?
- Any PRs stuck > 3 days? Close or unblock.
- Any agent patterns causing rework? Update `AGENTS.md`.

### Plan
- Pick the week's theme. Update `CLAUDE.md` → Current Focus → Sprint.
- Write 5–10 issues for the week. Don't overcommit.
- Check dependencies — what needs to be done sequentially vs in parallel?

### Sharpen
- One hour reserved for refactoring, tooling improvements, or docs.
- This is the "interest payment" on technical debt. Skip it and you'll pay more later.

---

## 🎯 Assigning work to agents

### Claude Code (local, trusted, synchronous)
- Use for: initial scaffolding, complex refactors, anything touching many files at once
- Use for: when you want to watch it work

### Codex (remote, parallel, asynchronous)
- Use for: self-contained features, bug fixes, test additions
- Limit: 2–3 parallel tasks max. Beyond that, merge conflicts dominate.
- Prefer: tasks that touch one of `apps/web/`, `apps/api/`, `docs/` — not crossing boundaries

### Claude Desktop (you talking to AI, no code execution)
- Use for: planning, design decisions, unclear requirements
- Output: an issue, an ADR, or an updated `CLAUDE.md`

---

## 🚨 When things go wrong

### Red CI on `main`
1. Revert immediately (`git revert` the merge commit)
2. Push the revert to `main`
3. Create an issue to investigate the root cause
4. Do NOT try to forward-fix under pressure

### Agent produced broken PR
1. Comment on the PR explaining what's wrong
2. Either: close the PR and re-assign with clearer issue, OR ask agent to revise
3. If same mistake twice → update `AGENTS.md` with the rule it violated

### Production incident
See `runbooks/incident-response.md` (to be written on first real incident).

### You are burned out / behind
- It's fine. Close stale PRs aggressively. Mark sprints as abandoned. Restart clean.
- The worst state is a backlog of 20 half-done PRs blocking each other.

---

## 📊 Metrics to watch (in `/_ops`)

| Metric | Healthy | Warning | Bad |
|---|---|---|---|
| Open PRs | < 5 | 5–10 | > 10 |
| Avg PR cycle time | < 8h | 8–24h | > 24h |
| CI pass rate | > 90% | 70–90% | < 70% |
| Prod errors (7d) | 0 | 1–3 | > 3 |
| Stale PRs (> 3d) | 0 | 1–2 | > 2 |

When metrics go red: slow down and fix the system, not the symptom.
