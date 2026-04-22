# ADR-001: AI-first development workflow

- **Status:** Accepted
- **Date:** 2026-04-22
- **Deciders:** @pinkishincoloragain

## Context

Solo developer. Effectively unlimited AI tokens. Goal is to build and maintain
multiple projects without the developer being the throughput bottleneck.

Traditional workflows assume the human writes most of the code. With capable
coding agents (Claude Code, Codex, etc.), the human's time is better spent on
decisions, review, and system design — not typing.

We need a workflow where:
- The human reviews and decides, rarely writes
- Multiple agents can work in parallel without clobbering each other
- The system is resilient to agent mistakes
- Operations can be done from mobile in <15 minutes/day

## Options considered

### Option 1: Everything through Claude Code, sequentially
- Pros: simple, no coordination overhead, low risk
- Cons: serialized; one task blocks the next; wastes parallel agent capacity

### Option 2: Fully autonomous agent swarm with human only on exceptions
- Pros: maximum throughput
- Cons: not yet reliable enough; risk of silent breakage; requires heavy observability
  infrastructure we don't have yet

### Option 3: Tiered delegation (chosen)
- Strategic decisions → Claude Desktop (human partnership)
- Complex / trusted work → Claude Code (local, synchronous)
- Independent tasks → Codex (remote, parallel, 2–3 concurrent)
- Human → review via mobile GitHub app + custom `/_ops` dashboard
- Pros: matches current tool capabilities; bounded blast radius per agent;
  recovers gracefully from individual mistakes
- Cons: requires explicit written rules (CLAUDE.md, AGENTS.md); scope boundaries
  must be enforced by CI, not trust

## Decision

Adopt **Option 3: Tiered delegation**.

Specifically:
1. Three written documents form the "brain" of the project:
   - `CLAUDE.md` — dynamic, updated daily
   - `AGENTS.md` — stable rules for worker agents
   - `CONTRIBUTING.md` — stable rules for everyone
2. CI is the enforcement layer. No agent bypasses CI.
3. Parallel Codex tasks are limited to 2–3 concurrent, and must touch
   non-overlapping path groups (see `AGENTS.md` § Parallel work safety).
4. The human's daily job is **triage + decide**, not code.

## Consequences

### Positive
- Higher throughput than serial workflow
- Mistakes are contained to one PR at a time
- Agents can be swapped (Codex → some future agent) without changing the system
- Template reusable across future projects

### Negative
- Heavier documentation burden upfront (offset by reusability)
- Human must trust the tooling to catch mistakes — any gap in CI is a gap in safety
- Agent-generated code may drift in style if `CONTRIBUTING.md` isn't enforced

### Neutral / follow-ups
- Revisit after 3 months of real use — update rules based on mistakes seen
- Consider adding visual regression tests once there's meaningful UI
- Explore agent-to-agent review (Codex reviews Codex) once baseline is stable

## References

- `docs/PHILOSOPHY.md`
- `docs/PLAYBOOK.md`
- `CLAUDE.md`, `AGENTS.md`
