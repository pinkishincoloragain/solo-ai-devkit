# Philosophy

> Why this template exists, and why it looks the way it does.

---

## The setup

One human developer. Near-unlimited AI tokens. Goal: ship real software.

Most dev-tooling assumes humans write most of the code. This assumption is wrong now.
When agents write most of the code, the bottleneck shifts — and the tooling should shift with it.

---

## Three beliefs

### 1. The bottleneck is decision-making, not typing

When Codex can produce a pull request in 10 minutes, the question isn't "how do I type faster?"
It's "how do I decide faster whether this PR is correct?"

Everything in this template optimizes for **review velocity**:
- PRs are forced to be small (size labels, guidelines).
- PR templates include a "How to test" section so you don't have to reconstruct intent.
- Auto-merge on safe paths removes the review step entirely for low-risk changes.
- The `/_ops` dashboard puts project state on one screen instead of across five tabs.

### 2. Agents need rules in writing, not examples in context

LLMs are surprisingly good at following explicit rules and surprisingly bad at inferring them.
If a rule matters, **write it down**. Don't hope the agent notices the pattern in your codebase.

That's why this template has:
- `CLAUDE.md` — living context (what's happening now)
- `AGENTS.md` — permanent rules for worker agents
- `CONTRIBUTING.md` — permanent rules for anyone
- ADRs in `docs/adr/` — reasoning that can't be re-derived

When an agent does something wrong twice, the fix is usually **"add it to the rules"**, not
"try to prompt better."

### 3. Dashboards beat notifications

Notifications fragment attention. A dashboard consolidates it.

You check the dashboard when you choose to. It tells you:
- What PRs need decisions
- What's failing
- What the agents have been doing
- What's blocking forward progress

Then you make decisions in batch instead of reacting.

---

## Anti-patterns this template avoids

### ❌ Chatbot-style agent coordination
Don't try to have agents "collaborate in chat." They don't remember across sessions,
they don't share state cleanly, and you end up being the message bus.
→ Instead: agents work async through **git + issues + PRs**. That's the coordination layer.

### ❌ Perfect issue templates
Rigid templates feel productive but kill velocity.
→ Instead: **minimum viable structure**. "What / Why / Acceptance Criteria" is enough.

### ❌ Elaborate commit conventions beyond Conventional Commits
You don't need `ticket-id/scope/type/subtype/summary`. Nobody wants to read that.
→ Stick with Conventional Commits. Everyone knows it. Tools support it.

### ❌ Branch-per-agent or similar complexity
Don't try to sandbox each agent. It's overhead without benefit.
→ Instead: agents work on feature branches. CI enforces safety. Scope labels prevent collisions.

### ❌ AI-generated PR descriptions as an afterthought
"PR description: update button color" is useless for review.
→ Force agents to fill every PR section. Empty sections fail a check.

---

## The 15-minute rule

This template assumes the human is not always at a desk.
So the daily loop is designed to work in 15 minutes on mobile:

1. Open GitHub mobile app
2. Review PRs waiting for approval — approve, comment, or request changes
3. Triage new issues — assign labels and agents
4. Check `/_ops` dashboard — any red signals?
5. Done.

If the workflow requires more than this most days, something is wrong.

---

## When to break these rules

- Early in a project, ceremony is overhead. Skip labels until you have 10+ open PRs.
- Solo prototypes: one-person `main`-only is fine. Add PR discipline when collaborators arrive.
- Firefighting: skip templates, fix the thing, document later.

The template is opinionated so you have a default. Defaults exist to be overridden thoughtfully.
